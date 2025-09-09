import type { NextApiRequest, NextApiResponse } from "next";
import redis from "../../src/lib/redis";
export default async function handler(_: NextApiRequest, res: NextApiResponse) {
  try { await redis.ping(); res.json({ ok: true, redis: "up" }); }
  catch (err) { res.status(500).json({ ok: false, redis: "down" }); }
}
