import type { NextApiRequest, NextApiResponse } from "next";

export default function handler(_: NextApiRequest, res: NextApiResponse) {
  const unix = Math.floor(Date.now() / 1000);
  res.json({ server_unix: unix, iso: new Date().toISOString() });
}
