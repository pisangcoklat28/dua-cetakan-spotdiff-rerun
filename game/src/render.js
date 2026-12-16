// Pelukis canvas: dua cetakan foto berbingkai kayu di atas kertas foto,
// adegan halaman kampung prosedural, HUD Bahasa Indonesia.
import { W, H, PANEL, ORDERS, MAIN_BUTTON } from './config.js';
import { remaining } from './world.js';

const INK = '#3d2c1e';

function rr(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
}
function circle(ctx, x, y, r, fill) {
  ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2);
  if (fill) { ctx.fillStyle = fill; ctx.fill(); }
}
function line(ctx, x1, y1, x2, y2, color, width = 3) {
  ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2);
  ctx.strokeStyle = color; ctx.lineWidth = width; ctx.lineCap = 'round'; ctx.stroke();
}
function text(ctx, str, x, y, size, color = INK, align = 'center', weight = 'bold') {
  ctx.fillStyle = color;
  ctx.font = `${weight} ${size}px Georgia, 'Times New Roman', serif`;
  ctx.textAlign = align; ctx.textBaseline = 'middle';
  ctx.fillText(str, x, y);
}

// ---------- adegan lokal satu panel ----------
function drawScene(ctx, s, kilat) {
  const grad = ctx.createLinearGradient(0, 0, 0, 470);
  grad.addColorStop(0, kilat ? '#3b2d5c' : s.sky[0]);
  grad.addColorStop(0.72, kilat ? '#7a4a6e' : s.sky[1]);
  grad.addColorStop(1, kilat ? '#5c4a3a' : '#d9edc2');
  ctx.fillStyle = grad; ctx.fillRect(0, 0, 560, 470);
  // bukit latar
  ctx.fillStyle = kilat ? '#4a5d4f' : '#a7c957';
  ctx.beginPath(); ctx.moveTo(0, 350);
  ctx.quadraticCurveTo(120, 268, 280, 330);
  ctx.quadraticCurveTo(420, 272, 560, 338);
  ctx.lineTo(560, 470); ctx.lineTo(0, 470); ctx.closePath(); ctx.fill();
  // tanah
  ctx.fillStyle = kilat ? '#6b543a' : '#e9d8a6'; ctx.fillRect(0, 350, 560, 120);
  ctx.fillStyle = kilat ? '#7d6547' : '#dcc48d'; ctx.fillRect(0, 350, 560, 10);

  // matahari + awan + burung + layang-layang
  circle(ctx, s.sun.x, 58, 30, s.sun.color);
  circle(ctx, s.sun.x, 58, 38, null);
  ctx.strokeStyle = s.sun.color; ctx.lineWidth = 4;
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    line(ctx, s.sun.x + Math.cos(a) * 36, 58 + Math.sin(a) * 36,
      s.sun.x + Math.cos(a) * 46, 58 + Math.sin(a) * 46, s.sun.color, 4);
  }
  const cloudAt = (x, y, k) => {
    ctx.fillStyle = kilat ? '#cfc4e8' : '#ffffff';
    for (const [dx, dy, r] of [[0, 0, 24], [24, 4, 18], [-24, 5, 17], [4, -10, 18]]) {
      circle(ctx, x + dx * k, y + dy * k, r * k, ctx.fillStyle);
    }
  };
  cloudAt(110 + s.cloudShift, 58, 1);
  cloudAt(215 + s.cloudShift, 44, 0.75);
  if (s.clouds >= 3) cloudAt(330 + s.cloudShift, 66, 0.85);
  ctx.strokeStyle = INK; ctx.lineWidth = 2.5;
  for (let i = 0; i < s.birds; i++) {
    const bx = 226 + i * 34, by = 112 + (i % 2) * 14;
    ctx.beginPath(); ctx.arc(bx - 8, by, 8, Math.PI * 1.15, Math.PI * 1.95); ctx.stroke();
    ctx.beginPath(); ctx.arc(bx + 8, by, 8, Math.PI * 1.05, Math.PI * 1.85); ctx.stroke();
  }
  if (s.kite.on) {
    ctx.save(); ctx.translate(392, 92); ctx.rotate(0.2);
    ctx.fillStyle = s.kite.color;
    ctx.beginPath(); ctx.moveTo(0, -26); ctx.lineTo(18, 0); ctx.lineTo(0, 30); ctx.lineTo(-18, 0);
    ctx.closePath(); ctx.fill();
    line(ctx, 0, -26, 0, 30, 'rgba(0,0,0,0.25)', 2);
    ctx.restore();
    ctx.beginPath(); ctx.moveTo(392, 122);
    ctx.quadraticCurveTo(372, 152, 386, 182);
    ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.stroke();
  }

  // umbul-umbul melintang
  ctx.beginPath(); ctx.moveTo(36, 92); ctx.quadraticCurveTo(140, 132, 248, 96);
  ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.stroke();
  const flagColors = ['#e63946', '#f2cc8f', '#2a9d8f', '#4361ee', '#ef476f', '#ffd60a', '#06d6a0', '#f77f00'];
  for (let i = 0; i < s.flags; i++) {
    const t = (i + 0.5) / 8;
    const fx = 36 + t * 212, fy = 92 + Math.sin(t * Math.PI) * 26 + t * 4;
    ctx.fillStyle = flagColors[i % flagColors.length];
    ctx.beginPath(); ctx.moveTo(fx - 9, fy); ctx.lineTo(fx + 9, fy); ctx.lineTo(fx, fy + 26);
    ctx.closePath(); ctx.fill();
  }

  // rumah studio
  ctx.fillStyle = s.wall; ctx.fillRect(66, 196, 204, 158);
  ctx.strokeStyle = 'rgba(61,44,30,0.35)'; ctx.lineWidth = 2; ctx.strokeRect(66, 196, 204, 158);
  ctx.fillStyle = s.roof;
  ctx.beginPath(); ctx.moveTo(48, 200); ctx.lineTo(168, 128); ctx.lineTo(288, 200);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(0,0,0,0.22)';
  for (let i = 0; i < 4; i++) line(ctx, 74 + i * 8, 188 - i * 13, 262 - i * 8, 188 - i * 13, 'rgba(0,0,0,0.18)', 3);
  // papan nama
  rr(ctx, 80, 206, 176, 32, 5); ctx.fillStyle = '#fff8e7'; ctx.fill();
  ctx.strokeStyle = '#8d5a3b'; ctx.lineWidth = 3; ctx.stroke();
  text(ctx, s.sign, 168, 223, s.sign.length > 17 ? 13 : 14, '#7f4f24');
  // jendela
  const windowAt = (x, curtain, open) => {
    ctx.fillStyle = open ? '#2b2118' : curtain; ctx.fillRect(x - 24, 256, 48, 54);
    ctx.strokeStyle = '#8d5a3b'; ctx.lineWidth = 4; ctx.strokeRect(x - 24, 256, 48, 54);
    line(ctx, x, 256, x, 310, '#8d5a3b', 3);
    if (!open) { line(ctx, x - 24, 272, x + 24, 272, 'rgba(255,255,255,0.5)', 3); }
  };
  windowAt(96, s.winL, false);
  windowAt(240, s.winR.curtain, s.winR.open);
  // pintu
  if (s.door.open) {
    ctx.fillStyle = '#2b2118'; ctx.fillRect(144, 262, 48, 92);
    ctx.fillStyle = s.door.color;
    ctx.beginPath(); ctx.moveTo(144, 262); ctx.lineTo(118, 276); ctx.lineTo(118, 354); ctx.lineTo(144, 354);
    ctx.closePath(); ctx.fill();
  } else {
    ctx.fillStyle = s.door.color; ctx.fillRect(144, 262, 48, 92);
    ctx.strokeStyle = 'rgba(0,0,0,0.3)'; ctx.lineWidth = 3; ctx.strokeRect(152, 272, 32, 34);
    circle(ctx, 184, 312, 4, '#ffd60a');
  }

  // jemuran
  line(ctx, 282, 176, 282, 232, '#8d5a3b', 4);
  line(ctx, 380, 176, 380, 232, '#8d5a3b', 4);
  ctx.beginPath(); ctx.moveTo(282, 182); ctx.quadraticCurveTo(331, 198, 380, 182);
  ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.stroke();
  const cloth = ['#ef476f', '#ffd60a', '#06d6a0', '#4361ee', '#f77f00'];
  for (let i = 0; i < s.laundry; i++) {
    const cx = 292 + i * 19, cy = 186 + Math.sin((i + 1) / 6 * Math.PI) * 8;
    ctx.fillStyle = cloth[i % cloth.length];
    ctx.fillRect(cx, cy, 15, 24);
  }

  // pohon mangga
  ctx.fillStyle = '#7f4f24'; ctx.fillRect(444, 268, 16, 88);
  for (const [dx, dy, r] of [[0, -34, 52], [-42, -6, 38], [42, -8, 40], [0, 8, 44]]) {
    circle(ctx, 452 + dx, 238 + dy, r, s.treeLeaf);
  }
  const mangoSpots = [[424, 216], [462, 202], [488, 234], [440, 252], [474, 262], [416, 246], [496, 206], [452, 228]];
  for (let i = 0; i < s.mangoes; i++) {
    const [mx, my] = mangoSpots[i % mangoSpots.length];
    circle(ctx, mx, my, 8, '#ffb703');
    circle(ctx, mx - 2, my - 2, 3, '#ffd60a');
  }

  // warung
  ctx.fillStyle = '#f6e7c8'; ctx.fillRect(312, 292, 88, 62);
  ctx.strokeStyle = 'rgba(61,44,30,0.4)'; ctx.lineWidth = 2; ctx.strokeRect(312, 292, 88, 62);
  ctx.fillStyle = s.warungTent;
  ctx.beginPath(); ctx.moveTo(302, 294); ctx.lineTo(356, 262); ctx.lineTo(410, 294); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#8d5a3b'; ctx.fillRect(312, 330, 88, 8);
  for (let i = 0; i < s.jars; i++) {
    const jx = 322 + i * 19;
    rr(ctx, jx, 308, 14, 22, 3); ctx.fillStyle = ['#ef476f', '#ffd60a', '#06d6a0', '#4361ee', '#f77f00'][i % 5]; ctx.fill();
    ctx.fillStyle = '#5c3a21'; ctx.fillRect(jx + 2, 304, 10, 5);
  }

  // pagar bambu kanan + lampu + penunjuk
  ctx.strokeStyle = '#b08968'; ctx.lineWidth = 5;
  for (let i = 0; i < 5; i++) line(ctx, 508 + i * 12, 330, 508 + i * 12, 392, '#b08968', 5);
  line(ctx, 502, 348, 560, 348, '#96705a', 4);
  line(ctx, 36, 252, 36, 356, '#5c3a21', 6);
  if (s.lampOn || kilat) {
    const glow = ctx.createRadialGradient(36, 244, 4, 36, 244, 52);
    glow.addColorStop(0, 'rgba(255,214,10,0.85)'); glow.addColorStop(1, 'rgba(255,214,10,0)');
    ctx.fillStyle = glow; circle(ctx, 36, 244, 52, glow);
  }
  circle(ctx, 36, 244, 13, s.lampOn || kilat ? '#ffd60a' : '#e9ecef');
  ctx.strokeStyle = '#5c3a21'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.arc(36, 244, 13, 0, Math.PI * 2); ctx.stroke();
  line(ctx, 528, 292, 528, 356, '#7f4f24', 6);
  ctx.save(); ctx.translate(528, 312); ctx.scale(s.signDir, 1);
  ctx.fillStyle = '#fff8e7';
  ctx.beginPath(); ctx.moveTo(-34, -13); ctx.lineTo(18, -13); ctx.lineTo(36, 0); ctx.lineTo(18, 13); ctx.lineTo(-34, 13);
  ctx.closePath(); ctx.fill(); ctx.strokeStyle = '#8d5a3b'; ctx.lineWidth = 2.5; ctx.stroke();
  text(ctx, 'PASAR', -4, 1, 13, '#7f4f24');
  ctx.restore();

  // becak
  ctx.strokeStyle = INK; ctx.lineWidth = 4;
  for (const wx of [52, 96, 122]) { ctx.beginPath(); ctx.arc(wx, 428, 17, 0, Math.PI * 2); ctx.stroke(); }
  ctx.fillStyle = s.becak.body;
  rr(ctx, 40, 384, 66, 34, 12); ctx.fill();
  rr(ctx, 96, 372, 34, 26, 8); ctx.fill();
  line(ctx, 106, 398, 122, 428, INK, 4);
  if (s.becak.umbrella) {
    ctx.fillStyle = '#e63946';
    ctx.beginPath(); ctx.arc(72, 384, 40, Math.PI, 0); ctx.closePath(); ctx.fill();
    line(ctx, 72, 344, 72, 384, INK, 3);
  }
  // sepeda
  ctx.strokeStyle = INK; ctx.lineWidth = 4;
  for (const wx of [468, 532]) { ctx.beginPath(); ctx.arc(wx, 428, 20, 0, Math.PI * 2); ctx.stroke(); }
  line(ctx, 468, 428, 494, 392, s.bike, 5);
  line(ctx, 494, 392, 524, 396, s.bike, 5);
  line(ctx, 524, 396, 532, 428, s.bike, 5);
  line(ctx, 494, 392, 500, 428, s.bike, 5);
  line(ctx, 500, 428, 468, 428, s.bike, 4);
  line(ctx, 486, 388, 502, 388, INK, 5);
  line(ctx, 524, 396, 518, 382, INK, 4);

  // keluarga bernama
  const person = (x, y, shirt, skin, hat) => {
    line(ctx, x, y + 22, x - 10, y + 52, '#3d405b', 7);
    line(ctx, x, y + 22, x + 10, y + 52, '#3d405b', 7);
    rr(ctx, x - 15, y - 12, 30, 38, 9); ctx.fillStyle = shirt; ctx.fill();
    line(ctx, x - 14, y - 4, x - 24, y + 18, shirt, 7);
    line(ctx, x + 14, y - 4, x + 24, y + 18, shirt, 7);
    circle(ctx, x, y - 26, 13, skin);
    ctx.fillStyle = '#2b2118';
    ctx.beginPath(); ctx.arc(x, y - 30, 13, Math.PI, 0); ctx.fill();
    if (hat) { ctx.fillStyle = hat; ctx.fillRect(x - 18, y - 34, 36, 6); circle(ctx, x, y - 36, 11, hat); }
    circle(ctx, x - 4, y - 25, 1.8, INK); circle(ctx, x + 4, y - 25, 1.8, INK);
    ctx.beginPath(); ctx.arc(x, y - 20, 5, 0.15 * Math.PI, 0.85 * Math.PI);
    ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.stroke();
  };
  person(128, 356, s.grandma, '#c68642', null);
  person(196, 352, s.father, '#a9714b', null);
  person(252, 356, s.mother, '#e0ac69', null);
  person(306, 368, s.kidShirt, '#e0ac69', s.kidHat);

  // kucing oren
  if (s.cat.on) {
    ctx.save(); ctx.translate(286, 424); ctx.scale(s.cat.dir, 1);
    ctx.fillStyle = '#f4842c';
    ctx.beginPath(); ctx.ellipse(0, 8, 24, 13, 0, 0, Math.PI * 2); ctx.fill();
    circle(ctx, 22, -2, 12, '#f4842c');
    for (const ex of [14, 28]) {
      ctx.beginPath(); ctx.moveTo(ex, -10); ctx.lineTo(ex + 3, -22); ctx.lineTo(ex + 8, -10);
      ctx.closePath(); ctx.fill();
    }
    ctx.strokeStyle = '#f4842c'; ctx.lineWidth = 6;
    ctx.beginPath(); ctx.moveTo(-22, 6); ctx.quadraticCurveTo(-38, -8, -30, -24); ctx.stroke();
    ctx.strokeStyle = '#c75b12'; ctx.lineWidth = 3;
    for (const sx of [-10, 0, 10]) line(ctx, sx, -2, sx, 14, '#c75b12', 3);
    circle(ctx, 26, -4, 2, INK);
    ctx.restore();
  }
  // ayam
  for (let i = 0; i < s.chickens; i++) {
    const ax = 160 + i * 36, ay = 432 + (i % 2) * 8;
    ctx.fillStyle = '#ffffff';
    ctx.beginPath(); ctx.ellipse(ax, ay, 16, 11, 0, 0, Math.PI * 2); ctx.fill();
    circle(ctx, ax + 14, ay - 10, 7, '#ffffff');
    circle(ctx, ax + 14, ay - 18, 4, '#e63946');
    ctx.fillStyle = '#f77f00';
    ctx.beginPath(); ctx.moveTo(ax + 20, ay - 10); ctx.lineTo(ax + 28, ay - 7); ctx.lineTo(ax + 20, ay - 4);
    ctx.closePath(); ctx.fill();
    line(ctx, ax - 4, ay + 10, ax - 4, ay + 18, '#f77f00', 2.5);
    line(ctx, ax + 5, ay + 10, ax + 5, ay + 18, '#f77f00', 2.5);
  }
  // pot bunga
  for (let i = 0; i < 3; i++) {
    const px = 304 + i * 28;
    ctx.fillStyle = '#bc6c25';
    ctx.beginPath(); ctx.moveTo(px - 11, 436); ctx.lineTo(px + 11, 436); ctx.lineTo(px + 8, 456); ctx.lineTo(px - 8, 456);
    ctx.closePath(); ctx.fill();
    line(ctx, px, 436, px, 420, '#40916c', 3);
    for (let p = 0; p < 5; p++) {
      const a = (p / 5) * Math.PI * 2;
      circle(ctx, px + Math.cos(a) * 7, 414 + Math.sin(a) * 7, 6, s.pots);
    }
    circle(ctx, px, 414, 4.5, '#fff3d6');
  }
  // ember sumur + batu setapak
  if (s.bucket) {
    ctx.fillStyle = '#4361ee';
    ctx.beginPath(); ctx.moveTo(414, 420); ctx.lineTo(442, 420); ctx.lineTo(438, 448); ctx.lineTo(418, 448);
    ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.arc(428, 420, 14, Math.PI, 0);
    ctx.strokeStyle = INK; ctx.lineWidth = 3; ctx.stroke();
    ctx.fillStyle = '#a8dadc'; ctx.fillRect(416, 420, 24, 5);
  }
  for (let i = 0; i < s.stones; i++) {
    const sx = 92 + i * 30;
    ctx.fillStyle = '#b8a88f';
    ctx.beginPath(); ctx.ellipse(sx, 452 + (i % 2) * 6, 15, 7, 0, 0, Math.PI * 2); ctx.fill();
  }
}

// ---------- bingkai + penanda ----------
function drawPanel(ctx, game, state, panelX, label, now) {
  const kilat = !!(ORDERS[game.orderIndex] && ORDERS[game.orderIndex].kilat);
  ctx.save();
  ctx.shadowColor = 'rgba(61,44,30,0.35)'; ctx.shadowBlur = 18; ctx.shadowOffsetY = 8;
  rr(ctx, panelX - 14, PANEL.y - 14, PANEL.w + 28, PANEL.h + 28, 10);
  ctx.fillStyle = '#8d5a3b'; ctx.fill();
  ctx.restore();
  rr(ctx, panelX - 6, PANEL.y - 6, PANEL.w + 12, PANEL.h + 12, 6);
  ctx.fillStyle = '#fff8e7'; ctx.fill();
  ctx.save();
  ctx.beginPath(); ctx.rect(panelX, PANEL.y, PANEL.w, PANEL.h); ctx.clip();
  ctx.translate(panelX, PANEL.y);
  drawScene(ctx, state, kilat);
  // cincin temuan di kedua panel
  for (const d of game.diffs) {
    if (!d.found) continue;
    ctx.beginPath(); ctx.arc(d.x, d.y, d.r * 0.72 + 8, 0, Math.PI * 2);
    ctx.strokeStyle = '#d90429'; ctx.lineWidth = 5; ctx.stroke();
    ctx.beginPath(); ctx.arc(d.x, d.y, d.r * 0.72 + 14, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(255,255,255,0.75)'; ctx.lineWidth = 2; ctx.stroke();
  }
  // cincin petunjuk kuning putus-putus berdenyut
  const hint = game.diffs.find((d) => d.id === game.hintId && !d.found);
  if (hint) {
    const pulse = 6 + Math.sin(now / 160) * 4;
    ctx.beginPath(); ctx.arc(hint.x, hint.y, hint.r * 0.72 + 10 + pulse, 0, Math.PI * 2);
    ctx.strokeStyle = '#ffd60a'; ctx.lineWidth = 6; ctx.setLineDash([12, 9]); ctx.stroke();
    ctx.setLineDash([]);
  }
  // tanda salah klik memudar
  for (const m of game.wrongMarks) {
    ctx.globalAlpha = Math.max(0, 1 - m.age / 0.9);
    line(ctx, m.x - 14, m.y - 14, m.x + 14, m.y + 14, '#d90429', 6);
    line(ctx, m.x + 14, m.y - 14, m.x - 14, m.y + 14, '#d90429', 6);
    ctx.globalAlpha = 1;
  }
  ctx.restore();
  text(ctx, label, panelX + PANEL.w / 2, PANEL.y - 20, 15, '#7f4f24');
}

// ---------- HUD + overlay ----------
function drawHud(ctx, game, now) {
  const order = ORDERS[game.orderIndex];
  text(ctx, 'DUA CETAKAN', W / 2, 42, 44, INK);
  text(ctx, 'Studio Foto Salim, Yogyakarta — Rani memeriksa cetakan yang diutak-atik sepupu iseng',
    W / 2, 78, 19, '#7f4f24', 'center', 'normal');
  text(ctx, 'Skor ' + game.score, 70, 112, 26, INK, 'left');
  const mid = game.combo > 1 ? `Kombo ×${game.combo}  ·  ${order.name}` : order.name;
  text(ctx, mid, W / 2, 112, 21, order.kilat ? '#9d0208' : INK);
  // bilah waktu
  const frac = Math.max(0, Math.min(1, game.timeLeft / order.seconds));
  rr(ctx, 900, 98, 240, 20, 10); ctx.fillStyle = '#e5d9bd'; ctx.fill();
  const urgent = game.timeLeft < 15 && game.phase === 'play';
  const blink = urgent && Math.floor(now / 280) % 2 === 0;
  rr(ctx, 900, 98, Math.max(14, 240 * frac), 20, 10);
  ctx.fillStyle = blink ? '#d90429' : urgent ? '#f77f00' : '#40916c'; ctx.fill();
  text(ctx, Math.max(0, Math.ceil(game.timeLeft)) + ' dtk', 1160, 109, 24,
    urgent ? '#d90429' : INK, 'left');
  // sisa perbedaan + titik temuan
  const left = remaining(game);
  text(ctx, 'Sisa perbedaan: ' + left, W / 2, 652, 26, INK);
  const total = game.diffs.length;
  for (let i = 0; i < total; i++) {
    circle(ctx, W / 2 - (total - 1) * 17 + i * 34, 684, 10,
      game.diffs[i] && game.diffs[i].found ? '#d90429' : '#e5d9bd');
    ctx.beginPath(); ctx.arc(W / 2 - (total - 1) * 17 + i * 34, 684, 10, 0, Math.PI * 2);
    ctx.strokeStyle = '#8d5a3b'; ctx.lineWidth = 2; ctx.stroke();
  }
  // tombol bawah
  const button = (x, label) => {
    rr(ctx, x, 648, 220, 48, 12); ctx.fillStyle = '#fff8e7'; ctx.fill();
    ctx.strokeStyle = '#8d5a3b'; ctx.lineWidth = 3; ctx.stroke();
    text(ctx, label, x + 110, 673, 21, '#7f4f24');
  };
  button(56, 'Ulangi (R)');
  button(1004, `Kaca Pembesar ×${game.hintsLeft} (H)`);
  if (game.message && game.phase === 'play') {
    text(ctx, game.message, W / 2, 626, 19, '#9d0208', 'center', 'normal');
  }
}

function drawOverlay(ctx, game) {
  ctx.fillStyle = 'rgba(43,33,24,0.45)'; ctx.fillRect(0, 0, W, H);
  rr(ctx, 340, 150, 600, 400, 22); ctx.fillStyle = '#fff8e7'; ctx.fill();
  ctx.strokeStyle = '#8d5a3b'; ctx.lineWidth = 5; ctx.stroke();
  let title = '', lines = [], btn = '';
  if (game.phase === 'title') {
    title = 'DUA CETAKAN';
    lines = [
      'Dua cetakan foto keluarga yang sama,',
      'tetapi satu diam-diam diubah sepupu iseng.',
      '',
      'Klik perbedaan di panel mana pun.',
      'Temuan +100, kombo beruntun bonus,',
      'salah klik −50 dan −5 detik, petunjuk −150.',
      'Selesaikan 6 pesanan — terakhir mode kilat!',
    ];
    btn = 'Mulai Memeriksa';
  } else if (game.phase === 'orderDone') {
    title = 'Pesanan Selesai!';
    lines = [ORDERS[game.orderIndex].name, '', game.message,
      'Skor sementara: ' + game.score, '',
      'Berikutnya: ' + ORDERS[game.orderIndex + 1].name];
    btn = 'Pesanan Berikutnya';
  } else if (game.phase === 'victory') {
    title = 'Semua Cetakan Beres!';
    lines = ['Rani menemukan semua ulah sepupu iseng.', '',
      'Skor akhir: ' + game.score,
      'Kombo terbaik: ×' + game.bestCombo];
    btn = 'Main Lagi';
  } else if (game.phase === 'gameOver') {
    title = 'Waktu Habis!';
    lines = ['Masih ada ' + remaining(game) + ' perbedaan bersembunyi.', '',
      'Skor: ' + game.score, 'Coba lagi, mata lebih pelan, klik lebih pasti.'];
    btn = 'Coba Lagi';
  }
  text(ctx, title, W / 2, 212, 42, INK);
  lines.forEach((ln, i) => text(ctx, ln, W / 2, 272 + i * 34, 22, '#5c4633', 'center', 'normal'));
  rr(ctx, MAIN_BUTTON.x, MAIN_BUTTON.y, MAIN_BUTTON.w, MAIN_BUTTON.h, 16);
  ctx.fillStyle = '#40916c'; ctx.fill();
  ctx.strokeStyle = '#2d6a4f'; ctx.lineWidth = 3; ctx.stroke();
  text(ctx, btn, W / 2, MAIN_BUTTON.y + 31, 26, '#ffffff');
}

export function draw(ctx, game, now = performance.now()) {
  ctx.fillStyle = '#f3e5c3'; ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = 'rgba(141,90,59,0.10)';
  for (let i = 0; i < 26; i++) ctx.fillRect((i * 173) % W, (i * 97) % H, 54, 3);
  if (game.base && game.altered) {
    drawPanel(ctx, game, game.base, PANEL.leftX, 'CETAKAN ASLI', now);
    drawPanel(ctx, game, game.altered, PANEL.rightX, 'CETAKAN KEDUA', now);
  }
  drawHud(ctx, game, now);
  if (game.phase !== 'play') drawOverlay(ctx, game);
}
