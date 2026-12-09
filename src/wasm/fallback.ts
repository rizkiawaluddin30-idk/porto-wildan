export function computeScrollProgressFallback(
  scrollY: number,
  docHeight: number,
  viewportHeight: number
): number {
  if (
    !Number.isFinite(scrollY) ||
    !Number.isFinite(docHeight) ||
    !Number.isFinite(viewportHeight)
  ) {
    return 0;
  }
  const maxScroll = Math.max(0, docHeight - viewportHeight);
  if (maxScroll <= 0) {
    return 0;
  }
  return Math.min(1, Math.max(0, scrollY / maxScroll));
}
