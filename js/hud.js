/* ───────────────────────────────────────────
   hud.js — HUD DOM element updates
─────────────────────────────────────────── */

const scoreEl = document.getElementById('scoreEl');
const livesEl = document.getElementById('livesEl');
const levelEl = document.getElementById('levelEl');

function livesString(n) {
  return Array(Math.max(n, 0)).fill('♥').join(' ') || '—';
}

function updateHUD() {
  scoreEl.textContent = String(score).padStart(6, '0');
  livesEl.textContent = livesString(lives);
  levelEl.textContent = level;
}
