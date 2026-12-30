import { loadFont } from '@remotion/fonts';
import type { CSSProperties, ReactNode } from 'react';
import { AbsoluteFill, Easing, interpolate, staticFile } from 'remotion';

loadFont({ family: 'Geist', url: staticFile('geist.woff2'), weight: '100 900' });

export type Theme = { bg: string; card: string; line: string; ink: string; soft: string; accent: string; up: string; down: string };
export const dark: Theme = { bg: '#171b23', card: '#202632', line: '#2c3442', ink: '#eef1f6', soft: '#a3aec0', accent: '#7fb0ff', up: '#5fd39b', down: '#ff8f85' };
export const light: Theme = { bg: '#ffffff', card: '#f1f4f9', line: '#dfe5ee', ink: '#121a28', soft: '#58657a', accent: '#1f5fd6', up: '#0a7a4b', down: '#b3261e' };

const settle = Easing.bezier(0.2, 0, 0, 1);

/** Move between values at the given frames, settling into each one. */
export const move = (frame: number, at: number[], to: number[], easing = settle) =>
  interpolate(frame, at, to, { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing });

/** Appear at one frame and leave at another, so every film loops cleanly. */
export const inOut = (frame: number, start: number, end: number, length = 14) =>
  move(frame, [start, start + length, end, end + length], [0, 1, 1, 0]);

export const Screen = ({ t, children }: { t: Theme; children: ReactNode }) => (
  <AbsoluteFill style={{ background: t.bg, color: t.ink, fontFamily: 'Geist', fontSize: 27, lineHeight: 1.35, fontWeight: 450, overflow: 'hidden' }}>
    <div style={{ position: 'absolute', top: 30, left: 44, right: 44, display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 24, fontWeight: 600 }}>
      9:41
      <svg width="74" height="24" viewBox="0 0 74 24" fill={t.ink}>
        <rect x="0" y="14" width="5" height="8" rx="1.5" /><rect x="8" y="9" width="5" height="13" rx="1.5" /><rect x="16" y="3" width="5" height="19" rx="1.5" />
        <rect x="35" y="4" width="33" height="17" rx="5" fill="none" stroke={t.ink} strokeWidth="2" /><rect x="38.500" y="7.500" width="20" height="10" rx="2" /><rect x="70" y="9" width="3" height="7" rx="1.500" />
      </svg>
    </div>
    {children}
  </AbsoluteFill>
);

export const line = (points: number[], w: number, h: number) =>
  points.map((p, i) => `${i ? 'L' : 'M'}${((i / (points.length - 1)) * w).toFixed(1)} ${(h - p * h).toFixed(1)}`).join('');

export const Spark = ({ t, points, down, w = 120, h = 44 }: { t: Theme; points: number[]; down?: boolean; w?: number; h?: number }) => (
  <svg width={w} height={h} style={{ overflow: 'visible' }}>
    <path d={line(points, w, h)} fill="none" stroke={down ? t.down : t.up} strokeWidth="3.500" strokeLinejoin="round" strokeLinecap="round" />
  </svg>
);

export const card = (t: Theme): CSSProperties => ({ background: t.card, borderRadius: 28, padding: 28 });
