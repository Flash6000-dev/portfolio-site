/** One vertical pixel traverses one horizontal pixel, bounded by the real rail. */
export function projectTravel(trackWidth: number, viewportWidth: number) {
  return Math.max(0, trackWidth - viewportWidth);
}

export function projectProgress(scrollTop: number, sectionTop: number, navHeight: number, travel: number) {
  if (travel <= 0) return 0;
  return Math.min(1, Math.max(0, (scrollTop - (sectionTop - navHeight)) / travel));
}