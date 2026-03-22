/* ───────────────────────────────────────────
   player.js — Player ship init, update, draw
─────────────────────────────────────────── */

function initPlayer() {
  player = {
    x:             C.W / 2,
    y:             C.PLAYER_Y,
    w:             28,
    h:             32,
    invincible:    0,   // countdown frames
    shootCooldown: 0,
  };
}

// Shared ship-drawing routine (used by player; enemy has own version)
function drawShip(x, y, w, h, color, thrusterOn) {
  const halfW = w / 2;
  const notch  = w * 0.22;

  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(x,          y - h / 2);         // tip
  ctx.lineTo(x + halfW,  y + h / 2);         // bottom-right
  ctx.lineTo(x + notch,  y + h / 2 - 6);    // notch-right
  ctx.lineTo(x,          y + h / 2);         // center bottom
  ctx.lineTo(x - notch,  y + h / 2 - 6);    // notch-left
  ctx.lineTo(x - halfW,  y + h / 2);         // bottom-left
  ctx.closePath();
  ctx.fill();

  if (thrusterOn) {
    ctx.fillStyle = C.THRUSTER_COLOR;
    ctx.fillRect(x - 5, y + h / 2, 10, randInt(4, 9));
  }
}

function updatePlayer() {
  // Horizontal movement
  if ((keys['ArrowLeft']  || keys['a'] || keys['A']) && player.x - player.w / 2 > 0) {
    player.x -= C.PLAYER_SPEED;
  }
  if ((keys['ArrowRight'] || keys['d'] || keys['D']) && player.x + player.w / 2 < C.W) {
    player.x += C.PLAYER_SPEED;
  }

  // Shooting
  if (player.shootCooldown > 0) player.shootCooldown--;
  if ((keys[' '] || keys['x'] || keys['X']) && player.shootCooldown === 0) {
    playerBullets.push({ x: player.x, y: player.y - player.h / 2 - 4 });
    player.shootCooldown = C.SHOOT_COOLDOWN;
  }

  // Invincibility countdown
  if (player.invincible > 0) player.invincible--;
}

function drawPlayer() {
  // Flash every 5 frames while invincible
  if (player.invincible > 0 && Math.floor(player.invincible / 5) % 2 === 0) return;
  drawShip(player.x, player.y, player.w, player.h, C.PLAYER_COLOR, true);
}
