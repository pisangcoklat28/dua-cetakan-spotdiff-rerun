// DUA CETAKAN — konstanta desain Studio Foto Salim.
// Edisi rerun menambah Pesanan 6 mode kilat sebagai peningkatan kecil.
export const W = 1280;
export const H = 720;
export const PANEL = { w: 560, h: 470, y: 150, leftX: 56, rightX: 664 };
export const GROUND_Y = 350;
export const MIN_GAP = 74;
export const CLICK_PAD = 14;
export const DEFAULT_SEED = 12;

export const ORDERS = [
  { name: 'Pesanan 1 — Keluarga Bu Tini', diffs: 5, seconds: 120, subtle: 0.15 },
  { name: 'Pesanan 2 — Reuni RT 04', diffs: 6, seconds: 110, subtle: 0.30 },
  { name: 'Pesanan 3 — Lebaran di Rumah Nenek', diffs: 7, seconds: 100, subtle: 0.45 },
  { name: 'Pesanan 4 — Syukuran Warung Baru', diffs: 8, seconds: 90, subtle: 0.60 },
  { name: 'Pesanan 5 — Potret Terakhir Pak Salim', diffs: 10, seconds: 85, subtle: 0.75 },
  { name: 'Pesanan 6 — Cetakan Kilat Pasar Malam', diffs: 11, seconds: 70, subtle: 0.85, kilat: true },
];

export const SCORE = {
  find: 100,
  comboStep: 25,
  wrong: -50,
  wrongSeconds: 5,
  hint: -150,
  hintsPerOrder: 3,
  secondBonus: 2,
};

export const MAIN_BUTTON = { x: 490, y: 520, w: 300, h: 60 };
