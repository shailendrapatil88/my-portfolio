import { loadFont } from '@remotion/fonts';
import type { CSSProperties } from 'react';
import { staticFile, useCurrentFrame } from 'remotion';
import { move, Screen, type Theme } from './theme';

loadFont({ family: 'Space Grotesk', url: staticFile('SpaceGrotesk-SemiBold.ttf') });
loadFont({ family: 'Inter', url: staticFile('Inter-Medium.ttf') });

const t: Theme = { bg: '#0d1118', card: '#161b24', line: '#26303d', ink: '#eef1f8', soft: '#9aa5b6', accent: '#c5f23a', up: '#c5f23a', down: '#ff8fa3' };
const face: CSSProperties = { position: 'absolute', inset: 0, borderRadius: 40, border: `2px solid ${t.line}`, background: t.card, padding: '44px 40px', backfaceVisibility: 'hidden' };
const big: CSSProperties = { fontFamily: 'Space Grotesk', fontSize: 50, lineHeight: 1.22, marginTop: 26, letterSpacing: '-0.01em' };

const Question = ({ text }: { text: string }) => (
  <>
    <div style={{ color: t.soft }}>Question</div>
    <div style={big}>{text}</div>
    <div style={{ position: 'absolute', bottom: 40, color: t.soft }}>Tap the card to see the answer</div>
  </>
);

/** A flashcard is read, flipped and marked, then the next one slides in. */
export const Deck = () => {
  const frame = useCurrentFrame();
  const flip = move(frame, [56, 78], [0, 180]);
  const next = move(frame, [156, 176, 222, 240], [0, 1, 1, 2]);
  const card = (at: number): CSSProperties => ({ position: 'absolute', inset: 0, translate: `${(at - next) * 640}px 0px`, rotate: `${(at - next) * 5}deg` });
  return (
    <Screen t={t}>
      <div style={{ fontFamily: 'Inter', position: 'absolute', inset: '110px 40px 60px' }}>
        <div style={{ fontFamily: 'Space Grotesk', fontSize: 44 }}>Flashcards</div>
        <div style={{ color: t.soft, marginTop: 6 }}>Kotlin and Flutter</div>
        <div style={{ height: 12, borderRadius: 6, background: t.line, marginTop: 30 }}>
          <div style={{ height: 12, borderRadius: 6, background: t.accent, width: `${35 + move(frame, [150, 172, 222, 240], [0, 9, 9, 0])}%` }} />
        </div>
        <div style={{ position: 'absolute', left: 0, right: 0, top: 176, height: 690, perspective: 1800 }}>
          <div style={{ ...face, inset: '60px 50px -46px', background: '#10151d' }} />
          <div style={{ ...face, inset: '40px 26px -24px', background: '#131821' }} />
          {[0, 1, 2].map((at) => (
            <div key={at} style={card(at)}>
              {at === 0 ? (
                <div style={{ position: 'absolute', inset: 0, transformStyle: 'preserve-3d', transform: `rotateY(${flip}deg)` }}>
                  <div style={face}><Question text="What is the difference between StateFlow and SharedFlow?" /></div>
                  <div style={{ ...face, transform: 'rotateY(180deg)', borderColor: t.accent }}>
                    <div style={{ color: t.accent }}>Answer</div>
                    <div style={{ ...big, fontSize: 42 }}>StateFlow always holds one current value.</div>
                    <div style={{ ...big, fontSize: 42 }}>SharedFlow sends events to every collector and holds no current value.</div>
                  </div>
                </div>
              ) : (
                <div style={face}><Question text={at === 1 ? 'Why does Flutter keep three trees?' : 'What is the difference between StateFlow and SharedFlow?'} /></div>
              )}
            </div>
          ))}
        </div>
        <div style={{ position: 'absolute', left: 0, right: 0, bottom: 0, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 18, fontSize: 30, textAlign: 'center', opacity: move(frame, [72, 86, 156, 166], [0, 1, 1, 0]) }}>
          <div style={{ padding: '28px 0', borderRadius: 26, border: `2px solid ${t.line}` }}>Again</div>
          <div style={{ padding: '28px 0', borderRadius: 26, background: t.ink, color: t.bg, scale: String(move(frame, [140, 147, 154], [1, 0.94, 1])) }}>Got it</div>
        </div>
      </div>
    </Screen>
  );
};
