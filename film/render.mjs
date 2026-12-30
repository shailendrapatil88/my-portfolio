// Renders every phone-screen film, and a poster frame for each, into the site's public folder.
// Name films to render only those: npm run render -- consent lab
import { bundle } from '@remotion/bundler';
import { getCompositions, renderMedia, renderStill } from '@remotion/renderer';
import { mkdir } from 'node:fs/promises';
import path from 'node:path';

const out = path.resolve('../public/film');
const only = process.argv.slice(2);
const browserExecutable = process.env.REMOTION_BROWSER;
const posterAt = { portfolio: 150, modules: 160, 'server-driven': 0, consent: 74, lab: 120, profile: 120, deck: 30, money: 140 };

await mkdir(out, { recursive: true });
const serveUrl = await bundle({ entryPoint: path.resolve('src/index.tsx') });
const films = await getCompositions(serveUrl, { browserExecutable });
for (const composition of films) {
  if (only.length && !only.includes(composition.id)) continue;
  const shared = { composition, serveUrl, browserExecutable };
  await renderMedia({ ...shared, codec: 'h264', crf: 23, muted: true, outputLocation: `${out}/${composition.id}.mp4` });
  // A lighter copy for the 3D phone on touch devices, which redraw it from the video.
  await renderMedia({ ...shared, codec: 'h264', crf: 24, muted: true, scale: 0.72, outputLocation: `${out}/small/${composition.id}.mp4` });
  await renderStill({ ...shared, frame: posterAt[composition.id], imageFormat: 'jpeg', jpegQuality: 82, output: `${out}/${composition.id}.jpg` });
  console.log('rendered', composition.id);
}
