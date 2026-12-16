// State machine permainan: title -> play -> orderDone -> play ... -> victory,
// dan play -> gameOver saat waktu habis (termasuk penalti salah klik).
import { ORDERS, SCORE, CLICK_PAD, DEFAULT_SEED } from './config.js';
import { buildOrder } from './mutate.js';

export function createGame(seed = DEFAULT_SEED) {
  return {
    seed,
    phase: 'title',
    orderIndex: 0,
    score: 0,
    combo: 0,
    bestCombo: 0,
    timeLeft: ORDERS[0].seconds,
    hintsLeft: SCORE.hintsPerOrder,
    base: null,
    altered: null,
    diffs: [],
    wrongMarks: [], // {x,y,age} tanda silang memudar, koordinat lokal
    hintId: null,
    hintAge: 0,
    lastTickSecond: null,
    message: '',
    events: [], // kejadian suara untuk lapisan audio: {type, combo}
  };
}

export function startOrder(game, orderIndex) {
  const order = ORDERS[orderIndex];
  const built = buildOrder(game.seed, orderIndex, order);
  game.orderIndex = orderIndex;
  game.base = built.base;
  game.altered = built.altered;
  game.diffs = built.diffs;
  game.timeLeft = order.seconds;
  game.hintsLeft = SCORE.hintsPerOrder;
  game.combo = 0;
  game.wrongMarks = [];
  game.hintId = null;
  game.hintAge = 0;
  game.lastTickSecond = null;
  game.phase = 'play';
  game.message = order.kilat ? 'Mode kilat! Tangan cepat, mata tajam!' : '';
  return game;
}

export function startGame(game) {
  game.score = 0;
  game.bestCombo = 0;
  return startOrder(game, 0);
}

export function remaining(game) {
  return game.diffs.filter((d) => !d.found).length;
}

// Klik di koordinat adegan lokal (sama untuk kedua panel).
// Mengembalikan 'found' | 'already' | 'wrong' | 'ignored'.
export function clickScene(game, x, y) {
  if (game.phase !== 'play') return 'ignored';
  const hit = game.diffs.find((d) => Math.hypot(d.x - x, d.y - y) <= d.r + CLICK_PAD);
  if (hit && hit.found) return 'already';
  if (hit) {
    hit.found = true;
    game.combo += 1;
    game.bestCombo = Math.max(game.bestCombo, game.combo);
    game.score += SCORE.find + (game.combo - 1) * SCORE.comboStep;
    if (game.hintId === hit.id) game.hintId = null;
    game.events.push({ type: 'find', combo: game.combo });
    if (remaining(game) === 0) finishOrder(game);
    return 'found';
  }
  game.combo = 0;
  game.score += SCORE.wrong;
  game.timeLeft -= SCORE.wrongSeconds;
  game.wrongMarks.push({ x, y, age: 0 });
  game.events.push({ type: 'wrong' });
  if (game.timeLeft <= 0) gameOver(game);
  return 'wrong';
}

export function useHint(game) {
  if (game.phase !== 'play' || game.hintsLeft <= 0) return null;
  const target = game.diffs.find((d) => !d.found);
  if (!target) return null;
  game.hintsLeft -= 1;
  game.score += SCORE.hint;
  game.hintId = target.id;
  game.hintAge = 0;
  game.events.push({ type: 'hint' });
  return target;
}

export function finishOrder(game) {
  const bonus = Math.max(0, Math.floor(game.timeLeft)) * SCORE.secondBonus;
  game.score += bonus;
  game.message = 'Bonus waktu +' + bonus;
  game.events.push({ type: 'orderDone' });
  game.phase = game.orderIndex >= ORDERS.length - 1 ? 'victory' : 'orderDone';
}

export function gameOver(game) {
  game.timeLeft = Math.max(0, game.timeLeft);
  game.phase = 'gameOver';
  game.events.push({ type: 'gameOver' });
}

// Tombol utama overlay / Enter / Spasi.
export function mainAction(game) {
  if (game.phase === 'title' || game.phase === 'gameOver' || game.phase === 'victory') {
    startGame(game);
  } else if (game.phase === 'orderDone') {
    startOrder(game, game.orderIndex + 1);
  }
  return game;
}

export function restartOrder(game) {
  if (game.phase === 'play' || game.phase === 'orderDone' || game.phase === 'gameOver') {
    const keepScore = game.score;
    startOrder(game, game.orderIndex);
    game.score = keepScore;
  }
  return game;
}

export function tick(game, dt) {
  for (const mark of game.wrongMarks) mark.age += dt;
  game.wrongMarks = game.wrongMarks.filter((m) => m.age < 0.9);
  if (game.hintId) {
    game.hintAge += dt;
    if (game.hintAge > 2.6) game.hintId = null;
  }
  if (game.phase !== 'play') return game;
  game.timeLeft -= dt;
  const whole = Math.ceil(game.timeLeft);
  if (whole <= 10 && whole > 0 && whole !== game.lastTickSecond) {
    game.lastTickSecond = whole;
    game.events.push({ type: 'tick' });
  }
  if (game.timeLeft <= 0) gameOver(game);
  return game;
}
