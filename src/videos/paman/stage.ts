// STAGING Paman Waktu v2: aksi FULL BODY (kaki melangkah/lompat/jongkok, badan miring,
// dua tangan gestur, kepala menoleh), mulut membuka (talk) mengikuti narasi,
// posisi tidak tembus dinding/meja/lemari. seq memakai frame lokal per adegan.
import {TOTAL, shotAt, type V3} from '../../engine/core/clock';
import {autoGaze, pathAt} from '../../engine/core/staging';
import {PersonP, seq, type ActName} from '../../engine/chars/rig';
export {TOTAL, shotAt};
export type Stage = {people: PersonP[]; carts: never[]; extra: string[]; cars: never[]; meters: never[]; things: Record<string, never>; clock: number; nStoryCars: number};
type E = PersonP['expr'];
const S = (f: number, startSec: number, list: [number, ActName, E?][]) => seq(Math.max(0, f - startSec * 30), list);

export function stage(f: number): Stage {
  const t = f / 30, P: PersonP[] = [];
  if (t < 26) {
    // MALAM: Rey 2 th di kasur -> duduk, menunjuk bantal, lompat senang dapat permen
    const [rx, rz] = t < 7 ? [-1.7, 1.5] : t < 19.5 ? pathAt([[210, -1.7, 1.5], [360, -1.62, 1.52], [585, -1.55, 1.6]], f) : [-1.55, 1.62];
    const reyAct = t < 7 ? S(f, 0, [[0, 'think', 'surprised'], [80, 'point', 'happy'], [150, 'bounce', 'grin']])
      : t < 19.5 ? S(f, 7, [[0, 'bounce', 'neutral'], [60, 'think', 'neutral'], [120, 'point', 'proud'], [220, 'bounce', 'happy'], [320, 'point', 'grin']])
      : S(f, 19.5, [[0, 'cheer', 'grin'], [70, 'bounce', 'happy'], [140, 'cheer', 'grin']]);
    P.push({who: 'rey2', p: [rx, t < 19.5 ? 0.46 : 0.55, rz], sit: t < 19.5, ...reyAct, talk: true, gaze: [-2.3, 0.6, 1.0] as V3, seed: 3});
    const [ax, az] = t < 11 ? [0.35, 1.8] : t < 19.5 ? pathAt([[330, 0.35, 1.8], [470, -0.35, 1.85], [585, 0.15, 1.8]], f) : [0.15, 1.8];
    const artAct = t < 7 ? S(f, 0, [[0, 'present', 'happy'], [90, 'point', 'smirk'], [160, 'talk', 'happy']])
      : t < 19.5 ? S(f, 7, [[0, 'walk', 'neutral'], [140, 'think', 'smirk'], [260, 'talk', 'happy']])
      : S(f, 19.5, [[0, 'talk', 'grin'], [60, 'present', 'grin'], [110, 'bounce', 'happy'], [170, 'think', 'happy']]);
    P.push({who: 'arthur', p: [ax, 0, az], ...artAct, talk: true, dir: -1, gaze: [-1.7, 0.9, 1.3] as V3, seed: 7});
  } else if (t < 57) {
    // PAGI/SIANG: Rey 6 th keliling meja, jongkok tahan napas, jatuh gagal, lompat mata tertutup bisa
    const [rx, rz] = t < 38 ? pathAt([[780, -1.55, 1.85], [950, -0.85, 1.68], [1140, -0.7, 1.68]], f)
      : t < 52.5 ? [-0.7, 1.68] : pathAt([[1575, -0.7, 1.68], [1660, -0.35, 1.8]], f);
    const reyAct = t < 38 ? S(f, 26, [[0, 'walk', 'surprised'], [170, 'push', 'neutral'], [280, 'talk', 'surprised']])
      : t < 47 ? S(f, 38, [[0, 'talk', 'worried'], [60, 'push', 'worried'], [130, 'slump', 'worried'], [220, 'push', 'shock']])
      : t < 52.5 ? S(f, 47, [[0, 'push', 'sad'], [50, 'slump', 'sad'], [70, 'bounce', 'sad'], [120, 'push', 'neutral']])
      : S(f, 52.5, [[0, 'push', 'closed'], [65, 'cheer', 'grin'], [105, 'bounce', 'grin']]);
    P.push({who: 'rey6', p: [rx, t >= 47 && t < 52.5 ? -0.14 : 0, rz], sit: t >= 47 && t < 52.5, ...reyAct, talk: true, gaze: [0, 0.95, 0.9] as V3, seed: 3});
    const [ax, az] = t < 38 ? pathAt([[780, 0.3, 1.78], [950, 1.15, 1.7]], f) : [1.15, 1.7];
    const artAct = t < 38 ? S(f, 26, [[0, 'think', 'smirk'], [60, 'walk', 'smirk'], [180, 'present', 'proud'], [280, 'point', 'proud']])
      : t < 47 ? S(f, 38, [[0, 'point', 'angry'], [110, 'talk', 'angry'], [200, 'cross', 'smug']])
      : S(f, 47, [[0, 'present', 'happy'], [90, 'bounce', 'happy'], [160, 'proud', 'proud']]);
    P.push({who: 'arthur', p: [ax, 0, az], ...artAct, talk: true, dir: -1, gaze: [-0.7, 0.9, 1.3] as V3, seed: 7});
  } else if (t < 85) {
    // SORE JAM 3: Arthur menunjuk aturan lalu jalan ke pintu kanan (tidak tembus dinding), Rey jongkok mengintip
    const [ax, az] = t < 70 ? pathAt([[1710, 0.9, 0.95], [1900, 1.35, 0.8], [2100, 1.35, 0.8]], f)
      : pathAt([[2100, 1.35, 0.8], [2280, 3.9, 0.6], [2550, 4.55, 2.05]], f);
    const artAct = t < 70 ? S(f, 57, [[0, 'walk', 'angry'], [120, 'point', 'rage'], [230, 'talk', 'angry'], [330, 'cross', 'rage']])
      : S(f, 70, [[0, 'cross', 'neutral'], [60, 'walk', 'neutral']]);
    P.push({who: 'arthur', p: [ax, 0, az], ...artAct, talk: true, gaze: [2.6, 1.3, -1.4] as V3, seed: 7});
    const [rx, rz] = t < 70 ? [-0.75, 1.85] : pathAt([[2100, -0.75, 1.85], [2280, -0.25, 1.95], [2550, 0.15, 1.9]], f);
    const reyAct = t < 70 ? S(f, 57, [[0, 'think', 'worried'], [140, 'point', 'surprised'], [260, 'talk', 'worried']])
      : S(f, 70, [[0, 'walk', 'surprised'], [150, 'slump', 'surprised'], [300, 'think', 'shock']]);
    P.push({who: 'rey6', p: [rx, t >= 73 ? -0.14 : 0, rz], sit: t >= 73, ...reyAct, talk: true, gaze: [2.6, 1.3, -1.4] as V3, seed: 3});
  } else if (t < 107) {
    // TOKO SEPI: Arthur keluar lewat pintu (berhenti di pintu, lalu hilang), Rey kaget lompat, jalan mendekat
    if (t < 90.5) {
      const [ax, az] = pathAt([[2550, 4.55, 2.05], [2715, 5.05, 2.2]], f);
      P.push({who: 'arthur', p: [ax, 0, az], act: 'walk', expr: 'neutral', seed: 7});
    }
    const [rx, rz] = t < 98.5 ? pathAt([[2550, 0.15, 1.9], [2800, 0.35, 1.75], [2955, 0.5, 1.6]], f)
      : t < 103 ? pathAt([[2955, 0.5, 1.6], [3010, 0.15, 1.95], [3090, 0.3, 1.85]], f) // mundur selangkah kaget
      : pathAt([[3090, 0.3, 1.85], [3150, 0.95, 1.1], [3210, 1.45, 0.55]], f); // lari kecil ke lemari
    const reyAct = t < 98.5 ? S(f, 85, [[0, 'walk', 'worried'], [180, 'slump', 'worried'], [300, 'think', 'surprised']])
      : t < 103 ? S(f, 98.5, [[0, 'bounce', 'shock'], [55, 'point', 'shock'], [100, 'bounce', 'shock']])
      : S(f, 103, [[0, 'walk', 'surprised']]);
    P.push({who: 'rey6', p: [rx, 0, rz], pace: t >= 103 ? 2.6 : 1.45, ...reyAct, talk: true, gaze: [2.6, 1.3, -1.4] as V3, seed: 3});
  } else {
    // KOMPAS + BEKU: Rey melangkah, dua tangan terangkat, sentuh kaca, lalu membeku
    const [rx, rz] = t < 117.5 ? pathAt([[3210, 1.45, 0.55], [3450, 1.55, 0.35], [3525, 1.6, 0.3]], f) : [1.6, 0.3];
    const reyAct = t < 117.5 ? S(f, 107, [[0, 'walk', 'surprised'], [130, 'present', 'shock'], [230, 'point', 'shock']])
      : t < 122.5 ? S(f, 117.5, [[0, 'point', 'shock'], [70, 'present', 'shock']])
      : {act: 'idle' as ActName, expr: 'shock' as E};
    P.push({who: 'rey6', p: [rx, t >= 109 && t < 117.5 ? -0.12 : 0, rz], sit: t >= 109 && t < 117.5, pace: 1.8, ...reyAct, talk: true, gaze: [2.6, 1.45, -1.2] as V3, seed: 3});
  }
  autoGaze(P, []);
  return {people: P, carts: [], extra: [], cars: [], meters: [], things: {}, clock: 15, nStoryCars: 0};
}
