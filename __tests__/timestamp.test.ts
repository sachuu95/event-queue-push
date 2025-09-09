import { isTimestampWithinWindow } from "../src/lib/timestamp";

describe("timestamp window", () => {
  test("current timestamp is within default 5 minutes", () => {
    const now = Math.floor(Date.now() / 1000);
    expect(isTimestampWithinWindow(now)).toBe(true);
  });

  test("old timestamp outside window returns false", () => {
    const old = Math.floor(Date.now() / 1000) - (10 * 60);
    expect(isTimestampWithinWindow(old)).toBe(false);
  });

  test("future timestamp outside window returns false", () => {
    const future = Math.floor(Date.now() / 1000) + (10 * 60);
    expect(isTimestampWithinWindow(future)).toBe(false);
  });

  test("non-number timestamp returns false", () => {
    // @ts-ignore
    expect(isTimestampWithinWindow(NaN)).toBe(false);
  });
});
