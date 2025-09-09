export function isTimestampWithinWindow(ts: number, windowSeconds = 5 * 60) {
  const now = Math.floor(Date.now() / 1000);
  if (!ts || Number.isNaN(ts)) return false;
  return Math.abs(now - ts) <= windowSeconds;
}
