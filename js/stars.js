/* ───────────────────────────────────────────
   stars.js — Scrolling starfield background
─────────────────────────────────────────── */

function initStars() {
  stars = [];
  for (let i = 0; i < C.STAR_COUNT; i++) {
    stars.push({
      x:     rand(0, C.W),
      y:     rand(0, C.H),
      r:     rand(0.5, 1.8),
      speed: rand(0.3, 1.2),
      alpha: rand(0.3, 1),
    });
  }
}

function updateStars() {
  for (const s of stars) {
    s.y += s.speed;
    if (s.y > C.H) { s.y = 0; s.x = rand(0, C.W); }
  }
}

function drawStars() {
  for (const s of stars) {
    ctx.globalAlpha = s.alpha;
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(s.x, s.y, s.r, s.r);
  }
  ctx.globalAlpha = 1;
}
