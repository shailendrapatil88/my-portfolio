/** Material-style shapes as radii around a circle, so any one can morph into any other. */
export const POINTS = 360;

const polar: Record<string, (a: number) => number> = {
  cookie: (a) => 0.92 + 0.08 * Math.cos(9 * a),
  clover: (a) => 0.84 + 0.16 * Math.cos(4 * a),
  sunny: (a) => 1 - (0.16 * Math.acos(Math.cos(12 * a))) / Math.PI,
  pill: (a) => 1 / Math.hypot(Math.cos(a - 0.7), Math.sin(a - 0.7) / 0.66),
  gem: (a) => 0.88 / (Math.abs(Math.cos(a)) ** 5 + Math.abs(Math.sin(a)) ** 5) ** (1 / 5),
};

export const radii = (id: string) =>
  Array.from({ length: POINTS }, (_, i) => polar[id]((i / POINTS) * Math.PI * 2));

/** SVG path for a set of radii in a 200 by 200 box. */
export const toPath = (r: number[]) =>
  r
    .map((v, i) => {
      const a = (i / r.length) * Math.PI * 2;
      return `${i ? 'L' : 'M'}${(100 + 98 * v * Math.cos(a)).toFixed(1)} ${(100 + 98 * v * Math.sin(a)).toFixed(1)}`;
    })
    .join('') + 'Z';
