import { AbsoluteFill, Img, staticFile, useCurrentFrame } from 'remotion';
import { dark as t, inOut, move, Screen } from './theme';

const notes = [
  { title: 'Moneycontrol', text: 'Leading 10 mobile engineers', icon: 'M8 30V18M20 30V10M32 30V22' },
  { title: 'Open banking', text: 'Live in 3 UK bank apps', icon: 'M7 17 20 9l13 8zM11 21v9M20 21v9M29 21v9M7 33h26' },
  { title: 'Nearly 14 years', text: 'Android and Flutter apps', icon: 'M13 6h14a3 3 0 0 1 3 3v22a3 3 0 0 1-3 3H13a3 3 0 0 1-3-3V9a3 3 0 0 1 3-3ZM17 29h6' },
];

/** A lock screen with the portrait as wallpaper and three career notifications. */
export const Profile = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill>
      <AbsoluteFill>
        <Img src={staticFile('portrait.jpg')} style={{ width: '100%', height: '100%', objectFit: 'cover', scale: String(move(frame, [0, 120, 240], [1, 1.05, 1])) }} />
        <AbsoluteFill style={{ background: 'linear-gradient(#10131999, #10131900 14%, #10131900 52%, #101319e6 88%)' }} />
      </AbsoluteFill>
      <Screen t={{ ...t, bg: 'transparent' }}>
      <div style={{ position: 'absolute', left: 28, right: 28, bottom: 56, display: 'grid', gap: 14 }}>
        {notes.map((n, i) => {
          const on = inOut(frame, 14 + i * 26, 214 + i * 4, 18);
          return (
            <div key={n.title} style={{ display: 'flex', gap: 22, alignItems: 'center', padding: '22px 24px', borderRadius: 30, background: '#171b23f0', opacity: on, translate: `0px ${(1 - on) * 60}px` }}>
              <svg width="68" height="68" viewBox="-14 -14 68 68"><rect x="-14" y="-14" width="68" height="68" rx="20" fill="#7fb0ff" /><path d={n.icon} fill="none" stroke="#101319" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" /></svg>
              <div><div style={{ fontSize: 31, fontWeight: 600 }}>{n.title}</div><div style={{ color: '#c3ccda', fontSize: 27 }}>{n.text}</div></div>
            </div>
          );
        })}
      </div>
      </Screen>
    </AbsoluteFill>
  );
};
