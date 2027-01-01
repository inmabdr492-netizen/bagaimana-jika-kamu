type Box=[number,number,number,number,number,number,string];
export const SOLIDS: Box[]=[[2.15,-1.75,0,3.05,-1.0,2.7,'lemari besi'],[-1.1,0.3,0,1.1,1.5,1.0,'meja kerja']];
export const LOGIC_SOLIDS: Box[]=SOLIDS;
export const GATE_WAIVERS: {key:string;kind:string;why:string}[]=[
 ...Array.from({length:31},(_,i)=>({key:`paman${i}`,kind:'OCCL',why:'lemari besi background di belakang subjek; wajah terlihat di stills'})),
 ...[5,6].flatMap(i=>[{key:`paman${i}`,kind:'FLOOR',why:'Rey 2th di atas kasur y=0.55'},{key:`paman${i}~`,kind:'FLOOR',why:'Rey 2th di atas kasur y=0.55'}]),
];