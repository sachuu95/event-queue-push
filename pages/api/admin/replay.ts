import { NextApiRequest, NextApiResponse } from "next";
import redis from "../../../src/lib/redis";

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== "POST") return res.status(405).end();
  const body = req.body || {};
  const event_id = body.event_id;
  if (!event_id) return res.status(400).json({ error: "missing event_id" });
  const dlq = await redis.xrange("orders-dlq", "-", "+", "COUNT", 100);
  for (const [id, fields] of dlq) {
    const obj: any = {};
    for (let i = 0; i < fields.length; i += 2) obj[fields[i]] = fields[i + 1];
    if (obj.event_id === event_id) {
      await redis.xadd("orders-stream", "*", "event_id", event_id, "body", obj.body, "type", "order.created");
      await redis.hset(`event:status:${event_id}`, "status", "queued");
      await redis.incr("metrics:received");
      return res.json({ ok: true });
    }
  }
  const raw = await redis.get(`event:raw:${event_id}`);
  if (raw) {
    await redis.xadd("orders-stream", "*", "event_id", event_id, "body", raw, "type", "order.created");
    await redis.hset(`event:status:${event_id}`, "status", "queued");
    await redis.incr("metrics:received");
    return res.json({ ok: true });
  }
  res.status(404).json({ error: "not found" });
}
