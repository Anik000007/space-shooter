/* ───────────────────────────────────────────
   main.js — Game loop, state machine, boot
─────────────────────────────────────────── */

// ── DOM refs ─────────────────────────────────
const startBtn = document.getElementById('startBtn');

// ── Canvas setup ─────────────────────────────
canvas = document.getElementById('c');
ctx    = canvas.getContext('2d');

// ── Game state transitions ────────────────────
function startGame() {
  score         = 0;
  lives         = 3;
  level         = 1;
  playerBullets = [];
  enemyBullets  = [];
  particles     = [];

  initStars();
  initPlayer();
  spawnEnemies();
  updateHUD();

  gameState = 'playing';
  startBtn.textContent = '[ RESTART ]';
}

function triggerDead() {
  gameState = 'dead';
  startBtn.textContent = '[ PLAY AGAIN ]';
}

// ── Overlay renderer ─────────────────────────
function drawOverlay(title, sub1, sub2) {
  ctx.fillStyle = 'rgba(10,10,26,0.78)';
  ctx.fillRect(0, 0, C.W, C.H);

  ctx.textAlign = 'center';

  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 36px "Courier New", monospace';
  ctx.fillText(title, C.W / 2, C.H / 2 - 30);

  if (sub1) {
    ctx.fillStyle = '#aaccff';
    ctx.font = '14px "Courier New", monospace';
    ctx.fillText(sub1, C.W / 2, C.H / 2 + 10);
  }

  if (sub2) {
    ctx.fillStyle = '#667799';
    ctx.fillText(sub2, C.W / 2, C.H / 2 + 34);
  }

  ctx.textAlign = 'left';
}

// ── Main loop ────────────────────────────────
function loop() {
  requestAnimationFrame(loop);

  // Clear canvas
  ctx.fillStyle = C.BG_COLOR;
  ctx.fillRect(0, 0, C.W, C.H);

  // Stars always scroll
  updateStars();
  drawStars();

  if (gameState === 'idle') {
    drawOverlay('SPACE SHOOTER', 'Press [ START ] to begin', 'DESTROY THE INVADERS');
    return;
  }

  if (gameState === 'playing') {
    updatePlayer();
    updateEnemies();
    updateBullets();
    updateParticles();
    checkLevelClear();
  }

  // Draw entities
  drawBullets();
  drawEnemies();
  drawPlayer();
  drawParticles();

  if (gameState === 'dead') {
    drawOverlay(
      'GAME OVER',
      `SCORE: ${String(score).padStart(6, '0')}`,
      'Press [ PLAY AGAIN ]'
    );
  }
}

// ── Button ───────────────────────────────────
startBtn.addEventListener('click', startGame);

// ── Boot ─────────────────────────────────────
initStars();
loop();
