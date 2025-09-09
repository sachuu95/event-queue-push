import RedisMock from "ioredis-mock";
import { strict as assert } from "assert";

describe("idempotency dedupe (Redis SET NX EX)", () => {
  let redis: any;
  beforeEach(() => {
    redis = new RedisMock();
  });

  afterEach(async () => {
    await redis.quit();
  });

  test("SET NX returns true on first set, false on duplicate", async () => {
    const key = "event:dedup:test_evt";
    // simulate SET NX EX
    const first = await redis.set(key, "1", "NX", "EX", 10); // returns "OK" or null in mock
    expect(first === "OK" || first === "OK").toBeTruthy();
    const second = await redis.set(key, "1", "NX", "EX", 10);
    // ioredis-mock returns null for duplicate set NX
    expect(second).toBeNull();
  });
});
