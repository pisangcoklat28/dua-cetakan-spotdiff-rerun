// Mutasi ber-seed: cetakan kedua = klon keadaan dasar yang diubah tepat
// satu mutasi per elemen terpilih. Kelas loud = mencolok, subtle = halus.
import { ELEMENTS, buildBase, cloneState, elementById } from './scene.js';
import { MIN_GAP } from './config.js';
import { orderRng, pick, shuffled } from './random.js';

const M = (cls, desc, apply) => ({ cls, desc, apply });

export const MUTATIONS = {
  matahari: [
    M('loud', 'matahari jadi oranye', (s) => { s.sun.color = '#f77f00'; }),
    M('subtle', 'matahari geser kiri', (s) => { s.sun.x -= 26; }),
  ],
  awan: [
    M('loud', 'awan tinggal dua', (s) => { s.clouds = 2; }),
    M('subtle', 'awan geser kanan', (s) => { s.cloudShift += 22; }),
  ],
  burung: [
    M('subtle', 'burung jadi empat', (s) => { s.birds = 4; }),
    M('subtle', 'burung jadi dua', (s) => { s.birds = 2; }),
  ],
  layangan: [
    M('loud', 'layang-layang hilang', (s) => { s.kite.on = false; }),
    M('loud', 'layang-layang jadi biru', (s) => { s.kite.color = '#4361ee'; }),
  ],
  atap: [
    M('loud', 'atap jadi hijau lumut', (s) => { s.roof = '#588157'; }),
    M('subtle', 'atap cokelat lebih gelap', (s) => { s.roof = '#5c3a21'; }),
  ],
  papan: [
    M('subtle', 'papan jadi SALIN', (s) => { s.sign = 'STUDIO FOTO SALIN'; }),
    M('subtle', 'papan tambah tanda seru', (s) => { s.sign = 'STUDIO FOTO SALIM!'; }),
  ],
  pintu: [
    M('loud', 'pintu terbuka', (s) => { s.door.open = true; }),
    M('loud', 'pintu jadi hijau', (s) => { s.door.color = '#2d6a4f'; }),
  ],
  jendelaKiri: [
    M('loud', 'gorden kiri biru', (s) => { s.winL = '#4361ee'; }),
    M('subtle', 'gorden kiri merah muda terang', (s) => { s.winL = '#ff8fab'; }),
  ],
  jendelaKanan: [
    M('loud', 'jendela kanan terbuka gelap', (s) => { s.winR.open = true; }),
    M('loud', 'gorden kanan oranye pekat', (s) => { s.winR.curtain = '#e85d04'; }),
  ],
  pohon: [
    M('loud', 'daun mangga kuning-hijau', (s) => { s.treeLeaf = '#a7c957'; }),
    M('subtle', 'mangga bertambah dua', (s) => { s.mangoes += 2; }),
    M('subtle', 'mangga berkurang dua', (s) => { s.mangoes -= 2; }),
  ],
  warung: [
    M('loud', 'tenda warung biru', (s) => { s.warungTent = '#4361ee'; }),
    M('subtle', 'toples warung bertambah', (s) => { s.jars += 1; }),
    M('subtle', 'toples warung berkurang', (s) => { s.jars -= 1; }),
  ],
  jemuran: [
    M('subtle', 'jemuran bertambah satu', (s) => { s.laundry += 1; }),
    M('subtle', 'jemuran berkurang satu', (s) => { s.laundry -= 1; }),
  ],
  umbul: [
    M('subtle', 'umbul-umbul bertambah', (s) => { s.flags += 1; }),
    M('subtle', 'umbul-umbul berkurang', (s) => { s.flags -= 1; }),
  ],
  becak: [
    M('loud', 'badan becak hijau', (s) => { s.becak.body = '#40916c'; }),
    M('loud', 'payung becak hilang', (s) => { s.becak.umbrella = false; }),
  ],
  sepeda: [
    M('loud', 'sepeda jadi biru', (s) => { s.bike = '#4361ee'; }),
    M('subtle', 'sepeda merah lebih gelap', (s) => { s.bike = '#800e13'; }),
  ],
  kucing: [
    M('loud', 'kucing oren hilang', (s) => { s.cat.on = false; }),
    M('subtle', 'kucing berbalik arah', (s) => { s.cat.dir = -1; }),
  ],
  ayam: [
    M('subtle', 'ayam bertambah satu', (s) => { s.chickens += 1; }),
    M('subtle', 'ayam berkurang satu', (s) => { s.chickens -= 1; }),
  ],
  pot: [
    M('loud', 'bunga pot jadi biru', (s) => { s.pots = '#4361ee'; }),
    M('loud', 'bunga pot jadi kuning', (s) => { s.pots = '#ffd60a'; }),
  ],
  lampu: [
    M('loud', 'lampu jalan menyala', (s) => { s.lampOn = true; }),
  ],
  penunjuk: [
    M('loud', 'penunjuk PASAR berbalik arah', (s) => { s.signDir = -1; }),
  ],
  nenek: [
    M('loud', 'baju nenek ganti warna', (s) => { s.grandma = '#06d6a0'; }),
  ],
  ayah: [
    M('loud', 'kemeja ayah merah', (s) => { s.father = '#c1121f'; }),
    M('subtle', 'kemeja ayah biru lebih gelap', (s) => { s.father = '#1d3557'; }),
  ],
  ibu: [
    M('loud', 'baju ibu ganti warna', (s) => { s.mother = '#4361ee'; }),
  ],
  anak: [
    M('loud', 'topi anak hijau', (s) => { s.kidHat = '#40916c'; }),
    M('loud', 'baju anak merah', (s) => { s.kidShirt = '#c1121f'; }),
  ],
  ember: [
    M('loud', 'ember sumur hilang', (s) => { s.bucket = false; }),
  ],
  batu: [
    M('subtle', 'batu setapak bertambah', (s) => { s.stones += 1; }),
    M('subtle', 'batu setapak berkurang', (s) => { s.stones -= 1; }),
  ],
};

// Bangun pasangan cetakan untuk satu pesanan. Mengembalikan keadaan asli,
// keadaan diubah, dan daftar perbedaan {id,x,y,r,label,desc,found}.
export function buildOrder(seed, orderIndex, order) {
  const rng = orderRng(seed, orderIndex);
  const base = buildBase(rng);
  for (let attempt = 0; attempt < 200; attempt++) {
    const altered = cloneState(base);
    const chosen = [];
    for (const el of shuffled(rng, ELEMENTS)) {
      if (chosen.length >= order.diffs) break;
      if (chosen.some((c) => Math.hypot(c.x - el.x, c.y - el.y) < MIN_GAP)) continue;
      const options = MUTATIONS[el.id] || [];
      if (!options.length) continue;
      const wantSubtle = rng() < order.subtle;
      const pool = options.filter((m) => (wantSubtle ? m.cls === 'subtle' : m.cls === 'loud'));
      const mutation = pick(rng, pool.length ? pool : options);
      const before = JSON.stringify(altered);
      mutation.apply(altered);
      if (JSON.stringify(altered) === before) continue; // mutasi tak mengubah: buang
      chosen.push({ ...el, desc: mutation.desc, cls: mutation.cls, found: false });
    }
    if (chosen.length === order.diffs) {
      return { base, altered, diffs: chosen };
    }
  }
  throw new Error('gagal membangkitkan perbedaan pesanan ' + (orderIndex + 1));
}

export { elementById };
