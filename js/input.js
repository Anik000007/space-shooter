/* ───────────────────────────────────────────
   input.js — Keyboard & touch event handlers
─────────────────────────────────────────── */

(function initInput() {
  const PREVENT_KEYS = [' ', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'];

  // ── Keyboard ──────────────────────────────
  window.addEventListener('keydown', e => {
    keys[e.key] = true;
    if (PREVENT_KEYS.includes(e.key)) e.preventDefault();
  });

  window.addEventListener('keyup', e => {
    keys[e.key] = false;
  });

  // ── Touch (mobile) ────────────────────────
  const cvs = document.getElementById('c');

  cvs.addEventListener('touchstart', e => {
    e.preventDefault();
    const rect = cvs.getBoundingClientRect();
    touchStartX = e.touches[0].clientX - rect.left;

    // Tap fires a bullet
    if (gameState === 'playing') {
      keys[' '] = true;
      setTimeout(() => { keys[' '] = false; }, 120);
    }
  }, { passive: false });

  cvs.addEventListener('touchmove', e => {
    e.preventDefault();
    if (gameState !== 'playing') return;

    const rect  = cvs.getBoundingClientRect();
    const cx    = e.touches[0].clientX - rect.left;
    const scaleX = C.W / rect.width;
    const dx    = (cx - touchStartX) * scaleX;

    player.x   = Math.max(player.w / 2, Math.min(C.W - player.w / 2, player.x + dx));
    touchStartX = cx;
  }, { passive: false });

  cvs.addEventListener('touchend', e => {
    e.preventDefault();
  }, { passive: false });
}());
