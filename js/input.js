// =========================================================================
// 3. INPUT STATE
// =========================================================================
const keys = { left: false, right: false, jump: false, fly: false, down: false };
let jumpJustPressed = false;

window.addEventListener('keydown', (e) => {
  if (['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'Space'].includes(e.code)) {
    e.preventDefault();
  }
  if (e.code === 'KeyP' || e.code === 'Escape') {
    const instrEl = document.getElementById('instructions-overlay');
    if (e.code === 'Escape' && instrEl && !instrEl.classList.contains('hidden')) {
      closeInstructions();
      return;
    }
    if (game.state === 'playing' || game.state === 'paused') {
      togglePause();
    }
    return;
  }
  if (e.code === 'ArrowLeft' || e.code === 'KeyA') keys.left = true;
  if (e.code === 'ArrowRight' || e.code === 'KeyD') keys.right = true;
  if (e.code === 'ArrowDown' || e.code === 'KeyS') keys.down = true;
  if (e.code === 'Space' || e.code === 'ArrowUp' || e.code === 'KeyW') {
    if (!keys.jump) jumpJustPressed = true;
    keys.jump = true;
  }
  if (e.code === 'ShiftLeft' || e.code === 'ShiftRight' || e.code === 'KeyX') keys.fly = true;
});

window.addEventListener('keyup', (e) => {
  if (e.code === 'ArrowLeft' || e.code === 'KeyA') keys.left = false;
  if (e.code === 'ArrowRight' || e.code === 'KeyD') keys.right = false;
  if (e.code === 'ArrowDown' || e.code === 'KeyS') keys.down = false;
  if (e.code === 'Space' || e.code === 'ArrowUp' || e.code === 'KeyW') keys.jump = false;
  if (e.code === 'ShiftLeft' || e.code === 'ShiftRight' || e.code === 'KeyX') keys.fly = false;
});

function bindTouch(id, keyName, isJump = false) {
  const el = document.getElementById(id);
  const down = (e) => {
    e.preventDefault();
    AudioEngine.init();
    if (isJump && !keys[keyName]) jumpJustPressed = true;
    keys[keyName] = true;
    el.classList.add('active');
  };
  const up = (e) => {
    e.preventDefault();
    keys[keyName] = false;
    el.classList.remove('active');
  };
  el.addEventListener('touchstart', down, { passive: false });
  el.addEventListener('touchend', up, { passive: false });
  el.addEventListener('touchcancel', up, { passive: false });
  el.addEventListener('mousedown', down);
  el.addEventListener('mouseup', up);
  el.addEventListener('mouseleave', up);
}
bindTouch('btn-left', 'left');
bindTouch('btn-right', 'right');
bindTouch('btn-jump', 'jump', true);
