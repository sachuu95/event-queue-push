import type { NextApiRequest, NextApiResponse } from "next";
import redis from "../../src/lib/redis";
export default async function handler(_: NextApiRequest, res: NextApiResponse) {
  const keys = ["metrics:received","metrics:deduped","metrics:sent","metrics:failed","metrics:dlq"];
  const vals = await redis.mget(...keys);
  const out: any = {};
  keys.forEach((k,i)=> out[k.replace("metrics:","")] = Number(vals[i] || 0));
  res.json({ counters: out });
}
