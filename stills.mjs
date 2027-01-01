import path from 'path'; import fs from 'fs';
import {bundle} from '@remotion/bundler';
import {selectComposition, renderStill} from '@remotion/renderer';
// node stills.mjs [detik,detik,...]  (default: 20 frame semua adegan)
const times = (process.argv[2] ? process.argv[2].split(',').map(Number)
  : [2,8.5,12,20.5,28,36,44,54,56.5,66,78,87,92,100,105,111,115,119,125,130]);
fs.mkdirSync('out/stills',{recursive:true});
const serveUrl = await bundle({entryPoint:'src/index.ts', webpackOverride:(c)=>({...c,resolve:{...c.resolve,alias:{...(c.resolve?.alias??{}),'@story':path.resolve(process.cwd(),'src/videos/paman')}}})});
const o={chromiumOptions:{gl:process.env.GL||'swangle'},timeoutInMilliseconds:240000};
if (process.env.CHROME) Object.assign(o,{browserExecutable:process.env.CHROME,chromeMode:'chrome-for-testing'});
const composition=await selectComposition({serveUrl,id:'Video1080',...o});
console.log('komposisi',composition.width,composition.height,composition.fps,composition.durationInFrames);
for (const s of times) {
  await renderStill({serveUrl,composition,frame:Math.round(s*90),output:`out/stills/s${s}.png`,imageFormat:'png',...o});
  console.log('still',s);
}
