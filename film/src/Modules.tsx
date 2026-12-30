import { AbsoluteFill, Easing, useCurrentFrame } from 'remotion';
import { base, c, move } from './theme';

const names = ['Mutual funds', 'Watchlist', 'Currencies', 'Health insurance', 'Accounts', 'Homepage'];
const colours = [c.lemon, c.pink, c.mint, c.sky, c.coral, c.paper];
const charts = [
  'M4 40 24 28 44 34 66 12 96 20', 'M6 14h60M6 28h84M6 42h44', 'M50 6a22 22 0 1 1-.1 0M28 28h44M50 6c14 14 14 30 0 44',
  'M50 10v36M32 28h36', 'M6 44V26M30 44V10M54 44V20M78 44V32', 'M10 28 50 6l40 22M22 24v24h56V24',
];

/** Six Flutter features drop into the empty slots of a native app. */
export const Modules = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{ ...base, background: c.ink, padding: 36, paddingTop: 100 }}>
      <div style={{ color: c.paper, fontSize: 54, fontWeight: 800, lineHeight: 1.05 }}>Native app</div>
      <div style={{ color: c.sky, fontSize: 30, marginTop: 8, height: 40 }}>
        {frame < 24 || frame > 192 ? 'Waiting for features' : `${names.filter((_, i) => frame > 34 + i * 14 && frame < 176 + i * 3).length} of 6 from Flutter`}
      </div>
      {names.map((name, i) => {
        const x = 36 + (i % 2) * 270;
        const y = 270 + Math.floor(i / 2) * 330;
        const at = 20 + i * 14;
        const out = 172 + i * 4;
        const lift = move(frame, [at, at + 18, out, out + 16], [-1300, 0, 0, 1300], Easing.bezier(0.2, 0, 0, 1));
        const tilt = move(frame, [at, at + 18, out, out + 16], [i % 2 ? 14 : -14, 0, 0, i % 2 ? -10 : 10]);
        return (
          <div key={name}>
            <div style={{ position: 'absolute', left: x, top: y, width: 258, height: 318, borderRadius: 44, border: `4px dashed ${c.paper}`, opacity: 0.35 }} />
            <div
              style={{
                position: 'absolute', left: x, top: y, width: 258, height: 318, borderRadius: 44, padding: 26, background: colours[i],
                translate: `0px ${lift}px`, rotate: `${tilt}deg`, display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
              }}
            >
              <svg viewBox="0 0 100 56" width={190} fill="none" stroke={c.ink} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round">
                <path d={charts[i]} pathLength={1} strokeDasharray={1} strokeDashoffset={move(frame, [at + 14, at + 40], [1, 0])} />
              </svg>
              <div style={{ fontSize: 34, fontWeight: 750, lineHeight: 1.1 }}>{name}</div>
            </div>
          </div>
        );
      })}
    </AbsoluteFill>
  );
};
