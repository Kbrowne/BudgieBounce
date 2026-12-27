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
  levels.forEach((lvl, i) => {
    const el = document.getElementById(`lvl${i + 1}-btn`);
    if (!el) return;
    const unlocked = isLevelUnlocked(lvl);
    const hiddenCls = (lvl.secret && !unlocked) ? 'hidden ' : '';
    const baseTile = 'level-select-btn w-[104px] h-[104px] p-2 rounded-2xl border-2 cursor-pointer flex flex-col items-center justify-center gap-1 leading-tight transition-all ';
    if (lvl.secret && lvl.secretType === 'lunar') {
      el.className = hiddenCls + baseTile + (i === idx
        ? 'border-[#b45309] bg-red-300 text-red-950 shadow-md -translate-y-0.5'
        : 'border-[#b45309] bg-red-100 text-red-900 hover:bg-red-200/80');
    } else if (lvl.secret) {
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
levels.forEach((lvl, i) => {
  const btn = document.getElementById(`lvl${i + 1}-btn`);
  if (!btn) return;
  btn.addEventListener('click', () => {
    if (!isLevelUnlocked(lvl)) return;
    selectLevelButton(i);
  });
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
  const nextIdx = levels.findIndex((l, idx) => idx > currentLevelIndex && isLevelUnlocked(l));
  if (nextIdx >= 0) startGame(nextIdx);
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
