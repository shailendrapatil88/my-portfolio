import { AbsoluteFill, useCurrentFrame } from 'remotion';
import { base, c, move } from './theme';

type Box = [x: number, y: number, w: number, h: number, r: number];

/** One set of widgets laid out three ways. The last layout returns to the first, so it loops. */
const layouts: Box[][] = [
  [[0, 0, 600, 520, 0], [0, 520, 300, 300, 150], [300, 520, 300, 300, 0], [0, 820, 600, 180, 90], [0, 1000, 200, 300, 0], [200, 1000, 400, 300, 0]],
  [[0, 0, 300, 650, 150], [300, 0, 300, 300, 0], [300, 300, 300, 350, 0], [0, 650, 600, 250, 0], [0, 900, 400, 400, 200], [400, 900, 200, 400, 100]],
  [[200, 300, 400, 400, 200], [0, 0, 600, 300, 0], [0, 300, 200, 700, 100], [200, 700, 400, 300, 0], [0, 1000, 300, 300, 0], [300, 1000, 300, 300, 150]],
];
const colours = [c.coral, c.lemon, c.sky, c.pink, c.mint, c.paper];

const Mark = ({ i }: { i: number }) => {
  const stroke = { fill: 'none', stroke: c.ink, strokeWidth: 9, strokeLinecap: 'round', strokeLinejoin: 'round' } as const;
  return (
    <svg viewBox="0 0 100 100" width={130} height={130}>
      {i === 0 && <path d="M8 70 30 46 48 60 70 28 92 40" {...stroke} />}
      {i === 1 && <path d="M50 14a36 36 0 1 1-.1 0M50 32v20l14 10" {...stroke} />}
      {i === 2 && <path d="M18 28h64M18 50h64M18 72h38" {...stroke} />}
      {i === 3 && <path d="M12 50h52M46 26l24 24-24 24M88 22v56" {...stroke} />}
      {i === 4 && <path d="M22 52 42 72 80 30" {...stroke} />}
      {i === 5 && <path d="M50 18v64M18 50h64" {...stroke} />}
    </svg>
  );
};

export const Widgets = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{ ...base, background: c.ink }}>
      {colours.map((colour, i) => {
        const d = i * 3;
        const at = [24 + d, 54 + d, 84 + d, 114 + d, 144 + d, 174 + d].map((v) => Math.min(v, 180));
        const order = [0, 1, 1, 2, 2, 0];
        const v = (k: number) => move(frame, at, order.map((o) => layouts[o][i][k]));
        return (
          <div
            key={i}
            style={{
              position: 'absolute', left: v(0), top: v(1), width: v(2), height: v(3), borderRadius: v(4),
              background: colour, display: 'grid', placeItems: 'center',
            }}
          >
            <Mark i={i} />
          </div>
        );
      })}
    </AbsoluteFill>
  );
};
