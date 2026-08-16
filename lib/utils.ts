export function cn(...parts: Array<string | false | null | undefined>): string {
  return parts.filter(Boolean).join(" ");
}

/** Clamp to [0,1]. */
export const clamp01 = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v);

/** Progress across [start,end] of the parent range, clamped. */
export function range(progress: number, start: number, end: number): number {
  if (end <= start) return progress >= end ? 1 : 0;
  return clamp01((progress - start) / (end - start));
}

/**
 * Index of the active item given scene progress, biased so item 0 holds briefly
 * before the sequence advances.
 */
export function activeIndex(progress: number, count: number, lead = 0.06): number {
  const i = Math.floor(clamp01((progress - lead) / (1 - lead)) * count);
  return Math.min(count - 1, Math.max(0, i));
}

export const smoothstep = (t: number) => {
  const x = clamp01(t);
  return x * x * (3 - 2 * x);
};

export function lerp(a: number, b: number, t: number) {
  return a + (b - a) * clamp01(t);
}

/**
 * Points -> smooth SVG path (Catmull-Rom converted to cubic beziers).
 *
 * Every emitted coordinate is fixed to 3dp. Server and client must produce
 * byte-identical path strings or React reports a hydration mismatch, and raw
 * float formatting is not guaranteed to agree across JS engines.
 */
export function smoothPath(points: Array<[number, number]>, tension = 0.5): string {
  if (points.length < 2) return "";
  const f = (n: number) => n.toFixed(3);
  let d = `M ${f(points[0][0])} ${f(points[0][1])}`;
  for (let i = 0; i < points.length - 1; i++) {
    const p0 = points[i - 1] ?? points[i];
    const p1 = points[i];
    const p2 = points[i + 1];
    const p3 = points[i + 2] ?? p2;
    const c1x = p1[0] + ((p2[0] - p0[0]) / 6) * tension * 2;
    const c1y = p1[1] + ((p2[1] - p0[1]) / 6) * tension * 2;
    const c2x = p2[0] - ((p3[0] - p1[0]) / 6) * tension * 2;
    const c2y = p2[1] - ((p3[1] - p1[1]) / 6) * tension * 2;
    d += ` C ${f(c1x)} ${f(c1y)}, ${f(c2x)} ${f(c2y)}, ${f(p2[0])} ${f(p2[1])}`;
  }
  return d;
}
