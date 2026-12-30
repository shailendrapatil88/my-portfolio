import { useCurrentFrame } from 'remotion';
import { light as t, move, Screen } from './theme';

const items = [{ name: 'Reagent A', lot: 'Fridge 2', n: 12 }, { name: 'Test strips', lot: 'Shelf 4', n: 40 }, { name: 'Sample tubes', lot: 'Shelf 1', n: 96 }];
const bars = [4, 2, 6, 3, 2, 7, 2, 4, 5, 2, 6, 3, 2, 7, 2, 4, 3, 5, 2, 6];
const scans = [34, 70, 106];

/** Stock is scanned with no connection, then everything syncs at once. */
export const Lab = () => {
  const frame = useCurrentFrame();
  const online = frame > 146 && frame < 222;
  const done = frame > 222 ? 0 : scans.filter((s) => frame > s).length;
  const beam = 0.5 - 0.5 * Math.cos((frame / 36) * Math.PI * 2);
  const status = online ? t.up : '#8a5300';
  return (
    <Screen t={t}>
      <div style={{ position: 'absolute', top: 88, left: 32, right: 32, height: 78, borderRadius: 22, padding: '0 26px', background: online ? '#e2f4ea' : '#fdf0d9', color: status, display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontWeight: 600 }}>
        <span>{online ? 'All changes synced' : 'Working offline'}</span><span>{online ? '' : `${done} to sync`}</span>
      </div>
      <div style={{ position: 'absolute', top: 190, left: 32, right: 32, height: 390, borderRadius: 28, background: '#1b2330', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: '90px 90px', background: '#fff', borderRadius: 14, padding: 24, display: 'flex', gap: 6 }}>
          {bars.map((w, i) => <div key={i} style={{ flex: w, background: i % 2 ? 'transparent' : t.ink }} />)}
        </div>
        <div style={{ position: 'absolute', left: 60, right: 60, top: 80 + beam * 226, height: 5, borderRadius: 3, background: '#7fb0ff' }} />
        <svg width="536" height="390" fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" style={{ position: 'absolute' }}><path d="M56 96V56h40M440 56h40v40M480 294v40h-40M96 334H56v-40" /></svg>
      </div>
      <div style={{ position: 'absolute', top: 616, left: 40, right: 40 }}>
        <div style={{ fontSize: 40, fontWeight: 600, letterSpacing: '-0.025em', marginBottom: 10 }}>Stock</div>
        {items.map((it, i) => {
          const fresh = move(frame, [scans[i], scans[i] + 5, scans[i] + 34], [0, 1, 0]);
          return (
            <div key={it.name} style={{ height: 128, margin: '0 -16px', padding: '0 16px', borderRadius: 18, background: `rgba(31,95,214,${fresh * 0.13})`, borderTop: `2px solid ${t.line}`, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div><div style={{ fontSize: 31, fontWeight: 600 }}>{it.name}</div><div style={{ color: t.soft, fontSize: 25 }}>{it.lot}</div></div>
              <b style={{ fontSize: 44, fontWeight: 600, fontVariantNumeric: 'tabular-nums' }}>{it.n + (frame > scans[i] && frame < 222 ? 1 : 0)}</b>
            </div>
          );
        })}
      </div>
      <div style={{ position: 'absolute', left: 40, right: 40, bottom: 60, height: 104, borderRadius: 24, background: t.accent, color: '#fff', display: 'grid', placeItems: 'center', fontSize: 32, fontWeight: 600 }}>Finish count</div>
    </Screen>
  );
};
