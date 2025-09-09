// pages/api/webhook/order.created.ts
import { NextApiRequest, NextApiResponse } from "next";
import getRawBody from "raw-body";
import redis from "../../../src/lib/redis";
import { verifySignature } from "../../../src/lib/hmac";

export const config = { api: { bodyParser: false } };

// rate limit config
const RATE_LIMIT = 10; // requests
const RATE_WINDOW = 10; // seconds

function getIp(req: NextApiRequest) {
  // standard headers, fallback to socket remoteAddress
  const xf = req.headers["x-forwarded-for"];
  if (typeof xf === "string" && xf.length) return xf.split(",")[0].trim();
  // @ts-ignore next-line - Next.js types include socket on req but not in types
  const addr = (req.socket && (req.socket as any).remoteAddress) || (req.connection && (req.connection as any).remoteAddress);
  return String(addr || "unknown");
}

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== "POST") return res.status(405).end();

  const start = Date.now();
  const secret = String(process.env.WEBHOOK_SECRET || "");

  // ---- Rate limiting (per-IP) ----
  try {
    const ip = getIp(req);
    const key = `rate:${ip}`;
    // atomic increment
    const count = await redis.incr(key);
    if (count === 1) {
      // set TTL on first hit
      await redis.expire(key, RATE_WINDOW);
    }
    if (count > RATE_LIMIT) {
      // compute remaining TTL for Retry-After
      const ttl = await redis.ttl(key);
      // increment metric
      await redis.incr("metrics:rate_limited");
      res.setHeader("Retry-After", Math.max(1, ttl).toString());
      return res.status(429).json({ error: "rate_limited", retry_after: Math.max(1, ttl) });
    }
  } catch (err) {
    // rate limiter failing must not break webhook (fail-open)
    console.warn("rate limiter error, proceeding:", err);
  }

  // ---- Read raw body and verify signature ----
  try {
    const raw = await getRawBody(req);
    const sig = String(req.headers["x-signature"] || "");
    const tsHeader = String(req.headers["x-timestamp"] || "0");
    const ts = Number(tsHeader || "0");

    // verify signature (HMAC over raw body)
    if (!verifySignature(raw, sig, secret)) {
      await redis.incr("metrics:bad_signature");
      return res.status(401).json({ error: "bad signature" });
    }

    // timestamp check (±5 minutes)
    const now = Math.floor(Date.now() / 1000);
    if (!ts || Math.abs(now - ts) > 5 * 60) {
      await redis.incr("metrics:bad_timestamp");
      return res.status(400).json({ error: "timestamp outside window" });
    }

    // parse payload (we store raw base64 in stream)
    const payload = JSON.parse(raw.toString("utf8"));
    const eventId = payload.event_id;
    if (!eventId) return res.status(400).json({ error: "missing event_id" });

    // idempotency: SET NX EX 24h
    const dedupKey = `event:dedup:${eventId}`;
    const setRes = await redis.set(dedupKey, "1", "NX", "EX", 24 * 3600);
    if (!setRes) {
      // duplicate: increment metric and respond quickly
      await redis.incr("metrics:deduped");
      return res.status(200).json({ ok: true, deduped: true });
    }

    // store raw payload (base64) for possible replay; short TTL 24h
    await redis.set(`event:raw:${eventId}`, raw.toString("base64"), "EX", 24 * 3600);

    // enqueue into Redis stream
    const receivedAt = String(now);
    await redis.xadd(
      "orders-stream",
      "*",
      "event_id", eventId,
      "type", payload.type || "order.created",
      "body", raw.toString("base64"),
      "received_at", receivedAt
    );

    // set initial status
    await redis.hset(`event:status:${eventId}`, "status", "queued", "created_at", String(Date.now()));

    // metrics for visibility
    await redis.incr("metrics:received");

    // respond fast (latency)
    return res.status(200).json({ ok: true, queued: true, latency_ms: Date.now() - start });
  } catch (err: any) {
    console.error("webhook handler error:", err);
    await redis.incr("metrics:handler_error");
    return res.status(500).json({ error: "internal" });
  }
}
