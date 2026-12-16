// DUA CETAKAN (rerun) — program penyerahan make.fun, ditulis sesi rebuild ini.
// Preflight modul + shots.json dua arah + cap screenshot, stage game/ dan
// screenshots/ ke MAKEFUN_OUTPUT_DIR (atau /output), lalu tulis dossier.json
// lewat buildDossier vendor dengan cap lomba edisi ini.
import {
  cpSync, existsSync, mkdirSync, readdirSync, readFileSync, rmSync,
  statSync, writeFileSync,
} from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError } from './vendor/makefun-game.ts';

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';

const CAPS = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 48 * 1024 * 1024,
  game_path_max_bytes: 1000,
};

function fail(message: string): never {
  console.error('DUA CETAKAN preflight gagal: ' + message);
  process.exit(1);
}

// 1. Modul game yang wajib ada.
const requiredModules = [
  'game/index.html',
  'game/src/config.js', 'game/src/random.js', 'game/src/scene.js',
  'game/src/mutate.js', 'game/src/world.js', 'game/src/render.js',
  'game/src/input.js', 'game/src/audio.js', 'game/src/shots.js',
  'game/src/main.js',
  'vendor/makefun-game.ts', 'shots.json', 'LICENSE',
];
for (const rel of requiredModules) {
  if (!existsSync(join(here, rel))) fail('berkas wajib hilang: ' + rel);
}

// 2. shots.json cocok dua arah dengan screenshots/, 3-4 berkas, tiap
//    screenshot di bawah cap byte.
let shots: unknown;
try {
  shots = JSON.parse(readFileSync(join(here, 'shots.json'), 'utf8'));
} catch {
  fail('shots.json tidak bisa dibaca sebagai JSON');
}
if (!Array.isArray(shots) ||
    shots.some((s) => !s || typeof s !== 'object' ||
      typeof (s as { name?: unknown }).name !== 'string')) {
  fail('shots.json harus array objek {name, query}');
}
const shotNames = (shots as { name: string }[]).map((s) => s.name);
if (shotNames.length < 3 || shotNames.length > 4) {
  fail('shots.json harus memuat 3-4 screenshot, dapat ' + shotNames.length);
}
const onDisk = readdirSync(join(here, 'screenshots'))
  .filter((name) => /\.(jpg|jpeg|png)$/i.test(name))
  .sort();
const listed = shotNames.map((name) => name.replace(/^screenshots\//, '')).sort();
if (JSON.stringify(onDisk) !== JSON.stringify(listed)) {
  fail('shots.json tidak cocok dua arah dengan screenshots/: disk=' +
    onDisk.join(',') + ' daftar=' + listed.join(','));
}
for (const name of onDisk) {
  const size = statSync(join(here, 'screenshots', name)).size;
  if (size > CAPS.screenshots.max_bytes) {
    fail('screenshot ' + name + ' sebesar ' + size + ' B melewati cap ' +
      CAPS.screenshots.max_bytes + ' B');
  }
}

// 3. Stage bersih ke direktori keluaran.
mkdirSync(outDir, { recursive: true });
for (const part of ['game', 'screenshots']) {
  rmSync(join(outDir, part), { recursive: true, force: true });
  cpSync(join(here, part), join(outDir, part), { recursive: true });
}

// 4. Dossier lewat vendor; DossierError jadi pesan + exit 1.
try {
  const dossier = buildDossier(outDir, CAPS);
  writeFileSync(join(outDir, 'dossier.json'), dossier);
  console.log('DUA CETAKAN: dossier.json ' + dossier.length +
    ' B tertulis ke ' + outDir + ' (cap dossier 1572864 B)');
} catch (err) {
  if (err instanceof DossierError) {
    console.error('DUA CETAKAN dossier ditolak: ' + err.message);
    process.exit(1);
  }
  throw err;
}
