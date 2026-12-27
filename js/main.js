// =========================================================================
// 9. MAIN LOOP & UI LISTENERS
// =========================================================================
let lastTime = performance.now();
function gameLoop(now) {
  const dt = Math.min(0.033, (now - lastTime) / 1000);
  lastTime = now;
  update(dt);
  render();
  requestAnimationFrame(gameLoop);
}

function selectLevelButton(idx) {
  currentLevelIndex = idx;
  const ids = ['lvl1-btn', 'lvl2-btn', 'lvl3-btn', 'lvl4-btn'];
  ids.forEach((id, i) => {
    const el = document.getElementById(id);
    if (!el) return;
    const hiddenCls = (i === 3 && !christmasUnlocked) ? 'hidden ' : '';
    const baseTile = 'level-select-btn w-[104px] h-[104px] p-2 rounded-2xl border-2 cursor-pointer flex flex-col items-center justify-center gap-1 leading-tight transition-all ';
    if (i === 3) {
      el.className = hiddenCls + baseTile + (i === idx
        ? 'border-[#7f1d1d] bg-emerald-300 text-[#14532d] shadow-md -translate-y-0.5'
        : 'border-[#7f1d1d] bg-emerald-100 text-emerald-900 hover:bg-emerald-200/80');
    } else {
      el.className = baseTile + (i === idx
        ? 'border-[#59330a] bg-amber-300 text-[#4a2805] shadow-md -translate-y-0.5'
        : 'border-[#59330a] bg-amber-100 text-[#59330a] hover:bg-amber-200/80');
    }
  });
}
document.getElementById('lvl1-btn').addEventListener('click', () => selectLevelButton(0));
document.getElementById('lvl2-btn').addEventListener('click', () => selectLevelButton(1));
document.getElementById('lvl3-btn').addEventListener('click', () => selectLevelButton(2));
document.getElementById('lvl4-btn').addEventListener('click', () => {
  if (christmasUnlocked) selectLevelButton(3);
});
function openInstructions() {
  document.getElementById('start-overlay').classList.add('hidden');
  document.getElementById('instructions-overlay').classList.remove('hidden');
}
function closeInstructions() {
  document.getElementById('instructions-overlay').classList.add('hidden');
  document.getElementById('start-overlay').classList.remove('hidden');
  drawPreview();
}
document.getElementById('start-btn').addEventListener('click', () => startGame(currentLevelIndex));
document.getElementById('instructions-btn').addEventListener('click', () => openInstructions());
document.getElementById('instructions-back-btn').addEventListener('click', () => closeInstructions());
document.getElementById('restart-btn').addEventListener('click', () => startGame(currentLevelIndex));
document.getElementById('end-title-btn').addEventListener('click', () => returnToTitle());
document.getElementById('next-level-btn').addEventListener('click', () => {
  const nextIdx = Math.min(levels.length - 1, currentLevelIndex + 1);
  if (levels[nextIdx].secret && !christmasUnlocked) return;
  startGame(nextIdx);
});
document.getElementById('pause-btn').addEventListener('click', () => togglePause());

const fullscreenBtn = document.getElementById('fullscreen-btn');
const fullscreenIcon = document.getElementById('fullscreen-icon');
function updateFullscreenIcon() {
  const isFS = !!document.fullscreenElement;
  fullscreenBtn.title = isFS ? 'Exit Fullscreen' : 'Toggle Fullscreen';
  fullscreenIcon.innerHTML = isFS
    ? '<path d="M8 3v3a2 2 0 0 1-2 2H3m18 0h-3a2 2 0 0 1-2-2V3m0 18v-3a2 2 0 0 1 2-2h3M3 16h3a2 2 0 0 1 2 2v3"/>'
    : '<path d="M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3"/>';
}
fullscreenBtn.addEventListener('click', () => {
  if (!document.fullscreenElement) {
    const req = document.documentElement.requestFullscreen?.();
    if (req && req.catch) req.catch(() => {});
  } else {
    const exit = document.exitFullscreen?.();
    if (exit && exit.catch) exit.catch(() => {});
  }
  fullscreenBtn.blur();
});
document.addEventListener('fullscreenchange', () => {
  updateFullscreenIcon();
  resizeCanvas();
});
document.getElementById('resume-btn').addEventListener('click', () => togglePause());
document.getElementById('pause-restart-btn').addEventListener('click', () => startGame(currentLevelIndex));
document.getElementById('pause-title-btn').addEventListener('click', () => returnToTitle());
document.getElementById('mute-btn').addEventListener('click', () => {
  AudioEngine.init();
  const muted = AudioEngine.toggleMute();
  document.getElementById('mute-btn').textContent = muted ? '🔇' : '🔊';
});

window.onload = () => {
  resizeCanvas();
  updateSecretLevelUI();
  updateLevelStarBadges();
  selectLevelButton(0);
  loadLevel(0);
  drawPreview();
  requestAnimationFrame(gameLoop);
};
