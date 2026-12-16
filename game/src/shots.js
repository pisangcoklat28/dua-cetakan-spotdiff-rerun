// Panggung screenshot dossier: mulai pesanan terkait, klik perbedaan
// pertama sebagai temuan sungguhan lewat jalur logika yang sama,
// atur skor/waktu tampilan, hapus umpan balik klik terakhir.
import { startGame, startOrder, clickScene, useHint } from './world.js';

export function stageShot(game, shot) {
  if (shot === 'title') {
    startOrder(game, 0); // adegan di belakang overlay judul
    game.phase = 'title';
    game.score = 0;
  } else if (shot === 'play') {
    startOrder(game, 1); // pesanan 2: 6 perbedaan
    for (let i = 0; i < 3; i++) {
      const d = game.diffs.find((x) => !x.found);
      clickScene(game, d.x, d.y);
    }
    game.timeLeft = 74;
  } else if (shot === 'hint') {
    startOrder(game, 2); // pesanan 3: 7 perbedaan
    for (let i = 0; i < 2; i++) {
      const d = game.diffs.find((x) => !x.found);
      clickScene(game, d.x, d.y);
    }
    useHint(game);
    game.timeLeft = 58;
  } else if (shot === 'complete') {
    startOrder(game, 0);
    for (const d of [...game.diffs]) clickScene(game, d.x, d.y);
    // fase orderDone, kedua cetakan bercincin penuh, sisa 0
  } else {
    startGame(game);
  }
  game.wrongMarks = [];
  game.events = [];
  return game;
}
