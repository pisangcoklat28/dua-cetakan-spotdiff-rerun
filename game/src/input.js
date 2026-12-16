// Masukan tetikus + keyboard. Klik panel mana pun dipetakan ke
// koordinat adegan lokal yang sama.
import { PANEL, MAIN_BUTTON, W, H } from './config.js';
import { clickScene, useHint, mainAction, restartOrder } from './world.js';
import { ensureAudio } from './audio.js';

export function canvasPoint(canvas, event) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: (event.clientX - rect.left) * (W / rect.width),
    y: (event.clientY - rect.top) * (H / rect.height),
  };
}

export function panelLocal(point) {
  for (const panelX of [PANEL.leftX, PANEL.rightX]) {
    if (point.x >= panelX && point.x <= panelX + PANEL.w &&
        point.y >= PANEL.y && point.y <= PANEL.y + PANEL.h) {
      return { x: point.x - panelX, y: point.y - PANEL.y };
    }
  }
  return null;
}

const inRect = (p, r) => p.x >= r.x && p.x <= r.x + r.w && p.y >= r.y && p.y <= r.y + r.h;

export function bindInput(canvas, game) {
  canvas.addEventListener('pointerdown', (event) => {
    ensureAudio();
    const point = canvasPoint(canvas, event);
    if (game.phase !== 'play') {
      if (inRect(point, MAIN_BUTTON)) mainAction(game);
      return;
    }
    if (inRect(point, { x: 56, y: 648, w: 220, h: 48 })) { restartOrder(game); return; }
    if (inRect(point, { x: 1004, y: 648, w: 220, h: 48 })) { useHint(game); return; }
    const local = panelLocal(point);
    if (local) clickScene(game, local.x, local.y);
  });
  window.addEventListener('keydown', (event) => {
    ensureAudio();
    const key = event.key.toLowerCase();
    if (key === 'h') useHint(game);
    else if (key === 'r') restartOrder(game);
    else if (key === 'enter' || key === ' ') {
      event.preventDefault();
      if (game.phase !== 'play') mainAction(game);
    }
  });
}
