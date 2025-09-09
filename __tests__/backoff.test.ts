import { getBackoffSeconds } from "../src/lib/backoff";

describe("backoff calculation", () => {
  test("attempt 1 -> 1s", () => expect(getBackoffSeconds(1)).toBe(1));
  test("attempt 2 -> 4s", () => expect(getBackoffSeconds(2)).toBe(4));
  test("attempt 3 -> 10s", () => expect(getBackoffSeconds(3)).toBe(10));
  test("attempt >3 -> 10s", () => expect(getBackoffSeconds(10)).toBe(10));
});
