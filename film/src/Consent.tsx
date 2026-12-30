import type { CSSProperties } from 'react';
import { useCurrentFrame } from 'remotion';
import { card, light as t, move, Screen } from './theme';

const rows = [['Account details', 'Name and account number'], ['Balances', 'Current and available'], ['Transactions', 'Last 12 months']];

/** Approve access, see it on the dashboard, then revoke it. */
export const Consent = () => {
  const frame = useCurrentFrame();
  const page = move(frame, [96, 116, 216, 236], [0, -600, -600, 0]);
  const revoked = frame > 176;
  const press = (at: number) => String(move(frame, [at - 7, at, at + 7], [1, 0.96, 1]));
  const button: CSSProperties = { position: 'absolute', left: 40, right: 40, bottom: 70, height: 104, borderRadius: 24, display: 'grid', placeItems: 'center', fontSize: 32, fontWeight: 600 };
  const h: CSSProperties = { fontSize: 50, fontWeight: 600, letterSpacing: '-0.03em', lineHeight: 1.12 };
  return (
    <Screen t={t}>
      <div style={{ position: 'absolute', top: 0, left: 0, width: 1200, height: 1300, translate: `${page}px 0px` }}>
        <div style={{ position: 'absolute', left: 0, width: 600, height: 1300, padding: '120px 40px' }}>
          <div style={h}>Share your account with a budgeting app</div>
          <div style={{ color: t.soft, marginTop: 18 }}>You can stop sharing at any time.</div>
          <div style={{ ...card(t), marginTop: 44, padding: '6px 28px' }}>
            {rows.map(([a, b], i) => {
              const on = frame > 238 ? 0 : move(frame, [20 + i * 16, 30 + i * 16], [0, 1]);
              return (
                <div key={a} style={{ height: 136, borderTop: i ? `2px solid ${t.line}` : 'none', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <div><div style={{ fontSize: 31, fontWeight: 600 }}>{a}</div><div style={{ color: t.soft, fontSize: 25 }}>{b}</div></div>
                  <div style={{ width: 88, height: 52, borderRadius: 26, background: on > 0.5 ? t.accent : '#aeb9c9', position: 'relative' }}>
                    <div style={{ position: 'absolute', top: 6, left: 6 + on * 36, width: 40, height: 40, borderRadius: 20, background: '#fff' }} />
                  </div>
                </div>
              );
            })}
          </div>
          <div style={{ ...button, background: t.accent, color: '#fff', scale: press(88) }}>Approve access</div>
        </div>
        <div style={{ position: 'absolute', left: 600, width: 600, height: 1300, padding: '120px 40px' }}>
          <div style={h}>Who can see your accounts</div>
          <div style={{ ...card(t), marginTop: 44 }}>
            <div style={{ display: 'flex', gap: 22, alignItems: 'center' }}>
              <svg width="76" height="76" viewBox="0 0 76 76"><rect width="76" height="76" rx="20" fill={revoked ? t.down : t.up} /><path d={revoked ? 'M26 26 50 50M50 26 26 50' : 'M22 39 34 51 55 27'} fill="none" stroke="#fff" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={1} strokeDashoffset={revoked ? move(frame, [176, 188], [1, 0]) : move(frame, [112, 130], [1, 0])} /></svg>
              <div><div style={{ fontSize: 33, fontWeight: 600 }}>Budgeting app</div><div style={{ color: revoked ? t.down : t.up, fontWeight: 600 }}>{revoked ? 'Access revoked' : 'Active for 90 days'}</div></div>
            </div>
            {rows.map(([a]) => <div key={a} style={{ borderTop: `2px solid ${t.line}`, marginTop: 20, paddingTop: 20, color: t.soft, textDecoration: revoked ? 'line-through' : 'none' }}>{a}</div>)}
          </div>
          <div style={{ ...card(t), marginTop: 20, display: 'flex', justifyContent: 'space-between' }}><b style={{ fontWeight: 600 }}>Accounting app</b><span style={{ color: t.soft }}>Expired</span></div>
          <div style={{ ...button, border: `3px solid ${t.down}`, color: t.down, scale: press(172), opacity: revoked ? 0.4 : 1 }}>Revoke access</div>
        </div>
      </div>
    </Screen>
  );
};
