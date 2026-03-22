/* ───────────────────────────────────────────
   enemies.js — Enemy grid, movement, firing
─────────────────────────────────────────── */

function spawnEnemies() {
  enemies = [];
  const rows = Math.min(1 + level, C.MAX_ROWS);

  for (let r = 0; r < rows; r++) {
    for (let cl = 0; cl < C.COLS; cl++) {
      const tier = r < 1 ? 0 : r < 3 ? 1 : 2;
      enemies.push({
        x:     C.GRID_LEFT + cl * C.CELL_W + C.CELL_W / 2,
        y:     C.GRID_TOP  + r  * C.CELL_H,
        w:     24,
        h:     20,
        tier,
        alive: true,
      });
    }
  }

  enemyDir       = 1;
  enemyDropNext  = false;
  enemyMoveTimer = 0;
  enemyFireTimer = 0;
}

// Move interval shortens as enemies die or as level rises
function enemyMoveInterval() {
  const base  = Math.max(8, 28 - level * 3);
  const total = C.COLS * Math.min(1 + level, C.MAX_ROWS);
  const ratio = enemies.filter(e => e.alive).length / total;
  return Math.max(4, Math.floor(base * (0.3 + ratio * 0.7)));
}

// Fire interval shortens each level
function enemyFireInterval() {
  return Math.max(30, 120 - level * 12);
}

function updateEnemies() {
  const alive = enemies.filter(e => e.alive);
  if (alive.length === 0) return;

  // ── Movement ──────────────────────────────
  enemyMoveTimer++;
  if (enemyMoveTimer >= enemyMoveInterval()) {
    enemyMoveTimer = 0;

    if (enemyDropNext) {
      for (const e of enemies) e.y += C.CELL_H * 0.55;
      enemyDir      *= -1;
      enemyDropNext  = false;
    } else {
      const step = 8 + level * 1.5;
      for (const e of enemies) e.x += enemyDir * step;

      // Check if any alive enemy hit a side wall
      for (const e of alive) {
        if (e.x - e.w / 2 < 2 || e.x + e.w / 2 > C.W - 2) {
          enemyDropNext = true;
          break;
        }
      }
    }
  }

  // ── Shooting ──────────────────────────────
  enemyFireTimer++;
  if (enemyFireTimer >= enemyFireInterval()) {
    enemyFireTimer = 0;
    const shooter = alive[randInt(0, alive.length - 1)];
    if (shooter) {
      enemyBullets.push({ x: shooter.x, y: shooter.y + shooter.h / 2 + 4 });
    }
  }

  // ── Invasion check (game over) ─────────────
  for (const e of alive) {
    if (e.y + e.h / 2 >= C.PLAYER_Y - player.h / 2 - 10) {
      triggerDead();
      return;
    }
  }
}

function drawEnemies() {
  for (const e of enemies) {
    if (!e.alive) continue;

    // Inverted triangle (pointing down) with notched top
    const { x, y, w, h } = e;
    const halfW = w / 2;
    const notch  = w * 0.22;

    ctx.fillStyle = C.TIER_COLORS[e.tier];
    ctx.beginPath();
    ctx.moveTo(x,          y + h / 2);         // bottom tip
    ctx.lineTo(x + halfW,  y - h / 2);         // top-right
    ctx.lineTo(x + notch,  y - h / 2 + 5);    // notch-right
    ctx.lineTo(x,          y - h / 2);         // center top
    ctx.lineTo(x - notch,  y - h / 2 + 5);    // notch-left
    ctx.lineTo(x - halfW,  y - h / 2);         // top-left
    ctx.closePath();
    ctx.fill();
  }
}

function checkLevelClear() {
  if (gameState !== 'playing') return;
  if (enemies.filter(e => e.alive).length === 0) {
    level++;
    updateHUD();
    spawnEnemies();
  }
}
