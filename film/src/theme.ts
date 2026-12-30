import { loadFont } from '@remotion/fonts';
import { Easing, interpolate, staticFile } from 'remotion';

loadFont({ family: 'Roboto Flex', url: staticFile('roboto-flex.woff2'), weight: '100 1000', stretch: '25% 151%' });

/** The site's palette. Keep in step with src/styles/global.css. */
export const c = {
  ink: '#2b0b33',
  pink: '#ff9ecb',
  sky: '#86d0ff',
  lemon: '#ffe14d',
  mint: '#93e6b4',
  coral: '#ff7657',
  paper: '#fff6fb',
};

export const base: React.CSSProperties = {
  fontFamily: 'Roboto Flex',
  color: c.ink,
  fontWeight: 600,
  overflow: 'hidden',
};

/** Move between values at the given frames, settling into each one. */
export const move = (frame: number, at: number[], to: number[], ease = Easing.bezier(0.3, 0, 0, 1)) =>
  interpolate(frame, at, to, { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: ease });
