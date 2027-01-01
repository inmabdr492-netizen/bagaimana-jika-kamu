import type {Tod} from '../../engine/look/look';
// PERUBAHAN WAKTU jelas per adegan:
// 0-26 malam sebelum tidur (mood biru gelap + lampu hangat), 26-57 pagi/siang terang,
// 57-98.5 sore jam 3 keemasan, 98.5-122.5 senja + cahaya biru lemari, 122.5+ waktu membeku biru.
export const TOD: [number, Tod][] = [[0, 'workshop'], [26, 'day'], [57, 'golden'], [98.5, 'workshop']];
export const STORE_FX = false;
export const INTERIOR = {shots: [] as string[], centre: [0, 0] as [number, number], pool: [0, 0, 0] as [number, number, number],
  lamp: [0, 2.6, 0] as [number, number, number], lampPt: [0, 2.5, 0] as [number, number, number], cool: [2.6, 1.6, -1.2] as [number, number, number], warm: [0, 2.8, 0] as [number, number, number]};
const cl = (x: number) => Math.min(1, Math.max(0, x));
const ramp = (t: number, a: number, b: number, va: number, vb: number) => va + (vb - va) * cl((t - a) / (b - a));
// mood k: 0 = terang, 1 = malam biru
export const MOOD = (f: number) => {
  const t = f / 30;
  if (t < 24) return 0.58;                       // malam
  if (t < 27) return ramp(t, 24, 27, 0.58, 0);   // fajar -> pagi
  if (t < 85) return 0;                          // siang -> sore keemasan (TOD golden)
  if (t < 98.5) return ramp(t, 85, 98.5, 0, 0.28); // senja toko sepi
  if (t < 122.5) return ramp(t, 98.5, 122.5, 0.28, 0.45); // cahaya biru lemari
  return ramp(t, 122.5, 126, 0.45, 0.62);        // waktu membeku
};
