import { AbsoluteFill, useCurrentFrame } from 'remotion';
import { base, c, move } from './theme';

const items = [
  { name: 'Reagent A', from: 12, colour: c.pink },
  { name: 'Test strips', from: 40, colour: c.lemon },
  { name: 'Sample tubes', from: 96, colour: c.mint },
];
const bars = [14, 6, 22, 8, 10, 26, 6, 12, 18, 6, 20, 10, 8, 24, 6, 14];

/** Stock is scanned with no connection, then everything syncs at once. */
export const Lab = () => {
  const frame = useCurrentFrame();
  const scans = [30, 62, 94];
  const done = scans.filter((s) => frame > s).length;
  const online = frame > 128 && frame < 196;
  const beam = 0.5 - 0.5 * Math.cos((frame / 32) * Math.PI * 2);
  const wipe = move(frame, [128, 146, 188, 204], [0, 100, 100, 0]);
  const hit = scans.some((s) => frame > s && frame < s + 7);
  return (
    <AbsoluteFill style={{ ...base, background: c.paper }}>
      <div style={{ height: 500, background: hit ? c.lemon : c.coral, position: 'relative', padding: '130px 70px 0' }}>
        <div style={{ display: 'flex', gap: 10, height: 290 }}>
          {bars.map((w, i) => <div key={i} style={{ flex: w, background: c.ink }} />)}
        </div>
        <div style={{ position: 'absolute', left: 36, right: 36, height: 12, borderRadius: 6, background: c.paper, top: 130 + beam * 278 }} />
      </div>
      {items.map((it, i) => {
        const pop = move(frame, [scans[i], scans[i] + 5, scans[i] + 16], [1, 1.35, 1]);
        const n = it.from + (frame > scans[i] && frame < 200 ? 1 : 0);
        return (
          <div key={it.name} style={{ height: 180, background: it.colour, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 40px', fontSize: 44, fontWeight: 700 }}>
            {it.name}
            <span style={{ fontSize: 76, fontWeight: 850, scale: String(pop), fontVariantNumeric: 'tabular-nums' }}>{n}</span>
          </div>
        );
      })}
      <div style={{ position: 'absolute', inset: '1040px 0 0', background: c.ink, color: c.paper, padding: '40px' }}>
        <div style={{ position: 'absolute', inset: 0, background: c.sky, clipPath: `inset(0 ${100 - wipe}% 0 0)` }} />
        <div style={{ position: 'relative', color: online && wipe > 60 ? c.ink : c.paper }}>
          <div style={{ fontSize: 48, fontWeight: 800 }}>{online ? 'Synced' : 'No connection'}</div>
          <div style={{ fontSize: 34, marginTop: 10 }}>{online ? 'All changes sent' : `${frame > 196 ? 0 : done} saved on this device`}</div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
