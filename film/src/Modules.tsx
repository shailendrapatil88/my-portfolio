import type { ReactNode } from 'react';
import { useCurrentFrame } from 'remotion';
import { card, dark as t, inOut, move, Screen, Spark } from './theme';

const Bars = ({ on }: { on: number }) => (
  <div style={{ display: 'flex', gap: 12, alignItems: 'flex-end', height: 74 }}>
    {[0.4, 0.62, 0.5, 0.78, 0.7, 1].map((h, i) => <div key={i} style={{ flex: 1, height: `${h * on * 100}%`, background: i === 5 ? t.accent : t.line, borderRadius: 6 }} />)}
  </div>
);

/** Native screen whose empty areas are filled one at a time by Flutter features. */
export const Modules = () => {
  const frame = useCurrentFrame();
  const parts: { name: string; box: [number, number, number, number]; body: (on: number) => ReactNode }[] = [
    { name: 'Mutual funds', box: [36, 236, 528, 236], body: (on) => <Bars on={on} /> },
    { name: 'Watchlist', box: [36, 492, 254, 250], body: () => <Spark t={t} w={196} h={84} points={[0.2, 0.45, 0.35, 0.65, 0.55, 0.95]} /> },
    { name: 'Currencies', box: [310, 492, 254, 250], body: () => <div style={{ fontSize: 25, color: t.soft }}>USD <b style={{ color: t.ink }}>84.12</b><br />GBP <b style={{ color: t.ink }}>107.30</b></div> },
    { name: 'Health insurance', box: [36, 762, 528, 182], body: () => <div style={{ color: t.soft }}>Compare cover for your family</div> },
    { name: 'Linked accounts', box: [36, 964, 528, 182], body: () => <div style={{ color: t.soft }}>3 accounts, updated just now</div> },
  ];
  const loaded = parts.filter((_, i) => frame > 26 + i * 22 && frame < 206 + i * 3).length;
  return (
    <Screen t={t}>
      <div style={{ padding: '100px 40px 0' }}>
        <div style={{ fontSize: 48, fontWeight: 600, letterSpacing: '-0.025em' }}>Home</div>
        <div style={{ color: t.soft }}>Native app, {loaded} {loaded === 1 ? "feature" : "features"} in Flutter</div>
      </div>
      {parts.map((p, i) => {
        const on = inOut(frame, 20 + i * 22, 204 + i * 3);
        const [left, top, width, height] = p.box;
        return (
          <div key={p.name} style={{ position: 'absolute', left, top, width, height }}>
            <div style={{ position: 'absolute', inset: 0, borderRadius: 28, border: `2px solid ${t.line}`, padding: 28 }}>
              <div style={{ width: '46%', height: 20, borderRadius: 10, background: t.line }} />
              <div style={{ width: '70%', height: 20, borderRadius: 10, background: t.line, marginTop: 18, opacity: 0.6 }} />
            </div>
            <div style={{ ...card(t), position: 'absolute', inset: 0, opacity: on, translate: `0px ${(1 - on) * 34}px`, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', boxShadow: `inset 0 0 0 3px rgba(127,176,255,${move(frame, [20 + i * 22, 34 + i * 22, 62 + i * 22], [0, 1, 0])})` }}>
              <div style={{ fontSize: 31, fontWeight: 600 }}>{p.name}</div>
              {p.body(on)}
            </div>
          </div>
        );
      })}
      <div style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: 118, borderTop: `2px solid ${t.line}`, display: 'flex', justifyContent: 'space-around', alignItems: 'center', background: t.bg, color: t.soft, fontSize: 24, fontWeight: 550 }}>
        <span style={{ color: t.accent }}>Home</span><span>Markets</span><span>News</span><span>Account</span>
      </div>
    </Screen>
  );
};
