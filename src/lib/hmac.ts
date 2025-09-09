import crypto from "crypto";

export function verifySignature(raw: Buffer, signatureHex: string, secret: string) {
  const h = crypto.createHmac("sha256", secret);
  h.update(raw);
  const expected = h.digest("hex");
  return expected === (signatureHex || "").toLowerCase();
}
