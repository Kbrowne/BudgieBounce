// =========================================================================
// 8. RENDER WORLD
// =========================================================================
function render() {
  const scale = canvas.height / VIEW_H;
  ctx.save();
  ctx.scale(scale, scale);

  const sx = game.shake > 0 ? (Math.random() - 0.5) * game.shake : 0;
  const sy = game.shake > 0 ? (Math.random() - 0.5) * game.shake : 0;
  ctx.translate(-game.camX + sx, -game.camY + sy);

  const isChristmas = levels[currentLevelIndex].id === 4;

  // 1. Rooms wallpaper & trim
  for (const r of rooms) {
    ctx.fillStyle = r.wall;
    ctx.fillRect(r.start, 0, r.end - r.start, WORLD_H);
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

  // 1b. Christmas ceiling garlands & twinkling fairy lights
  if (isChristmas) {
    const bulbColors = ['#ef4444', '#fbbf24', '#22c55e', '#38bdf8'];
    for (let gx = 0; gx < WORLD_W; gx += 320) {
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
  }

  // 2. Sunny (or Snowy Winter Night) Windows with Moving Pleated Blinds
  for (let wi = 0; wi < decorWindows.length; wi++) {
    const w = decorWindows[wi];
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
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 8;
    ctx.strokeRect(w.x, w.y, w.w, w.h);
    ctx.beginPath();
    ctx.moveTo(w.x + w.w / 2, w.y);
    ctx.lineTo(w.x + w.w / 2, w.y + w.h);
    ctx.moveTo(w.x, w.y + w.h / 2);
    ctx.lineTo(w.x + w.w, w.y + w.h / 2);
    ctx.stroke();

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

      // Centered clear/cream pull tab handle on the floating middle rail
      const tabW = 24;
      const tabX = rail.x + rail.w / 2 - tabW / 2;
      ctx.fillStyle = railTop;
      ctx.strokeStyle = railStroke;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.roundRect(tabX, rail.y + rail.h - 2, tabW, 6, [0, 0, 4, 4]);
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }
  }

  // 2b. Braided Window Blind Cords
  for (const cord of blindCords) {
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

  // 3. Potted Houseplants (or Festive Poinsettias in Christmas Level)
  for (const pl of decorPlants) {
    if (isChristmas) {
      ctx.fillStyle = '#166534';
      ctx.beginPath();
      ctx.ellipse(pl.x - 18, pl.y - 60, 14, 18, -0.7, 0, Math.PI * 2);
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
    } else {
      ctx.fillStyle = '#4e8a5c';
      ctx.beginPath();
      ctx.ellipse(pl.x - 16, pl.y - 72, 10, 26, -0.5, 0, Math.PI * 2);
      ctx.ellipse(pl.x + 16, pl.y - 72, 10, 26, 0.5, 0, Math.PI * 2);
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

  // 4. Platforms & Furniture
  for (const p of platforms) {
    drawPlatform(p, isChristmas);
  }

  // 5. Golden Millet Perch Goal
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

  // 6. Floating Golden Millet Collectibles
  for (const m of millets) {
    if (m.collected) continue;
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

  // 7. Interactive Metal Window Latches
  for (const l of latches) {
    if (l.inSink) continue;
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

  // 7b. Secret Golden Key (Kitchen Sink Puzzle Reward)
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
    // Tiny festive red bow on the key ring
    ctx.fillStyle = '#dc2626';
    ctx.beginPath();
    ctx.ellipse(-10, -10, 5, 3, -0.3, 0, Math.PI * 2);
    ctx.ellipse(-4, -10, 5, 3, 0.3, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // 8. Enemies (Rolling Dust Balls & Big Dust Bunny Boss)
  for (const e of enemies) {
    if (!e.alive) continue;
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
      isChristmas && player.hasSantaHat
    );
  }

  // 10. Particles
  for (const pt of particles) {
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
