export function getBackoffSeconds(attempts: number) {
  if (attempts <= 1) return 1;
  if (attempts === 2) return 4;
  return 10;
}
