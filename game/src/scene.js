// Keadaan adegan halaman kampung + daftar elemen yang bisa dimutasi.
// Koordinat lokal per panel foto (0..560, 0..470), tanah mulai y=350.
import { pick } from './random.js';

export const ELEMENTS = [
  { id: 'matahari', x: 478, y: 58, r: 34, label: 'matahari' },
  { id: 'awan', x: 150, y: 62, r: 52, label: 'awan' },
  { id: 'burung', x: 262, y: 118, r: 40, label: 'burung' },
  { id: 'layangan', x: 392, y: 96, r: 30, label: 'layang-layang' },
  { id: 'atap', x: 168, y: 168, r: 62, label: 'atap rumah' },
  { id: 'papan', x: 168, y: 222, r: 58, label: 'papan nama studio' },
  { id: 'pintu', x: 168, y: 302, r: 36, label: 'pintu' },
  { id: 'jendelaKiri', x: 96, y: 282, r: 32, label: 'jendela kiri' },
  { id: 'jendelaKanan', x: 240, y: 282, r: 32, label: 'jendela kanan' },
  { id: 'pohon', x: 452, y: 238, r: 58, label: 'pohon mangga' },
  { id: 'warung', x: 356, y: 306, r: 48, label: 'warung' },
  { id: 'jemuran', x: 330, y: 196, r: 52, label: 'jemuran' },
  { id: 'umbul', x: 140, y: 116, r: 66, label: 'umbul-umbul' },
  { id: 'becak', x: 84, y: 402, r: 46, label: 'becak' },
  { id: 'sepeda', x: 500, y: 404, r: 42, label: 'sepeda' },
  { id: 'kucing', x: 286, y: 424, r: 30, label: 'kucing oren' },
  { id: 'ayam', x: 196, y: 430, r: 44, label: 'ayam' },
  { id: 'pot', x: 330, y: 428, r: 40, label: 'pot bunga' },
  { id: 'lampu', x: 36, y: 300, r: 34, label: 'lampu jalan' },
  { id: 'penunjuk', x: 528, y: 318, r: 34, label: 'penunjuk PASAR' },
  { id: 'nenek', x: 128, y: 356, r: 34, label: 'nenek' },
  { id: 'ayah', x: 196, y: 352, r: 36, label: 'ayah' },
  { id: 'ibu', x: 252, y: 356, r: 34, label: 'ibu' },
  { id: 'anak', x: 306, y: 368, r: 30, label: 'anak bertopi' },
  { id: 'ember', x: 428, y: 428, r: 28, label: 'ember sumur' },
  { id: 'batu', x: 150, y: 452, r: 52, label: 'batu setapak' },
];

export function elementById(id) {
  return ELEMENTS.find((e) => e.id === id);
}

// Warna dasar sebagian dipilih RNG supaya tiap seed terasa cetakan baru.
// Nilai mutasi sengaja di luar daftar varian ini agar selalu berubah.
export function buildBase(rng) {
  return {
    sky: pick(rng, [['#9fdcf2', '#fdf0d5'], ['#a8e0f0', '#fdeec9'], ['#93d5ee', '#fff3d6']]),
    wall: pick(rng, ['#f2e3c6', '#f6e7c8', '#eeddb8']),
    roof: pick(rng, ['#9c6642', '#a9714b', '#8f5f3d']),
    sun: { x: 478, color: '#ffc93c' },
    clouds: 3, cloudShift: 0,
    birds: 3,
    kite: { on: true, color: '#e63946' },
    sign: 'STUDIO FOTO SALIM',
    door: { open: false, color: '#6a4c93' },
    winL: '#7ec8e3',
    winR: { open: false, curtain: '#f4a261' },
    treeLeaf: '#4c956c', mangoes: 6,
    warungTent: '#e76f51', jars: 4,
    laundry: 4, flags: 7,
    becak: { body: '#2a9d8f', umbrella: true },
    bike: '#d62828',
    cat: { on: true, dir: 1 },
    chickens: 3,
    pots: '#ef476f',
    lampOn: false,
    signDir: 1,
    grandma: pick(rng, ['#9d4edd', '#7b2cbf', '#a4133c']),
    father: pick(rng, ['#457b9d', '#3a6ea5', '#52796f']),
    mother: pick(rng, ['#e07a5f', '#d95d39', '#bc6c25']),
    kidHat: '#f2cc8f', kidShirt: '#81b29a',
    bucket: true,
    stones: 5,
  };
}

export function cloneState(state) {
  return JSON.parse(JSON.stringify(state));
}
