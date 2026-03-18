/* ───────────────────────────────────────────
   constants.js — Shared game constants
─────────────────────────────────────────── */

const C = Object.freeze({
  // Canvas
  W: 480,
  H: 520,

  // Grid
  COLS:      8,
  MAX_ROWS:  5,
  CELL_W:    48,
  CELL_H:    44,
  GRID_TOP:  60,
  get GRID_LEFT() { return (this.W - this.COLS * this.CELL_W) / 2; },

  // Player
  PLAYER_Y:      480,    // y-center of player ship
  PLAYER_SPEED:  4,
  SHOOT_COOLDOWN: 18,
  INVINCIBLE_FRAMES: 90, // 1.5 s @ 60 fps

  // Bullets
  BULLET_SPEED:       7,
  ENEMY_BULLET_SPEED: 3,

  // Particles
  PARTICLE_COUNT: 10,
  PARTICLE_LIFE:  30,

  // Stars
  STAR_COUNT: 80,

  // Colors
  TIER_COLORS: ['#ff4444', '#ffaa22', '#22ddbb'],
  PLAYER_COLOR: '#44aaff',
  PLAYER_BULLET_COLOR: '#5599ff',
  ENEMY_BULLET_COLOR:  '#ff4444',
  THRUSTER_COLOR: '#ffdd00',
  BG_COLOR: '#0a0a1a',
});
