/* ───────────────────────────────────────────
   state.js — Mutable game state
─────────────────────────────────────────── */

// Canvas & context (set in main.js after DOM ready)
let canvas, ctx;

// Game state machine: 'idle' | 'playing' | 'dead'
let gameState = 'idle';

// Core stats
let score = 0;
let lives = 3;
let level = 1;

// Entity lists
let stars         = [];
let particles     = [];
let playerBullets = [];
let enemyBullets  = [];
let enemies       = [];

// Player object
let player = null;

// Enemy movement bookkeeping
let enemyDir       = 1;
let enemyDropNext  = false;
let enemyMoveTimer = 0;
let enemyFireTimer = 0;

// Input state
let keys = {};

// Touch state
let touchStartX = null;

// ── Helpers ──────────────────────────────────
function rand(min, max)    { return Math.random() * (max - min) + min; }
function randInt(min, max) { return Math.floor(rand(min, max + 1)); }
