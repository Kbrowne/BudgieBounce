// =========================================================================
// 3. INPUT STATE
// =========================================================================
const keys = { left: false, right: false, up: false, jump: false, fly: false, down: false };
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
  if (!el) return;
  let activeTouchId = null;
  const down = (e) => {
    e.preventDefault();
    AudioEngine.init();
    if (e.changedTouches && e.changedTouches.length > 0) {
      if (activeTouchId !== null) return;
      activeTouchId = e.changedTouches[0].identifier;
    }
    if (isJump && !keys[keyName]) jumpJustPressed = true;
    keys[keyName] = true;
    el.classList.add('active');
  };
  const up = (e) => {
    if (e.changedTouches) {
      let matched = false;
      for (const t of e.changedTouches) {
        if (t.identifier === activeTouchId) {
          matched = true;
          break;
        }
      }
      if (!matched) return;
      activeTouchId = null;
    }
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
bindTouch('btn-jump', 'jump', true);

// Virtual thumb joystick for mobile movement (left/right, plus up/down for cords & looking down)
(function bindJoystick() {
  const zone = document.getElementById('joystick-zone');
  const knob = document.getElementById('joystick-knob');
  if (!zone || !knob) return;

  let activeTouchId = null;
  let mouseDragging = false;

  function resetJoystick() {
    activeTouchId = null;
    mouseDragging = false;
    knob.classList.remove('dragging');
    knob.style.transform = 'translate(0px, 0px)';
    keys.left = false;
    keys.right = false;
    keys.up = false;
    keys.down = false;
  }

  function updateFromClient(clientX, clientY) {
    const rect = zone.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const maxR = rect.width * 0.34;

    let dx = clientX - cx;
    let dy = clientY - cy;
    const dist = Math.hypot(dx, dy);
    if (dist > maxR) {
      dx = (dx / dist) * maxR;
      dy = (dy / dist) * maxR;
    }

    knob.style.transform = `translate(${dx.toFixed(1)}px, ${dy.toFixed(1)}px)`;

    const deadX = maxR * 0.26;
    const deadY = maxR * 0.42;
    keys.left = dx < -deadX;
    keys.right = dx > deadX;
    keys.up = dy < -deadY && Math.abs(dy) > Math.abs(dx) * 0.85;
    keys.down = dy > deadY && Math.abs(dy) > Math.abs(dx) * 0.85;
  }

  zone.addEventListener('touchstart', (e) => {
    e.preventDefault();
    AudioEngine.init();
    if (activeTouchId !== null) return;
    const t = e.changedTouches[0];
    if (!t) return;
    activeTouchId = t.identifier;
    knob.classList.add('dragging');
    updateFromClient(t.clientX, t.clientY);
  }, { passive: false });

  window.addEventListener('touchmove', (e) => {
    if (activeTouchId === null) return;
    for (const t of e.changedTouches) {
      if (t.identifier === activeTouchId) {
        e.preventDefault();
        updateFromClient(t.clientX, t.clientY);
        break;
      }
    }
  }, { passive: false });

  const endTouch = (e) => {
    if (activeTouchId === null) return;
    for (const t of e.changedTouches) {
      if (t.identifier === activeTouchId) {
        resetJoystick();
        break;
      }
    }
  };
  window.addEventListener('touchend', endTouch, { passive: true });
  window.addEventListener('touchcancel', endTouch, { passive: true });

  // Mouse fallback for desktop touch emulation / testing
  zone.addEventListener('mousedown', (e) => {
    e.preventDefault();
    AudioEngine.init();
    mouseDragging = true;
    knob.classList.add('dragging');
    updateFromClient(e.clientX, e.clientY);
  });
  window.addEventListener('mousemove', (e) => {
    if (!mouseDragging) return;
    updateFromClient(e.clientX, e.clientY);
  });
  window.addEventListener('mouseup', () => {
    if (mouseDragging) resetJoystick();
  });

  window.addEventListener('blur', () => {
    resetJoystick();
    keys.jump = false;
    keys.fly = false;
  });
})();

// Reliably enable on-screen controls on touch devices in both portrait and landscape
(function detectTouchControls() {
  const isCoarse = window.matchMedia && window.matchMedia('(hover: none), (pointer: coarse)').matches;
  const isMobileTouch = (navigator.maxTouchPoints > 0 || 'ontouchstart' in window)
    && Math.min(window.screen.width, window.screen.height) <= 950;
  if (isCoarse || isMobileTouch) {
    document.body.classList.add('touch-device');
  }
  window.addEventListener('touchstart', () => {
    document.body.classList.add('touch-device');
  }, { once: true, passive: true });
})();
