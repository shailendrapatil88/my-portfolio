import { AbsoluteFill, useCurrentFrame } from 'remotion';
import { base, c, move } from './theme';

const blocks = [
  { name: 'Top story', h: 330, colour: c.coral },
  { name: 'Markets', h: 200, colour: c.mint },
  { name: 'Video', h: 260, colour: c.lemon },
];
const orders = [[0, 1, 2], [1, 2, 0], [2, 0, 1]];
const top = (layout: number, block: number) => {
  let y = 100;
  for (const b of orders[layout]) {
    if (b === block) return y;
    y += blocks[b].h + 14;
  }
  return y;
};

/** The list at the bottom is the server's layout. The screen above follows it. */
export const ServerDriven = () => {
  const frame = useCurrentFrame();
  const at = (lag: number) => [26 + lag, 46 + lag, 86 + lag, 106 + lag, 146 + lag, 166 + lag];
  const seq = [0, 1, 1, 2, 2, 0];
  const line = move(frame, [0, 180], [0, 1]);
  return (
    <AbsoluteFill style={{ ...base, background: c.paper }}>
      {blocks.map((b, i) => (
        <div
          key={b.name}
          style={{
            position: 'absolute', left: 28, width: 544, height: b.h, top: move(frame, at(12), seq.map((s) => top(s, i))),
            background: b.colour, borderRadius: 40, padding: 32, display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
          }}
        >
          <div style={{ fontSize: 42, fontWeight: 800 }}>{b.name}</div>
          {i === 1 && (
            <svg viewBox="0 0 480 60" fill="none" stroke={c.ink} strokeWidth={8} strokeLinejoin="round" strokeLinecap="round">
              <path d={`M4 46 80 ${30 + 10 * Math.sin(line * 12.566)} 160 38 240 14 320 ${28 - 12 * Math.sin(line * 12.566)} 400 8 476 20`} />
            </svg>
          )}
          {i !== 1 && [0.9, 0.62].map((w) => <div key={w} style={{ height: 16, width: `${w * 100}%`, borderRadius: 8, background: c.ink, marginTop: i ? 0 : 'auto', marginBottom: 10 }} />)}
        </div>
      ))}
      <div style={{ position: 'absolute', inset: '940px 0 0', background: c.ink, color: c.paper, padding: '30px 36px' }}>
        <div style={{ fontSize: 30, color: c.pink }}>Layout from the server</div>
        {blocks.map((b, i) => (
          <div
            key={b.name}
            style={{
              position: 'absolute', left: 36, right: 36, height: 66, display: 'flex', alignItems: 'center', gap: 20, fontSize: 36,
              top: move(frame, at(0), seq.map((s) => 88 + orders[s].indexOf(i) * 74)),
            }}
          >
            <span style={{ width: 40, height: 40, borderRadius: 12, background: b.colour }} />
            {b.name}
          </div>
        ))}
      </div>
    </AbsoluteFill>
  );
};
