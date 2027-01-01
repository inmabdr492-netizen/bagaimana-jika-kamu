// CAMERA Paman Waktu v3 (perbaikan framing):
// - JANGAN gabung tokoh+prop besar dalam satu subjek: box prop raksasa memaksa kamera mundur
//   -> tokoh kecil + lantai kosong separuh frame (masalah stills lama).
// - Dialog/reaksi: single MCU (kepala besar). Aksi full-body: 'arms:' FS/MS (badan 50-75% frame).
// - Insert benda: prop box = bagian fokal saja (bantal+jam, permukaan meja, pintu lemari, kompas).
// - el rendah (0-2) untuk tokoh supaya lantai tidak memenuhi frame; el tinggi hanya insert meja.
// - az kecil (<=12) supaya kamera tidak menembus pilar/dinding samping.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
export const PROPS: Props = {
  bed: [[-2.1, 0.78, 1.05], [0.95, 0.42, 0.45]],
  table: [[-0.35, 1.02, 1.0], [0.72, 0.26, 0.42]],
  cabinet: [[2.6, 1.5, -1.1], [0.8, 1.32, 0.3]],
  locks: [[2.6, 1.35, -0.95], [0.42, 0.95, 0.2]],
  compass: [[2.6, 1.5, -1.3], [0.68, 0.68, 0.2]],
  wallclock: [[0.4, 2.8, -3.0], [0.58, 0.58, 0.15]],
  sign: [[-1.55, 2.78, -3.0], [1.28, 0.34, 0.1]],
};
export const TAKES: Take[] = [
  {name:'paman', why:'tokoh besar 50-75%, insert fokal, papan nama utuh, ending Rey besar', keys:[
    K(0,'arms:rey2','FS',-10,0,34,{push:1.08}),
    K(3.5,'rey2','MCU',-8,0,34,{move:'arc',lead:0.3,dur:0.9,push:1.06}),
    K(7,'prop:bed','MCU',-10,14,36,{move:'dolly',lead:0.25,dur:0.8,push:1.08}),
    K(11,'arms:rey2','FS',-8,0,34,{move:'arc',lead:0.3,dur:0.9,push:1.05}),
    K(15,'arthur','MCU',10,0,34,{move:'arc',lead:0.4,dur:1.2,push:1.07}),
    K(19.5,'arms:rey2','MS',-8,0,34,{move:'pullpush',bump:0.14,lead:0.2,dur:0.9,push:1.06}),
    K(23,'arms:arthur','FS',0,0,34,{move:'arc',lead:0.25,dur:0.8,push:1.07}),
    K(26.5,'prop:table','MCU',-10,22,36,{move:'whip',lead:0.15,dur:0.4,push:1.08}),
    K(30,'arms:rey6','FS',-10,2,34,{move:'dolly',lead:0.25,dur:0.8,push:1.06}),
    K(34,'arms:rey6','FS',10,0,34,{move:'arc',lead:0.25,dur:0.8,push:1.07}),
    K(38,'rey6','MCU',-10,0,34,{move:'whip',lead:0.15,dur:0.4,push:1.08}),
    K(42,'prop:table','MCU',8,24,36,{move:'dolly',lead:0.25,dur:0.8,push:1.08}),
    K(47,'arms:rey6','FS',-8,0,34,{move:'arc',lead:0.25,dur:0.8,push:1.06}),
    K(52.5,'arms:rey6','MS',-6,0,34,{move:'pullpush',bump:0.14,lead:0.2,dur:0.9,push:1.06}),
    K(55.5,'prop:cabinet','MCU',0,2,36,{move:'arc',lead:0.25,dur:0.8,push:1.05}),
    K(57.5,'prop:cabinet','MCU',10,0,36,{move:'whip',lead:0.15,dur:0.4,push:1.07}),
    K(61,'arthur','MCU',10,0,34,{move:'arc',lead:0.3,dur:0.9,push:1.07}),
    K(65,'arms:arthur','FS',10,0,34,{move:'dolly',lead:0.25,dur:0.8,push:1.07}),
    K(70,'arms:rey6','FS',-10,0,34,{move:'arc',lead:0.4,dur:1.2,push:1.07}),
    K(75,'prop:cabinet','MCU',10,0,36,{move:'arc',lead:0.3,dur:0.9,push:1.08}),
    K(80,'rey6','MCU',-8,0,34,{move:'pullpush',bump:0.14,lead:0.2,dur:0.9,push:1.06}),
    K(85,'arms:rey6','FS',12,0,36,{move:'arc',lead:0.3,dur:0.9,push:1.05}),
    K(90.5,'prop:wallclock','MCU',0,0,36,{move:'arc',lead:0.4,dur:1.2,push:1.08}),
    K(94,'rey6','MCU',-10,0,34,{move:'dolly',lead:0.25,dur:0.8,push:1.08}),
    K(98.5,'prop:locks','MCU',8,0,36,{move:'arc',lead:0.4,dur:1.2,push:1.08}),
    K(103,'arms:rey6','FS',-6,0,34,{move:'arc',lead:0.3,dur:0.9,push:1.06}),
    K(109,'prop:compass','MCU',8,0,36,{move:'dolly',lead:0.25,dur:0.9,push:1.08}),
    K(113,'arms:rey6','FS',-8,0,34,{move:'arc',lead:0.3,dur:0.9,push:1.06}),
    K(117.5,'prop:compass','MCU',6,0,34,{move:'dolly',lead:0.25,dur:0.8,push:1.09}),
    K(122.5,'rey6','MCU',-8,0,34,{move:'arc',lead:0.3,dur:0.9,push:1.06}),
    K(127.5,'arms:rey6','MS',-8,2,36,{move:'pullpush',bump:0.14,lead:0.2,dur:1.0,push:1.05}),
  ]},
];
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [{t:26.5,s:1},{t:57.5,s:1}];
export const FLASHES: Flash[] = [];
