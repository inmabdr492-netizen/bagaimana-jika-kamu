// Render satu potongan video: node render_chunk.mjs <nomor> <jumlah>
import path from 'path';
import {bundle} from '@remotion/bundler';
import {selectComposition, renderMedia} from '@remotion/renderer';

const [i, n, range] = process.argv.slice(2);
const serveUrl = await bundle({
  entryPoint: 'src/index.ts',
  webpackOverride: (c) => ({
    ...c,
    resolve: {...c.resolve, alias: {...(c.resolve?.alias ?? {}), '@story': path.resolve(process.cwd(), 'src/videos/paman')}},
  }),
});
const o = {chromiumOptions: {gl: process.env.GL || 'swangle'}, timeoutInMilliseconds: 240000};
if (process.env.CHROME) Object.assign(o, {browserExecutable: process.env.CHROME, chromeMode: 'chrome-for-testing'});
const composition = await selectComposition({serveUrl, id: 'Video1080', ...o});
const total = composition.durationInFrames;
const size = Math.ceil(total / +n);
const frameRange = range ? range.split('-').map(Number) : [size * +i, Math.min(total, size * (+i + 1)) - 1];
let last = -1;
await renderMedia({serveUrl, composition, codec: 'h264', crf: 16, imageFormat: 'jpeg', jpegQuality: 95, muted: true,
  frameRange, concurrency: 2, outputLocation: `out/part_${String(i).padStart(2, '0')}.mp4`, ...o,
  onProgress: ({renderedFrames}) => { if (renderedFrames % 20 === 0 && renderedFrames !== last) { last = renderedFrames; console.log(`potongan ${i}: ${renderedFrames} frame`); } }});
console.log('selesai', frameRange, 'dari total', total);
