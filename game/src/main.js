// Bootstrap: baca ?seed= dan ?shot=, jalankan loop render + timer.
import { DEFAULT_SEED } from './config.js';
import { createGame, startOrder, tick } from './world.js';
import { draw } from './render.js';
import { bindInput } from './input.js';
import { playEvent } from './audio.js';
import { stageShot } from './shots.js';

const params = new URLSearchParams(location.search);
const seedParam = Number.parseInt(params.get('seed') || '', 10);
const seed = Number.isFinite(seedParam) ? seedParam : DEFAULT_SEED;
const shot = params.get('shot');

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const game = createGame(seed);

if (shot) {
  stageShot(game, shot);
} else {
  startOrder(game, 0); // adegan hidup di belakang layar judul
  game.phase = 'title';
}
bindInput(canvas, game);

// Pegangan playtest: keadaan terbuka untuk harness uji di luar repo.
window.__game = game;
window.__ready = true;

let last = performance.now();
function frame(now) {
  const dt = Math.min(0.1, (now - last) / 1000);
  last = now;
  if (!shot) tick(game, dt);
  while (game.events.length) playEvent(game.events.shift());
  draw(ctx, game, now);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
