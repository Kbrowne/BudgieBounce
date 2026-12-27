// =========================================================================
// 8. RENDER WORLD (Chunked Static Prerender Cache + Viewport Culling)
// =========================================================================
const DYNAMIC_PLATFORM_TYPES = new Set([
  'picture_frame',
  'kitchen_sink',
  'fireplace',
  'hot_cocoa_table',
  'grandfather_clock',
  'banquet_table',
  'goal_perch'
]);

const WORLD_CACHE_CHUNK_W = 960;
const worldCache = {
  levelId: null,
  worldW: 0,
  scale: 0,
  backdropChunks: [],
  furnitureChunks: []
};

function invalidateWorldCache() {
  worldCache.levelId = null;
  worldCache.backdropChunks = [];
  worldCache.furnitureChunks = [];
}

function drawStaticBackdrop(chunkStart, chunkEnd, isLunar) {
  // 1. Rooms wallpaper & trim
  for (const r of rooms) {
    if (r.end <= chunkStart - 20 || r.start >= chunkEnd + 20) continue;
    ctx.fillStyle = r.wall;
    ctx.fillRect(r.start, 0, r.end - r.start, WORLD_H);
    if (isLunar) {
      // Hanok interior: warm hanji-plaster wall, wooden ceiling beam/rafters, vertical pine pillars & timber wainscot
      ctx.fillStyle = 'rgba(255, 250, 235, 0.28)';
      for (let x = r.start; x < r.end; x += 96) {
        ctx.fillRect(x, 224, 42, FLOOR_Y - 224);
      }
      // Dark-pine lower timber wall trim (머름) & baseboard
      ctx.fillStyle = r.trim;
      ctx.fillRect(r.start, FLOOR_Y - 104, r.end - r.start, 104);
      ctx.fillStyle = '#4e2f19';
      ctx.fillRect(r.start, FLOOR_Y - 110, r.end - r.start, 9);
      ctx.fillRect(r.start, FLOOR_Y - 20, r.end - r.start, 20);
      ctx.fillStyle = '#6e4425';
      ctx.fillRect(r.start, FLOOR_Y - 109, r.end - r.start, 3);

      // Upper hanok exposed wooden rafters (서까래) & dark-pine ceiling area
      ctx.fillStyle = '#3b2212';
      ctx.fillRect(r.start, 0, r.end - r.start, 210);
      for (let rx = r.start + 18; rx < r.end; rx += 56) {
        ctx.fillStyle = '#5c371d';
        ctx.fillRect(rx, 0, 22, 210);
        ctx.fillStyle = '#2a160a';
        ctx.beginPath();
        ctx.arc(rx + 11, 204, 10, 0, Math.PI * 2);
        ctx.fill();
      }
      // Main horizontal hanok tie-beam (대들보 / 창방)
      ctx.fillStyle = '#4a2b16';
      ctx.fillRect(r.start, 206, r.end - r.start, 20);
      ctx.fillStyle = '#6e4425';
      ctx.fillRect(r.start, 209, r.end - r.start, 5);
      ctx.fillStyle = '#2d180b';
      ctx.fillRect(r.start, 224, r.end - r.start, 3);

      // Vertical hanok dark-pine structural pillars (기둥)
      for (let px = r.start; px <= r.end; px += 480) {
        ctx.fillStyle = '#4a2b16';
        ctx.fillRect(px - 11, 206, 22, FLOOR_Y - 206);
        ctx.fillStyle = '#6b4123';
        ctx.fillRect(px - 7, 206, 5, FLOOR_Y - 206);
        ctx.fillStyle = '#2d180b';
        ctx.fillRect(px + 9, 206, 2, FLOOR_Y - 206);
      }
    } else {
      ctx.fillStyle = 'rgba(255,255,255,0.22)';
      for (let x = r.start; x < r.end; x += 64) {
        ctx.fillRect(x, 0, 22, FLOOR_Y);
      }
      ctx.fillStyle = r.trim;
      ctx.fillRect(r.start, FLOOR_Y - 110, r.end - r.start, 110);
      ctx.fillStyle = '#fff9f0';
      ctx.fillRect(r.start, FLOOR_Y - 116, r.end - r.start, 8);
      ctx.fillRect(r.start, FLOOR_Y - 22, r.end - r.start, 22);
    }
  }

  // Static Korean Seollal Hanok Wall Hanging Scrolls (족자)
  if (isLunar) {
    const scrolls = [
      { x: 565, y: 278, motif: 'bamboo' },
      { x: 1185, y: 278, motif: 'plum' },
      { x: 2115, y: 278, motif: 'mountain' },
      { x: 3115, y: 278, motif: 'crane' },
      { x: 3630, y: 505, motif: 'bamboo' }
    ];
    for (const sc of scrolls) {
      const sw = 68;
      const sh = 128;
      if (sc.x + sw + 16 < chunkStart || sc.x - 16 > chunkEnd) continue;
      ctx.save();
      ctx.strokeStyle = '#8c6239';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(sc.x + 12, sc.y);
      ctx.lineTo(sc.x + sw / 2, sc.y - 16);
      ctx.lineTo(sc.x + sw - 12, sc.y);
      ctx.stroke();
      ctx.fillStyle = '#b4832c';
      ctx.beginPath();
      ctx.arc(sc.x + sw / 2, sc.y - 16, 2.5, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#cbb792';
      ctx.strokeStyle = '#9c835c';
      ctx.lineWidth = 1.5;
      ctx.fillRect(sc.x, sc.y, sw, sh);
      ctx.strokeRect(sc.x, sc.y, sw, sh);
      const ix = sc.x + 8;
      const iy = sc.y + 16;
      const iw = sw - 16;
      const ih = sh - 32;
      ctx.fillStyle = '#fbf6e8';
      ctx.fillRect(ix, iy, iw, ih);
      ctx.strokeStyle = '#b09872';
      ctx.lineWidth = 1;
      ctx.strokeRect(ix, iy, iw, ih);

      ctx.save();
      ctx.beginPath();
      ctx.rect(ix, iy, iw, ih);
      ctx.clip();
      if (sc.motif === 'bamboo') {
        ctx.strokeStyle = '#2d4a36';
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.moveTo(ix + 18, iy + ih);
        ctx.lineTo(ix + 21, iy + 14);
        ctx.moveTo(ix + 34, iy + ih);
        ctx.lineTo(ix + 32, iy + 32);
        ctx.stroke();
        ctx.fillStyle = '#335c40';
        for (const [lx, ly, ang] of [[24, 34, -0.5], [14, 46, 0.6], [36, 48, -0.4], [28, 62, 0.5], [38, 68, -0.6]]) {
          ctx.beginPath();
          ctx.ellipse(ix + lx, iy + ly, 8, 2.5, ang, 0, Math.PI * 2);
          ctx.fill();
        }
      } else if (sc.motif === 'plum') {
        ctx.strokeStyle = '#4a2b16';
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.moveTo(ix + 6, iy + ih - 8);
        ctx.quadraticCurveTo(ix + 22, iy + 54, ix + 40, iy + 22);
        ctx.moveTo(ix + 22, iy + 54);
        ctx.lineTo(ix + 12, iy + 30);
        ctx.stroke();
        ctx.fillStyle = '#f472b6';
        for (const [bx, by] of [[38, 24], [30, 36], [14, 32], [24, 52], [40, 44]]) {
          ctx.beginPath();
          ctx.arc(ix + bx, iy + by, 4, 0, Math.PI * 2);
          ctx.fill();
        }
      } else if (sc.motif === 'mountain') {
        ctx.fillStyle = '#dc2626';
        ctx.beginPath();
        ctx.arc(ix + 36, iy + 24, 7.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = 'rgba(51, 65, 85, 0.45)';
        ctx.beginPath();
        ctx.moveTo(ix, iy + ih);
        ctx.quadraticCurveTo(ix + 18, iy + 38, ix + 44, iy + ih);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = 'rgba(30, 41, 59, 0.65)';
        ctx.beginPath();
        ctx.moveTo(ix + 14, iy + ih);
        ctx.quadraticCurveTo(ix + 36, iy + 48, ix + iw, iy + ih);
        ctx.closePath();
        ctx.fill();
      } else {
        ctx.fillStyle = '#ef4444';
        ctx.beginPath();
        ctx.arc(ix + 26, iy + 26, 9, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#1e293b';
        ctx.beginPath();
        ctx.ellipse(ix + 24, iy + 62, 10, 5, -0.2, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#1e293b';
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.moveTo(ix + 28, iy + 59);
        ctx.quadraticCurveTo(ix + 34, iy + 48, ix + 30, iy + 44);
        ctx.moveTo(ix + 22, iy + 66);
        ctx.lineTo(ix + 22, iy + 84);
        ctx.moveTo(ix + 26, iy + 66);
        ctx.lineTo(ix + 28, iy + 84);
        ctx.stroke();
      }
      ctx.fillStyle = '#b91c1c';
      ctx.fillRect(ix + 5, iy + 6, 5, 7);
      ctx.restore();

      ctx.fillStyle = '#3b2214';
      ctx.fillRect(sc.x - 4, sc.y - 3, sw + 8, 5);
      ctx.fillRect(sc.x - 6, sc.y + sh - 2, sw + 12, 6);
      ctx.fillStyle = '#f5eedc';
      ctx.fillRect(sc.x - 8, sc.y + sh - 1.5, 3, 5);
      ctx.fillRect(sc.x + sw + 5, sc.y + sh - 1.5, 3, 5);
      ctx.restore();
    }
  }
}

function drawStaticPlants(chunkStart, chunkEnd, isChristmas, isLunar) {
  for (const pl of decorPlants) {
    if (pl.x + 48 < chunkStart || pl.x - 48 > chunkEnd) continue;
    if (isChristmas) {
      ctx.fillStyle = '#166534';
      ctx.beginPath();
      ctx.ellipse(pl.x - 18, pl.y - 60, 14, 18, -0.7, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.ellipse(pl.x + 18, pl.y - 60, 14, 18, 0.7, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#dc2626';
      for (let a = 0; a < 6; a++) {
        const ang = (a / 6) * Math.PI * 2;
        ctx.beginPath();
        ctx.ellipse(pl.x + Math.cos(ang) * 14, pl.y - 66 + Math.sin(ang) * 11, 11, 6, ang, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.fillStyle = '#fbbf24';
      ctx.beginPath();
      ctx.arc(pl.x, pl.y - 66, 4.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#b91c1c';
      ctx.beginPath();
      ctx.moveTo(pl.x - 20, pl.y - 44);
      ctx.lineTo(pl.x + 20, pl.y - 44);
      ctx.lineTo(pl.x + 14, pl.y);
      ctx.lineTo(pl.x - 14, pl.y);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#fbbf24';
      ctx.fillRect(pl.x - 21, pl.y - 46, 42, 6);
    } else if (isLunar) {
      ctx.strokeStyle = '#4a2b16';
      ctx.lineWidth = 5;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(pl.x, pl.y - 42);
      ctx.quadraticCurveTo(pl.x - 10, pl.y - 64, pl.x + 4, pl.y - 84);
      ctx.moveTo(pl.x - 5, pl.y - 62);
      ctx.lineTo(pl.x - 20, pl.y - 74);
      ctx.moveTo(pl.x + 1, pl.y - 74);
      ctx.lineTo(pl.x + 18, pl.y - 80);
      ctx.stroke();
      ctx.fillStyle = '#1f5138';
      for (const [lx, ly, rx, ry] of [[-20, -76, 15, 7], [4, -90, 18, 8], [18, -82, 14, 7]]) {
        ctx.beginPath();
        ctx.ellipse(pl.x + lx, pl.y + ly, rx, ry, 0, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.fillStyle = '#f9a8d4';
      for (const [bx, by] of [[-14, -76], [8, -92], [18, -81]]) {
        ctx.beginPath();
        ctx.arc(pl.x + bx, pl.y + by, 3.2, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.fillStyle = '#84ada0';
      ctx.strokeStyle = '#496e63';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(pl.x - 22, pl.y - 42);
      ctx.lineTo(pl.x + 22, pl.y - 42);
      ctx.lineTo(pl.x + 15, pl.y);
      ctx.lineTo(pl.x - 15, pl.y);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#9ec4b8';
      ctx.fillRect(pl.x - 24, pl.y - 46, 48, 6);
      ctx.strokeRect(pl.x - 24, pl.y - 46, 48, 6);
    } else {
      ctx.fillStyle = '#4e8a5c';
      ctx.beginPath();
      ctx.ellipse(pl.x - 16, pl.y - 72, 10, 26, -0.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.ellipse(pl.x + 16, pl.y - 72, 10, 26, 0.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.ellipse(pl.x, pl.y - 84, 10, 28, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#c26d48';
      ctx.beginPath();
      ctx.moveTo(pl.x - 20, pl.y - 44);
      ctx.lineTo(pl.x + 20, pl.y - 44);
      ctx.lineTo(pl.x + 14, pl.y);
      ctx.lineTo(pl.x - 14, pl.y);
      ctx.closePath();
      ctx.fill();
    }
  }
}

function buildWorldCache(renderScale) {
  const lvl = levels[currentLevelIndex];
  const isChristmas = lvl.id === 4;
  const isLunar = lvl.id === 6;
  // Cap chunk backing size <= 1920px wide for mobile GPU safety while staying retina-crisp
  const cacheScale = Math.min(2, Math.max(1, Math.round(renderScale * 2) / 2));
  const chunkCount = Math.ceil(WORLD_W / WORLD_CACHE_CHUNK_W);
  const backdropChunks = [];
  const furnitureChunks = [];

  for (let ci = 0; ci < chunkCount; ci++) {
    const start = ci * WORLD_CACHE_CHUNK_W;
    const w = Math.min(WORLD_CACHE_CHUNK_W, WORLD_W - start);
    const end = start + w;
    const padR = end < WORLD_W ? 1 : 0;

    const bgCanvas = document.createElement('canvas');
    bgCanvas.width = Math.ceil((w + padR) * cacheScale);
    bgCanvas.height = Math.ceil(WORLD_H * cacheScale);
    const bgCtx = bgCanvas.getContext('2d', { alpha: false });
    bgCtx.scale(cacheScale, cacheScale);
    bgCtx.translate(-start, 0);

    const fgCanvas = document.createElement('canvas');
    fgCanvas.width = Math.ceil(w * cacheScale);
    fgCanvas.height = Math.ceil(WORLD_H * cacheScale);
    const fgCtx = fgCanvas.getContext('2d');
    fgCtx.scale(cacheScale, cacheScale);
    fgCtx.translate(-start, 0);

    try {
      ctx = bgCtx;
      drawStaticBackdrop(start, end, isLunar);
      const floorPlat = platforms.find(p => p.type === 'floor');
      if (floorPlat) drawPlatform(floorPlat, isChristmas, isLunar);

      ctx = fgCtx;
      drawStaticPlants(start, end, isChristmas, isLunar);
      for (const p of platforms) {
        if (p.type === 'floor' || DYNAMIC_PLATFORM_TYPES.has(p.type)) continue;
        if (p.x + p.w + 70 < start || p.x - 70 > end) continue;
        drawPlatform(p, isChristmas, isLunar);
      }
    } finally {
      ctx = mainCtx;
    }

    backdropChunks.push({ canvas: bgCanvas, start, end, w, drawW: w + padR });
    furnitureChunks.push({ canvas: fgCanvas, start, end, w });
  }

  worldCache.levelId = lvl.id;
  worldCache.worldW = WORLD_W;
  worldCache.scale = cacheScale;
  worldCache.backdropChunks = backdropChunks;
  worldCache.furnitureChunks = furnitureChunks;
}

function render() {
  const scale = canvas.height / VIEW_H;
  const lvl = levels[currentLevelIndex];
  const isChristmas = lvl.id === 4;
  const isLunar = lvl.id === 6;
  const desiredCacheScale = Math.min(2, Math.max(1, Math.round(scale * 2) / 2));

  if (
    worldCache.levelId !== lvl.id ||
    worldCache.worldW !== WORLD_W ||
    Math.abs(worldCache.scale - desiredCacheScale) > 0.26 ||
    worldCache.backdropChunks.length === 0
  ) {
    buildWorldCache(scale);
  }

  ctx.save();
  ctx.scale(scale, scale);

  const sx = game.shake > 0 ? (Math.random() - 0.5) * game.shake : 0;
  const sy = game.shake > 0 ? (Math.random() - 0.5) * game.shake : 0;
  // Snap camera to whole device pixels to prevent sub-pixel edge flickering on mobile
  const camXSnap = Math.round((game.camX - sx) * scale) / scale;
  const camYSnap = Math.round((game.camY - sy) * scale) / scale;
  ctx.translate(-camXSnap, -camYSnap);

  const viewLeft = camXSnap - 140;
  const viewRight = camXSnap + VIEW_W + 140;

  // 1. Prerendered static backdrop chunks (rooms, hanok timber/scrolls, floor)
  for (const chunk of worldCache.backdropChunks) {
    if (chunk.end < viewLeft || chunk.start > viewRight) continue;
    ctx.drawImage(chunk.canvas, chunk.start, 0, chunk.drawW, WORLD_H);
  }

  // 1b. Christmas ceiling garlands & twinkling fairy lights (viewport-culled)
  if (isChristmas) {
    const bulbColors = ['#ef4444', '#fbbf24', '#22c55e', '#38bdf8'];
    for (let gx = 0; gx < WORLD_W; gx += 320) {
      if (gx + 320 < viewLeft || gx > viewRight) continue;
      ctx.strokeStyle = '#166534';
      ctx.lineWidth = 10;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(gx, 220);
      ctx.quadraticCurveTo(gx + 160, 272, gx + 320, 220);
      ctx.stroke();
      ctx.strokeStyle = '#15803d';
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.moveTo(gx, 220);
      ctx.quadraticCurveTo(gx + 160, 272, gx + 320, 220);
      ctx.stroke();

      for (let b = 1; b <= 7; b++) {
        const t = b / 8;
        const bx = gx + 320 * t;
        const by = (1 - t) * (1 - t) * 220 + 2 * (1 - t) * t * 272 + t * t * 220 + 7;
        const col = bulbColors[(b + Math.floor(gx / 320)) % bulbColors.length];
        const twinkle = 0.55 + 0.45 * Math.sin(game.time * 4.5 + b * 1.3 + gx * 0.01);
        ctx.save();
        ctx.globalAlpha = twinkle * 0.45;
        ctx.fillStyle = col;
        ctx.beginPath();
        ctx.arc(bx, by, 10, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1;
        ctx.fillStyle = col;
        ctx.beginPath();
        ctx.arc(bx, by, 4, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    }
  } else if (isLunar) {
    // 1d. Korean Hanji Lanterns (한지등), Cheongsachorong (청사초롱) & Norigae (노리개) along the hanok beam
    const norigaeColors = [
      { knot: '#dc2626', jade: '#10b981', tassel: '#ef4444' },
      { knot: '#2563eb', jade: '#facc15', tassel: '#3b82f6' },
      { knot: '#db2777', jade: '#34d399', tassel: '#f43f5e' },
      { knot: '#d97706', jade: '#38bdf8', tassel: '#f59e0b' }
    ];
    for (let idx = 0; idx * 160 + 110 < WORLD_W; idx++) {
      const lx = idx * 160 + 110;
      if (lx + 60 < viewLeft || lx - 60 > viewRight) continue;
      const sway = Math.sin(game.time * 2.1 + idx * 1.1) * 0.06;
      ctx.save();
      ctx.translate(lx, 224);
      ctx.rotate(sway);

      if (idx % 3 === 1) {
        // Hanging Korean Norigae (노리개) ornament charm
        const nc = norigaeColors[idx % norigaeColors.length];
        ctx.strokeStyle = '#d4a33b';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(0, 14);
        ctx.stroke();
        // Maedeup butterfly knot
        ctx.fillStyle = nc.knot;
        ctx.beginPath();
        ctx.arc(-5, 18, 4.2, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.arc(5, 18, 4.2, 0, Math.PI * 2);
        ctx.fill();
        // Round jade/amber pendant medallion
        ctx.fillStyle = nc.jade;
        ctx.strokeStyle = '#eab308';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.arc(0, 30, 8, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        // Small lower knot & flowing silk tassel
        ctx.fillStyle = nc.knot;
        ctx.beginPath();
        ctx.arc(0, 41, 3.2, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = nc.tassel;
        ctx.lineWidth = 2.2;
        for (const tx of [-3.5, 0, 3.5]) {
          ctx.beginPath();
          ctx.moveTo(tx * 0.5, 43);
          ctx.lineTo(tx, 66);
          ctx.stroke();
        }
      } else if (idx % 3 === 0) {
        // Warm glowing square Hanji mulberry-paper lattice lantern (한지등)
        const lGlow = ctx.createRadialGradient(0, 30, 4, 0, 30, 40);
        lGlow.addColorStop(0, 'rgba(254, 240, 138, 0.52)');
        lGlow.addColorStop(1, 'rgba(254, 240, 138, 0)');
        ctx.fillStyle = lGlow;
        ctx.beginPath();
        ctx.arc(0, 30, 40, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#5c341d';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(0, 12);
        ctx.stroke();
        // Wooden lantern top & bottom cap
        ctx.fillStyle = '#4a2b16';
        ctx.fillRect(-14, 11, 28, 4);
        ctx.fillRect(-14, 46, 28, 4);
        // Warm translucent cream hanji paper body
        ctx.fillStyle = '#fef7dc';
        ctx.strokeStyle = '#4a2b16';
        ctx.lineWidth = 2;
        ctx.fillRect(-12, 15, 24, 31);
        ctx.strokeRect(-12, 15, 24, 31);
        // Delicate hanok lattice bars on lantern face
        ctx.strokeStyle = '#6b4226';
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(0, 15);
        ctx.lineTo(0, 46);
        ctx.moveTo(-12, 25);
        ctx.lineTo(12, 25);
        ctx.moveTo(-12, 36);
        ctx.lineTo(12, 36);
        ctx.stroke();
        // Warm silk tassel below
        ctx.strokeStyle = '#b45309';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(0, 50);
        ctx.lineTo(0, 62);
        ctx.stroke();
      } else {
        // Traditional Korean Cheongsachorong (청사초롱 — blue & red silk hanji lantern!)
        const lGlow = ctx.createRadialGradient(0, 31, 4, 0, 31, 38);
        lGlow.addColorStop(0, 'rgba(253, 224, 71, 0.45)');
        lGlow.addColorStop(1, 'rgba(253, 224, 71, 0)');
        ctx.fillStyle = lGlow;
        ctx.beginPath();
        ctx.arc(0, 31, 38, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#5c341d';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(0, 11);
        ctx.stroke();
        // Blue upper silk skirt & red lower silk skirt around glowing hanji core
        ctx.fillStyle = '#1d4ed8';
        ctx.beginPath();
        ctx.roundRect(-13, 11, 26, 10, [4, 4, 0, 0]);
        ctx.fill();
        ctx.fillStyle = '#fef3c7';
        ctx.fillRect(-12, 21, 24, 18);
        ctx.fillStyle = '#dc2626';
        ctx.beginPath();
        ctx.roundRect(-13, 39, 26, 10, [0, 0, 4, 4]);
        ctx.fill();
        ctx.strokeStyle = '#3b2214';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.roundRect(-13, 11, 26, 38, 4);
        ctx.stroke();
        // Gold decorative tassel below
        ctx.strokeStyle = '#eab308';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(0, 49);
        ctx.lineTo(0, 61);
        ctx.stroke();
      }
      ctx.restore();
    }
  }

  // 2. Sunny (or Snowy Winter Night) Windows with Moving Pleated Blinds (viewport-culled)
  for (let wi = 0; wi < decorWindows.length; wi++) {
    const w = decorWindows[wi];
    if (w.x + w.w < viewLeft || w.x > viewRight) continue;
    const rail = blindRails[wi];
    if (isChristmas) {
      const sky = ctx.createLinearGradient(0, w.y, 0, w.y + w.h);
      sky.addColorStop(0, '#132742');
      sky.addColorStop(1, '#2d5380');
      ctx.fillStyle = sky;
      ctx.fillRect(w.x, w.y, w.w, w.h);
      // Twinkling stars & falling snow clipped inside window
      ctx.save();
      ctx.beginPath();
      ctx.rect(w.x, w.y, w.w, w.h);
      ctx.clip();
      for (let s = 0; s < 14; s++) {
        const sh1 = Math.abs(Math.sin((s + 1) * 91.7 + w.x * 0.13) * 43758.5453) % 1;
        const sh2 = Math.abs(Math.sin((s + 1) * 183.3 + w.x * 0.29) * 29183.1234) % 1;
        const sx = w.x + 8 + sh1 * Math.max(20, w.w - 16);
        const sy = w.y + 8 + sh2 * Math.max(20, w.h * 0.55);
        const tw = 0.4 + 0.6 * Math.sin(game.time * 3 + s * 2.1);
        ctx.fillStyle = `rgba(254, 249, 195, ${tw})`;
        ctx.beginPath();
        ctx.arc(sx, sy, 1.8, 0, Math.PI * 2);
        ctx.fill();
      }
      for (let f = 0; f < 22; f++) {
        const h1 = Math.abs(Math.sin((f + 1) * 127.1 + w.x * 0.31) * 43758.5453) % 1;
        const h2 = Math.abs(Math.sin((f + 1) * 269.5 + w.x * 0.17) * 29183.1234) % 1;
        const h3 = Math.abs(Math.sin((f + 1) * 419.2 + w.x * 0.53) * 18427.6789) % 1;
        const h4 = Math.abs(Math.sin((f + 1) * 631.7 + w.x * 0.23) * 31957.9123) % 1;
        const speed = 18 + h3 * 24;
        const swayFreq = 0.7 + h4 * 1.1;
        const swayAmp = 5 + h3 * 9;
        const fx = w.x + ((h1 * w.w + Math.sin(game.time * swayFreq + h1 * Math.PI * 2) * swayAmp + w.w * 2) % w.w);
        const fy = w.y + ((h2 * w.h + game.time * speed) % w.h);
        ctx.fillStyle = `rgba(255, 255, 255, ${(0.55 + h3 * 0.38).toFixed(2)})`;
        ctx.beginPath();
        ctx.arc(fx, fy, 1.5 + h4 * 1.8, 0, Math.PI * 2);
        ctx.fill();
      }
      // Snow drift along bottom of window
      ctx.fillStyle = '#e0f2fe';
      ctx.beginPath();
      ctx.ellipse(w.x + w.w * 0.3, w.y + w.h, w.w * 0.45, 16, 0, Math.PI, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.ellipse(w.x + w.w * 0.75, w.y + w.h, w.w * 0.4, 14, 0, Math.PI, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    } else if (isLunar) {
      // Hanok Changhoji (창호지) sliding lattice window overlooking winter Seollal courtyard night sky (no blinds!)
      const sky = ctx.createLinearGradient(0, w.y, 0, w.y + w.h);
      sky.addColorStop(0, '#1a2744');
      sky.addColorStop(1, '#3b5178');
      ctx.fillStyle = sky;
      ctx.fillRect(w.x, w.y, w.w, w.h);
      ctx.save();
      ctx.beginPath();
      ctx.rect(w.x, w.y, w.w, w.h);
      ctx.clip();
      // Glowing Seollal full moon & twinkling winter stars
      ctx.fillStyle = '#fef3c7';
      ctx.beginPath();
      ctx.arc(w.x + w.w * 0.5, w.y + 44, 15, 0, Math.PI * 2);
      ctx.fill();
      for (let s = 0; s < 10; s++) {
        const sh1 = Math.abs(Math.sin((s + 1) * 81.3 + w.x * 0.17) * 43758.5453) % 1;
        const sh2 = Math.abs(Math.sin((s + 1) * 163.7 + w.x * 0.23) * 29183.1234) % 1;
        const sx = w.x + 12 + sh1 * Math.max(20, w.w - 24);
        const sy = w.y + 12 + sh2 * Math.max(20, w.h * 0.52);
        const tw = 0.35 + 0.65 * Math.sin(game.time * 2.8 + s * 1.9);
        ctx.fillStyle = `rgba(254, 249, 195, ${tw})`;
        ctx.beginPath();
        ctx.arc(sx, sy, 1.5, 0, Math.PI * 2);
        ctx.fill();
      }
      // Distant curved hanok giwa (기와) tiled roof silhouette in the snowy courtyard
      ctx.fillStyle = '#1e293b';
      ctx.beginPath();
      ctx.moveTo(w.x - 10, w.y + w.h - 24);
      ctx.quadraticCurveTo(w.x + w.w * 0.5, w.y + w.h - 46, w.x + w.w + 10, w.y + w.h - 24);
      ctx.lineTo(w.x + w.w + 10, w.y + w.h);
      ctx.lineTo(w.x - 10, w.y + w.h);
      ctx.closePath();
      ctx.fill();
      // Translucent ivory changhoji paper sliding lattice panels on left & right sides
      const panelW = Math.floor(w.w * 0.28);
      for (const px of [w.x + 4, w.x + w.w - 4 - panelW]) {
        ctx.fillStyle = 'rgba(252, 245, 224, 0.86)';
        ctx.fillRect(px, w.y + 4, panelW, w.h - 8);
        ctx.strokeStyle = '#5c341d';
        ctx.lineWidth = 2;
        ctx.strokeRect(px, w.y + 4, panelW, w.h - 8);
        // Fine Korean lattice grid (살)
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(px + panelW / 2, w.y + 4);
        ctx.lineTo(px + panelW / 2, w.y + w.h - 4);
        ctx.stroke();
        for (let r = 1; r < 6; r++) {
          const ry = w.y + 4 + ((w.h - 8) * r) / 6;
          ctx.beginPath();
          ctx.moveTo(px, ry);
          ctx.lineTo(px + panelW, ry);
          ctx.stroke();
        }
      }
      ctx.restore();
    } else {
      const sky = ctx.createLinearGradient(0, w.y, 0, w.y + w.h);
      sky.addColorStop(0, '#8cc8f2');
      sky.addColorStop(1, '#d7effd');
      ctx.fillStyle = sky;
      ctx.fillRect(w.x, w.y, w.w, w.h);
      ctx.fillStyle = 'rgba(255,255,255,0.8)';
      ctx.beginPath();
      ctx.arc(w.x + 60, w.y + 70, 24, 0, Math.PI * 2);
      ctx.arc(w.x + 86, w.y + 66, 20, 0, Math.PI * 2);
      ctx.arc(w.x + 145, w.y + 110, 18, 0, Math.PI * 2);
      ctx.fill();
    }
    if (isLunar) {
      // Natural dark-pine hanok wooden window casing
      ctx.strokeStyle = '#4a2b16';
      ctx.lineWidth = 8;
      ctx.strokeRect(w.x, w.y, w.w, w.h);
      ctx.strokeStyle = '#6e4425';
      ctx.lineWidth = 2;
      ctx.strokeRect(w.x + 2, w.y + 2, w.w - 4, w.h - 4);
    } else {
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 8;
      ctx.strokeRect(w.x, w.y, w.w, w.h);
      ctx.beginPath();
      ctx.moveTo(w.x + w.w / 2, w.y);
      ctx.lineTo(w.x + w.w / 2, w.y + w.h);
      ctx.moveTo(w.x, w.y + w.h / 2);
      ctx.lineTo(w.x + w.w, w.y + w.h / 2);
      ctx.stroke();
    }

    // Cream or white top-down/bottom-up pleated blind with floating middle rail
    if (rail) {
      const isWhite = w.blindTone === 'white';
      const pleatLight = isWhite ? '#ffffff' : '#fffdf6';
      const pleatMid = isWhite ? '#edf1f4' : '#f3e8d2';
      const pleatCrease = isWhite ? '#ccd4dc' : '#d4c3a3';
      const railTop = isWhite ? '#ffffff' : '#fffdf8';
      const railFill = isWhite ? '#e6ecf0' : '#ede0c6';
      const railStroke = isWhite ? '#788492' : '#8b7355';
      const guideColor = isWhite ? 'rgba(120, 134, 150, 0.55)' : 'rgba(138, 114, 82, 0.55)';

      const innerX = w.x + 4;
      const innerY = w.y + 4;
      const innerW = w.w - 8;
      const innerH = w.h - 8;
      const headrailH = 9;
      const bottomRailH = 6;
      const bottomRailY = innerY + innerH - bottomRailH;
      const cordLeftX = w.x + 26;
      const cordRightX = w.x + w.w - 26;

      ctx.save();
      ctx.beginPath();
      ctx.rect(innerX, innerY, innerW, innerH);
      ctx.clip();

      // Tension guide cords from top headrail down to the floating middle rail
      ctx.strokeStyle = guideColor;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(cordLeftX, innerY + headrailH);
      ctx.lineTo(cordLeftX, rail.y);
      ctx.moveTo(cordRightX, innerY + headrailH);
      ctx.lineTo(cordRightX, rail.y);
      ctx.stroke();

      // Accordion pleated fabric from floating middle rail down to bottom rail
      const fabricTop = rail.y + rail.h - 1;
      const fabricH = Math.max(6, bottomRailY - fabricTop);
      const pleatCount = 11;
      const pleatH = fabricH / pleatCount;

      for (let i = 0; i < pleatCount; i++) {
        const py = fabricTop + i * pleatH;
        const litH = pleatH * 0.46;
        ctx.fillStyle = pleatLight;
        ctx.fillRect(innerX, py, innerW, litH + 0.5);
        ctx.fillStyle = pleatMid;
        ctx.fillRect(innerX, py + litH, innerW, pleatH - litH + 0.5);
        ctx.strokeStyle = pleatCrease;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(innerX, py + pleatH);
        ctx.lineTo(innerX + innerW, py + pleatH);
        ctx.stroke();
      }

      // Subtle vertical guide cord stitches through the pleated fabric
      ctx.strokeStyle = isWhite ? 'rgba(148, 163, 184, 0.35)' : 'rgba(156, 132, 98, 0.35)';
      ctx.lineWidth = 1.2;
      ctx.setLineDash([2, Math.max(3, pleatH - 2)]);
      ctx.beginPath();
      ctx.moveTo(cordLeftX, fabricTop + 2);
      ctx.lineTo(cordLeftX, bottomRailY);
      ctx.moveTo(cordRightX, fabricTop + 2);
      ctx.lineTo(cordRightX, bottomRailY);
      ctx.stroke();
      ctx.setLineDash([]);

      // Soft recessed edge shading inside the window casing
      ctx.fillStyle = 'rgba(70, 55, 35, 0.08)';
      ctx.fillRect(innerX, fabricTop, 5, fabricH);
      ctx.fillRect(innerX + innerW - 5, fabricTop, 5, fabricH);

      // Fixed top headrail
      ctx.fillStyle = railFill;
      ctx.fillRect(innerX, innerY, innerW, headrailH);
      ctx.fillStyle = railTop;
      ctx.fillRect(innerX, innerY, innerW, 3);
      ctx.fillStyle = 'rgba(70, 55, 35, 0.16)';
      ctx.fillRect(innerX, innerY + headrailH, innerW, 2.5);
      ctx.strokeStyle = railStroke;
      ctx.lineWidth = 1.2;
      ctx.strokeRect(innerX, innerY, innerW, headrailH);

      // Fixed bottom rail resting on sill
      ctx.fillStyle = railFill;
      ctx.fillRect(innerX, bottomRailY, innerW, bottomRailH);
      ctx.strokeStyle = railStroke;
      ctx.lineWidth = 1.2;
      ctx.strokeRect(innerX, bottomRailY, innerW, bottomRailH);

      ctx.restore();

      // Floating middle rail (moving platform)
      ctx.save();
      ctx.fillStyle = 'rgba(65, 48, 28, 0.22)';
      ctx.fillRect(rail.x + 2, rail.y + rail.h, rail.w - 4, 4);

      const railGrad = ctx.createLinearGradient(0, rail.y, 0, rail.y + rail.h);
      railGrad.addColorStop(0, railTop);
      railGrad.addColorStop(0.55, railFill);
      railGrad.addColorStop(1, pleatCrease);
      ctx.fillStyle = railGrad;
      ctx.beginPath();
      ctx.roundRect(rail.x, rail.y, rail.w, rail.h, 4);
      ctx.fill();

      // Crisp top highlight so the landing surface reads clearly
      ctx.fillStyle = 'rgba(255, 255, 255, 0.85)';
      ctx.fillRect(rail.x + 4, rail.y + 1.5, rail.w - 8, 2.5);

      ctx.strokeStyle = railStroke;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(rail.x, rail.y, rail.w, rail.h, 4);
      ctx.stroke();

      // Cord attachment grommets on the floating rail
      ctx.fillStyle = railStroke;
      ctx.beginPath();
      ctx.arc(cordLeftX, rail.y + rail.h / 2, 2, 0, Math.PI * 2);
      ctx.arc(cordRightX, rail.y + rail.h / 2, 2, 0, Math.PI * 2);
      ctx.fill();

      // Centered pull tab handle on the floating middle rail
      const tabW = 24;
      const tabX = rail.x + rail.w / 2 - tabW / 2;
      ctx.fillStyle = rail.mode === 'drop' ? '#f5d796' : railTop;
      ctx.strokeStyle = railStroke;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.roundRect(tabX, rail.y + rail.h - 2, tabW, 6, [0, 0, 4, 4]);
      ctx.fill();
      ctx.stroke();

      // Subtle downward indicator on weight-drop blind tabs (while it can still sink)
      if (rail.mode === 'drop' && rail.y < rail.maxY - 1) {
        const cxTab = rail.x + rail.w / 2;
        ctx.fillStyle = '#78572a';
        ctx.beginPath();
        ctx.moveTo(cxTab - 3.5, rail.y + rail.h - 0.5);
        ctx.lineTo(cxTab + 3.5, rail.y + rail.h - 0.5);
        ctx.lineTo(cxTab, rail.y + rail.h + 2.8);
        ctx.closePath();
        ctx.fill();
      }
      ctx.restore();
    }
  }

  // 2b. Braided Window Blind Cords (viewport-culled)
  for (const cord of blindCords) {
    if (cord.x + 24 < viewLeft || cord.x - 24 > viewRight) continue;
    const sway = Math.sin(game.time * 1.8 + cord.swayPhase) * 3;
    ctx.save();
    ctx.strokeStyle = '#efe9dc';
    ctx.lineWidth = 6;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(cord.x, cord.topY);
    ctx.quadraticCurveTo(cord.x + sway, (cord.topY + cord.bottomY) / 2, cord.x + sway * 0.4, cord.bottomY);
    ctx.stroke();
    ctx.strokeStyle = '#b86b5c';
    ctx.lineWidth = 2.4;
    ctx.setLineDash([5, 7]);
    ctx.beginPath();
    ctx.moveTo(cord.x, cord.topY);
    ctx.quadraticCurveTo(cord.x + sway, (cord.topY + cord.bottomY) / 2, cord.x + sway * 0.4, cord.bottomY);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = '#d6c3a5';
    ctx.strokeStyle = '#8c7250';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.roundRect(cord.x + sway * 0.4 - 5, cord.bottomY - 2, 10, 14, 4);
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }

  // 3 & 4a. Prerendered static potted plants & static furniture chunks
  for (const chunk of worldCache.furnitureChunks) {
    if (chunk.end < viewLeft || chunk.start > viewRight) continue;
    ctx.drawImage(chunk.canvas, chunk.start, 0, chunk.w, WORLD_H);
  }

  // 4b. Dynamic / Animated Platforms & Furniture (viewport-culled)
  for (const p of platforms) {
    if (!DYNAMIC_PLATFORM_TYPES.has(p.type)) continue;
    if (p.x + p.w + 80 < viewLeft || p.x - 80 > viewRight) continue;
    drawPlatform(p, isChristmas, isLunar);
  }

  // 5. Golden Millet Perch Goal (viewport-culled)
  if (goal.x + 140 >= viewLeft && goal.x - 140 <= viewRight) {
  ctx.save();
  ctx.translate(goal.x, goal.y + 30);
  const glow = ctx.createRadialGradient(0, -10, 8, 0, -10, 74);
  glow.addColorStop(0, 'rgba(255, 215, 74, 0.55)');
  glow.addColorStop(1, 'rgba(255, 215, 74, 0)');
  ctx.fillStyle = glow;
  ctx.beginPath();
  ctx.arc(0, -10, 74, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#ffd447';
  for (let i = -3; i <= 3; i++) {
    ctx.beginPath();
    ctx.arc(Math.sin(i) * 8, i * 6 - 10, 9, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.strokeStyle = '#8a621c';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(0, 14);
  ctx.lineTo(0, 36);
  ctx.stroke();

  ctx.save();
  ctx.translate(58, -14);
  ctx.strokeStyle = '#734a27';
  ctx.lineWidth = 5;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-58, 40);
  ctx.lineTo(-58, 0);
  ctx.lineTo(0, 0);
  ctx.stroke();

  if (!goal.bellUnlocked) {
    const remaining = enemies.filter(e => e.alive).length;
    ctx.strokeStyle = 'rgba(115, 74, 39, 0.45)';
    ctx.lineWidth = 2;
    ctx.setLineDash([4, 4]);
    ctx.beginPath();
    ctx.arc(0, 22, 14, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = '#5c3c05';
    ctx.font = 'bold 11px Fredoka, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(`💨${remaining}`, 0, 26);
    ctx.restore();
  } else {
    ctx.strokeStyle = '#d4a33b';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.arc(0, 4, 4, 0, Math.PI * 2);
    ctx.stroke();

    if (goal.bellRinging) {
      for (let r = 0; r < 2; r++) {
        const wave = ((game.time * 2.2 + r * 0.5) % 1);
        ctx.strokeStyle = `rgba(255, 224, 102, ${(1 - wave) * 0.85})`;
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.arc(0, 24, 18 + wave * 34, 0, Math.PI * 2);
        ctx.stroke();
      }
    }

    ctx.translate(0, 6);
    ctx.rotate(goal.bellAngle);
    const bellGrad = ctx.createLinearGradient(-14, 0, 14, 0);
    bellGrad.addColorStop(0, '#c28b1a');
    bellGrad.addColorStop(0.35, '#ffe885');
    bellGrad.addColorStop(0.7, '#e6b422');
    bellGrad.addColorStop(1, '#8c600d');
    ctx.fillStyle = bellGrad;
    ctx.strokeStyle = '#5c3c05';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-8, 4);
    ctx.quadraticCurveTo(-11, 18, -16, 28);
    ctx.lineTo(16, 28);
    ctx.quadraticCurveTo(11, 18, 8, 4);
    ctx.arc(0, 4, 8, 0, Math.PI, true);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#d49d1e';
    ctx.beginPath();
    ctx.ellipse(0, 28, 16, 4.5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#5c3c05';
    ctx.beginPath();
    ctx.arc(Math.sin(goal.bellAngle * 2) * 3, 33, 4.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
  ctx.restore();
  }

  // 6. Floating Golden Millet Collectibles (viewport-culled)
  for (const m of millets) {
    if (m.collected || m.x + 24 < viewLeft || m.x - 24 > viewRight) continue;
    const bob = Math.sin(game.time * 4 + m.bobOffset) * 4;
    ctx.save();
    ctx.translate(m.x, m.y + bob);
    ctx.fillStyle = 'rgba(255, 212, 71, 0.28)';
    ctx.beginPath();
    ctx.arc(0, 0, 16, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#ffd447';
    ctx.strokeStyle = '#a67414';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(-4, -3, 5, 0, Math.PI * 2);
    ctx.arc(4, -3, 5, 0, Math.PI * 2);
    ctx.arc(0, 4, 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }

  // 7. Interactive Metal Window Latches (viewport-culled)
  for (const l of latches) {
    if (l.inSink || l.x + l.w + 20 < viewLeft || l.x - 20 > viewRight) continue;
    ctx.save();
    ctx.translate(l.x + l.w / 2, l.y + l.h / 2);
    ctx.rotate(l.rot);
    ctx.fillStyle = '#94a3b8';
    ctx.strokeStyle = '#334155';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(-l.w / 2, -l.h / 2, l.w, l.h, 4);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#e2e8f0';
    ctx.fillRect(-l.w / 2 + 3, -l.h / 2 + 2, l.w - 6, 4);
    ctx.fillStyle = '#475569';
    ctx.beginPath();
    ctx.arc(0, -l.h / 2 - 2, 4, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // 7a. Interactive Pushable Potted Plants (Bedroom Bureau Secret Key Puzzle)
  for (const pp of pushablePlants) {
    // Spilled dark potting soil next to a tipped pot on the floor
    if (pp.tipped) {
      const soilX = pp.x + pp.w / 2 + pp.fallDir * 22;
      ctx.fillStyle = '#4a2e19';
      ctx.beginPath();
      ctx.ellipse(soilX, FLOOR_Y - 3, 20, 6, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#6b4226';
      ctx.beginPath();
      ctx.ellipse(soilX + pp.fallDir * 6, FLOOR_Y - 2, 11, 3.5, 0, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.save();
    ctx.translate(pp.x + pp.w / 2, pp.y + pp.h / 2);
    ctx.rotate(pp.rot);
    // Lush green leaves
    ctx.fillStyle = '#4e8a5c';
    ctx.beginPath();
    ctx.ellipse(-9, -12, 6.5, 14, -0.48, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(9, -12, 6.5, 14, 0.48, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(0, -17, 6.5, 16, 0, 0, Math.PI * 2);
    ctx.fill();
    // Terracotta pot with rim & sly lucky red ribbon hint
    ctx.fillStyle = '#c26d48';
    ctx.strokeStyle = '#7c3f23';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(-13, -1);
    ctx.lineTo(13, -1);
    ctx.lineTo(9.5, 24);
    ctx.lineTo(-9.5, 24);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#d47c55';
    ctx.beginPath();
    ctx.roundRect(-15, -4, 30, 6, 2.5);
    ctx.fill();
    ctx.stroke();
    // Tiny lucky red-and-gold ribbon tied around pot
    ctx.fillStyle = '#dc2626';
    ctx.fillRect(-11.5, 8, 23, 4);
    ctx.fillStyle = '#facc15';
    ctx.beginPath();
    ctx.arc(0, 10, 2.6, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // 7b. Secret Golden Key (Kitchen Sink / Bedroom Potted Plant Puzzle Reward)
  if (secretKey.active && !secretKey.collected) {
    const kBob = secretKey.vy === 0 ? Math.sin(game.time * 4.5) * 5 : 0;
    const kx = secretKey.x;
    const ky = secretKey.y + kBob;
    ctx.save();
    ctx.translate(kx, ky);
    const kGlow = ctx.createRadialGradient(0, 0, 4, 0, 0, 34);
    kGlow.addColorStop(0, 'rgba(253, 224, 71, 0.75)');
    kGlow.addColorStop(1, 'rgba(253, 224, 71, 0)');
    ctx.fillStyle = kGlow;
    ctx.beginPath();
    ctx.arc(0, 0, 34, 0, Math.PI * 2);
    ctx.fill();

    ctx.rotate(Math.sin(game.time * 3) * 0.14);
    // Key ring bow
    ctx.fillStyle = '#facc15';
    ctx.strokeStyle = '#854d0e';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.arc(-10, 0, 9, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#fef08a';
    ctx.beginPath();
    ctx.arc(-10, 0, 3.8, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    // Key shaft & teeth
    ctx.fillStyle = '#facc15';
    ctx.beginPath();
    ctx.roundRect(-2, -3, 22, 6, 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillRect(10, 3, 4, 6);
    ctx.strokeRect(10, 3, 4, 6);
    ctx.fillRect(15, 3, 4, 8);
    ctx.strokeRect(15, 3, 4, 8);
    // Festive red bow (Christmas) or crimson-gold knot tassel (Lunar New Year)
    ctx.fillStyle = '#dc2626';
    ctx.beginPath();
    ctx.ellipse(-10, -10, 5, 3, -0.3, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(-4, -10, 5, 3, 0.3, 0, Math.PI * 2);
    ctx.fill();
    if (secretKey.unlockType === 'lunar') {
      ctx.strokeStyle = '#dc2626';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(-10, 9);
      ctx.lineTo(-10, 20);
      ctx.stroke();
      ctx.fillStyle = '#facc15';
      ctx.beginPath();
      ctx.arc(-10, 11, 2.6, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  // 8. Enemies (Rolling Dust Balls & Big Dust Bunny Boss, viewport-culled)
  for (const e of enemies) {
    if (!e.alive || e.x + e.r * 2 < viewLeft || e.x - e.r * 2 > viewRight) continue;
    ctx.save();
    ctx.translate(e.x, e.y);

    if (e.isBoss) {
      // Subtle boss dark aura
      const bossAura = ctx.createRadialGradient(0, 0, e.r * 0.5, 0, 0, e.r * 1.45);
      bossAura.addColorStop(0, 'rgba(68, 64, 60, 0.25)');
      bossAura.addColorStop(1, 'rgba(68, 64, 60, 0)');
      ctx.fillStyle = bossAura;
      ctx.beginPath();
      ctx.arc(0, 0, e.r * 1.45, 0, Math.PI * 2);
      ctx.fill();

      ctx.save();
      ctx.rotate(e.rot);
      ctx.fillStyle = '#78716c';
      for (let i = 0; i < 12; i++) {
        const a = (i / 12) * Math.PI * 2;
        ctx.beginPath();
        ctx.arc(Math.cos(a) * (e.r * 0.58), Math.sin(a) * (e.r * 0.58), e.r * 0.48, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.fillStyle = '#a8a29e';
      ctx.beginPath();
      ctx.arc(0, 0, e.r * 0.72, 0, Math.PI * 2);
      ctx.fill();

      // Larger grumpy boss eyes & eyebrows
      ctx.fillStyle = '#1c1917';
      ctx.beginPath();
      ctx.arc(-11, -4, 5, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(11, -4, 5, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#1c1917';
      ctx.lineWidth = 3.5;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(-19, -14);
      ctx.lineTo(-5, -9);
      ctx.moveTo(19, -14);
      ctx.lineTo(5, -9);
      ctx.stroke();
      ctx.restore();
    } else {
      ctx.save();
      ctx.rotate(e.rot);
      ctx.fillStyle = '#8b8580';
      for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2;
        ctx.beginPath();
        ctx.arc(Math.cos(a) * (e.r * 0.55), Math.sin(a) * (e.r * 0.55), e.r * 0.55, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.fillStyle = '#a8a29e';
      ctx.beginPath();
      ctx.arc(0, 0, e.r * 0.65, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#1c1917';
      ctx.beginPath();
      ctx.arc(-5, -2, 2.5, 0, Math.PI * 2);
      ctx.arc(5, -2, 2.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    // Cute upright Santa hat on enemies in the Secret Christmas Level
    if (isChristmas) {
      const hs = e.isBoss ? 1.75 : 0.95;
      ctx.save();
      ctx.translate(0, -e.r * 0.85);
      ctx.rotate(Math.sin(game.time * 6 + e.x * 0.05) * 0.12);
      ctx.scale(hs, hs);
      ctx.fillStyle = '#dc2626';
      ctx.beginPath();
      ctx.moveTo(-13, 2);
      ctx.quadraticCurveTo(0, -24, 15, -10);
      ctx.lineTo(13, 2);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.roundRect(-15, -1, 30, 6, 3);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(16, -10, 4.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    } else if (isLunar) {
      // Cute Korean Seollal Bokgeon (복건) royal-indigo silk hood cap on enemies
      const hs = e.isBoss ? 1.75 : 0.95;
      ctx.save();
      ctx.translate(0, -e.r * 0.85);
      ctx.rotate(Math.sin(game.time * 5 + e.x * 0.04) * 0.1);
      ctx.scale(hs, hs);
      ctx.fillStyle = '#1e3a5f';
      ctx.strokeStyle = '#0f172a';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(-13, 3);
      ctx.quadraticCurveTo(-8, -14, 0, -13);
      ctx.quadraticCurveTo(10, -13, 13, 3);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#eab308';
      ctx.fillRect(-12, -1.5, 24, 4);
      ctx.fillStyle = '#dc2626';
      ctx.beginPath();
      ctx.arc(0, -6, 2.8, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
    ctx.restore();
  }

  // 9. Player (Blue Budgerigar)
  if (!(player.invuln > 0 && Math.floor(game.time * 16) % 2 === 0)) {
    const pState = player.climbing
      ? 'climb'
      : (!player.grounded ? (player.vy > 0 ? 'fall' : 'jump') : (Math.abs(player.vx) > 20 ? 'run' : 'idle'));

    const pcx = player.x + player.w / 2;
    const pcy = player.y + player.h / 2;
    const curFallDist = player.y - player.peakY;
    const inFallDanger = !player.grounded && !player.climbing && curFallDist > 165 && !player.flying && !(player.vy > 0 && keys.jump);
    const isSafeAir = !player.grounded && !player.climbing && (player.flying || (player.vy > 0 && keys.jump));

    if (inFallDanger) {
      const pulse = 0.55 + Math.sin(game.time * 18) * 0.35;
      const auraR = 30 + Math.sin(game.time * 18) * 6;
      const grad = ctx.createRadialGradient(pcx, pcy, 12, pcx, pcy, auraR);
      grad.addColorStop(0, `rgba(244, 63, 94, ${0.42 * pulse})`);
      grad.addColorStop(0.65, `rgba(225, 29, 72, ${0.28 * pulse})`);
      grad.addColorStop(1, 'rgba(225, 29, 72, 0)');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(pcx, pcy, auraR, 0, Math.PI * 2);
      ctx.fill();
    } else if (isSafeAir) {
      const grad = ctx.createRadialGradient(pcx, pcy, 10, pcx, pcy, 30);
      grad.addColorStop(0, 'rgba(125, 211, 252, 0.35)');
      grad.addColorStop(1, 'rgba(125, 211, 252, 0)');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(pcx, pcy, 30, 0, Math.PI * 2);
      ctx.fill();
    }

    drawBudgie(
      ctx,
      pcx,
      pcy,
      player.facing,
      pState,
      player.wingPhase,
      player.runPhase,
      player.flying,
      isChristmas && player.hasSantaHat,
      isLunar && player.hasLunarHat
    );
  }

  // 10. Particles (viewport-culled)
  for (const pt of particles) {
    if (pt.x + 30 < viewLeft || pt.x - 30 > viewRight) continue;
    const alpha = Math.max(0, pt.life / pt.maxLife);
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.translate(pt.x, pt.y);
    if (pt.shape === 'feather') {
      ctx.rotate(pt.rot);
      ctx.fillStyle = pt.color;
      ctx.beginPath();
      ctx.ellipse(0, 0, pt.size * 1.6, pt.size * 0.6, 0, 0, Math.PI * 2);
      ctx.fill();
    } else if (pt.shape === 'note') {
      ctx.fillStyle = pt.color;
      ctx.font = `bold ${Math.round(pt.size)}px Fredoka, sans-serif`;
      ctx.fillText('♪', 0, 0);
    } else if (pt.shape === 'sparkle') {
      ctx.fillStyle = pt.color;
      ctx.beginPath();
      ctx.arc(0, 0, pt.size * alpha, 0, Math.PI * 2);
      ctx.fill();
    } else {
      ctx.fillStyle = pt.color;
      ctx.beginPath();
      ctx.arc(0, 0, pt.size, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  ctx.restore();
}
