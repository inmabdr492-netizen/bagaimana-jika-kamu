// SET - toko jam Paman Arthur.
// Built in the kit style: flat toon solids, ink outlines from the post pass, painted canvas signs (Bahasa Indonesia).
import React, {useMemo} from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {lookToon} from '../../engine/look/look';
import type {Stage} from './stage';
export const AUDIO: {voice: string | null; bed: string | null} = {voice: 'paman/voice.mp3', bed: null};
export const useSetData = () => null;
type P = {d: null; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};

const M = (c: string) => lookToon({color: c});
const MATS: Record<string, THREE.Material> = {};
const mat = (c: string) => (MATS[c] ??= M(c));
type V3 = [number, number, number];
const B: React.FC<{p: V3; s: V3; c: string; r?: V3; tex?: string; tr?: [number, number]; noCast?: boolean}> = ({p, s, c, r, tex, tr, noCast}) => (
  <mesh position={p} rotation={r} castShadow={!noCast} receiveShadow><boxGeometry args={s} /><primitive object={tex ? texMat(tex, tr?.[0] ?? 2, tr?.[1] ?? 2, c) : mat(c)} attach="material" /></mesh>);
const Cyl: React.FC<{p: V3; r1: number; r2: number; h: number; c: string; rot?: V3; seg?: number; tex?: string; tr?: [number, number]}> = ({p, r1, r2, h, c, rot, seg = 20, tex, tr}) => (
  <mesh position={p} rotation={rot} castShadow receiveShadow><cylinderGeometry args={[r1, r2, h, seg]} /><primitive object={tex ? texMat(tex, tr?.[0] ?? 1, tr?.[1] ?? 1, c) : mat(c)} attach="material" /></mesh>);
const Sph: React.FC<{p: V3; s: V3; c: string; tex?: string}> = ({p, s, c, tex}) => (
  <mesh position={p} scale={s}><sphereGeometry args={[1, 20, 14]} /><primitive object={tex ? texMat(tex, 2, 1, c) : mat(c)} attach="material" /></mesh>);
const Cone: React.FC<{p: V3; r: number; h: number; c: string; rot?: V3}> = ({p, r, h, c, rot}) => (
  <mesh position={p} rotation={rot} castShadow><coneGeometry args={[r, h, 20]} /><primitive object={mat(c)} attach="material" /></mesh>);


// ---- HD procedural textures (canvas, cached) ----
const TEXC = new Map<string, THREE.CanvasTexture>();
function makeTex(key: string, draw: (g: CanvasRenderingContext2D, w: number, h: number, rnd: () => number) => void, rx = 1, ry = 1) {
  const k = key + rx + 'x' + ry; let t = TEXC.get(k); if (t) return t;
  const c = document.createElement('canvas'); c.width = c.height = 512;
  const g = c.getContext('2d')!; let seed = key.length * 7919 + 13;
  const rnd = () => ((seed = (seed * 16807 + 11) % 2147483647) / 2147483647);
  draw(g, 512, 512, rnd);
  t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rx, ry); TEXC.set(k, t); return t;
}
const speck = (g: CanvasRenderingContext2D, w: number, h: number, n: number, cols: string[], rnd: () => number, r = 3) => {
  for (let i = 0; i < n; i++) { g.fillStyle = cols[Math.floor(rnd() * cols.length)]; g.globalAlpha = 0.25 + rnd() * 0.55;
    g.beginPath(); g.ellipse(rnd() * w, rnd() * h, r * (0.4 + rnd()), r * (0.3 + rnd() * 0.7), rnd() * 3, 0, 7); g.fill(); } g.globalAlpha = 1; };
const TEXDRAW: Record<string, (g: CanvasRenderingContext2D, w: number, h: number, rnd: () => number) => void> = {
  dirt: (g, w, h, rnd) => { g.fillStyle = '#bd9a6c'; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 70; i++) { g.fillStyle = rnd() < 0.5 ? 'rgba(140,100,60,.18)' : 'rgba(235,205,160,.16)';
      g.beginPath(); g.ellipse(rnd() * w, rnd() * h, 30 + rnd() * 80, 14 + rnd() * 34, rnd() * 3, 0, 7); g.fill(); }
    speck(g, w, h, 2600, ['#8a6238', '#d8b47e', '#6e4c2a', '#e8d0a2'], rnd, 2.6);
    speck(g, w, h, 260, ['#a89a86', '#c4b8a4', '#8a7c68'], rnd, 5);
    g.strokeStyle = 'rgba(90,60,34,.5)'; g.lineWidth = 2;
    for (let i = 0; i < 26; i++) { let x = rnd() * w, y = rnd() * h; g.beginPath(); g.moveTo(x, y);
      for (let j = 0; j < 5; j++) { x += (rnd() - 0.5) * 70; y += (rnd() - 0.5) * 46; g.lineTo(x, y); } g.stroke(); } },
  grass: (g, w, h, rnd) => { g.fillStyle = '#66854e'; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 50; i++) { g.fillStyle = rnd() < 0.5 ? 'rgba(60,120,48,.25)' : 'rgba(140,200,100,.2)';
      g.beginPath(); g.ellipse(rnd() * w, rnd() * h, 40 + rnd() * 80, 20 + rnd() * 40, rnd() * 3, 0, 7); g.fill(); }
    for (let i = 0; i < 5200; i++) { const x = rnd() * w, y = rnd() * h;
      g.strokeStyle = ['#3f7c34', '#6cb45a', '#8ac86e', '#4c8c40'][Math.floor(rnd() * 4)]; g.lineWidth = 2;
      g.beginPath(); g.moveTo(x, y); g.lineTo(x + (rnd() - 0.5) * 8, y - 7 - rnd() * 13); g.stroke(); } },
  wood: (g, w, h, rnd) => { g.fillStyle = '#9a6c3c'; g.fillRect(0, 0, w, h);
    for (let y = 0; y < h; y += 86) { g.fillStyle = `rgba(${120 + rnd() * 50},${78 + rnd() * 30},${38 + rnd() * 18},.55)`; g.fillRect(0, y, w, 84);
      g.fillStyle = 'rgba(60,38,20,.8)'; g.fillRect(0, y + 82, w, 4); }
    for (let i = 0; i < 240; i++) { const y = rnd() * h; g.strokeStyle = `rgba(70,44,22,${0.15 + rnd() * 0.3})`; g.lineWidth = 1 + rnd() * 2;
      g.beginPath(); g.moveTo(0, y); for (let x = 0; x <= w; x += 64) g.lineTo(x, y + Math.sin(x / 70 + i) * 4); g.stroke(); }
    for (let i = 0; i < 14; i++) { const x = rnd() * w, y = rnd() * h;
      g.strokeStyle = 'rgba(60,38,20,.65)'; for (let r = 3; r < 15; r += 4) { g.beginPath(); g.ellipse(x, y, r * 1.6, r, 0, 0, 7); g.stroke(); } } },
  genteng: (g, w, h, rnd) => { g.fillStyle = '#a84a28'; g.fillRect(0, 0, w, h);
    const tw = 64, th = 64;
    for (let row = 0; row < h / th + 1; row++) for (let col = -1; col < w / tw + 1; col++) {
      const x = col * tw + (row % 2) * tw / 2, y = row * th;
      const gr = g.createLinearGradient(x, y, x + tw, y);
      gr.addColorStop(0, '#7e3418'); gr.addColorStop(0.35, '#c25c30'); gr.addColorStop(0.55, '#d87040'); gr.addColorStop(1, '#6e2c14');
      g.fillStyle = gr; g.beginPath(); g.moveTo(x + 3, y); g.lineTo(x + tw - 3, y); g.lineTo(x + tw - 7, y + th); g.quadraticCurveTo(x + tw / 2, y + th + 13, x + 7, y + th); g.closePath(); g.fill();
      g.strokeStyle = 'rgba(50,20,10,.55)'; g.lineWidth = 2.5; g.stroke(); }
    speck(g, w, h, 700, ['#5e2812', '#e89060'], rnd, 2.2); },
  seng: (g, w, h, rnd) => { for (let x = 0; x < w; x += 42) { const gr = g.createLinearGradient(x, 0, x + 42, 0);
      gr.addColorStop(0, '#7e8a92'); gr.addColorStop(0.4, '#c4ccd2'); gr.addColorStop(0.6, '#aeb8be'); gr.addColorStop(1, '#6a767e');
      g.fillStyle = gr; g.fillRect(x, 0, 42, h); }
    speck(g, w, h, 500, ['#8a5a38', '#6e4a2e', '#d8dee2'], rnd, 3);
    for (let i = 0; i < 30; i++) { g.fillStyle = 'rgba(140,84,44,.35)'; g.fillRect(rnd() * w, rnd() * h, 3 + rnd() * 6, 24 + rnd() * 80); } },
  bamboo: (g, w, h, rnd) => { const gr = g.createLinearGradient(0, 0, w, 0);
    gr.addColorStop(0, '#6a9a42'); gr.addColorStop(0.35, '#a8cc72'); gr.addColorStop(0.6, '#8ab85a'); gr.addColorStop(1, '#5a8838');
    g.fillStyle = gr; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 130; i++) { const x = rnd() * w; g.strokeStyle = `rgba(70,110,44,${0.12 + rnd() * 0.25})`; g.lineWidth = 1.5;
      g.beginPath(); g.moveTo(x, 0); g.lineTo(x + (rnd() - 0.5) * 10, h); g.stroke(); }
    for (const y of [42, 170, 298, 426]) { g.fillStyle = '#4c742e'; g.fillRect(0, y, w, 13); g.fillStyle = '#c4e09a'; g.fillRect(0, y + 13, w, 6); } },
  plaster: (g, w, h, rnd) => { g.fillStyle = '#f4ead2'; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 60; i++) { g.fillStyle = rnd() < 0.5 ? 'rgba(180,150,105,.14)' : 'rgba(255,252,240,.2)';
      g.beginPath(); g.ellipse(rnd() * w, rnd() * h, 26 + rnd() * 70, 16 + rnd() * 44, rnd() * 3, 0, 7); g.fill(); }
    speck(g, w, h, 1500, ['#cbb894', '#e2d2ae', '#b49a72'], rnd, 1.8);
    g.strokeStyle = 'rgba(120,95,65,.35)'; g.lineWidth = 1.4;
    for (let i = 0; i < 16; i++) { let x = rnd() * w, y = rnd() * h; g.beginPath(); g.moveTo(x, y);
      for (let j = 0; j < 4; j++) { x += (rnd() - 0.5) * 44; y += rnd() * 30; g.lineTo(x, y); } g.stroke(); }
    const gr = g.createLinearGradient(0, h * 0.82, 0, h); gr.addColorStop(0, 'rgba(110,90,60,0)'); gr.addColorStop(1, 'rgba(110,90,60,.4)');
    g.fillStyle = gr; g.fillRect(0, h * 0.82, w, h * 0.18); },
  leaf: (g, w, h, rnd) => { g.fillStyle = '#557d42'; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 46; i++) { const x = rnd() * w, y = rnd() * h, a = rnd() * Math.PI;
      g.save(); g.translate(x, y); g.rotate(a); g.fillStyle = ['#3c7c34', '#5ca84c', '#6cbc5a', '#478c3c'][Math.floor(rnd() * 4)];
      g.beginPath(); g.ellipse(0, 0, 52 + rnd() * 40, 13 + rnd() * 8, 0, 0, 7); g.fill();
      g.strokeStyle = 'rgba(30,70,28,.6)'; g.lineWidth = 2; g.beginPath(); g.moveTo(-70, 0); g.lineTo(70, 0); g.stroke(); g.restore(); }
    speck(g, w, h, 500, ['#2e6428', '#7cc46a'], rnd, 2.4); },
  anyaman: (g, w, h, rnd) => { g.fillStyle = '#b89868'; g.fillRect(0, 0, w, h);
    const cw = 64, ch = 42;
    for (let row = 0; row < h / ch; row++) for (let col = 0; col < w / cw; col++) {
      const x = col * cw, y = row * ch, over = (row + col) % 2 === 0;
      const gr = over ? g.createLinearGradient(x, y, x, y + ch) : g.createLinearGradient(x, y, x + cw, y);
      gr.addColorStop(0, '#8a6c42'); gr.addColorStop(0.45, '#d4b47e'); gr.addColorStop(1, '#7a5c36');
      g.fillStyle = gr; g.fillRect(x + 1.5, y + 1.5, cw - 3, ch - 3);
      g.strokeStyle = 'rgba(80,58,32,.35)'; g.lineWidth = 1.4;
      for (let i = 1; i < 5; i++) { g.beginPath();
        if (over) { g.moveTo(x + 3, y + i * ch / 5); g.lineTo(x + cw - 3, y + i * ch / 5); }
        else { g.moveTo(x + i * cw / 5, y + 3); g.lineTo(x + i * cw / 5, y + ch - 3); } g.stroke(); } }
    speck(g, w, h, 900, ['#6e5230', '#e2c892'], rnd, 1.8); },
  karung: (g, w, h, rnd) => { g.fillStyle = '#bfae8e'; g.fillRect(0, 0, w, h);
    for (let x = 0; x < w; x += 7) { g.fillStyle = x % 14 ? 'rgba(120,100,70,.4)' : 'rgba(230,218,190,.45)'; g.fillRect(x, 0, 3.5, h); }
    for (let y = 0; y < h; y += 7) { g.fillStyle = y % 14 ? 'rgba(110,92,64,.34)' : 'rgba(235,224,198,.4)'; g.fillRect(0, y, w, 3.5); }
    speck(g, w, h, 1200, ['#8a764f', '#e8dcbc'], rnd, 1.7); },
  bark: (g, w, h, rnd) => { g.fillStyle = '#6e4c2e'; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 90; i++) { const x = rnd() * w, wd = 8 + rnd() * 26;
      const gr = g.createLinearGradient(x, 0, x + wd, 0);
      gr.addColorStop(0, 'rgba(40,26,14,.85)'); gr.addColorStop(0.5, 'rgba(150,108,68,.9)'); gr.addColorStop(1, 'rgba(40,26,14,.85)');
      g.fillStyle = gr; g.fillRect(x, 0, wd, h); }
    for (let i = 0; i < 160; i++) { const x = rnd() * w; g.strokeStyle = `rgba(30,20,10,${0.3 + rnd() * 0.4})`; g.lineWidth = 2 + rnd() * 3;
      g.beginPath(); g.moveTo(x, 0); for (let y = 0; y <= h; y += 64) g.lineTo(x + Math.sin(y / 60 + i) * 9, y); g.stroke(); }
    speck(g, w, h, 700, ['#4a6a38', '#8aa86a'], rnd, 3.2); },
  stone: (g, w, h, rnd) => { g.fillStyle = '#a89c8c'; g.fillRect(0, 0, w, h);
    speck(g, w, h, 3200, ['#8a7e6e', '#c0b4a2', '#6e6254', '#d4c8b4'], rnd, 2.6);
    for (let i = 0; i < 40; i++) { g.strokeStyle = 'rgba(80,70,58,.4)'; g.lineWidth = 1.6;
      g.beginPath(); g.ellipse(rnd() * w, rnd() * h, 18 + rnd() * 44, 12 + rnd() * 28, rnd() * 3, 0, 7); g.stroke(); } speck(g, w, h, 900, ['#5a7c42', '#759c52', '#425e30'], rnd, 4.5); },
};
const texMat = (key: string, rx = 1, ry = 1, tint = '#ffffff') => {
  const m = lookToon({color: tint, map: makeTex(key, TEXDRAW[key], rx, ry)}) as THREE.MeshToonMaterial;
  m.bumpMap = makeTex(key, TEXDRAW[key], rx, ry); m.bumpScale = 0.15; return m; };

const signTex = (lines: string[], bg: string, fg: string) => {
  const c = document.createElement('canvas'); c.width = 1024; c.height = 320;
  const g = c.getContext('2d')!; g.fillStyle = bg; g.fillRect(0, 0, 1024, 320);
  g.lineWidth = 14; g.strokeStyle = fg; g.strokeRect(16, 16, 992, 288);
  g.fillStyle = fg; g.textAlign = 'center'; g.textBaseline = 'middle';
  lines.forEach((l, i) => { let s = lines.length > 1 ? 118 : 150; g.font = `900 ${s}px "Archivo Black", Impact, sans-serif`;
    while (g.measureText(l).width > 920 && s > 30) { s -= 6; g.font = `900 ${s}px "Archivo Black", Impact, sans-serif`; }
    g.fillText(l, 512, 320 * (i + 0.5) / lines.length + 6); });
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
};
const Sign: React.FC<{p: V3; s: [number, number]; lines: string[]; bg: string; fg: string; ry?: number}> = ({p, s, lines, bg, fg, ry = 0}) => {
  const t = useMemo(() => signTex(lines, bg, fg), []);
  return <mesh position={p} rotation={[0, ry, 0]}><planeGeometry args={s} /><meshBasicMaterial map={t} toneMapped={false} /></mesh>;
};

// ---- tekstur tambahan toko jam ----
TEXDRAW.rust = (g,w,h,rnd)=>{ g.fillStyle='#5a4636'; g.fillRect(0,0,w,h);
  for(let i=0;i<90;i++){g.fillStyle=`rgba(${120+rnd()*70},${60+rnd()*40},${28+rnd()*24},.5)`;g.beginPath();g.ellipse(rnd()*w,rnd()*h,18+rnd()*70,10+rnd()*40,rnd()*3,0,7);g.fill();}
  speck(g,w,h,3200,['#3a2c20','#a85a2c','#c47a3c','#6e5238','#2e241a'],rnd,2.8);
  for(let i=0;i<36;i++){g.fillStyle='rgba(150,80,40,.4)';g.fillRect(rnd()*w,rnd()*h,3+rnd()*7,30+rnd()*110);} };
TEXDRAW.brass = (g,w,h,rnd)=>{ const gr=g.createLinearGradient(0,0,w,h);gr.addColorStop(0,'#8a6224');gr.addColorStop(.4,'#e8c060');gr.addColorStop(.6,'#c49a3c');gr.addColorStop(1,'#7a551e');g.fillStyle=gr;g.fillRect(0,0,w,h);
  speck(g,w,h,900,['#6e4c1a','#f4dc96','#a87e30'],rnd,2);
  for(let i=0;i<70;i++){g.strokeStyle=`rgba(110,76,26,${.15+rnd()*.3})`;g.lineWidth=1.4;g.beginPath();g.moveTo(rnd()*w,rnd()*h);g.lineTo(rnd()*w,rnd()*h);g.stroke();} };
TEXDRAW.fabric = (g,w,h,rnd)=>{ g.fillStyle='#e8e0cc';g.fillRect(0,0,w,h);
  for(let x=0;x<w;x+=6){g.fillStyle=x%12?'rgba(170,155,125,.35)':'rgba(255,250,238,.5)';g.fillRect(x,0,3,h);}
  for(let y=0;y<h;y+=6){g.fillStyle=y%12?'rgba(165,148,118,.3)':'rgba(255,252,242,.42)';g.fillRect(0,y,w,3);}
  speck(g,w,h,700,['#c4b294','#f6efdc'],rnd,1.6); };
TEXDRAW.wallpaper = (g,w,h,rnd)=>{ const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#7a5a44');gr.addColorStop(.6,'#96745a');gr.addColorStop(1,'#5e4434');g.fillStyle=gr;g.fillRect(0,0,w,h);
  for(let x=0;x<w;x+=64){g.fillStyle='rgba(240,214,170,.16)';g.fillRect(x,0,26,h);}
  for(let i=0;i<160;i++){const x=rnd()*w,y=rnd()*h;g.strokeStyle='rgba(240,214,170,.28)';g.lineWidth=2;g.beginPath();g.arc(x,y,7+rnd()*9,0,7);g.stroke();}
  speck(g,w,h,1600,['#4e3828','#b08a68','#d8b88e'],rnd,1.8); };

const cl=(x:number,a=0,b=1)=>Math.min(b,Math.max(a,x));
const ss=(t:number,a:number,b:number)=>{const u=cl((t-a)/(b-a));return u*u*(3-2*u);};

// jam dinding / beker: muka bulat, jarum berputar (beku setelah sentuh kompas)
const Clock: React.FC<{p:V3;r:number;t:number;face?:string;rim?:string;speed?:number;hour?:number}> = ({p,r,t,face='#f6ecd4',rim='#6a4a2a',speed=1,hour})=>{
  const ft=Math.min(t,122.5);
  const minA = hour!==undefined ? -(hour%1)*Math.PI*2 : -ft*0.5*speed;
  const hrA = hour!==undefined ? -((hour/12)%1)*Math.PI*2 : -ft*0.04*speed - 2.2;
  return (<group position={p}>
    <Cyl p={[0,0,0]} r1={r} r2={r} h={0.07} c={rim} rot={[Math.PI/2,0,0]} seg={28} tex="wood" tr={[1,1]} />
    <Cyl p={[0,0,0.045]} r1={r*0.86} r2={r*0.86} h={0.03} c={face} rot={[Math.PI/2,0,0]} seg={28} />
    {Array.from({length:12},(_,i)=>{const a=i/12*Math.PI*2;return <B key={i} p={[Math.sin(a)*r*0.72,Math.cos(a)*r*0.72,0.078]} s={[r*0.07,r*(i%3?0.12:0.2),0.02]} c="#3a2c1e" r={[0,0,-a]} />;})}
    <group position={[0,0,0.085]} rotation={[0,0,hrA]}><B p={[0,r*0.3,0]} s={[r*0.1,r*0.62,0.02]} c="#2a1e14" /></group>
    <group position={[0,0,0.095]} rotation={[0,0,minA]}><B p={[0,r*0.42,0]} s={[r*0.07,r*0.86,0.02]} c="#2a1e14" /></group>
    <group position={[0,0,0.105]} rotation={[0,0,-ft*2.4*speed]}><B p={[0,r*0.45,0]} s={[r*0.03,r*0.92,0.015]} c="#c8432a" /></group>
    <Sph p={[0,0,0.11]} s={[r*0.1,r*0.1,r*0.06]} c="#8a6224" tex="brass" />
  </group>);};
// jam beker berkaki + lonceng
const Alarm: React.FC<{p:V3;t:number;c:string;shake?:number}> = ({p,t,c,shake=0})=>{
  const sh = shake? Math.sin(t*40)*0.012*shake : 0;
  return (<group position={[p[0]+sh,p[1],p[2]]} rotation={[0,0,sh*2]}>
    <Clock p={[0,0,0]} r={0.17} t={t} rim={c} speed={1.6} />
    <Sph p={[-0.13,0.19,0]} s={[0.07,0.05,0.05]} c="#e8c060" tex="brass" />
    <Sph p={[0.13,0.19,0]} s={[0.07,0.05,0.05]} c="#e8c060" tex="brass" />
    <Cyl p={[0,0.22,0]} r1={0.02} r2={0.02} h={0.2} c="#8a6224" rot={[0,0,Math.PI/2]} />
    <Cyl p={[-0.11,-0.2,0]} r1={0.018} r2={0.025} h={0.1} c="#5a4636" rot={[0,0,0.35]} />
    <Cyl p={[0.11,-0.2,0]} r1={0.018} r2={0.025} h={0.1} c="#5a4636" rot={[0,0,-0.35]} />
  </group>);};
// roda gigi 3D bergigi
const Gear: React.FC<{p:V3;r:number;t:number;c?:string;speed?:number;flat?:boolean}> = ({p,r,t,c='#c49a3c',speed=1,flat})=>{
  const ft=Math.min(t,122.5), rot=ft*0.7*speed;
  return (<group position={p} rotation={flat?[Math.PI/2,0,rot]:[0,0,rot]}>
    <Cyl p={[0,0,0]} r1={r*0.82} r2={r*0.82} h={r*0.32} c={c} rot={[Math.PI/2,0,0]} seg={24} tex="brass" />
    {Array.from({length:10},(_,i)=>{const a=i/10*Math.PI*2;return <B key={i} p={[Math.cos(a)*r*0.94,Math.sin(a)*r*0.94,0]} s={[r*0.26,r*0.24,r*0.28]} c={c} r={[0,0,a]} tex="brass" />;})}
    <Cyl p={[0,0,0]} r1={r*0.3} r2={r*0.3} h={r*0.4} c="#4a3826" rot={[Math.PI/2,0,0]} seg={16} />
    {Array.from({length:5},(_,i)=>{const a=i/5*Math.PI*2;return <B key={'s'+i} p={[Math.cos(a)*r*0.55,Math.sin(a)*r*0.55,0]} s={[r*0.5,r*0.16,r*0.34]} c={c} r={[0,0,a]} />;})}
  </group>);};
const Pillow: React.FC<{p:V3;c:string;ry?:number}> = ({p,c,ry=0})=>(
  <group position={p} rotation={[0,ry,0]}>
    <Sph p={[0,0,0]} s={[0.4,0.13,0.28]} c={c} tex="fabric" />
    <Sph p={[0,0.04,0]} s={[0.35,0.1,0.24]} c={c} tex="fabric" />
  </group>);
const Lock: React.FC<{p:V3;broken:number;dx?:number}> = ({p,broken,dx=0})=>(
  <group position={[p[0]+dx*broken, p[1]+(0.14-p[1])*broken*broken, p[2]+broken*0.62]}
    rotation={[broken*1.45,dx*broken*1.2,broken*0.5]}>
    <B p={[0,0,0]} s={[0.2,0.24,0.09]} c="#8a6a30" tex="brass" />
    <mesh position={[0,0.17,0]}><torusGeometry args={[0.1,0.028,10,20,Math.PI]} /><primitive object={mat('#6e6e76')} attach="material" /></mesh>
    <Cyl p={[0,0.02,0.055]} r1={0.035} r2={0.035} h={0.03} c="#2a2018" rot={[Math.PI/2,0,0]} />
  </group>);


// ---- dekorasi: foto berbingkai, vas bunga, kalender, cermin, jam pasir, globe ----
const photoTex=(kind:string)=>{
  const c=document.createElement('canvas');c.width=512;c.height=384;const g=c.getContext('2d')!;
  const sky=g.createLinearGradient(0,0,0,384);
  if(kind==='toko'){sky.addColorStop(0,'#f2d8a8');sky.addColorStop(1,'#c89868');}else{sky.addColorStop(0,'#b8d8e8');sky.addColorStop(1,'#e8dcc0');}
  g.fillStyle=sky;g.fillRect(0,0,512,384);
  if(kind==='toko'){
    g.fillStyle='#7a5a44';g.fillRect(70,110,372,220);g.fillStyle='#4a2f3a';g.beginPath();g.moveTo(45,115);g.lineTo(256,35);g.lineTo(467,115);g.closePath();g.fill();
    g.fillStyle='#f2e3c0';g.fillRect(120,140,272,52);g.fillStyle='#7a3a2a';g.font='900 34px Georgia';g.textAlign='center';g.fillText('TOKO JAM',256,176);
    g.fillStyle='#3a2c1e';g.fillRect(225,225,62,105);g.fillStyle='#ffe6b8';g.fillRect(105,225,78,78);g.fillRect(330,225,78,78);
    g.strokeStyle='#5e4230';g.lineWidth=7;g.strokeRect(105,225,78,78);g.strokeRect(330,225,78,78);
    g.fillStyle='#f6ecd4';g.beginPath();g.arc(256,205,27,0,7);g.fill();g.strokeStyle='#3a2c1e';g.lineWidth=4;g.stroke();
    g.beginPath();g.moveTo(256,205);g.lineTo(256,186);g.moveTo(256,205);g.lineTo(270,212);g.stroke();
  }else{
    g.fillStyle='#7aa86a';g.fillRect(0,300,512,84);
    const person=(x:number,skin:string,hair:string,shirt:string,sc:number)=>{
      g.fillStyle=shirt;g.beginPath();g.ellipse(x,330,52*sc,72*sc,0,Math.PI,0);g.fill();
      g.fillStyle=skin;g.beginPath();g.ellipse(x,205,58*sc,66*sc,0,0,7);g.fill();
      g.fillStyle=hair;g.beginPath();g.ellipse(x,158,60*sc,34*sc,0,Math.PI,0);g.fill();
      g.fillStyle='#2a2018';g.beginPath();g.arc(x-20*sc,205,5,0,7);g.arc(x+20*sc,205,5,0,7);g.fill();
      g.strokeStyle='#2a2018';g.lineWidth=4;g.beginPath();g.arc(x,228,22*sc,0.15*Math.PI,0.85*Math.PI);g.stroke();};
    person(150,'#f2c8a0','#3a2c1e','#4a2f6a',1.05);
    person(290,'#f6d0aa','#6a3a2a','#a83a4a',0.95);
    person(405,'#f2c8a0','#2a2018','#2f7fc4',0.62);
    g.fillStyle='#e84a7a';[60,95,455,480].forEach(x=>{g.beginPath();g.arc(x,330,13,0,7);g.fill();});
  }
  g.fillStyle='rgba(120,90,50,.18)';g.fillRect(0,0,512,384);
  const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;return t;};
const Photo:React.FC<{p:V3;s:[number,number];kind:string;ry?:number;rz?:number}>=({p,s,kind,ry=0,rz=0})=>{
  const t=useMemo(()=>photoTex(kind),[kind]);
  return (<group position={p} rotation={[0,ry,rz]}>
    <B p={[0,0,-0.025]} s={[s[0]+0.09,s[1]+0.09,0.05]} c="#6a4a30" tex="wood" />
    <B p={[0,0,-0.005]} s={[s[0]+0.035,s[1]+0.035,0.045]} c="#c8a838" tex="brass" />
    <mesh position={[0,0,0.025]}><planeGeometry args={s} /><meshBasicMaterial map={t} toneMapped={false} /></mesh>
  </group>);};
const Vase:React.FC<{p:V3;c:string;sc?:number}>=({p,c,sc=1})=>(
  <group position={p} scale={[sc,sc,sc]}>
    <Sph p={[0,0.14,0]} s={[0.11,0.16,0.11]} c={c} tex="stone" />
    <Cyl p={[0,0.32,0]} r1={0.045} r2={0.065} h={0.14} c={c} seg={14} tex="stone" />
    <mesh position={[0,0.16,0]} rotation={[Math.PI/2,0,0]}><torusGeometry args={[0.105,0.016,8,24]} /><primitive object={mat('#f2e3c0')} attach="material" /></mesh>
    {[0,1,2,3,4,5].map(i=>{const a=i/6*Math.PI*2,x=Math.cos(a)*0.09,z=Math.sin(a)*0.09;
      return (<group key={i}>
        <Cyl p={[x*0.5,0.47,z*0.5]} r1={0.011} r2={0.011} h={0.3} c="#3f7c34" rot={[z*2.2,0,-x*2.2]} seg={6} />
        <Sph p={[x,0.64+(i%2)*0.07,z]} s={[0.055,0.05,0.055]} c={['#e84a7a','#f2b84a','#e86a4a','#c86ae8','#f2e3c0','#e84a4a'][i]} />
        <Sph p={[x,0.66+(i%2)*0.07,z]} s={[0.026,0.024,0.026]} c="#fff2c8" />
        <Sph p={[x*1.5,0.5,z*1.5]} s={[0.07,0.028,0.045]} c="#4c8c4a" tex="leaf" />
      </group>);})}
  </group>);
const Calendar:React.FC<{p:V3}>=({p})=>{
  const t=useMemo(()=>{const c=document.createElement('canvas');c.width=384;c.height=512;const g=c.getContext('2d')!;
    g.fillStyle='#f8f2e2';g.fillRect(0,0,384,512);g.fillStyle='#a82a2a';g.fillRect(0,0,384,104);
    g.fillStyle='#fff';g.font='900 52px Georgia';g.textAlign='center';g.fillText('DESEMBER',192,68);
    g.fillStyle='#3a2c1e';g.font='700 30px Georgia';
    let d=1;for(let r=0;r<5;r++)for(let col=0;col<7;col++){if(d<=31){if(col===0)g.fillStyle='#a82a2a';else g.fillStyle='#3a2c1e';
      g.fillText(String(d),38+col*52,168+r*62);d++;}}
    g.strokeStyle='#a82a2a';g.lineWidth=5;g.beginPath();g.ellipse(38+4*52,158+4*62,27,24,0,0,7);g.stroke();
    const tx=new THREE.CanvasTexture(c);tx.colorSpace=THREE.SRGBColorSpace;tx.anisotropy=8;return tx;},[]);
  return (<group position={p} rotation={[0,0,0.03]}>
    <B p={[0,0,-0.02]} s={[0.56,0.74,0.035]} c="#e8dcc0" tex="fabric" />
    <mesh position={[0,0,0.005]}><planeGeometry args={[0.52,0.7]} /><meshBasicMaterial map={t} toneMapped={false} /></mesh>
    <Cyl p={[0,0.42,0]} r1={0.018} r2={0.018} h={0.6} c="#8a6238" rot={[0,0,Math.PI/2]} tex="wood" />
  </group>);};
const Hourglass:React.FC<{p:V3;sc?:number}>=({p,sc=1})=>(
  <group position={p} scale={[sc,sc,sc]}>
    <Cyl p={[0,0.02,0]} r1={0.13} r2={0.13} h={0.04} c="#6a4a30" seg={18} tex="wood" />
    <Cyl p={[0,0.42,0]} r1={0.13} r2={0.13} h={0.04} c="#6a4a30" seg={18} tex="wood" />
    {[0,1,2].map(i=>{const a=i/3*Math.PI*2;return <Cyl key={i} p={[Math.cos(a)*0.115,0.22,Math.sin(a)*0.115]} r1={0.014} r2={0.014} h={0.38} c="#8a6224" seg={8} tex="brass" />;})}
    <Cone p={[0,0.31,0]} r={0.095} h={0.19} c="#cfeaf8" rot={[Math.PI,0,0]} />
    <Cone p={[0,0.13,0]} r={0.095} h={0.19} c="#cfeaf8" />
    <Cone p={[0,0.1,0]} r={0.06} h={0.11} c="#e8c878" />
    <Cyl p={[0,0.22,0]} r1={0.006} r2={0.006} h={0.16} c="#e8c878" seg={6} />
  </group>);
const Globe:React.FC<{p:V3}>=({p})=>(
  <group position={p}>
    <Cyl p={[0,0.03,0]} r1={0.16} r2={0.19} h={0.06} c="#6a4a30" seg={18} tex="wood" />
    <Cyl p={[0,0.14,0]} r1={0.025} r2={0.025} h={0.18} c="#8a6224" rot={[0,0,0.4]} tex="brass" />
    <group position={[0,0.42,0]} rotation={[0.4,0.7,0.4]}>
      <Sph p={[0,0,0]} s={[0.24,0.24,0.24]} c="#5a9ac8" />
      <Sph p={[-0.1,0.1,0.19]} s={[0.11,0.08,0.06]} c="#6aa84c" tex="leaf" />
      <Sph p={[0.13,-0.05,0.18]} s={[0.09,0.12,0.06]} c="#c8b06a" />
      <Sph p={[0.02,0.17,-0.15]} s={[0.1,0.07,0.08]} c="#6aa84c" tex="leaf" />
      <mesh rotation={[Math.PI/2,0,0]}><torusGeometry args={[0.27,0.014,8,36]} /><primitive object={mat('#c8a838')} attach="material" /></mesh>
    </group>
  </group>);
const Candle:React.FC<{p:V3;t:number}>=({p,t})=>{
  const ft=Math.min(t,122.5),fl=1+Math.sin(ft*11+p[0]*7)*0.12;
  return (<group position={p}>
    <Cyl p={[0,0.015,0]} r1={0.09} r2={0.11} h={0.03} c="#8a6224" seg={16} tex="brass" />
    <Cyl p={[0,0.14,0]} r1={0.045} r2={0.052} h={0.24} c="#f6ecd4" seg={14} tex="fabric" />
    <Sph p={[0,0.31,0]} s={[0.028*fl,0.055*fl,0.028*fl]} c="#ffb84a" />
    <Sph p={[0,0.3,0]} s={[0.014,0.032,0.014]} c="#fff2c8" />
  </group>);};
const Teapot:React.FC<{p:V3;c:string}>=({p,c})=>(
  <group position={p}>
    <Sph p={[0,0.13,0]} s={[0.16,0.13,0.16]} c={c} tex="stone" />
    <Cyl p={[0,0.26,0]} r1={0.07} r2={0.09} h={0.05} c={c} seg={14} />
    <Sph p={[0,0.31,0]} s={[0.035,0.035,0.035]} c="#3a2c1e" />
    <Cone p={[0.19,0.17,0]} r={0.045} h={0.18} c={c} rot={[0,0,-1.05]} />
    <mesh position={[-0.18,0.16,0]} rotation={[0,0,0.5]}><torusGeometry args={[0.085,0.02,8,20,Math.PI]} /><primitive object={mat(c)} attach="material" /></mesh>
  </group>);
const Statue:React.FC<{p:V3}>=({p})=>(
  <group position={p}>
    <B p={[0,0.05,0]} s={[0.2,0.1,0.2]} c="#5e4230" tex="wood" />
    <Cone p={[0,0.3,0]} r={0.11} h={0.42} c="#8a8a92" />
    <Sph p={[0,0.58,0]} s={[0.09,0.1,0.09]} c="#a8a8b0" tex="stone" />
    <Cyl p={[0.13,0.42,0]} r1={0.025} r2={0.025} h={0.3} c="#8a8a92" rot={[0,0,-0.9]} />
    <Gear p={[0.26,0.52,0]} r={0.09} t={0} speed={0} c="#c8a838" />
  </group>);

export const SetBefore: React.FC<P> = ({f}) => {
  const t=f/30;
  const cabShake = t>=70&&t<85 ? Math.sin(t*34)*0.014 : t>=94&&t<98.5 ? Math.sin(t*44)*0.03 : 0;
  const glow = t>=70&&t<122.5 ? 0.35+0.3*Math.sin(t*5) : t>=122.5 ? 0.5 : 0.12;
  const door = ss(t,103,109); // pintu lemari terbuka
  const floatUp = ss(t,127.5,131.4); // roda gigi melayang ending
  const freeze = t>=122.5;
  const wallHour = t<85 ? 2.2 : t<98.5 ? 2.98+ (t-85)/13.5*0.02 : 3.0; // menuju jam 3 sore
  // PERUBAHAN WAKTU: malam biru gelap -> pagi terang -> sore keemasan -> senja -> biru beku
  const winC = t<26 ? '#27407c' : t<57 ? '#eaf6ff' : t<85 ? '#ffd9a0' : t<98.5 ? '#f2a878' : t<122.5 ? '#7286c4' : '#9fd8ff';
  const dayK = t<24?0:t<27?(t-24)/3:t<85?1:t<98.5?1-(t-85)/13.5*0.55:0.3;
  const goldK = t>=57&&t<98.5?Math.min(1,(t-57)/6)*(t<85?1:1-(t-85)/13.5*0.5):0;
  const nightK = t<24?1:t<27?1-(t-24)/3:0;
  const curtainOpen = t<24?0.25:t<27?0.25+(t-24)/3*0.75:1;
  const lampI = t<26 ? 30 : t<57 ? 0 : t<85 ? 5 : t<98.5 ? 14 : 18;
  const bolts = useMemo(()=>{let s=42;const rnd=()=>((s=s*16807%2147483647)/2147483647);
    return Array.from({length:70},()=>({x:(rnd()-0.5)*1.5,z:0.9+(rnd()-0.5)*0.55,d:rnd(),r:rnd()*3}));},[]);
  const dust = useMemo(()=>{let s=99;const rnd=()=>((s=s*16807%2147483647)/2147483647);
    return Array.from({length:60},()=>({x:(rnd()-0.5)*7,y:0.4+rnd()*2.6,z:-2.4+rnd()*4.4,ph:rnd()*7}));},[]);
  const drops = useMemo(()=>Array.from({length:14},(_,i)=>({x:-2.9+i*0.4,z:-2.35+(i%3)*0.45,ph:i*1.37})),[]);
  return (<>
    {/* ===== RUANG TOKO JAM: lantai kayu, dinding wallpaper, balok, jendela ===== */}
    <B p={[0,-0.06,6]} s={[24,0.12,34]} c="#a87e52" tex="wood" tr={[12,16]}  noCast />
    <B p={[0,3.18,1.5]} s={[16,0.14,16]} c="#e8e0d0" tex="plaster" tr={[6,6]}  noCast />
    <B p={[0,0.015,1.1]} s={[4.6,0.03,2.6]} c="#7a2f3a" tex="fabric" tr={[3,2]} />
    <B p={[0,0.042,1.1]} s={[4.1,0.03,2.15]} c="#a84a3a" tex="anyaman" tr={[3,2]} />
    <B p={[0,1.6,-3.3]} s={[13,3.2,0.25]} c="#f0e6d2" tex="plaster" tr={[5,2]}  noCast />
    <B p={[-5.6,1.6,0]} s={[0.25,3.2,10]} c="#e6dbc4" tex="plaster" tr={[4,2]}  noCast />
    <B p={[5.6,1.6,0]} s={[0.25,3.2,10]} c="#e6dbc4" tex="plaster" tr={[4,2]}  noCast />
    <B p={[0,0.07,-3.14]} s={[13,0.14,0.06]} c="#8a6a4a" tex="wood" tr={[6,1]} />
    {/* jendela kiri cahaya sore + tirai */}
    <group position={[-5.42,1.75,-1.2]} rotation={[0,Math.PI/2,0]}>
      <B p={[0,0,0]} s={[1.25,1.45,0.08]} c={winC} />
      <B p={[0,0,0.06]} s={[0.07,1.45,0.06]} c="#5e4230" tex="wood" />
      <B p={[0,0,0.06]} s={[1.25,0.07,0.06]} c="#5e4230" tex="wood" />
      <B p={[-0.72,0.05,0.1]} s={[0.3,1.65,0.06]} c="#7a2f3a" tex="fabric" tr={[1,3]} />
      <B p={[0.72,0.05,0.1]} s={[0.3,1.65,0.06]} c="#7a2f3a" tex="fabric" tr={[1,3]} />
      {t<26 && (<>
        <Sph p={[0.45,0.65,0.06]} s={[0.17,0.17,0.03]} c="#f6ecd4" />
        {Array.from({length:22},(_,i)=><Sph key={'st'+i} p={[-0.8+(i*37%160)/100,-0.9+(i*53%190)/100,0.06]} s={[0.02,0.02,0.01]} c="#ffffff" />)}
      </>)}
      {t>=57 && t<98.5 && <Sph p={[-0.35,-0.45,0.06]} s={[0.3,0.3,0.03]} c="#ffdf9a" />}
    </group>
    <pointLight position={[-2.2,2.75,0.4]} intensity={lampI} color="#ffb46c" distance={8} />
    <pointLight position={[0.6,2.75,0.4]} intensity={lampI*0.8} color="#ffc890" distance={8} />
    {/* PENCAHAYAAN sesuai waktu: pagi cerah matahari masuk jendela, malam lampu hangat, sore keemasan */}
    <ambientLight intensity={0.22+dayK*0.75+nightK*0.18} color={nightK>0.5?'#ffd9b0':'#fff4e0'} />
    <hemisphereLight args={[dayK>0.4?'#cfe8ff':'#5a6ab8','#e8c8a0',0.35+dayK*0.85]} />
    <directionalLight position={[-6,4.5,3]} intensity={dayK*(2.2+goldK*1.2)} color={goldK>0.4?'#ffb46c':'#fff2d8'} />
    <directionalLight position={[3,3.5,6]} intensity={0.5+dayK*0.9} color="#fff6e8" />
    {/* dua jendela dinding belakang: sumber cahaya terlihat, gorden terbuka pagi */}
    {[-3.25,3.25].map((wx,wi)=>(<group key={'bw'+wi} position={[wx,1.95,-3.14]}>
      <mesh position={[0,0,0]}><planeGeometry args={[1.35,1.55]} /><meshBasicMaterial color={winC} toneMapped={false} /></mesh>
      {t<26 && <><Sph p={[0.38,0.48,0.02]} s={[0.16,0.16,0.02]} c="#f6ecd4" />
        {Array.from({length:16},(_,i)=><Sph key={'bs'+i} p={[-0.58+(i*41%116)/100,-0.62+(i*37%130)/100,0.02]} s={[0.018,0.018,0.01]} c="#ffffff" />)}</>}
      {t>=26 && t<98.5 && <Sph p={[wi?-0.3:0.3,t<57?0.42:-0.28,0.02]} s={[0.26,0.26,0.02]} c={t<57?'#fff6c8':'#ffdf9a'} />}
      <B p={[0,0.82,0.04]} s={[1.5,0.1,0.08]} c="#6a4a30" tex="wood" noCast />
      <B p={[0,-0.82,0.04]} s={[1.5,0.1,0.08]} c="#6a4a30" tex="wood" noCast />
      <B p={[-0.72,0,0.04]} s={[0.1,1.7,0.08]} c="#6a4a30" tex="wood" noCast />
      <B p={[0.72,0,0.04]} s={[0.1,1.7,0.08]} c="#6a4a30" tex="wood" noCast />
      <B p={[0,0,0.045]} s={[0.06,1.55,0.05]} c="#6a4a30" tex="wood" noCast />
      <B p={[0,0,0.045]} s={[1.35,0.06,0.05]} c="#6a4a30" tex="wood" noCast />
      <B p={[-(0.62+curtainOpen*0.22),0,0.1]} s={[0.34-curtainOpen*0.14,1.78,0.06]} c="#a84a5a" tex="fabric" tr={[1,3]} noCast />
      <B p={[0.62+curtainOpen*0.22,0,0.1]} s={[0.34-curtainOpen*0.14,1.78,0.06]} c="#a84a5a" tex="fabric" tr={[1,3]} noCast />
      <Cyl p={[0,0.95,0.1]} r1={0.025} r2={0.025} h={1.9} c="#8a6224" rot={[0,0,Math.PI/2]} tex="brass" />
    </group>))}
    {/* bercak matahari di lantai + berkas cahaya jendela pagi/sore */}
    {dayK>0.05 && (<>
      <mesh position={[-2.6,0.065,0.6]} rotation={[-Math.PI/2,0,0.35]}><planeGeometry args={[3.4,2.0]} />
        <meshBasicMaterial color={goldK>0.4?'#ffb46c':'#fff0c0'} transparent opacity={0.2*dayK} toneMapped={false} depthWrite={false} /></mesh>
      <mesh position={[2.8,0.065,0.2]} rotation={[-Math.PI/2,0,-0.3]}><planeGeometry args={[2.8,1.7]} />
        <meshBasicMaterial color={goldK>0.4?'#ffb46c':'#fff0c0'} transparent opacity={0.16*dayK} toneMapped={false} depthWrite={false} /></mesh>
      <mesh position={[-3.4,1.7,-1.6]} rotation={[0.5,0.25,0.55]}><planeGeometry args={[1.5,3.6]} />
        <meshBasicMaterial color={goldK>0.4?'#ffc890':'#fff4d0'} transparent opacity={0.1*dayK} toneMapped={false} depthWrite={false} side={THREE.DoubleSide} /></mesh>
    </>)}
    <Sign p={[-1.55,2.78,-2.99]} s={[2.1,0.48]} lines={['TOKO JAM ARTHUR']} bg="#3a2a4a" fg="#f2d492" />
    {/* satu jam dinding utama: penunjuk menuju jam 3 sore */}
    <Clock p={[0.4,2.8,-3.05]} r={0.55} t={t} hour={wallHour} rim="#4a2f3a" />
    {/* lampu gantung hangat */}
    {[-2.2,0.6].map((x,i)=>(<group key={'lp'+i} position={[x,3.1,0.4]}>
      <Cyl p={[0,-0.3,0]} r1={0.015} r2={0.015} h={0.6} c="#2a2018" />
      <Cone p={[0,-0.72,0]} r={0.34} h={0.34} c="#2f6a5a" />
      <Sph p={[0,-0.9,0]} s={[0.11,0.13,0.11]} c="#ffe2a0" />
    </group>))}
    {/* ===== ADEGAN 1: kasur + tiga bantal + jam beker di bawahnya ===== */}
    {t<30 && (<group>
      <B p={[-2.15,0.22,1.15]} s={[2.5,0.44,1.5]} c="#5e7a9a" tex="fabric" tr={[3,2]} />
      <B p={[-2.15,0.47,1.15]} s={[2.5,0.1,1.5]} c="#e8dcc0" tex="fabric" tr={[3,2]} />
      <B p={[-3.35,0.75,1.15]} s={[0.14,1.5,1.5]} c="#6a4a30" tex="wood" tr={[1,2]} />
      <B p={[-2.15,0.52,1.72]} s={[2.5,0.16,0.42]} c="#c8435a" tex="fabric" tr={[3,1]} />
      <Pillow p={[-2.85,0.62,0.85]} c="#f2e3c0" ry={0.2} />
      <Pillow p={[-2.1,0.62,0.8]} c="#bfe0d8" ry={-0.15} />
      <Pillow p={[-1.35,0.62,0.88]} c="#f4c8d4" ry={0.3} />
      <Alarm p={[-2.85,0.76,1.32]} t={t} c="#c8432a" shake={t>=7&&t<19.5?1:0} />
      <Alarm p={[-2.1,0.76,1.3]} t={t} c="#2f7fc4" shake={t>=7&&t<19.5?0.6:0} />
      <Alarm p={[-1.35,0.76,1.34]} t={t} c="#2f9a6a" shake={t>=7&&t<19.5?1.4:0} />
      {/* permen hadiah + buku catatan kecil Paman */}
      {t>=19.5 && (<group position={[-1.28,1.02,1.86]}>
        <Sph p={[0,0,0]} s={[0.11,0.11,0.11]} c="#e84a7a" />
        <Cone p={[-0.17,0,0]} r={0.08} h={0.16} c="#f4c8d4" rot={[0,0,Math.PI/2]} />
        <Cone p={[0.17,0,0]} r={0.08} h={0.16} c="#f4c8d4" rot={[0,0,-Math.PI/2]} />
      </group>)}
      {t>=15 && (<group position={[0.02,0.94,2.02]} rotation={[-0.5,0.3,0]}>
        <B p={[0,0,0]} s={[0.34,0.05,0.46]} c="#7a2f3a" tex="fabric" />
        <B p={[0,0.035,0]} s={[0.3,0.02,0.42]} c="#f6ecd4" />
        <Cyl p={[0.24,0.06,0.1]} r1={0.018} r2={0.018} h={0.3} c="#d8a838" rot={[0.9,0,0.4]} />
      </group>)}
    </group>)}

    {/* ===== MEJA KERJA: baut ratusan, pinset, roda gigi rakitan, perkakas ===== */}
    <group>
      <B p={[0,0.88,0.9]} s={[2.3,0.1,1.15]} c="#8a6238" tex="wood" tr={[3,2]} />
      {[[-1.02,0.42],[1.02,0.42],[-1.02,1.38],[1.02,1.38]].map(([x,z],i)=><B key={'lg'+i} p={[x,0.44,z]} s={[0.12,0.88,0.12]} c="#5e4230" tex="wood" />)}
      <B p={[0,0.3,0.9]} s={[2.0,0.07,0.9]} c="#6a4a30" tex="wood" tr={[2,1]} />
      {/* baut kecil berserakan (tumpah di adegan 2) */}
      {t>=26 && bolts.map((b,i)=>{
        const fall=ss(t,26.5+b.d*1.6,28+b.d*1.6);
        const y=0.97+(1-fall)*(1.5+b.d);
        const lift=floatUp*(0.5+b.d*1.1);
        return <Cyl key={'bt'+i} p={[b.x,y+lift,b.z]} r1={0.022} r2={0.022} h={0.07} c={i%3?'#b8b8c0':'#c49a3c'} rot={[b.r+floatUp*2,b.r,1.2]} seg={6} tex="brass" />;})}
      {/* pinset besi di tangan area Rey */}
      {t>=30 && t<85 && (<group position={[-0.48,1.0,1.3]} rotation={[0.18,0.35,0.12]}>
        <B p={[-0.035,0,0]} s={[0.025,0.03,0.52]} c="#c8ccd4" tex="brass" />
        <B p={[0.035,0,0]} s={[0.025,0.03,0.52]} c="#aeb4be" tex="brass" />
        <B p={[0,0,-0.27]} s={[0.1,0.035,0.06]} c="#8a909a" />
      </group>)}
      {/* roda gigi hasil rakitan membesar */}
      {t>=38 && <Gear p={[0.28,1.05+0.17*ss(t,38,57)+floatUp*1.3,0.95]} r={0.1+0.17*ss(t,38,57)} t={t} speed={t>=57?0.8:0.25} />}
      <Gear p={[-0.85,1.02+floatUp*0.9,0.72]} r={0.16} t={t} flat speed={-0.6} c="#a87e30" />
      <Gear p={[0.9,1.0+floatUp*1.6,1.15]} r={0.13} t={t} flat speed={0.9} />
      {/* perkakas + lampu meja + cangkir */}
      <Cyl p={[1.0,1.0,0.55]} r1={0.05} r2={0.07} h={0.16} c="#3a3a44" seg={10} />
      <Cone p={[1.0,1.24,0.55]} r={0.16} h={0.2} c="#2f6a5a" />
      <Sph p={[1.0,1.16,0.55]} s={[0.06,0.06,0.06]} c="#ffe2a0" />
    </group>

    {/* ===== LEMARI BESI BERKARAT TIGA GEMBOK + cahaya biru ===== */}
    <group position={[2.6+cabShake,0,-1.4]}>
      <B p={[0,1.35,-0.28]} s={[1.7,2.7,0.14]} c="#ffffff" tex="rust" tr={[2,3]} />
      <B p={[-0.82,1.35,0]} s={[0.14,2.7,0.62]} c="#ffffff" tex="rust" tr={[1,3]} />
      <B p={[0.82,1.35,0]} s={[0.14,2.7,0.62]} c="#ffffff" tex="rust" tr={[1,3]} />
      <B p={[0,2.76,0]} s={[1.78,0.14,0.7]} c="#4e3a2c" tex="rust" tr={[2,1]} />
      <B p={[0,0.07,0]} s={[1.78,0.14,0.7]} c="#4e3a2c" tex="rust" tr={[2,1]} />
      {/* cahaya biru dari celah */}
      <mesh position={[0,1.35,0.06]}><planeGeometry args={[1.42,2.42]} />
        <meshBasicMaterial color="#3a9ae8" transparent opacity={glow*0.38} toneMapped={false} /></mesh>
      <pointLight position={[0,1.5,0.7]} intensity={glow*14} color="#4aa8ff" distance={5} />
      {/* pintu kiri-kanan membuka */}
      <group position={[-0.78,1.35,0.32]} rotation={[0,-door*1.9,0]}>
        <B p={[0.39,0,0]} s={[0.78,2.56,0.09]} c="#ffffff" tex="rust" tr={[1,3]} />
        <B p={[0.39,0.85,0.06]} s={[0.6,0.7,0.04]} c="#6e5238" tex="rust" />
        <B p={[0.39,-0.75,0.06]} s={[0.6,0.85,0.04]} c="#6e5238" tex="rust" />
      </group>
      <group position={[0.78,1.35,0.32]} rotation={[0,door*1.9,0]}>
        <B p={[-0.39,0,0]} s={[0.78,2.56,0.09]} c="#ffffff" tex="rust" tr={[1,3]} />
        <B p={[-0.39,0.85,0.06]} s={[0.6,0.7,0.04]} c="#6e5238" tex="rust" />
        <B p={[-0.39,-0.75,0.06]} s={[0.6,0.85,0.04]} c="#6e5238" tex="rust" />
      </group>
      <Lock p={[0,2.05,0.42]} broken={ss(t,98.5,99.25)} dx={-0.42} />
      <Lock p={[0,1.35,0.42]} broken={ss(t,98.68,99.43)} dx={0.1} />
      <Lock p={[0,0.65,0.42]} broken={ss(t,98.86,99.61)} dx={0.48} />
      {t>=57.5 && t<107 && (<group>
        <B p={[-0.62,2.92,0.12]} s={[0.06,0.3,0.06]} c="#4e3a2c" tex="rust" />
        <B p={[0.62,2.92,0.12]} s={[0.06,0.3,0.06]} c="#4e3a2c" tex="rust" />
        <Sign p={[0,3.12,0.16]} s={[1.7,0.42]} lines={['JANGAN DEKATI JAM 3']} bg="#f2e3c0" fg="#a82a2a" />
      </group>)}
      {/* ===== KOMPAS RAKSASA MELAYANG ===== */}
      {door>0.05 && (<group position={[0,1.5+Math.sin(Math.min(t,122.5)*1.6)*0.06,0.05]}>
        <Cyl p={[0,0,0]} r1={0.62} r2={0.62} h={0.14} c="#8a6224" rot={[Math.PI/2,0,0]} seg={36} tex="brass" />
        <Cyl p={[0,0,0.08]} r1={0.54} r2={0.54} h={0.04} c="#1c2f4a" rot={[Math.PI/2,0,0]} seg={36} />
        {Array.from({length:16},(_,i)=>{const a=i/16*Math.PI*2;return <B key={'ct'+i} p={[Math.sin(a)*0.47,Math.cos(a)*0.47,0.11]} s={[0.035,i%4?0.09:0.16,0.02]} c="#e8c060" r={[0,0,-a]} />;})}
        {Array.from({length:12},(_,i)=>{
          const ft=Math.min(t,122.5), a=ft*(1.2+i*0.37)*(i%2?1:-1)+i*2.1;
          return (<group key={'nd'+i} position={[0,0,0.12+i*0.004]} rotation={[0,0,a]}>
            <B p={[0,0.24,0]} s={[0.035,0.5,0.018]} c={i%3?'#e8e4da':'#e84a4a'} />
            <Cone p={[0,0.52,0]} r={0.045} h={0.12} c={i%3?'#e8c060':'#e84a4a'} />
          </group>);})}
        <Sph p={[0,0,0.13]} s={[0.09,0.09,0.04]} c="#e8c060" tex="brass" />
        <mesh position={[0,0,0.19]}><circleGeometry args={[0.54,36]} />
          <meshBasicMaterial color="#bfe4ff" transparent opacity={0.16} toneMapped={false} /></mesh>
        <pointLight position={[0,0,0.8]} intensity={10} color="#6ac4ff" distance={6} />
      </group>)}
    </group>

    {/* ===== KEDALAMAN: panel menonjol, pilar, foreground tepi, pintu keluar ===== */}
    {/* pintu keluar dinding kanan (Arthur keluar lewat sini, tidak tembus rumah) */}
    <group position={[5.44,0,2.2]} rotation={[0,-Math.PI/2,0]}>
      <B p={[0,1.25,-0.03]} s={[1.05,2.5,0.1]} c="#4e3423" tex="wood" tr={[2,4]} />
      <B p={[0,1.25,0.03]} s={[0.88,2.32,0.07]} c="#6a4a30" tex="wood" tr={[2,4]} />
      <B p={[0,1.78,0.08]} s={[0.58,0.72,0.04]} c={winC} />
      <B p={[0,0.72,0.08]} s={[0.58,0.85,0.04]} c="#5e4230" tex="wood" />
      <Sph p={[0.34,1.22,0.1]} s={[0.055,0.055,0.055]} c="#e8c060" tex="brass" />
      <Sign p={[0,2.72,0.05]} s={[0.95,0.3]} lines={['KELUAR']} bg="#2f6a5a" fg="#f2e3c0" />
    </group>
    {/* ===== AKSESORIS RUMAH UMUM secukupnya, fungsional ===== */}
    {/* lemari pakaian dinding kiri belakang */}
    <group position={[-4.55,0,-2.55]}>
      <B p={[0,1.0,0]} s={[1.15,2.0,0.55]} c="#7a5a3c" tex="wood" tr={[2,3]} />
      <B p={[-0.29,1.0,0.29]} s={[0.52,1.84,0.04]} c="#8a6a46" tex="wood" />
      <B p={[0.29,1.0,0.29]} s={[0.52,1.84,0.04]} c="#8a6a46" tex="wood" />
      <Sph p={[-0.07,1.0,0.34]} s={[0.035,0.035,0.035]} c="#c8a838" tex="brass" />
      <Sph p={[0.07,1.0,0.34]} s={[0.035,0.035,0.035]} c="#c8a838" tex="brass" />
    </group>
    {/* rak buku kecil + buku */}
    <group position={[-3.55,0,-2.85]}>
      <B p={[0,0.75,0]} s={[0.85,1.5,0.32]} c="#6a4a30" tex="wood" />
      {[0.35,0.8,1.25].map((y,i)=><B key={'sh'+i} p={[0,y,0.17]} s={[0.75,0.05,0.04]} c="#8a6a46" tex="wood" />)}
      {[-0.28,-0.16,-0.04,0.1,0.22].map((x,i)=><B key={'bk'+i} p={[x,0.55,0.18]} s={[0.09,0.34,0.05]} c={['#a83a3a','#2f6a8a','#3a7a4a','#c49a3c','#6a4a8a'][i]} tex="fabric" />)}
      {[-0.24,-0.1,0.04,0.18].map((x,i)=><B key={'bk2'+i} p={[x,1.0,0.18]} s={[0.09,0.32,0.05]} c={['#2f7a6a','#b86a3a','#4a5a9a','#8a3a5a'][i]} tex="fabric" />)}
    </group>
    {/* kursi kayu + meja kecil samping, lampu duduk */}
    <group position={[-4.35,0,0.55]} rotation={[0,0.5,0]}>
      <B p={[0,0.46,0]} s={[0.48,0.06,0.46]} c="#8a6a46" tex="wood" />
      <B p={[0,0.85,-0.21]} s={[0.48,0.72,0.05]} c="#7a5a3c" tex="wood" />
      {[[-0.2,-0.18],[0.2,-0.18],[-0.2,0.18],[0.2,0.18]].map(([x,z],i)=><B key={'cl'+i} p={[x,0.23,z]} s={[0.06,0.46,0.06]} c="#6a4a30" tex="wood" />)}
    </group>
    <group position={[-4.9,0,-0.55]}>
      <Cyl p={[0,0.03,0]} r1={0.17} r2={0.2} h={0.06} c="#4a4a52" seg={20} />
      <Cyl p={[0,0.75,0]} r1={0.025} r2={0.025} h={1.45} c="#6a6a72" seg={12} />
      <Cone p={[0,1.58,0]} r={0.26} h={0.34} c="#e8d8ae" />
      <Sph p={[0,1.48,0]} s={[0.07,0.09,0.07]} c="#ffe2a0" />
    </group>
    {/* foto keluarga satu + kalender dinding belakang */}
    <Photo p={[-2.75,2.15,-3.12]} s={[0.72,0.54]} kind="keluarga" />
    <Calendar p={[1.65,2.0,-3.12]} />
    {/* vas bunga satu di meja kerja ujung */}
    <Vase p={[-0.95,0.93,0.52]} c="#7a9ab8" sc={0.62} />
    {/* keset + sandal di pintu keluar */}
    <B p={[5.05,0.025,2.2]} s={[0.65,0.05,1.0]} c="#8a6a4a" tex="anyaman" tr={[2,2]} />
    {[2.02,2.38].map((z,i)=>(<group key={'sd'+i} position={[4.72,0.05,z]} rotation={[0,i?0.25:-0.15,0]}>
      <B p={[0,0,0]} s={[0.3,0.045,0.13]} c="#3a6a8a" tex="fabric" />
      <B p={[0.02,0.045,0]} s={[0.16,0.035,0.05]} c="#2a4a62" />
    </group>))}
    {/* debu melayang (membeku di ending) + tetesan air atap berhenti */}
    {dust.map((d,i)=>{
      const ft=freeze?122.5:t;
      return <Sph key={'du'+i} p={[d.x+Math.sin(ft*0.5+d.ph)*0.16,d.y+Math.sin(ft*0.35+d.ph*2)*0.12,d.z]} s={[0.02,0.02,0.02]} c="#f4e2bc" />;})}
    {t>=85 && drops.map((d,i)=>{
      const u=freeze?0.45+((i*37)%40)/100:((t*0.55+d.ph)%1);
      return (<group key={'dr'+i} position={[d.x,3.7-u*3.1,d.z]}>
        <Sph p={[0,0,0]} s={[0.035,0.055,0.035]} c="#9ad4f2" />
        <Cone p={[0,0.07,0]} r={0.03} h={0.07} c="#9ad4f2" />
      </group>);})}
  </>);
};
export const SetAfter: React.FC<P> = () => null;
