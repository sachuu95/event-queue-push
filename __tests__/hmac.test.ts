import { verifySignature } from "../src/lib/hmac";
import crypto from "crypto";

describe("HMAC verifySignature", () => {
  const secret = "test-secret-123";
  const payload = JSON.stringify({ hello: "world" });
  const buf = Buffer.from(payload);

  test("valid signature returns true", () => {
    const sig = crypto.createHmac("sha256", secret).update(buf).digest("hex");
    expect(verifySignature(buf, sig, secret)).toBe(true);
  });

  test("invalid signature returns false", () => {
    const bad = "00".repeat(32);
    expect(verifySignature(buf, bad, secret)).toBe(false);
  });
});
