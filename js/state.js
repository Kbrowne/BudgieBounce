let currentLevelIndex = 0;
let rooms = levels[0].rooms;
let platforms = levels[0].platforms;
let decorWindows = levels[0].decorWindows;
let decorPlants = levels[0].decorPlants;

let millets = [];
let enemies = [];
let latches = [];
let pushablePlants = [];
let blindCords = [];
let blindRails = [];
let particles = [];
let secretKey = { active: false, collected: false, x: 0, y: 0, baseY: 0, vy: 0, unlockType: 'christmas' };
let christmasUnlocked = false;
let lunarUnlocked = false;
let levelBestStars = {};
try {
  christmasUnlocked = localStorage.getItem('budgieBounce_christmasUnlocked') === 'true';
  lunarUnlocked = localStorage.getItem('budgieBounce_lunarUnlocked') === 'true';
  const savedStars = localStorage.getItem('budgieBounce_levelStars');
  if (savedStars) levelBestStars = JSON.parse(savedStars) || {};
} catch (_) {}
let secretToastTimer = null;
let endOverlayTimer = null;
const goal = { x: 3635, y: 325, w: 54, h: 65, bellAngle: 0, bellVel: 0, bellRinging: false, bellUnlocked: false };

function updateLevelStarBadges() {
  levels.forEach((lvl, i) => {
    const el = document.getElementById(`lvl${i + 1}-stars`);
    if (!el) return;
    const count = Math.max(0, Math.min(5, Number(levelBestStars[String(lvl.id)] || 0)));
    el.textContent = '★'.repeat(count) + '☆'.repeat(5 - count);
  });
}

function evaluateLevelStars() {
  const allEnemiesDefeated = enemies.length > 0 && enemies.every(e => !e.alive);
  const allMilletCollected = millets.length > 0 && game.milletCollected >= millets.length;
  const fullHearts = player.hp >= player.maxHp;
  const allLatchesKnocked = latches.length > 0 && latches.every(l => l.knockedOff);
  const killedWithLatch = !!game.latchKill;
  const criteria = [
    { label: 'Defeat all dust bunnies', earned: allEnemiesDefeated },
    { label: 'Collect all millet', earned: allMilletCollected },
    { label: 'Finish with 3 full hearts', earned: fullHearts },
    { label: 'Knock all latches off window ledges', earned: allLatchesKnocked },
    { label: 'Defeat a dust bunny with a latch drop', earned: killedWithLatch }
  ];
  const earnedCount = criteria.filter(c => c.earned).length;
  return { criteria, earnedCount, total: criteria.length };
}

function showSecretToast(message) {
  const el = document.getElementById('secret-toast');
  if (!el) return;
  el.textContent = message;
  el.classList.remove('hidden');
  if (secretToastTimer) clearTimeout(secretToastTimer);
  secretToastTimer = setTimeout(() => {
    el.classList.add('hidden');
  }, 4200);
}

function isLevelUnlocked(lvl) {
  if (!lvl || !lvl.secret) return true;
  if (lvl.secretType === 'lunar') return lunarUnlocked;
  return christmasUnlocked;
}

function updateSecretLevelUI() {
  levels.forEach((lvl, i) => {
    if (!lvl.secret) return;
    const btn = document.getElementById(`lvl${i + 1}-btn`);
    if (!btn) return;
    if (isLevelUnlocked(lvl)) {
      btn.classList.remove('hidden');
    } else {
      btn.classList.add('hidden');
    }
  });
}

function unlockChristmasLevel() {
  const wasUnlocked = christmasUnlocked;
  christmasUnlocked = true;
  try {
    localStorage.setItem('budgieBounce_christmasUnlocked', 'true');
  } catch (_) {}
  updateSecretLevelUI();
  if (!wasUnlocked) {
    showSecretToast('🔑 Secret Key Found! Secret Christmas Level Unlocked! 🎄');
  } else {
    showSecretToast('🔑 Secret Key Found! +500 Bonus!');
  }
}

function unlockLunarLevel() {
  const wasUnlocked = lunarUnlocked;
  lunarUnlocked = true;
  try {
    localStorage.setItem('budgieBounce_lunarUnlocked', 'true');
  } catch (_) {}
  updateSecretLevelUI();
  if (!wasUnlocked) {
    showSecretToast('🔑 Secret Key Found! Secret Lunar New Year Level Unlocked! 🏮');
  } else {
    showSecretToast('🔑 Secret Key Found! +500 Bonus!');
  }
}

function loadLevel(idx) {
  currentLevelIndex = idx;
  const lvl = levels[currentLevelIndex];
  WORLD_W = lvl.worldW || DEFAULT_WORLD_W;
  rooms = lvl.rooms;
  platforms = lvl.platforms;
  decorWindows = lvl.decorWindows;
  decorPlants = lvl.decorPlants;
  goal.x = lvl.goalPos.x;
  goal.y = lvl.goalPos.y;
  resetLevelObjects();
  if (typeof invalidateWorldCache === 'function') invalidateWorldCache();
}

function resetLevelObjects() {
  const lvl = levels[currentLevelIndex];
  platforms = lvl.platforms.map(p => {
    if (p.type === 'picture_frame') {
      const frameH = 78;
      const mantel = lvl.platforms.find(
        fp => fp.type === 'fireplace' && p.x + p.w > fp.x && p.x < fp.x + fp.w && fp.y >= p.y + frameH
      );
      return {
        ...p,
        baseX: p.x,
        baseY: p.y,
        frameH,
        landY: mantel ? mantel.y : FLOOR_Y,
        frameState: 'hanging',
        shakeTimer: 0,
        shakeDuration: 2.5,
        rattleCooldown: 0,
        shakeOffsetX: 0,
        shakeOffsetY: 0,
        vy: 0,
        rot: 0,
        vrot: 0,
        tiltDir: (Math.floor(p.x / 10) % 2 === 0 ? 1 : -1)
      };
    }
    return { ...p };
  });

  millets = lvl.milletCoords.map(([x, y], idx) => ({
    x, y, collected: false, bobOffset: idx * 0.5
  }));

  enemies = lvl.enemies.map(e => ({
    x: e.x, y: e.y, vx: e.vx, r: e.r, minX: e.minX, maxX: e.maxX,
    rot: 0, alive: true, isBoss: !!e.isBoss, graceTimer: 0
  }));

  latches = (lvl.latches || []).map(l => {
    const ledge = lvl.platforms.find(
      p => p.type === 'window_ledge' && l.x + 28 > p.x && l.x < p.x + p.w && Math.abs(p.y - (l.y + 16)) <= 10
    );
    const homeY = ledge ? ledge.y : l.y + 16;
    return {
      x: l.x,
      y: ledge ? ledge.y - 16 : l.y,
      w: 28,
      h: 16,
      vx: 0,
      vy: 0,
      grounded: true,
      fallen: false,
      knockedOff: false,
      homeLedgeY: homeY,
      inSink: false,
      rot: 0
    };
  });

  pushablePlants = (lvl.pushablePlants || []).map(pp => {
    const surface = lvl.platforms.find(
      p => pp.x + pp.w > p.x && pp.x < p.x + p.w && Math.abs(p.y - (pp.y + pp.h)) <= 12
    );
    const homeY = surface ? surface.y : pp.y + pp.h;
    return {
      x: pp.x,
      y: surface ? surface.y - pp.h : pp.y,
      w: pp.w || 32,
      h: pp.h || 48,
      vx: 0,
      vy: 0,
      grounded: true,
      fallen: false,
      tipped: false,
      homeY,
      rot: 0,
      fallDir: 1,
      unlocks: pp.unlocks || 'lunar'
    };
  });

  secretKey = { active: false, collected: false, x: 0, y: 0, baseY: 0, vy: 0, unlockType: 'christmas' };

  blindCords = decorWindows
    .filter(w => !w.noBlinds)
    .map(w => ({
      x: w.x + w.w - 14,
      topY: w.y + 8,
      bottomY: Math.min(FLOOR_Y - 12, w.y + w.h + 170),
      swayPhase: Math.random() * Math.PI * 2
    }));

  blindRails = decorWindows.map((w, idx) => {
    if (w.noBlinds) return null;
    const railH = 12;
    let minY = w.y + 44;
    for (const p of platforms) {
      if (p.type === 'goal_perch' && p.x < w.x + w.w && p.x + p.w > w.x && p.y < w.y + w.h * 0.5) {
        minY = Math.max(minY, p.y + p.h + 22);
      }
    }
    const maxY = w.y + w.h - 38;
    const midY = (minY + maxY) / 2;
    const amp = Math.max(12, (maxY - minY) / 2);
    const mode = w.blindMode || 'oscillate';
    const speed = w.blindSpeed || (1.15 + idx * 0.12);
    const phase = w.blindPhase !== undefined ? w.blindPhase : idx * 1.35;
    const dropSpeed = w.dropSpeed || 74;
    const startY = mode === 'drop'
      ? minY
      : midY + Math.sin(game.time * speed + phase) * amp;
    return {
      x: w.x + 6,
      y: startY,
      prevY: startY,
      dy: 0,
      w: w.w - 12,
      h: railH,
      minY,
      maxY,
      midY,
      amp,
      mode,
      speed,
      phase,
      dropSpeed,
      window: w
    };
  });

  particles = [];
}

// Split a Big Dust Bunny boss into 3 smaller normal dust bunnies!
function splitBossDustBunny(boss) {
  boss.alive = false;
  game.score += 350;
  game.shake = 10;
  AudioEngine.bossSplit();
  spawnParticles(boss.x, boss.y, 20, '#9ca3af', 190, 7, 110);
  spawnParticles(boss.x, boss.y, 10, '#6b7280', 140, 5, 60);

  const smallR = 18;
  const offsets = [-46, 0, 46];
  const vels = [-95, 70, 105];
  for (let i = 0; i < 3; i++) {
    const spawnX = Math.max(boss.minX + smallR, Math.min(boss.maxX - smallR, boss.x + offsets[i]));
    enemies.push({
      x: spawnX,
      y: FLOOR_Y - smallR,
      vx: vels[i],
      r: smallR,
      minX: boss.minX,
      maxX: boss.maxX,
      rot: 0,
      alive: true,
      isBoss: false,
      graceTimer: 0.35
    });
  }
  grantChristmasHatIfFirst();
}

function grantChristmasHatIfFirst() {
  const lvlId = levels[currentLevelIndex].id;
  if (lvlId === 4 && !player.hasSantaHat) {
    player.hasSantaHat = true;
    const pcx = player.x + player.w / 2;
    const pcy = player.y;
    spawnParticles(pcx, pcy, 12, '#ef4444', 120, 4.5, 90, 'sparkle');
    spawnParticles(pcx, pcy, 10, '#ffffff', 110, 4, 80, 'sparkle');
    showSecretToast('🎅 Budgie put on a festive Santa Hat!');
  } else if (lvlId === 6 && !player.hasLunarHat) {
    player.hasLunarHat = true;
    const pcx = player.x + player.w / 2;
    const pcy = player.y;
    spawnParticles(pcx, pcy, 12, '#3b82f6', 120, 4.5, 90, 'sparkle');
    spawnParticles(pcx, pcy, 12, '#ef4444', 115, 4.5, 80, 'sparkle');
    showSecretToast('🏮 Budgie put on a festive Seollal Bokgeon!');
  }
}

// =========================================================================
// 5. PLAYER (Blue Budgerigar) & GAME STATE
// =========================================================================
const player = {
  x: 110, y: FLOOR_Y - 38, w: 34, h: 38,
  vx: 0, vy: 0, facing: 1,
  grounded: true,
  ridingRail: null,
  climbing: false,
  climbCord: null,
  climbPhase: 0,
  pMeter: 0,
  flying: false,
  flightTimer: 0,
  wingPhase: 0,
  runPhase: 0,
  peakY: FLOOR_Y - 38,
  invuln: 0,
  hp: 3, maxHp: 3,
  flapCooldown: 0,
  cordCooldown: 0,
  hasSantaHat: false,
  hasLunarHat: false
};

const game = {
  state: 'title',
  score: 0,
  milletCollected: 0,
  latchKill: false,
  time: 0,
  camX: 0,
  camY: 360,
  shake: 0
};

function spawnParticles(x, y, count, color, speed = 120, size = 4, gravity = 260, shape = 'circle') {
  for (let i = 0; i < count; i++) {
    const a = Math.random() * Math.PI * 2;
    const s = speed * (0.4 + Math.random() * 0.7);
    particles.push({
      x, y,
      vx: Math.cos(a) * s,
      vy: Math.sin(a) * s - (shape === 'note' ? 30 : 40),
      life: (shape === 'feather' ? 0.9 : 0.45) + Math.random() * 0.45,
      maxLife: shape === 'feather' ? 1.35 : 0.8,
      color, size, gravity, shape,
      rot: Math.random() * Math.PI * 2,
      vrot: (Math.random() - 0.5) * 7,
      sway: Math.random() * Math.PI * 2
    });
  }
}

function updateHUD() {
  const heartsEl = document.getElementById('hearts');
  heartsEl.innerHTML = '';
  for (let i = 0; i < player.maxHp; i++) {
    const span = document.createElement('span');
    span.textContent = i < player.hp ? '❤️' : '🤍';
    heartsEl.appendChild(span);
  }
  document.getElementById('millet-count').textContent = `${game.milletCollected}/${millets.length}`;

  const bars = document.querySelectorAll('#p-meter-bars span');
  const filled = Math.floor((player.pMeter / 100) * bars.length);
  bars.forEach((b, i) => {
    if (i < filled) {
      b.className = player.pMeter >= 99
        ? 'w-2.5 h-2.5 rounded-sm bg-sky-400 border border-[#59330a]'
        : 'w-2.5 h-2.5 rounded-sm bg-amber-400 border border-[#59330a]';
    } else {
      b.className = 'w-2.5 h-2.5 rounded-sm bg-amber-100 border border-[#59330a]/30';
    }
  });

  const badge = document.getElementById('p-fly-badge');
  if (player.pMeter >= 99 || player.flying) {
    badge.className = 'text-[11px] font-bold px-1.5 rounded-full bg-sky-500 text-white';
  } else {
    badge.className = 'text-[11px] font-bold px-1.5 rounded-full bg-gray-200 text-gray-500';
  }

  const curRoom = rooms.find(r => player.x >= r.start && player.x < r.end) || rooms[0];
  document.getElementById('room-label').textContent = curRoom.name;
}

function startGame(levelIdx = currentLevelIndex) {
  AudioEngine.init();
  loadLevel(levelIdx);
  player.x = 110;
  player.y = FLOOR_Y - player.h;
  player.vx = 0;
  player.vy = 0;
  player.facing = 1;
  player.grounded = true;
  player.ridingRail = null;
  player.climbing = false;
  player.climbCord = null;
  player.pMeter = 0;
  player.flying = false;
  player.flightTimer = 0;
  player.peakY = player.y;
  player.invuln = 0;
  player.hp = 3;
  player.hasSantaHat = false;
  player.hasLunarHat = false;

  if (endOverlayTimer) {
    clearTimeout(endOverlayTimer);
    endOverlayTimer = null;
  }
  game.score = 0;
  game.milletCollected = 0;
  game.latchKill = false;
  game.state = 'playing';
  game.camX = 0;
  game.camY = WORLD_H - VIEW_H;
  game.shake = 0;
  goal.bellAngle = 0;
  goal.bellVel = 0;
  goal.bellRinging = false;
  goal.bellUnlocked = false;

  document.getElementById('start-overlay').classList.add('hidden');
  document.getElementById('instructions-overlay').classList.add('hidden');
  document.getElementById('end-overlay').classList.add('hidden');
  document.getElementById('pause-overlay').classList.add('hidden');
  document.getElementById('pause-btn').textContent = '⏸️';
  document.getElementById('hud').classList.remove('hidden');
  updateHUD();
}

function togglePause() {
  if (game.state === 'playing') {
    game.state = 'paused';
    game.shake = 0;
    jumpJustPressed = false;
    document.getElementById('pause-overlay').classList.remove('hidden');
    document.getElementById('pause-btn').textContent = '▶️';
    document.getElementById('fall-warning').classList.add('hidden');
  } else if (game.state === 'paused') {
    game.state = 'playing';
    jumpJustPressed = false;
    document.getElementById('pause-overlay').classList.add('hidden');
    document.getElementById('pause-btn').textContent = '⏸️';
  }
}

function returnToTitle() {
  if (endOverlayTimer) {
    clearTimeout(endOverlayTimer);
    endOverlayTimer = null;
  }
  game.state = 'title';
  game.shake = 0;
  jumpJustPressed = false;
  document.getElementById('pause-overlay').classList.add('hidden');
  document.getElementById('instructions-overlay').classList.add('hidden');
  document.getElementById('end-overlay').classList.add('hidden');
  document.getElementById('hud').classList.add('hidden');
  document.getElementById('fall-warning').classList.add('hidden');
  document.getElementById('pause-btn').textContent = '⏸️';
  document.getElementById('start-overlay').classList.remove('hidden');
  updateSecretLevelUI();
  updateLevelStarBadges();
  selectLevelButton(currentLevelIndex);
  drawPreview();
}

function endGame(type) {
  if (endOverlayTimer) {
    clearTimeout(endOverlayTimer);
    endOverlayTimer = null;
  }
  game.state = type;
  const overlay = document.getElementById('end-overlay');
  document.getElementById('fall-warning').classList.add('hidden');
  const nextBtn = document.getElementById('next-level-btn');
  const starsSection = document.getElementById('end-stars-section');

  if (type === 'win') {
    game.shake = 0;
    overlay.classList.remove('hidden');
    goal.bellRinging = true;
    goal.bellVel = 14;
    spawnParticles(goal.x + 56, goal.y + 42, 16, '#ffd74a', 170, 5, 90, 'sparkle');
    spawnParticles(goal.x + 56, goal.y + 38, 7, '#7dd3fc', 130, 14, -40, 'note');
    AudioEngine.win();
    const bonus = game.milletCollected === millets.length ? 1000 : 0;
    game.score += 500 + bonus;
    const curId = levels[currentLevelIndex].id;
    document.getElementById('end-emoji').textContent = curId === 4 ? '🎄' : (curId === 6 ? '🏮' : '🏆');
    document.getElementById('end-title').textContent = curId === 4
      ? 'Merry Christmas!'
      : (curId === 6 ? 'Happy Seollal!' : 'Quest Complete!');
    document.getElementById('end-subtitle').textContent = curId === 4
      ? (bonus ? '100% Holiday Millet! Festive Master Budgie!' : 'You rang the Holiday Bell on the Golden Perch!')
      : (curId === 6
        ? (bonus ? '100% Seollal Millet! Saehae Bok Mani Badeuseyo!' : 'You rang the Golden Bell in the Seollal Hanok!')
        : (bonus ? '100% Millet Collected! Master Budgie!' : 'You reached the Golden Millet Perch!'));

    // Evaluate & render 5-Star Rating
    const starResult = evaluateLevelStars();
    const lvlId = String(levels[currentLevelIndex].id);
    if (!levelBestStars[lvlId] || starResult.earnedCount > levelBestStars[lvlId]) {
      levelBestStars[lvlId] = starResult.earnedCount;
      try {
        localStorage.setItem('budgieBounce_levelStars', JSON.stringify(levelBestStars));
      } catch (_) {}
    }
    updateLevelStarBadges();

    const starsRow = document.getElementById('end-stars-row');
    starsRow.innerHTML = '';
    for (let i = 0; i < starResult.total; i++) {
      const s = document.createElement('span');
      const earned = i < starResult.earnedCount;
      s.textContent = earned ? '★' : '☆';
      s.className = earned
        ? 'text-amber-400 drop-shadow-[0_2px_2px_rgba(89,51,10,0.45)]'
        : 'text-amber-900/25';
      starsRow.appendChild(s);
    }
    document.getElementById('end-stars-count').textContent = starResult.earnedCount === starResult.total
      ? `${starResult.earnedCount} / ${starResult.total} Stars — Perfect!`
      : `${starResult.earnedCount} / ${starResult.total} Stars`;

    const starsList = document.getElementById('end-stars-list');
    starsList.innerHTML = '';
    starResult.criteria.forEach(item => {
      const li = document.createElement('li');
      li.className = item.earned
        ? 'flex items-center gap-2 font-semibold text-[#4a2805]'
        : 'flex items-center gap-2 text-[#59330a]/55';
      const icon = document.createElement('span');
      icon.textContent = item.earned ? '★' : '☆';
      icon.className = item.earned ? 'text-amber-500 text-base leading-none' : 'text-amber-900/35 text-base leading-none';
      const text = document.createElement('span');
      text.textContent = item.label;
      li.appendChild(icon);
      li.appendChild(text);
      starsList.appendChild(li);
    });
    starsSection.classList.remove('hidden');

    const nextIdx = levels.findIndex((l, idx) => idx > currentLevelIndex && isLevelUnlocked(l));
    const nextLvl = nextIdx >= 0 ? levels[nextIdx] : null;
    if (nextLvl) {
      const secretIcon = nextLvl.secretType === 'lunar' ? '🏮' : '🎄';
      nextBtn.textContent = nextLvl.secret
        ? `Secret Level: ${nextLvl.name} ${secretIcon} →`
        : `Next Level: ${nextLvl.name} →`;
      nextBtn.classList.remove('hidden');
    } else {
      nextBtn.classList.add('hidden');
    }
  } else {
    nextBtn.classList.add('hidden');
    starsSection.classList.add('hidden');
    document.getElementById('end-emoji').textContent = '🪶';
    document.getElementById('end-title').textContent = 'Oh no! Out of Hearts';
    document.getElementById('end-subtitle').textContent = 'Hold Jump to glide safely & stomp dust balls!';
    // Let the brief hit shake (~0.35s) finish so the screen is completely still when the menu appears
    endOverlayTimer = setTimeout(() => {
      endOverlayTimer = null;
      if (game.state === 'gameover') {
        game.shake = 0;
        overlay.classList.remove('hidden');
      }
    }, 380);
  }
  document.getElementById('end-millet').textContent = `${game.milletCollected}/${millets.length}`;
  document.getElementById('end-score').textContent = game.score;
  updateHUD();
}

function damagePlayer(amount = 1, reason = 'enemy') {
  if (player.invuln > 0 || game.state !== 'playing') return;
  player.hp = Math.max(0, player.hp - amount);
  player.invuln = 1.3;
  game.shake = 10;
  const pcx = player.x + player.w / 2;
  const pcy = player.y + player.h / 2;
  spawnParticles(pcx, pcy, 8, '#7da7c7', 165, 6.5, 95, 'feather');
  spawnParticles(pcx, pcy, 5, '#f2efe9', 145, 5.5, 80, 'feather');
  spawnParticles(pcx, pcy, 6, '#e2e8f0', 110, 4.5, 30, 'circle');
  if (reason === 'fall') {
    AudioEngine.thud();
  } else {
    AudioEngine.hurt();
    player.ridingRail = null;
    player.vy = -310;
    player.vx = -player.facing * 200;
  }
  if (player.hp <= 0) {
    endGame('gameover');
  }
  updateHUD();
}
