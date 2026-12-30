import { loadFont } from '@remotion/fonts';
import type { ReactNode } from 'react';
import { staticFile, useCurrentFrame } from 'remotion';
import { move, Screen, type Theme } from './theme';

loadFont({ family: 'Baloo 2', url: staticFile('Baloo2-ExtraBold.ttf') });
loadFont({ family: 'Mukta', url: staticFile('Mukta-Medium.ttf'), weight: '500' });
loadFont({ family: 'Mukta', url: staticFile('Mukta-Bold.ttf'), weight: '700' });

const t: Theme = { bg: '#f4f2fa', card: '#ffffff', line: '#e6e2f0', ink: '#1d1a2b', soft: '#5b5670', accent: '#ffc145', up: '#0a7a4b', down: '#b3261e' };
const rows = [
  ['Auto', 'UPI, today', 230, '#2b6cb0', 'M8 26v-8l4-8h16l4 8v8zM8 18h24M13 31v-4M27 31v-4'],
  ['Groceries', 'UPI, yesterday', 640, '#4a7a1c', 'M10 15h20l-2 18H12zM15 15a5 5 0 0 1 10 0'],
  ['Dining', 'Card, yesterday', 480, '#dd6420', 'M13 8v24M9 8v7a4 4 0 0 0 8 0V8M27 32V8c-5 3-5 12 0 13'],
  ['Books', 'UPI, Monday', 350, '#7a3fb8', 'M20 12c-4-3-8-3-12-2v20c4-1 8-1 12 2 4-3 8-3 12-2V10c-4-1-8-1-12 2zM20 12v20'],
] as const;
const Icon = ({ d, size = 40, color = '#fff' }: { d: string; size?: number; color?: string }): ReactNode => (
  <svg width={size} height={size} viewBox="0 0 40 40"><path d={d} fill="none" stroke={color} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" /></svg>
);

/** A new expense is added and the amount that is safe to spend updates. */
export const Money = () => {
  const frame = useCurrentFrame();
  const added = move(frame, [70, 96, 206, 230], [0, 1, 1, 0]);
  const safe = Math.round(1560 - 230 * added);
  return (
    <Screen t={t}>
      <div style={{ fontFamily: 'Mukta', fontWeight: 500, position: 'absolute', inset: '92px 34px 0' }}>
        <div style={{ fontFamily: '"Baloo 2"', fontSize: 46 }}>Money basics</div>
        <div style={{ position: 'relative', height: 330, borderRadius: 36, background: '#ffe8a3', color: '#4a3500', padding: '34px 36px', marginTop: 14, overflow: 'hidden' }}>
          <svg viewBox="0 0 532 330" style={{ position: 'absolute', inset: 0 }}>
            <circle cx="430" cy={96 + move(frame, [0, 120, 240], [0, 14, 0])} r="46" fill="#ffc145" />
            <path d="M0 268Q130 196 270 256T532 220V330H0Z" fill="#9fdcb8" /><path d="M0 306Q170 250 330 296T532 276V330H0Z" fill="#5fb98a" />
          </svg>
          <div style={{ position: 'relative', fontSize: 28, fontWeight: 700 }}>Safe to spend today</div>
          <div style={{ position: 'relative', fontFamily: '"Baloo 2"', fontSize: 88, lineHeight: 1.05 }}>₹{safe.toLocaleString('en-IN')}</div>
        </div>
        <div style={{ fontFamily: '"Baloo 2"', fontSize: 34, margin: '30px 0 12px' }}>Recent activity</div>
        <div style={{ background: t.card, borderRadius: 32, padding: '8px 28px', border: `2px solid ${t.line}` }}>
          {rows.map(([name, sub, amount, color, d], i) => {
            const on = i ? 1 : added;
            return (
              <div key={name} style={{ height: 124 * on, opacity: on, overflow: 'hidden' }}>
                <div style={{ height: 124, display: 'flex', alignItems: 'center', gap: 22, borderBottom: `2px solid ${i < 3 ? t.line : 'transparent'}` }}>
                  <div style={{ width: 72, height: 72, borderRadius: 20, background: color, display: 'grid', placeItems: 'center' }}><Icon d={d} size={46} /></div>
                  <div style={{ flex: 1, lineHeight: 1.3 }}><div style={{ fontWeight: 700, fontSize: 31 }}>{name}</div><div style={{ color: t.soft, fontSize: 25 }}>{sub}</div></div>
                  <div style={{ fontWeight: 700, fontSize: 31 }}>−₹{amount}</div>
                </div>
              </div>
            );
          })}
        </div>
        <div style={{ position: 'absolute', left: 0, right: 0, bottom: 48, display: 'flex', justifyContent: 'center', gap: 14 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 28, padding: '10px 32px 10px 10px', borderRadius: 60, background: t.ink }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '14px 28px 14px 20px', borderRadius: 50, background: '#ffe8a3', color: '#4a3500', fontWeight: 700 }}><Icon d="M7 19 20 8l13 11v13H7z" color="#4a3500" />Home</div>
            <Icon d="M10 31V20M20 31V9M30 31V15" color="#b9b4cc" /><Icon d="M7 28l9-9 6 6 11-13" color="#b9b4cc" /><Icon d="M6 11h28v19H6zM6 18h28" color="#b9b4cc" />
          </div>
          <div style={{ width: 92, height: 92, flexShrink: 0, borderRadius: 46, background: t.accent, display: 'grid', placeItems: 'center', scale: String(move(frame, [54, 61, 68], [1, 0.86, 1])) }}><Icon d="M20 8v24M8 20h24" color={t.ink} size={50} /></div>
        </div>
      </div>
    </Screen>
  );
};
