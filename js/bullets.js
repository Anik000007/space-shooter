/* ───────────────────────────────────────────
   bullets.js — Player & enemy bullet systems
─────────────────────────────────────────── */

function updateBullets() {
  // ── Move player bullets up ─────────────────
  for (const b of playerBullets) b.y -= C.BULLET_SPEED;
  playerBullets = playerBullets.filter(b => b.y > -10);

  // ── Move enemy bullets down ────────────────
  const ebSpeed = C.ENEMY_BULLET_SPEED + level * 0.3;
  for (const b of enemyBullets) b.y += ebSpeed;
  enemyBullets = enemyBullets.filter(b => b.y < C.H + 10);

  // ── Player bullet ↔ enemy collision ────────
  for (const b of playerBullets) {
    for (const e of enemies) {
      if (!e.alive) continue;
      if (Math.abs(b.x - e.x) < e.w / 2 && Math.abs(b.y - e.y) < e.h / 2) {
        e.alive  = false;
        b._dead  = true;
        score   += 10;
        spawnParticles(e.x, e.y, C.TIER_COLORS[e.tier]);
        updateHUD();
      }
    }
  }
  playerBullets = playerBullets.filter(b => !b._dead);

  // ── Enemy bullet ↔ player collision ────────
  if (player.invincible === 0) {
    for (const b of enemyBullets) {
      if (
        Math.abs(b.x - player.x) < player.w / 2 &&
        Math.abs(b.y - player.y) < player.h / 2
      ) {
        b._dead = true;
        lives--;
        player.invincible = C.INVINCIBLE_FRAMES;
        spawnParticles(player.x, player.y, C.PLAYER_COLOR);
        updateHUD();
        if (lives <= 0) { triggerDead(); return; }
      }
    }
    enemyBullets = enemyBullets.filter(b => !b._dead);
  }
}

function drawBullets() {
  // Player bullets — blue vertical bars
  ctx.fillStyle = C.PLAYER_BULLET_COLOR;
  for (const b of playerBullets) ctx.fillRect(b.x - 1.5, b.y - 6, 3, 10);

  // Enemy bullets — red vertical bars
  ctx.fillStyle = C.ENEMY_BULLET_COLOR;
  for (const b of enemyBullets)  ctx.fillRect(b.x - 1.5, b.y - 4, 3, 8);
}
