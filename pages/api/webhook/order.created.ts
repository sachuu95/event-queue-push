import { NextApiRequest, NextApiResponse } from "next";
import getRawBody from "raw-body";
import redis from "../../../src/lib/redis";
import { verifySignature } from "../../../src/lib/hmac";

export const config = { api: { bodyParser: false } };

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== "POST") return res.status(405).end();
  const secret = String(process.env.WEBHOOK_SECRET || "");
  const start = Date.now();
  try {
    const raw = await getRawBody(req);
    const sig = String(req.headers["x-signature"] || "");
    const ts = Number(req.headers["x-timestamp"] || "0");
    if (!verifySignature(raw, sig, secret)) return res.status(401).json({ error: "bad signature" });
    const now = Math.floor(Date.now() / 1000);
    if (!ts || Math.abs(now - ts) > 5 * 60) return res.status(400).json({ error: "timestamp outside window" });
    const payload = JSON.parse(raw.toString("utf8"));
    const eventId = payload.event_id;
    if (!eventId) return res.status(400).json({ error: "missing event_id" });
    const dedupKey = `event:dedup:${eventId}`;
    const setRes = await redis.set(dedupKey, "1", "NX", "EX", 24 * 3600);
    if (!setRes) { await redis.incr("metrics:deduped"); return res.status(200).json({ ok: true, deduped: true }); }
    await redis.set(`event:raw:${eventId}`, raw.toString("base64"), "EX", 24 * 3600);
    await redis.xadd("orders-stream", "*", "event_id", eventId, "type", payload.type || "order.created", "body", raw.toString("base64"), "received_at", String(now));
    await redis.hset(`event:status:${eventId}`, "status", "queued", "updated_at", String(now));
    await redis.incr("metrics:received");
    return res.status(200).json({ ok: true, queued: true, latency_ms: Date.now() - start });
  } catch (err: any) { console.error("webhook error", err); return res.status(500).json({ error: "internal" }); }
}
