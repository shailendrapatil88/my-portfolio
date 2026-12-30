import { useCurrentFrame } from 'remotion';
import { dark as t, line, move, Screen, Spark } from './theme';

const day = [0.3, 0.36, 0.31, 0.42, 0.38, 0.47, 0.44, 0.56, 0.5, 0.58, 0.54, 0.66, 0.61, 0.72, 0.68, 0.8, 0.76, 0.86];
const rows = [
  { name: 'Index fund', note: '142 units', value: 24310, pct: 0.62, s: [0.2, 0.4, 0.3, 0.6, 0.5, 0.9] },
  { name: 'Large cap', note: '86 units', value: 18142, pct: 0.48, s: [0.3, 0.2, 0.5, 0.45, 0.7, 0.8] },
  { name: 'Banking', note: '40 units', value: 12018, pct: -0.21, s: [0.8, 0.7, 0.75, 0.5, 0.55, 0.3] },
  { name: 'Gold', note: '12 units', value: 9250, pct: 0.15, s: [0.4, 0.5, 0.4, 0.6, 0.55, 0.65] },
];
const rupees = (n: number) => `₹${Math.round(n).toLocaleString('en-IN')}`;

/** A portfolio screen: the day's line draws itself while prices tick. */
export const Portfolio = () => {
  const frame = useCurrentFrame();
  const drawn = move(frame, [8, 86, 212, 232], [0, 1, 1, 0]);
  const tick = Math.floor(frame / 24);
  const x = drawn * 600;
  const at = drawn * (day.length - 1);
  const i = Math.min(day.length - 2, Math.floor(at));
  const y = 260 - (day[i] + (day[i + 1] - day[i]) * (at - i)) * 260;
  return (
    <Screen t={t}>
      <div style={{ padding: '110px 40px 0' }}>
        <div style={{ color: t.soft }}>Portfolio value</div>
        <div style={{ fontSize: 72, fontWeight: 600, letterSpacing: '-0.03em', lineHeight: 1.15, fontVariantNumeric: 'tabular-nums' }}>{rupees(832004 + drawn * 10306)}</div>
        <div style={{ color: t.up, fontWeight: 600 }}>+{(drawn * 1.24).toFixed(2)}% today</div>
      </div>
      <svg width="600" height="280" style={{ position: 'absolute', top: 320, overflow: 'visible' }}>
        <clipPath id="c"><rect x="0" y="-20" width={x} height="320" /></clipPath>
        <g clipPath="url(#c)">
          <path d={`${line(day, 600, 260)}L600 290 0 290Z`} fill={t.accent} opacity="0.13" />
          <path d={line(day, 600, 260)} fill="none" stroke={t.accent} strokeWidth="5" strokeLinejoin="round" />
        </g>
        <circle cx={x} cy={y} r="10" fill={t.accent} stroke={t.bg} strokeWidth="5" opacity={drawn > 0.01 && drawn < 0.995 ? 1 : 0} />
      </svg>
      <div style={{ position: 'absolute', top: 650, left: 40, right: 40 }}>
        <div style={{ display: 'flex', gap: 14, marginBottom: 14 }}>
          {['Holdings', 'Funds', 'News'].map((n, k) => (
            <span key={n} style={{ padding: '12px 26px', borderRadius: 99, fontWeight: 600, background: k ? 'transparent' : t.card, color: k ? t.soft : t.ink }}>{n}</span>
          ))}
        </div>
        {rows.map((r, k) => {
          const v = r.value + Math.sin(tick * 1.7 + k * 2.1) * r.value * 0.0012 * (tick % 9 ? 1 : 0);
          return (
            <div key={r.name} style={{ height: 124, borderTop: k ? `2px solid ${t.line}` : 'none', display: 'grid', gridTemplateColumns: '1fr 120px 150px', alignItems: 'center', gap: 20 }}>
              <div><div style={{ fontWeight: 600, fontSize: 30 }}>{r.name}</div><div style={{ color: t.soft, fontSize: 24 }}>{r.note}</div></div>
              <Spark t={t} points={r.s} down={r.pct < 0} />
              <div style={{ textAlign: 'right', fontVariantNumeric: 'tabular-nums' }}>
                <div style={{ fontWeight: 600 }}>{rupees(v)}</div>
                <div style={{ color: r.pct < 0 ? t.down : t.up, fontSize: 24, fontWeight: 600 }}>{r.pct > 0 ? '+' : ''}{r.pct}%</div>
              </div>
            </div>
          );
        })}
      </div>
    </Screen>
  );
};
