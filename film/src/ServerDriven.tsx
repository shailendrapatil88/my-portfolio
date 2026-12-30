import { useCurrentFrame } from 'remotion';
import { card, dark as t, move, Screen, Spark } from './theme';

const blocks = [
  { key: 'top_story', name: 'Top story', h: 300 },
  { key: 'markets', name: 'Markets', h: 180 },
  { key: 'watchlist', name: 'Watchlist', h: 220 },
];
const orders = [[0, 1, 2], [1, 2, 0], [2, 0, 1]];
const seq = [0, 1, 1, 2, 2, 0];
const top = (layout: number, block: number) => {
  let y = 180;
  for (const b of orders[layout]) {
    if (b === block) return y;
    y += blocks[b].h + 18;
  }
  return y;
};

/** The server's layout is listed at the bottom, and the screen above follows it. */
export const ServerDriven = () => {
  const frame = useCurrentFrame();
  const at = (lag: number) => [30, 52, 98, 120, 166, 188].map((f) => f + lag);
  return (
    <Screen t={t}>
      <div style={{ padding: '94px 40px 0', fontSize: 46, fontWeight: 600, letterSpacing: '-0.025em' }}>Today</div>
      {blocks.map((b, i) => (
        <div key={b.key} style={{ ...card(t), position: 'absolute', left: 32, width: 536, height: b.h, top: move(frame, at(10), seq.map((s) => top(s, i))), display: 'flex', flexDirection: 'column', justifyContent: 'space-between', boxShadow: `0 0 0 6px ${t.bg}` }}>
          {i === 0 && <><div style={{ height: 118, margin: '-28px -28px 0', borderRadius: '28px 28px 0 0', background: '#33486b', overflow: 'hidden' }}><svg width="536" height="118" viewBox="0 0 536 118"><path d="M0 118 110 48 190 88 310 20 420 74 536 34V118Z" fill="#5f84bd" /><path d="M0 118 150 82 260 104 400 66 536 98V118Z" fill="#8fb2e6" /></svg></div><div style={{ fontSize: 31, fontWeight: 600, lineHeight: 1.25 }}>Markets close higher as banks lead the gains</div></>}
          {i === 1 && <><div style={{ fontSize: 31, fontWeight: 600 }}>Markets</div><div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'end' }}><Spark t={t} w={300} h={60} points={[0.2, 0.35, 0.3, 0.55, 0.5, 0.7, 0.62, 0.95]} /><b style={{ color: t.up }}>+0.62%</b></div></>}
          {i === 2 && <><div style={{ fontSize: 31, fontWeight: 600 }}>Watchlist</div>{[['Index fund', '+0.48%'], ['Gold', '+0.15%']].map(([n, v]) => <div key={n} style={{ display: 'flex', justifyContent: 'space-between' }}><span style={{ color: t.soft }}>{n}</span><b style={{ color: t.up }}>{v}</b></div>)}</>}
        </div>
      ))}
      <div style={{ position: 'absolute', inset: '950px 0 0', background: '#0c0f14', padding: '32px 40px' }}>
        <div style={{ color: t.soft }}>Layout sent by the server</div>
        {blocks.map((b, i) => (
          <div key={b.key} style={{ position: 'absolute', left: 40, right: 40, height: 58, display: 'flex', alignItems: 'center', gap: 20, fontSize: 30, fontWeight: 550, top: move(frame, at(0), seq.map((s) => 90 + orders[s].indexOf(i) * 64)) }}>
            <svg width="26" height="20" stroke={t.accent} strokeWidth="3.500" strokeLinecap="round"><path d="M2 3h22M2 10h22M2 17h22" /></svg>
            {b.name}
          </div>
        ))}
      </div>
    </Screen>
  );
};
