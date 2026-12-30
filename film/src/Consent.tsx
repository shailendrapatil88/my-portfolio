import { AbsoluteFill, useCurrentFrame } from 'remotion';
import { base, c, move } from './theme';

const rows = ['Account details', 'Balances', 'Transactions'];

/** Approve access, see it on the dashboard, revoke it. */
export const Consent = () => {
  const frame = useCurrentFrame();
  const page = move(frame, [88, 108, 186, 206], [0, -600, -600, 0]);
  const revoked = move(frame, [150, 162], [0, 1]);
  const press = (at: number) => move(frame, [at - 6, at, at + 6], [1, 0.94, 1]);
  const button: React.CSSProperties = { height: 120, borderRadius: 60, display: 'grid', placeItems: 'center', fontSize: 40, fontWeight: 750 };
  return (
    <AbsoluteFill style={{ ...base, background: c.mint }}>
      <div style={{ position: 'absolute', inset: 0, width: 1200, translate: `${page}px 0px` }}>
        <div style={{ position: 'absolute', left: 0, width: 600, height: 1300, padding: '110px 40px' }}>
          <div style={{ fontSize: 68, fontWeight: 850, lineHeight: 1.02 }}>Share with a budgeting app?</div>
          <div style={{ marginTop: 60 }}>
            {rows.map((r, i) => {
              const on = frame > 195 ? 0 : move(frame, [18 + i * 14, 28 + i * 14], [0, 1]);
              return (
                <div key={r} style={{ height: 130, borderTop: `4px solid ${c.ink}`, display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: 38 }}>
                  {r}
                  <div style={{ width: 112, height: 64, borderRadius: 32, border: `5px solid ${c.ink}`, background: on > 0.5 ? c.ink : 'transparent', position: 'relative' }}>
                    <div style={{ position: 'absolute', top: 9, left: 9 + on * 48, width: 36, height: 36, borderRadius: 18, background: on > 0.5 ? c.lemon : c.ink }} />
                  </div>
                </div>
              );
            })}
          </div>
          <div style={{ ...button, position: 'absolute', left: 40, right: 40, bottom: 90, background: c.ink, color: c.paper, scale: String(press(80)) }}>Approve</div>
        </div>
        <div style={{ position: 'absolute', left: 600, width: 600, height: 1300, padding: '110px 40px', background: c.sky }}>
          <div style={{ fontSize: 68, fontWeight: 850, lineHeight: 1.02 }}>Who can see your accounts</div>
          <div style={{ marginTop: 60, borderRadius: 48, background: revoked > 0.5 ? c.coral : c.paper, padding: 40, height: 380, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
            <div style={{ fontSize: 46, fontWeight: 800 }}>Budgeting app</div>
            <svg viewBox="0 0 100 100" width={130} fill="none" stroke={c.ink} strokeWidth={10} strokeLinecap="round" strokeLinejoin="round">
              <path d={revoked > 0.5 ? 'M24 24 76 76M76 24 24 76' : 'M20 52 42 74 82 28'} pathLength={1} strokeDasharray={1} strokeDashoffset={revoked > 0.5 ? 0 : move(frame, [104, 122], [1, 0])} />
            </svg>
            <div style={{ fontSize: 36 }}>{revoked > 0.5 ? 'Access revoked' : 'Active for 90 days'}</div>
          </div>
          <div style={{ marginTop: 24, borderRadius: 48, border: `4px solid ${c.ink}`, padding: 40, fontSize: 36 }}>Accounting app<br />Expired</div>
          <div style={{ ...button, position: 'absolute', left: 40, right: 40, bottom: 90, border: `5px solid ${c.ink}`, scale: String(press(148)), opacity: 1 - revoked * 0.6 }}>Revoke access</div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
