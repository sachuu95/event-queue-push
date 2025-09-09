import { NextApiRequest, NextApiResponse } from "next";
import redis from "../../../src/lib/redis";

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const q = String(req.query.q || "");
  if (q) {
    const exists = await redis.get(`event:dedup:${q}`);
    if (!exists) return res.json({ events: [] });
    const status = await redis.hgetall(`event:status:${q}`);
    return res.json({ events: [{ event_id: q, type: "order.created", status: status.status || "unknown" }] });
  }
  const entries = await redis.xrevrange("orders-stream", "+", "-", "COUNT", 20);
  const events: any[] = [];
  for (const [id, fields] of entries) {
    const obj: any = {};
    for (let i = 0; i < fields.length; i += 2) obj[fields[i]] = fields[i + 1];
    const status = await redis.hgetall(`event:status:${obj.event_id}`) || {};
    events.push({ event_id: obj.event_id, type: obj.type, status: status.status || "queued" });
  }
  res.json({ events });
}
