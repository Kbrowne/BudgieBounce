// =========================================================================
// 8a. RENDER PLATFORMS & FURNITURE
// =========================================================================
function drawPlatform(p, isChristmas, isLunar = false) {
  if (p.type === 'floor') {
    const fg = ctx.createLinearGradient(0, FLOOR_Y, 0, WORLD_H);
    fg.addColorStop(0, '#9c622d');
    fg.addColorStop(1, '#5e3614');
    ctx.fillStyle = fg;
    ctx.fillRect(p.x, p.y, p.w, p.h);
    ctx.strokeStyle = 'rgba(60,30,10,0.3)';
    ctx.lineWidth = 2;
    for (let x = 0; x < WORLD_W; x += 120) {
      ctx.beginPath();
      ctx.moveTo(x, FLOOR_Y);
      ctx.lineTo(x, WORLD_H);
      ctx.stroke();
    }
    ctx.fillStyle = '#c48647';
    ctx.fillRect(p.x, p.y, p.w, 6);
  } else if (p.type === 'door_frame') {
    if (isLunar) {
      // Hanok dark-pine doorway with traditional changhoji lattice sliding door & hanging norigae!
      ctx.fillStyle = '#5c3b20';
      ctx.fillRect(p.x + 14, p.y + p.h, p.w - 28, p.height - p.h);
      // Warm glowing translucent hanji door panels
      ctx.fillStyle = '#faf3e0';
      ctx.fillRect(p.x + 22, p.y + p.h + 10, p.w - 44, p.height - p.h - 24);
      // Traditional Korean wooden lattice muntins (살)
      ctx.strokeStyle = '#6b4226';
      ctx.lineWidth = 2.2;
      const dx = p.x + 22;
      const dy = p.y + p.h + 10;
      const dw = p.w - 44;
      const dh = p.height - p.h - 24;
      ctx.strokeRect(dx, dy, dw, dh);
      for (let c = 1; c < 4; c++) {
        ctx.beginPath();
        ctx.moveTo(dx + (dw * c) / 4, dy);
        ctx.lineTo(dx + (dw * c) / 4, dy + dh);
        ctx.stroke();
      }
      for (let r = 1; r < 9; r++) {
        ctx.beginPath();
        ctx.moveTo(dx, dy + (dh * r) / 9);
        ctx.lineTo(dx + dw, dy + (dh * r) / 9);
        ctx.stroke();
      }
      // Wooden lower kick panel (궁판)
      ctx.fillStyle = '#5c341d';
      ctx.fillRect(dx, dy + dh - 64, dw, 64);
      ctx.strokeStyle = '#3b2010';
      ctx.lineWidth = 2;
      ctx.strokeRect(dx, dy + dh - 64, dw, 64);
      // Dark pine outer jambs & carved lintel header
      ctx.strokeStyle = '#4a2b16';
      ctx.lineWidth = 12;
      ctx.strokeRect(p.x + 14, p.y + p.h, p.w - 28, p.height - p.h);
      ctx.fillStyle = '#5c341d';
      ctx.strokeStyle = '#361d0d';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(p.x - 4, p.y, p.w + 8, p.h, 4);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#7c4a26';
      ctx.fillRect(p.x, p.y + 3, p.w, 5);
    } else {
      ctx.fillStyle = '#4a3d33';
      ctx.fillRect(p.x + 14, p.y + p.h, p.w - 28, p.height - p.h);
      ctx.strokeStyle = '#fff9f0';
      ctx.lineWidth = 14;
      ctx.strokeRect(p.x + 14, p.y + p.h, p.w - 28, p.height - p.h);
      ctx.fillStyle = '#f3eadb';
      ctx.strokeStyle = '#b59d7a';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(p.x, p.y, p.w, p.h, 4);
      ctx.fill();
      ctx.stroke();
    }
    if (isChristmas) {
      const wx = p.x + p.w / 2;
      const wy = p.y + 84;
      const wr = 28;
      // Lush larger evergreen wreath ring
      ctx.strokeStyle = '#14532d';
      ctx.lineWidth = 15;
      ctx.beginPath();
      ctx.arc(wx, wy, wr, 0, Math.PI * 2);
      ctx.stroke();
      ctx.strokeStyle = '#15803d';
      ctx.lineWidth = 10;
      ctx.beginPath();
      ctx.arc(wx, wy, wr, 0, Math.PI * 2);
      ctx.stroke();
      ctx.strokeStyle = '#22c55e';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.arc(wx, wy, wr + 2, 0, Math.PI * 2);
      ctx.stroke();

      // Small red circle ornaments spaced around the wreath (each in its own path)
      const ornamentAngles = [-Math.PI * 0.5, -Math.PI * 0.85, -Math.PI * 0.15, Math.PI * 0.15, Math.PI * 0.85];
      for (const ang of ornamentAngles) {
        const ox = wx + Math.cos(ang) * wr;
        const oy = wy + Math.sin(ang) * wr;
        ctx.fillStyle = '#dc2626';
        ctx.strokeStyle = '#7f1d1d';
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.arc(ox, oy, 4.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = 'rgba(255,255,255,0.55)';
        ctx.beginPath();
        ctx.arc(ox - 1.3, oy - 1.3, 1.3, 0, Math.PI * 2);
        ctx.fill();
      }

      // Red bow at the bottom of the wreath
      const by = wy + wr;
      ctx.fillStyle = '#dc2626';
      ctx.strokeStyle = '#7f1d1d';
      ctx.lineWidth = 1.6;
      // Hanging ribbon tails
      ctx.beginPath();
      ctx.moveTo(wx - 3, by + 2);
      ctx.lineTo(wx - 15, by + 24);
      ctx.lineTo(wx - 8, by + 20);
      ctx.lineTo(wx - 5, by + 26);
      ctx.lineTo(wx + 1, by + 4);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(wx + 3, by + 2);
      ctx.lineTo(wx + 15, by + 24);
      ctx.lineTo(wx + 8, by + 20);
      ctx.lineTo(wx + 5, by + 26);
      ctx.lineTo(wx - 1, by + 4);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      // Bow loops
      ctx.beginPath();
      ctx.ellipse(wx - 11, by - 1, 10, 6.5, -0.3, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.ellipse(wx + 11, by - 1, 10, 6.5, 0.3, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      // Center knot
      ctx.fillStyle = '#ef4444';
      ctx.beginPath();
      ctx.arc(wx, by, 5, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }
  } else if (p.type === 'armchair' || p.type === 'sofa') {
    ctx.fillStyle = '#5c341d';
    ctx.beginPath();
    ctx.roundRect(p.x, p.y, p.w, p.seatH, 10);
    ctx.fill();
    ctx.fillStyle = '#754428';
    ctx.beginPath();
    ctx.roundRect(p.x + 6, p.y, p.w - 12, p.h, 8);
    ctx.fill();
    ctx.fillStyle = '#d9b566';
    for (let x = p.x + 14; x < p.x + p.w - 10; x += 18) {
      ctx.beginPath();
      ctx.arc(x, p.y + 18, 2.2, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.fillStyle = '#3b2010';
    ctx.fillRect(p.x + 12, p.y + p.seatH - 6, 12, 22);
    ctx.fillRect(p.x + p.w - 24, p.y + p.seatH - 6, 12, 22);
  } else if (p.type === 'armchair_back') {
    ctx.fillStyle = '#4e2b17';
    ctx.beginPath();
    ctx.roundRect(p.x, p.y, p.w, p.h, 10);
    ctx.fill();
  } else if (p.type === 'window_ledge') {
    if (isLunar) {
      // Simple natural dark-pine hanok wooden windowsill
      ctx.fillStyle = '#5c341d';
      ctx.strokeStyle = '#361d0d';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(p.x, p.y, p.w, p.h, 3);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#7c4a26';
      ctx.fillRect(p.x + 4, p.y + 2, p.w - 8, 5);
    } else {
      ctx.fillStyle = '#fff9f0';
      ctx.strokeStyle = '#c4b49a';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(p.x, p.y, p.w, p.h, 4);
      ctx.fill();
      ctx.stroke();
    }
  } else if (p.type === 'bookshelf' || p.type === 'shelf_high') {
    ctx.fillStyle = '#6e4928';
    ctx.beginPath();
    ctx.roundRect(p.x, p.y, p.w, p.h, 4);
    ctx.fill();
    ctx.fillStyle = '#996a3f';
    ctx.fillRect(p.x + 4, p.y + 2, p.w - 8, 5);
  } else if (p.type === 'picture_frame') {
    const baseX = p.baseX !== undefined ? p.baseX : p.x;
    const baseY = p.baseY !== undefined ? p.baseY : p.y;
    const nailX = baseX + p.w / 2;
    const nailY = baseY - 10;

    // Wall mount: hanging wire while up, or faded outline where it used to hang
    if (p.frameState === 'falling' || p.frameState === 'fallen') {
      ctx.fillStyle = 'rgba(80, 62, 42, 0.09)';
      ctx.fillRect(baseX + 4, baseY + 4, p.w - 8, 70);
    } else {
      ctx.strokeStyle = 'rgba(110, 88, 62, 0.65)';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(baseX + 22 + (p.shakeOffsetX || 0) * 0.5, baseY + 4 + (p.shakeOffsetY || 0) * 0.5);
      ctx.lineTo(nailX, nailY);
      ctx.lineTo(baseX + p.w - 22 + (p.shakeOffsetX || 0) * 0.5, baseY + 4 + (p.shakeOffsetY || 0) * 0.5);
      ctx.stroke();
    }
    // Small brass wall nail
    ctx.fillStyle = '#92672a';
    ctx.beginPath();
    ctx.arc(nailX, nailY, 3, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#e5c17b';
    ctx.beginPath();
    ctx.arc(nailX - 0.7, nailY - 0.7, 1.1, 0, Math.PI * 2);
    ctx.fill();

    // Frame transform for shake, fall, and resting tilt
    const ox = p.shakeOffsetX || 0;
    const oy = p.shakeOffsetY || 0;
    const pivotX = p.x + p.w / 2;
    const pivotY = p.frameState === 'fallen' ? p.y + 74 : p.y + 6;
    ctx.save();
    ctx.translate(pivotX + ox, pivotY + oy);
    if (p.rot) ctx.rotate(p.rot);
    ctx.translate(-pivotX, -pivotY);

    if (isChristmas) {
      const ix = p.x + 8;
      const iy = p.y + 8;
      const iw = p.w - 16;
      const ih = 62;
      ctx.save();
      ctx.beginPath();
      ctx.rect(ix, iy, iw, ih);
      ctx.clip();

      // Starry winter twilight sky
      const pSky = ctx.createLinearGradient(0, iy, 0, iy + ih);
      pSky.addColorStop(0, '#132742');
      pSky.addColorStop(1, '#2d5380');
      ctx.fillStyle = pSky;
      ctx.fillRect(ix, iy, iw, ih);

      // Glowing winter moon & stars
      ctx.fillStyle = '#fef08a';
      ctx.beginPath();
      ctx.arc(ix + iw * 0.82, iy + 15, 7, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = 'rgba(255, 255, 255, 0.85)';
      const stars = [[0.14, 10], [0.3, 15], [0.52, 9], [0.66, 18], [0.42, 23], [0.92, 25]];
      for (const [sf, sy] of stars) {
        ctx.beginPath();
        ctx.arc(ix + iw * sf, iy + sy, 1.3, 0, Math.PI * 2);
        ctx.fill();
      }

      // Rolling snowy hills
      ctx.fillStyle = '#e2e8f0';
      ctx.beginPath();
      ctx.ellipse(ix + iw * 0.3, iy + ih + 2, iw * 0.52, 22, 0, Math.PI, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#f8fafc';
      ctx.beginPath();
      ctx.ellipse(ix + iw * 0.72, iy + ih + 4, iw * 0.55, 20, 0, Math.PI, Math.PI * 2);
      ctx.fill();

      // Snowy evergreen pines on the left
      const drawMiniPine = (tx, ty, sc) => {
        ctx.fillStyle = '#14532d';
        ctx.beginPath();
        ctx.moveTo(tx, ty - 22 * sc);
        ctx.lineTo(tx + 12 * sc, ty);
        ctx.lineTo(tx - 12 * sc, ty);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#166534';
        ctx.beginPath();
        ctx.moveTo(tx, ty - 27 * sc);
        ctx.lineTo(tx + 9 * sc, ty - 9 * sc);
        ctx.lineTo(tx - 9 * sc, ty - 9 * sc);
        ctx.closePath();
        ctx.fill();
        // Snow cap on tree tip
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.moveTo(tx, ty - 27 * sc);
        ctx.lineTo(tx + 4 * sc, ty - 19 * sc);
        ctx.lineTo(tx - 4 * sc, ty - 19 * sc);
        ctx.closePath();
        ctx.fill();
      };
      drawMiniPine(ix + 20, iy + ih - 8, 1.0);
      drawMiniPine(ix + 40, iy + ih - 12, 0.8);

      // Cozy snowy holiday cabin with glowing golden window
      const cx = ix + iw * 0.45;
      const cy = iy + ih - 12;
      ctx.fillStyle = '#991b1b';
      ctx.fillRect(cx - 14, cy - 15, 28, 16);
      // Chimney
      ctx.fillStyle = '#7f1d1d';
      ctx.fillRect(cx + 6, cy - 26, 5, 11);
      // Snowy pitched roof
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.moveTo(cx - 18, cy - 14);
      ctx.lineTo(cx, cy - 27);
      ctx.lineTo(cx + 18, cy - 14);
      ctx.closePath();
      ctx.fill();
      // Warm glowing window & door
      ctx.fillStyle = '#fde047';
      ctx.fillRect(cx - 9, cy - 10, 7, 6);
      ctx.fillStyle = '#5c341d';
      ctx.fillRect(cx + 2, cy - 9, 6, 10);

      // Cheerful mini snowman on the right
      const smx = ix + iw * 0.77;
      const smy = iy + ih - 8;
      ctx.fillStyle = '#ffffff';
      ctx.strokeStyle = '#cbd5e1';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(smx, smy - 4, 8, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(smx, smy - 16, 6, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      // Red scarf
      ctx.fillStyle = '#dc2626';
      ctx.fillRect(smx - 6, smy - 11.5, 12, 3);
      ctx.fillRect(smx + 3, smy - 10, 3, 6);
      // Black top hat
      ctx.fillStyle = '#1e293b';
      ctx.fillRect(smx - 6.5, smy - 22, 13, 2);
      ctx.fillRect(smx - 4.5, smy - 28, 9, 6);
      // Coal eyes & carrot nose
      ctx.fillStyle = '#1e293b';
      ctx.beginPath();
      ctx.arc(smx - 2, smy - 17.5, 1, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(smx + 2, smy - 17.5, 1, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#f97316';
      ctx.beginPath();
      ctx.moveTo(smx, smy - 16);
      ctx.lineTo(smx + 5, smy - 15);
      ctx.lineTo(smx, smy - 14.5);
      ctx.closePath();
      ctx.fill();

      ctx.restore();
      // Warm wooden & gilded gold frame border
      ctx.strokeStyle = '#78350f';
      ctx.lineWidth = 8;
      ctx.strokeRect(p.x + 4, p.y + 4, p.w - 8, 70);
      ctx.strokeStyle = '#d4a33b';
      ctx.lineWidth = 2;
      ctx.strokeRect(p.x + 7, p.y + 7, p.w - 14, 64);
    } else if (isLunar) {
      // Traditional Korean Sumukhwa / Minhwa ink-wash & red Seollal sun painting on hanji paper
      const ix = p.x + 8;
      const iy = p.y + 8;
      const iw = p.w - 16;
      const ih = 62;
      ctx.save();
      ctx.beginPath();
      ctx.rect(ix, iy, iw, ih);
      ctx.clip();
      // Warm cream hanji mulberry paper ground
      const hBg = ctx.createLinearGradient(0, iy, 0, iy + ih);
      hBg.addColorStop(0, '#fbf6e8');
      hBg.addColorStop(1, '#ede1c8');
      ctx.fillStyle = hBg;
      ctx.fillRect(ix, iy, iw, ih);
      // Rising Seollal crimson sun
      ctx.fillStyle = '#dc2626';
      ctx.beginPath();
      ctx.arc(ix + iw * 0.72, iy + 18, 9.5, 0, Math.PI * 2);
      ctx.fill();
      // Layered ink-wash misty Korean mountain peaks (산수화)
      ctx.fillStyle = 'rgba(71, 85, 105, 0.38)';
      ctx.beginPath();
      ctx.moveTo(ix, iy + ih);
      ctx.quadraticCurveTo(ix + iw * 0.34, iy + 16, ix + iw * 0.68, iy + ih);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = 'rgba(45, 58, 74, 0.62)';
      ctx.beginPath();
      ctx.moveTo(ix + iw * 0.28, iy + ih);
      ctx.quadraticCurveTo(ix + iw * 0.62, iy + 24, ix + iw, iy + ih);
      ctx.closePath();
      ctx.fill();
      // Graceful pine branch on left
      ctx.strokeStyle = '#3b2414';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.moveTo(ix, iy + 36);
      ctx.quadraticCurveTo(ix + 18, iy + 28, ix + 34, iy + 32);
      ctx.stroke();
      ctx.fillStyle = '#1f4e3d';
      for (const [px, py] of [[ix + 16, iy + 26], [ix + 26, iy + 28], [ix + 34, iy + 31]]) {
        ctx.beginPath();
        ctx.ellipse(px, py, 8, 3.5, -0.2, 0, Math.PI * 2);
        ctx.fill();
      }
      // Tiny red artist seal stamp (낙관) in top-left corner
      ctx.fillStyle = '#b91c1c';
      ctx.fillRect(ix + 8, iy + 7, 6, 8);
      ctx.restore();
      // Clean dark-pine Joseon wooden frame
      ctx.strokeStyle = '#4a2b16';
      ctx.lineWidth = 8;
      ctx.strokeRect(p.x + 4, p.y + 4, p.w - 8, 70);
      ctx.strokeStyle = '#8c6239';
      ctx.lineWidth = 1.6;
      ctx.strokeRect(p.x + 7, p.y + 7, p.w - 14, 64);
    } else {
      ctx.fillStyle = '#f2e8d5';
      ctx.fillRect(p.x + 10, p.y + 8, p.w - 20, 62);
      ctx.strokeStyle = '#8c6239';
      ctx.lineWidth = 8;
      ctx.strokeRect(p.x + 4, p.y + 4, p.w - 8, 70);
      ctx.fillStyle = '#90b8a8';
      ctx.beginPath();
      ctx.moveTo(p.x + 14, p.y + 66);
      ctx.lineTo(p.x + p.w * 0.4, p.y + 28);
      ctx.lineTo(p.x + p.w * 0.65, p.y + 66);
      ctx.fill();
    }

    // Cracked glass highlight once fallen on the floor
    if (p.frameState === 'fallen') {
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.58)';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(p.x + p.w * 0.28, p.y + 10);
      ctx.lineTo(p.x + p.w * 0.42, p.y + 38);
      ctx.lineTo(p.x + p.w * 0.34, p.y + 66);
      ctx.moveTo(p.x + p.w * 0.42, p.y + 38);
      ctx.lineTo(p.x + p.w * 0.62, p.y + 52);
      ctx.stroke();
    }
    ctx.restore();
  } else if (p.type === 'dining_table') {
    ctx.fillStyle = '#694022';
    ctx.fillRect(p.x + 16, p.y + p.h, 16, FLOOR_Y - (p.y + p.h));
    ctx.fillRect(p.x + p.w - 32, p.y + p.h, 16, FLOOR_Y - (p.y + p.h));
    ctx.fillStyle = '#8f5932';
    ctx.beginPath();
    ctx.roundRect(p.x, p.y, p.w, p.h, 6);
    ctx.fill();
  } else if (p.type === 'chair_seat') {
    ctx.fillStyle = '#5c371c';
    ctx.fillRect(p.x + 8, p.y + p.h, 10, FLOOR_Y - (p.y + p.h));
    ctx.fillRect(p.x + p.w - 18, p.y + p.h, 10, FLOOR_Y - (p.y + p.h));
    ctx.fillStyle = '#855029';
    ctx.beginPath();
    ctx.roundRect(p.x, p.y, p.w, p.h, 4);
    ctx.fill();
  } else if (p.type === 'cabinet') {
    ctx.fillStyle = '#d4ccb8';
    ctx.fillRect(p.x, p.y, p.w, FLOOR_Y - p.y);
    ctx.fillStyle = '#75685a';
    ctx.fillRect(p.x - 6, p.y, p.w + 12, p.h);
    ctx.strokeStyle = '#a89f8c';
    ctx.lineWidth = 2;
    ctx.strokeRect(p.x + 12, p.y + 34, p.w / 2 - 18, FLOOR_Y - p.y - 46);
    ctx.strokeRect(p.x + p.w / 2 + 6, p.y + 34, p.w / 2 - 18, FLOOR_Y - p.y - 46);
  } else if (p.type === 'bed') {
    ctx.fillStyle = '#5c3c24';
    ctx.beginPath();
    ctx.roundRect(p.x - 8, p.y - 78, 22, FLOOR_Y - (p.y - 78), 6);
    ctx.fill();
    ctx.fillStyle = '#70492b';
    ctx.fillRect(p.x, p.y + 38, p.w, FLOOR_Y - (p.y + 38) - 24);
    ctx.fillStyle = '#472c18';
    ctx.fillRect(p.x + 8, FLOOR_Y - 24, 14, 24);
    ctx.fillRect(p.x + p.w - 22, FLOOR_Y - 24, 14, 24);
    ctx.fillStyle = '#f8f5ef';
    ctx.beginPath();
    ctx.roundRect(p.x, p.y, p.w, 42, 8);
    ctx.fill();
    ctx.fillStyle = '#6da4c4';
    ctx.beginPath();
    ctx.roundRect(p.x + 68, p.y - 2, p.w - 68, 46, 8);
    ctx.fill();
    ctx.fillStyle = '#9ac4de';
    ctx.fillRect(p.x + 68, p.y - 2, 24, 44);
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.roundRect(p.x + 18, p.y - 18, 56, 22, 10);
    ctx.fill();
    ctx.strokeStyle = '#d1d5db';
    ctx.lineWidth = 2;
    ctx.stroke();
  } else if (p.type === 'bedside_table') {
    ctx.fillStyle = '#7d5233';
    ctx.fillRect(p.x + 6, p.y + 12, p.w - 12, FLOOR_Y - (p.y + 12) - 18);
    ctx.fillStyle = '#9e6b43';
    ctx.beginPath();
    ctx.roundRect(p.x, p.y, p.w, p.h, 5);
    ctx.fill();
    ctx.strokeStyle = '#5c3a21';
    ctx.lineWidth = 2;
    ctx.strokeRect(p.x + 14, p.y + 26, p.w - 28, 30);
    ctx.fillStyle = '#e5b84b';
    ctx.beginPath();
    ctx.arc(p.x + p.w / 2, p.y + 41, 4, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#4a2e19';
    ctx.fillRect(p.x + 10, FLOOR_Y - 18, 10, 18);
    ctx.fillRect(p.x + p.w - 20, FLOOR_Y - 18, 10, 18);
  } else if (p.type === 'dresser') {
    ctx.fillStyle = '#8a5f3c';
    ctx.fillRect(p.x + 6, p.y + 14, p.w - 12, FLOOR_Y - (p.y + 14) - 12);
    ctx.fillStyle = '#a8764c';
    ctx.beginPath();
    ctx.roundRect(p.x - 4, p.y, p.w + 8, p.h, 5);
    ctx.fill();
    for (let row = 0; row < 3; row++) {
      const dy = p.y + 32 + row * 64;
      if (dy + 48 < FLOOR_Y) {
        ctx.strokeStyle = '#59391f';
        ctx.lineWidth = 2;
        ctx.strokeRect(p.x + 16, dy, p.w - 32, 48);
        ctx.fillStyle = '#e8bd54';
        ctx.beginPath();
        ctx.arc(p.x + p.w * 0.35, dy + 24, 4, 0, Math.PI * 2);
        ctx.arc(p.x + p.w * 0.65, dy + 24, 4, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  } else if (p.type === 'white_cabinet' || p.type === 'kitchen_sink') {
    const isSink = p.type === 'kitchen_sink';
    const baseH = FLOOR_Y - p.y;
    // White shaker cabinet body
    ctx.fillStyle = '#fafaf5';
    ctx.fillRect(p.x, p.y + 12, p.w, baseH - 12);
    ctx.strokeStyle = '#d6d3c9';
    ctx.lineWidth = 2;
    ctx.strokeRect(p.x, p.y + 12, p.w, baseH - 12);
    // Toe kick
    ctx.fillStyle = '#dcd9cf';
    ctx.fillRect(p.x + 6, FLOOR_Y - 14, p.w - 12, 14);
    // Shaker doors & drawers
    const numDoors = Math.max(2, Math.round(p.w / 85));
    const doorW = (p.w - 16) / numDoors;
    for (let i = 0; i < numDoors; i++) {
      const dx = p.x + 8 + i * doorW;
      const innerX = dx + 4;
      const innerW = doorW - 8;
      if (!isSink) {
        // Top shaker drawer
        ctx.fillStyle = '#f2f1eb';
        ctx.strokeStyle = '#cfccc2';
        ctx.lineWidth = 1.5;
        ctx.fillRect(innerX, p.y + 20, innerW, 24);
        ctx.strokeRect(innerX, p.y + 20, innerW, 24);
        ctx.fillStyle = '#3f3f46';
        ctx.beginPath();
        ctx.arc(innerX + innerW / 2, p.y + 32, 3, 0, Math.PI * 2);
        ctx.fill();
      }
      // Recessed shaker cabinet door
      const doorY = isSink ? p.y + 56 : p.y + 52;
      const doorH = FLOOR_Y - 22 - doorY;
      ctx.fillStyle = '#fafaf5';
      ctx.strokeStyle = '#d4d1c7';
      ctx.lineWidth = 2;
      ctx.strokeRect(innerX, doorY, innerW, doorH);
      ctx.fillStyle = '#efeee8';
      ctx.fillRect(innerX + 8, doorY + 8, Math.max(4, innerW - 16), Math.max(8, doorH - 16));
      ctx.strokeStyle = '#dad7ce';
      ctx.lineWidth = 1.5;
      ctx.strokeRect(innerX + 8, doorY + 8, Math.max(4, innerW - 16), Math.max(8, doorH - 16));
      // Brushed knob
      const knobX = i % 2 === 0 ? innerX + innerW - 12 : innerX + 12;
      ctx.fillStyle = '#3f3f46';
      ctx.beginPath();
      ctx.arc(knobX, doorY + 20, 3.2, 0, Math.PI * 2);
      ctx.fill();
    }
    // Black granite countertop slab
    ctx.fillStyle = '#1c2024';
    ctx.beginPath();
    ctx.roundRect(p.x - 4, p.y, p.w + 8, 15, 3);
    ctx.fill();
    ctx.fillStyle = '#374151';
    ctx.fillRect(p.x - 2, p.y + 1, p.w + 4, 3);
    // Granite speckles (deterministic by x position)
    for (let sx = 6; sx < p.w - 4; sx += 11) {
      const hash = Math.sin((p.x + sx) * 12.9898) * 43758.5453;
      const frac = hash - Math.floor(hash);
      ctx.fillStyle = frac > 0.55 ? '#6b7280' : '#9ca3af';
      ctx.fillRect(p.x + sx, p.y + 5 + Math.floor(frac * 6), 2.5, 2);
      ctx.fillStyle = '#0f1215';
      ctx.fillRect(p.x + sx + 4, p.y + 4 + Math.floor(((frac * 7) % 1) * 7), 2, 2);
    }
    if (isSink) {
      const sinkX = p.x + p.w * 0.1;
      const sinkW = p.w * 0.8;
      const apronH = 46;
      // Subtle drop shadow cast by the apron front onto the cabinet below
      ctx.fillStyle = 'rgba(0, 0, 0, 0.12)';
      ctx.beginPath();
      ctx.roundRect(sinkX + 2, p.y + apronH - 2, sinkW - 4, 7, 4);
      ctx.fill();
      // Light porcelain farmhouse apron-front sink body
      const apronGrad = ctx.createLinearGradient(0, p.y, 0, p.y + apronH);
      apronGrad.addColorStop(0, '#ffffff');
      apronGrad.addColorStop(0.65, '#f1f5f9');
      apronGrad.addColorStop(1, '#e2e8f0');
      ctx.fillStyle = apronGrad;
      ctx.strokeStyle = '#94a3b8';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.roundRect(sinkX, p.y + 1, sinkW, apronH, [3, 3, 8, 8]);
      ctx.fill();
      ctx.stroke();
      // Farmhouse front recessed bevel & ceramic sheen
      ctx.strokeStyle = '#cbd5e1';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.roundRect(sinkX + 8, p.y + 12, sinkW - 16, apronH - 20, 4);
      ctx.stroke();
      ctx.fillStyle = 'rgba(255, 255, 255, 0.85)';
      ctx.fillRect(sinkX + 10, p.y + 14, sinkW - 20, 4);
      // Empty recessed porcelain basin rim at the top edge
      ctx.fillStyle = '#cbd5e1';
      ctx.beginPath();
      ctx.roundRect(sinkX + 6, p.y + 2, sinkW - 12, 7, 2);
      ctx.fill();
      ctx.fillStyle = '#94a3b8';
      ctx.fillRect(sinkX + 12, p.y + 4, sinkW - 24, 3);

      // Gooseneck chrome faucet (slightly taller so the dripping water is clearly visible)
      const fx = p.x + p.w / 2 + 8;
      const spoutX = fx - 24;
      const spoutY = p.y - 24;
      ctx.strokeStyle = '#94a3b8';
      ctx.lineWidth = 7;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(fx, p.y + 2);
      ctx.lineTo(fx, p.y - 34);
      ctx.arc(fx - 12, p.y - 34, 12, 0, Math.PI, true);
      ctx.lineTo(spoutX, spoutY);
      ctx.stroke();
      ctx.strokeStyle = '#e2e8f0';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(fx - 1.5, p.y - 2);
      ctx.lineTo(fx - 1.5, p.y - 34);
      ctx.arc(fx - 12, p.y - 34, 12, 0, Math.PI, true);
      ctx.lineTo(spoutX - 1, spoutY);
      ctx.stroke();
      // Faucet base & handles
      ctx.fillStyle = '#cbd5e1';
      ctx.fillRect(fx - 16, p.y - 4, 32, 6);
      ctx.fillStyle = '#e2e8f0';
      ctx.fillRect(fx - 12, p.y - 10, 5, 6);
      ctx.fillRect(fx + 7, p.y - 10, 5, 6);

      // Animated water drip falling from the faucet spout into the sink
      const dripCycle = (game.time * 0.72) % 1;
      const sinkHitY = p.y + 4;
      if (dripCycle < 0.42) {
        // Swelling hanging droplet at spout tip
        const grow = dripCycle / 0.42;
        const dr = 1.6 + grow * 2.6;
        const dy = spoutY + 4 + grow * 2.5;
        ctx.fillStyle = '#38bdf8';
        ctx.strokeStyle = '#0284c7';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(spoutX, spoutY + 2);
        ctx.quadraticCurveTo(spoutX + dr * 1.15, dy + dr * 0.3, spoutX, dy + dr);
        ctx.quadraticCurveTo(spoutX - dr * 1.15, dy + dr * 0.3, spoutX, spoutY + 2);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = 'rgba(255, 255, 255, 0.85)';
        ctx.beginPath();
        ctx.arc(spoutX - dr * 0.25, dy + dr * 0.1, Math.max(0.8, dr * 0.28), 0, Math.PI * 2);
        ctx.fill();
      } else if (dripCycle < 0.78) {
        // Falling teardrop accelerating into the sink
        const u = (dripCycle - 0.42) / 0.36;
        const dy = spoutY + 7 + u * u * (sinkHitY - (spoutY + 7));
        ctx.fillStyle = '#38bdf8';
        ctx.strokeStyle = '#0284c7';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(spoutX, dy - 6.5);
        ctx.quadraticCurveTo(spoutX + 4.4, dy + 1, spoutX, dy + 4.2);
        ctx.quadraticCurveTo(spoutX - 4.4, dy + 1, spoutX, dy - 6.5);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = 'rgba(255, 255, 255, 0.85)';
        ctx.beginPath();
        ctx.arc(spoutX - 1.1, dy, 1.1, 0, Math.PI * 2);
        ctx.fill();
      } else {
        // Crisp little splash burst when the drip hits the sink basin
        const s = (dripCycle - 0.78) / 0.22;
        const alpha = 1 - s;
        ctx.strokeStyle = `rgba(56, 189, 248, ${alpha.toFixed(2)})`;
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.ellipse(spoutX, sinkHitY, 3 + s * 11, 1.5 + s * 2.5, 0, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = `rgba(125, 211, 252, ${alpha.toFixed(2)})`;
        const lift = Math.sin(s * Math.PI) * 9;
        ctx.beginPath();
        ctx.arc(spoutX - 4 - s * 8, sinkHitY - lift, 1.8, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.arc(spoutX + 4 + s * 8, sinkHitY - lift, 1.8, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  } else if (p.type === 'white_upper_cabinet') {
    const cabH = 82;
    ctx.fillStyle = '#fafaf5';
    ctx.strokeStyle = '#d4d1c7';
    ctx.lineWidth = 2;
    ctx.fillRect(p.x, p.y, p.w, cabH);
    ctx.strokeRect(p.x, p.y, p.w, cabH);
    // Crown molding lip at top
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(p.x - 4, p.y, p.w + 8, 8);
    ctx.strokeStyle = '#cfccc2';
    ctx.strokeRect(p.x - 4, p.y, p.w + 8, 8);
    // Shaker doors
    const numDoors = 2;
    const doorW = (p.w - 16) / numDoors;
    for (let i = 0; i < numDoors; i++) {
      const dx = p.x + 8 + i * doorW + 3;
      const dw = doorW - 6;
      const dy = p.y + 14;
      const dh = cabH - 22;
      ctx.strokeStyle = '#d4d1c7';
      ctx.lineWidth = 1.8;
      ctx.strokeRect(dx, dy, dw, dh);
      ctx.fillStyle = '#efeee8';
      ctx.fillRect(dx + 7, dy + 7, Math.max(4, dw - 14), Math.max(6, dh - 14));
      ctx.strokeStyle = '#dad7ce';
      ctx.strokeRect(dx + 7, dy + 7, Math.max(4, dw - 14), Math.max(6, dh - 14));
      const knobX = i === 0 ? dx + dw - 10 : dx + 10;
      ctx.fillStyle = '#3f3f46';
      ctx.beginPath();
      ctx.arc(knobX, dy + dh - 14, 3, 0, Math.PI * 2);
      ctx.fill();
    }
    // Subtle bottom shadow
    ctx.fillStyle = 'rgba(0, 0, 0, 0.08)';
    ctx.fillRect(p.x, p.y + cabH, p.w, 6);
  } else if (p.type === 'stove') {
    const stoveH = FLOOR_Y - p.y;
    // Stainless steel frame
    ctx.fillStyle = '#d1d5db';
    ctx.strokeStyle = '#6b7280';
    ctx.lineWidth = 2;
    ctx.fillRect(p.x, p.y, p.w, stoveH);
    ctx.strokeRect(p.x, p.y, p.w, stoveH);
    // Control panel backguard
    ctx.fillStyle = '#374151';
    ctx.fillRect(p.x + 2, p.y + 8, p.w - 4, 24);
    // Black ceramic cooktop edge
    ctx.fillStyle = '#18181b';
    ctx.beginPath();
    ctx.roundRect(p.x - 3, p.y, p.w + 6, 12, 3);
    ctx.fill();
    // Burner accents on top edge
    ctx.fillStyle = '#f97316';
    ctx.fillRect(p.x + 20, p.y + 2, 26, 3);
    ctx.fillRect(p.x + 62, p.y + 2, 22, 3);
    ctx.fillRect(p.x + p.w - 46, p.y + 2, 26, 3);
    // Control knobs
    for (let i = 0; i < 5; i++) {
      const kx = p.x + 24 + i * ((p.w - 48) / 4);
      ctx.fillStyle = '#9ca3af';
      ctx.strokeStyle = '#1f2937';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(kx, p.y + 20, 6.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#1f2937';
      ctx.fillRect(kx - 1.5, p.y + 15, 3, 5);
    }
    // Oven door
    ctx.fillStyle = '#27272a';
    ctx.beginPath();
    ctx.roundRect(p.x + 10, p.y + 40, p.w - 20, stoveH - 68, 4);
    ctx.fill();
    // Oven glass window
    ctx.fillStyle = '#111827';
    ctx.strokeStyle = '#52525b';
    ctx.lineWidth = 2;
    ctx.fillRect(p.x + 26, p.y + 62, p.w - 52, stoveH - 108);
    ctx.strokeRect(p.x + 26, p.y + 62, p.w - 52, stoveH - 108);
    // Glass reflection stripe
    ctx.fillStyle = 'rgba(255,255,255,0.08)';
    ctx.beginPath();
    ctx.moveTo(p.x + 30, p.y + 66);
    ctx.lineTo(p.x + 64, p.y + 66);
    ctx.lineTo(p.x + 36, p.y + stoveH - 50);
    ctx.lineTo(p.x + 30, p.y + stoveH - 50);
    ctx.closePath();
    ctx.fill();
    // Brushed steel oven handle
    ctx.fillStyle = '#e5e7eb';
    ctx.strokeStyle = '#4b5563';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.roundRect(p.x + 22, p.y + 46, p.w - 44, 8, 4);
    ctx.fill();
    ctx.stroke();
    // Bottom drawer seam
    ctx.strokeStyle = '#6b7280';
    ctx.lineWidth = 2;
    ctx.strokeRect(p.x + 10, FLOOR_Y - 22, p.w - 20, 18);
  } else if (p.type === 'refrigerator') {
    const frH = FLOOR_Y - p.y;
    // Brushed gray fridge gradient
    const frGrad = ctx.createLinearGradient(p.x, 0, p.x + p.w, 0);
    frGrad.addColorStop(0, '#9ca3af');
    frGrad.addColorStop(0.22, '#cbd5e1');
    frGrad.addColorStop(0.65, '#94a3b8');
    frGrad.addColorStop(1, '#64748b');
    ctx.fillStyle = frGrad;
    ctx.strokeStyle = '#475569';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.roundRect(p.x, p.y, p.w, frH - 8, 8);
    ctx.fill();
    ctx.stroke();
    // Dark feet
    ctx.fillStyle = '#1f2937';
    ctx.fillRect(p.x + 12, FLOOR_Y - 8, 18, 8);
    ctx.fillRect(p.x + p.w - 30, FLOOR_Y - 8, 18, 8);
    // Freezer / fridge split line
    const splitY = p.y + 102;
    ctx.strokeStyle = '#334155';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(p.x + 3, splitY);
    ctx.lineTo(p.x + p.w - 3, splitY);
    ctx.stroke();
    // Vertical stainless door handles
    ctx.fillStyle = '#f1f5f9';
    ctx.strokeStyle = '#475569';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.roundRect(p.x + 16, p.y + 22, 9, 64, 4);
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.roundRect(p.x + 16, splitY + 18, 9, 120, 4);
    ctx.fill();
    ctx.stroke();
    // Ice / water dispenser recess
    ctx.fillStyle = '#1e293b';
    ctx.beginPath();
    ctx.roundRect(p.x + p.w - 52, splitY + 34, 34, 52, 4);
    ctx.fill();
    ctx.fillStyle = '#475569';
    ctx.fillRect(p.x + p.w - 46, splitY + 42, 22, 6);
    ctx.fillStyle = '#38bdf8';
    ctx.fillRect(p.x + p.w - 44, splitY + 43, 6, 4);
    // Top edge sheen
    ctx.fillStyle = 'rgba(255,255,255,0.45)';
    ctx.fillRect(p.x + 8, p.y + 3, p.w - 16, 4);
  } else if (p.type === 'fireplace') {
    const fpH = FLOOR_Y - p.y;
    // Brick chimney & hearth body
    ctx.fillStyle = '#991b1b';
    ctx.fillRect(p.x + 8, p.y + 16, p.w - 16, fpH - 16);
    ctx.strokeStyle = '#d6c7b8';
    ctx.lineWidth = 1.5;
    for (let by = p.y + 24; by < FLOOR_Y; by += 18) {
      ctx.beginPath();
      ctx.moveTo(p.x + 8, by);
      ctx.lineTo(p.x + p.w - 8, by);
      ctx.stroke();
      const offset = ((Math.floor((by - p.y) / 18) % 2) * 18);
      for (let bx = p.x + 20 + offset; bx < p.x + p.w - 12; bx += 36) {
        ctx.beginPath();
        ctx.moveTo(bx, by);
        ctx.lineTo(bx, Math.min(FLOOR_Y, by + 18));
        ctx.stroke();
      }
    }
    // Firebox opening
    const fx = p.x + 48;
    const fw = p.w - 96;
    const fy = p.y + 62;
    const fh = FLOOR_Y - fy;
    ctx.fillStyle = '#1c1917';
    ctx.beginPath();
    ctx.roundRect(fx, fy, fw, fh, [14, 14, 0, 0]);
    ctx.fill();
    // Glowing animated fire
    const flicker = Math.sin(game.time * 13) * 6;
    const fireGlow = ctx.createRadialGradient(p.x + p.w / 2, FLOOR_Y - 26, 8, p.x + p.w / 2, FLOOR_Y - 26, 62);
    fireGlow.addColorStop(0, 'rgba(251, 146, 60, 0.75)');
    fireGlow.addColorStop(1, 'rgba(251, 146, 60, 0)');
    ctx.fillStyle = fireGlow;
    ctx.beginPath();
    ctx.arc(p.x + p.w / 2, FLOOR_Y - 26, 62, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#ea580c';
    ctx.beginPath();
    ctx.moveTo(p.x + p.w / 2 - 34, FLOOR_Y - 8);
    ctx.quadraticCurveTo(p.x + p.w / 2 - 14, FLOOR_Y - 64 - flicker, p.x + p.w / 2, FLOOR_Y - 74 + flicker * 0.5);
    ctx.quadraticCurveTo(p.x + p.w / 2 + 18, FLOOR_Y - 58 + flicker, p.x + p.w / 2 + 34, FLOOR_Y - 8);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#fde047';
    ctx.beginPath();
    ctx.moveTo(p.x + p.w / 2 - 18, FLOOR_Y - 8);
    ctx.quadraticCurveTo(p.x + p.w / 2, FLOOR_Y - 52 + flicker * 0.6, p.x + p.w / 2 + 18, FLOOR_Y - 8);
    ctx.closePath();
    ctx.fill();
    // Logs
    ctx.fillStyle = '#5c341d';
    ctx.fillRect(p.x + p.w / 2 - 32, FLOOR_Y - 12, 64, 10);
    // Wooden mantelpiece
    ctx.fillStyle = '#78350f';
    ctx.beginPath();
    ctx.roundRect(p.x - 6, p.y, p.w + 12, p.h, 5);
    ctx.fill();
    ctx.fillStyle = '#92400e';
    ctx.fillRect(p.x - 2, p.y + 3, p.w + 4, 6);
    // Hanging Christmas stockings
    const stockX = [p.x + 56, p.x + p.w / 2 - 4, p.x + p.w - 64];
    stockX.forEach((sx, i) => {
      const mainCol = i === 1 ? '#16a34a' : '#ef4444';
      const strokeCol = i === 1 ? '#14532d' : '#7f1d1d';
      ctx.save();
      ctx.translate(sx, p.y + 22);
      ctx.rotate((i - 1) * 0.06);
      // Gold hanging loop on mantle edge
      ctx.strokeStyle = '#fbbf24';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.arc(-8, -1, 4.5, Math.PI, Math.PI * 2);
      ctx.stroke();
      // Stocking body (leg + rounded foot)
      ctx.fillStyle = mainCol;
      ctx.strokeStyle = strokeCol;
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.roundRect(-11, 4, 22, 36, 6);
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.roundRect(-11, 28, 35, 18, 9);
      ctx.fill();
      ctx.stroke();
      // Seamless fill over join between leg and foot
      ctx.fillRect(-9, 24, 18, 16);
      // Fluffy white top cuff
      ctx.fillStyle = '#ffffff';
      ctx.strokeStyle = '#cbd5e1';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.roundRect(-14, 0, 28, 12, 5);
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    });
  } else if (p.type === 'gift_stack') {
    const gh = FLOOR_Y - p.y;
    ctx.fillStyle = p.color || '#dc2626';
    ctx.strokeStyle = 'rgba(0,0,0,0.22)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(p.x, p.y + 6, p.w, gh - 6, 4);
    ctx.fill();
    ctx.stroke();
    // Gift lid
    ctx.fillStyle = p.color || '#dc2626';
    ctx.beginPath();
    ctx.roundRect(p.x - 4, p.y, p.w + 8, 14, 4);
    ctx.fill();
    ctx.stroke();
    // Ribbon
    ctx.fillStyle = p.ribbon || '#fbbf24';
    ctx.fillRect(p.x + p.w / 2 - 6, p.y, 12, gh);
    ctx.fillRect(p.x, p.y + gh * 0.45, p.w, 10);
    // Bow loops on top
    ctx.beginPath();
    ctx.ellipse(p.x + p.w / 2 - 9, p.y - 3, 9, 5, -0.35, 0, Math.PI * 2);
    ctx.ellipse(p.x + p.w / 2 + 9, p.y - 3, 9, 5, 0.35, 0, Math.PI * 2);
    ctx.fill();
  } else if (p.type === 'tree_tier') {
    const cx = p.treeCenter || (p.x + p.w / 2);
    if (p.tier === 0) {
      // Tree trunk & red skirt
      ctx.fillStyle = '#5c341d';
      ctx.fillRect(cx - 22, p.y + 40, 44, FLOOR_Y - (p.y + 40));
      ctx.fillStyle = '#b91c1c';
      ctx.beginPath();
      ctx.ellipse(cx, FLOOR_Y - 2, 110, 12, 0, Math.PI, Math.PI * 2);
      ctx.fill();
    }
    // Pine foliage bough for this platform tier
    const boughH = 98;
    ctx.fillStyle = p.tier % 2 === 0 ? '#14532d' : '#166534';
    ctx.beginPath();
    ctx.moveTo(cx, p.y - 26);
    ctx.lineTo(p.x + p.w + 14, p.y + boughH);
    ctx.lineTo(p.x - 14, p.y + boughH);
    ctx.closePath();
    ctx.fill();
    // Walkable top snowy-evergreen bough edge
    ctx.fillStyle = '#15803d';
    ctx.beginPath();
    ctx.roundRect(p.x, p.y, p.w, p.h, 8);
    ctx.fill();
    ctx.fillStyle = '#bbf7d0';
    ctx.fillRect(p.x + 8, p.y + 2, p.w - 16, 4);
    // Colorful varied ornaments (round baubles, diamonds, stars & mini candy canes)
    const ornColors = ['#ef4444', '#fbbf24', '#38bdf8', '#f472b6', '#a855f7'];
    const count = p.tier === 3 ? 2 : Math.max(2, Math.floor(p.w / 55));
    const inset = Math.max(16, p.w * 0.17);
    for (let i = 0; i < count; i++) {
      const frac = count === 1 ? 0.5 : (i + 0.5) / count;
      const ox = p.x + inset + frac * (p.w - inset * 2);
      const oy = p.y + 52 + (i % 2) * 20;
      const col = ornColors[(i + p.tier * 2) % ornColors.length];
      const shape = (i + p.tier) % 4;

      ctx.save();
      ctx.translate(ox, oy);
      if (shape === 0) {
        // Classic larger glossy round bauble with gold cap & band
        ctx.fillStyle = '#fbbf24';
        ctx.fillRect(-3.5, -13.5, 7, 4);
        ctx.fillStyle = col;
        ctx.strokeStyle = 'rgba(0,0,0,0.28)';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.arc(0, 0, 10.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.strokeStyle = 'rgba(253, 224, 71, 0.85)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(-9.5, 1);
        ctx.quadraticCurveTo(0, 4.5, 9.5, 1);
        ctx.stroke();
        ctx.fillStyle = 'rgba(255,255,255,0.65)';
        ctx.beginPath();
        ctx.arc(-3.5, -3.5, 3, 0, Math.PI * 2);
        ctx.fill();
      } else if (shape === 1) {
        // Vintage diamond / finial drop ornament
        ctx.fillStyle = '#fbbf24';
        ctx.fillRect(-3, -15, 6, 4);
        ctx.fillStyle = col;
        ctx.strokeStyle = 'rgba(0,0,0,0.28)';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(0, -12);
        ctx.lineTo(9.5, 0);
        ctx.lineTo(0, 13.5);
        ctx.lineTo(-9.5, 0);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = 'rgba(255,255,255,0.55)';
        ctx.beginPath();
        ctx.moveTo(0, -8);
        ctx.lineTo(4, -1);
        ctx.lineTo(0, 2);
        ctx.lineTo(-4, -1);
        ctx.closePath();
        ctx.fill();
      } else if (shape === 2) {
        // 5-pointed hanging star ornament
        ctx.fillStyle = col;
        ctx.strokeStyle = 'rgba(0,0,0,0.28)';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        for (let s = 0; s < 10; s++) {
          const sr = s % 2 === 0 ? 11.5 : 5.2;
          const sa = (s * Math.PI) / 5 - Math.PI / 2;
          if (s === 0) ctx.moveTo(Math.cos(sa) * sr, Math.sin(sa) * sr);
          else ctx.lineTo(Math.cos(sa) * sr, Math.sin(sa) * sr);
        }
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = 'rgba(255,255,255,0.65)';
        ctx.beginPath();
        ctx.arc(-2, -2, 2.5, 0, Math.PI * 2);
        ctx.fill();
      } else {
        // Cute crisp peppermint-striped mini candy cane ornament
        ctx.rotate(-0.18);
        ctx.lineCap = 'round';
        ctx.strokeStyle = 'rgba(0,0,0,0.28)';
        ctx.lineWidth = 7.2;
        ctx.beginPath();
        ctx.moveTo(3, 12);
        ctx.lineTo(3, -5);
        ctx.arc(-2.5, -5, 5.5, 0, Math.PI, true);
        ctx.stroke();
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 5.4;
        ctx.beginPath();
        ctx.moveTo(3, 12);
        ctx.lineTo(3, -5);
        ctx.arc(-2.5, -5, 5.5, 0, Math.PI, true);
        ctx.stroke();
        // Flat-capped red dashes so clean white stripes show clearly between them
        ctx.lineCap = 'butt';
        ctx.strokeStyle = '#dc2626';
        ctx.lineWidth = 5.4;
        ctx.setLineDash([3.5, 5]);
        ctx.beginPath();
        ctx.moveTo(3, 11);
        ctx.lineTo(3, -5);
        ctx.arc(-2.5, -5, 5.5, 0, Math.PI, true);
        ctx.stroke();
        ctx.setLineDash([]);
      }
      ctx.restore();
    }
    if (p.tier === 3) {
      // Glowing Christmas Star topper above top tier
      const sy = p.y - 34;
      const sg = ctx.createRadialGradient(cx, sy, 4, cx, sy, 34);
      sg.addColorStop(0, 'rgba(253, 224, 71, 0.85)');
      sg.addColorStop(1, 'rgba(253, 224, 71, 0)');
      ctx.fillStyle = sg;
      ctx.beginPath();
      ctx.arc(cx, sy, 34, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#facc15';
      ctx.strokeStyle = '#ca8a04';
      ctx.lineWidth = 2;
      ctx.beginPath();
      for (let s = 0; s < 10; s++) {
        const r = s % 2 === 0 ? 18 : 8;
        const a = (s * Math.PI) / 5 - Math.PI / 2;
        if (s === 0) ctx.moveTo(cx + Math.cos(a) * r, sy + Math.sin(a) * r);
        else ctx.lineTo(cx + Math.cos(a) * r, sy + Math.sin(a) * r);
      }
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    }
  } else if (p.type === 'festive_sofa') {
    ctx.fillStyle = '#7f1d1d';
    ctx.beginPath();
    ctx.roundRect(p.x, p.y, p.w, p.seatH, 10);
    ctx.fill();
    ctx.fillStyle = '#b91c1c';
    ctx.beginPath();
    ctx.roundRect(p.x + 6, p.y, p.w - 12, p.h, 8);
    ctx.fill();
    ctx.fillStyle = '#fbbf24';
    for (let x = p.x + 14; x < p.x + p.w - 10; x += 18) {
      ctx.beginPath();
      ctx.arc(x, p.y + 18, 2.2, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.fillStyle = '#15803d';
    ctx.beginPath();
    ctx.roundRect(p.x + 18, p.y - 12, 34, 18, 6);
    ctx.roundRect(p.x + p.w - 52, p.y - 12, 34, 18, 6);
    ctx.fill();
    ctx.fillStyle = '#3b2010';
    ctx.fillRect(p.x + 12, p.y + p.seatH - 6, 12, 22);
    ctx.fillRect(p.x + p.w - 24, p.y + p.seatH - 6, 12, 22);
  } else if (p.type === 'hot_cocoa_table') {
    ctx.fillStyle = '#5c341d';
    ctx.fillRect(p.x + 16, p.y + p.h, 16, FLOOR_Y - (p.y + p.h));
    ctx.fillRect(p.x + p.w - 32, p.y + p.h, 16, FLOOR_Y - (p.y + p.h));
    ctx.fillStyle = '#854d27';
    ctx.beginPath();
    ctx.roundRect(p.x, p.y, p.w, p.h, 6);
    ctx.fill();
    // Full-length festive red & gold tablecloth covering the entire table
    ctx.fillStyle = '#b91c1c';
    ctx.beginPath();
    ctx.roundRect(p.x - 4, p.y - 1, p.w + 8, 34, [5, 5, 4, 4]);
    ctx.fill();
    // Soft cloth fold highlights across the front drape
    ctx.fillStyle = 'rgba(255, 255, 255, 0.1)';
    for (let fx = p.x + 28; fx < p.x + p.w - 28; fx += 44) {
      ctx.fillRect(fx, p.y + 10, 12, 20);
    }
    // Gold trim along the full bottom hem
    ctx.fillStyle = '#fbbf24';
    ctx.fillRect(p.x - 4, p.y + 28, p.w + 8, 4);

    // Larger steaming hot cocoa mug with handle
    const mx = p.x + 54;
    const my = p.y - 1;
    // Soft, rising steam puffs above the mug
    ctx.save();
    const puffCount = 8;
    for (let i = 0; i < puffCount; i++) {
      const t = (game.time * 0.24 + i / puffCount) % 1;
      const py = my - 33 - t * 56;
      const px = mx + Math.sin(t * Math.PI * 1.8 + i * 1.9) * (4 + t * 8) + ((i % 3) - 1) * 3.5;
      const r = 6 + t * 11;
      const fade = Math.sin(t * Math.PI);
      const steamGrad = ctx.createRadialGradient(px, py, r * 0.15, px, py, r);
      steamGrad.addColorStop(0, `rgba(255, 255, 255, ${0.88 * fade})`);
      steamGrad.addColorStop(0.55, `rgba(203, 213, 225, ${0.48 * fade})`);
      steamGrad.addColorStop(1, 'rgba(203, 213, 225, 0)');
      ctx.fillStyle = steamGrad;
      ctx.beginPath();
      ctx.arc(px, py, r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();

    // Mug handle on the right side
    ctx.strokeStyle = '#7f1d1d';
    ctx.lineWidth = 7;
    ctx.beginPath();
    ctx.arc(mx + 14, my - 15, 8.5, -Math.PI * 0.48, Math.PI * 0.48);
    ctx.stroke();
    ctx.strokeStyle = '#fef2f2';
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.arc(mx + 14, my - 15, 8.5, -Math.PI * 0.48, Math.PI * 0.48);
    ctx.stroke();

    // Mug body
    ctx.fillStyle = '#fffaf5';
    ctx.strokeStyle = '#7f1d1d';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.roundRect(mx - 15, my - 29, 30, 29, [2, 2, 8, 8]);
    ctx.fill();
    ctx.stroke();
    // Festive red band across mug
    ctx.fillStyle = '#dc2626';
    ctx.fillRect(mx - 13.5, my - 18, 27, 8);
    ctx.fillStyle = '#fbbf24';
    ctx.fillRect(mx - 13.5, my - 18, 27, 2);
    ctx.fillRect(mx - 13.5, my - 12, 27, 2);
    // Rich cocoa top & mini marshmallows
    ctx.fillStyle = '#5c2d16';
    ctx.beginPath();
    ctx.ellipse(mx, my - 28.5, 13.5, 3.5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.roundRect(mx - 7, my - 32, 6, 4.5, 2);
    ctx.fill();
    ctx.beginPath();
    ctx.roundRect(mx + 1, my - 31.5, 5.5, 4, 2);
    ctx.fill();
  } else if (p.type === 'dark_bookshelf') {
    const cubbyH = 56;
    const frameBottomY = p.y + p.h + cubbyH;
    // Recessed mahogany bookcase back & side walls
    ctx.fillStyle = '#24130a';
    ctx.fillRect(p.x + 6, p.y + p.h, p.w - 12, cubbyH);
    ctx.fillStyle = '#3d2314';
    ctx.fillRect(p.x + 2, p.y + p.h, 8, cubbyH + 8);
    ctx.fillRect(p.x + p.w - 10, p.y + p.h, 8, cubbyH + 8);

    // Row of leather-bound books inside the dark wood shelf
    const bookColors = ['#8c1d18', '#1b4332', '#1e3a5f', '#7c4a15', '#4a1d4f', '#5c2d16', '#2b4c3f', '#6b2737'];
    let bx = p.x + 12;
    let bi = 0;
    while (bx < p.x + p.w - 22) {
      const seed = Math.abs(Math.sin((p.x + bi * 37.3 + p.y * 0.7) * 12.9898) * 43758.5453) % 1;
      const bw = 9 + Math.floor(seed * 7);
      if (bx + bw > p.x + p.w - 12) break;
      const bh = 34 + Math.floor(((seed * 17) % 1) * 16);
      const by = frameBottomY - bh;
      const col = bookColors[(Math.floor(p.x / 17) + bi) % bookColors.length];
      ctx.fillStyle = col;
      ctx.fillRect(bx, by, bw - 1, bh);
      // Spine highlight & gold trim bands
      ctx.fillStyle = 'rgba(255, 245, 220, 0.16)';
      ctx.fillRect(bx + 1, by + 1, 2, bh - 2);
      ctx.fillStyle = '#d4a33b';
      ctx.fillRect(bx + 1, by + 6, bw - 3, 2);
      ctx.fillRect(bx + 1, by + bh - 8, bw - 3, 2);
      bx += bw + 1;
      bi++;
    }

    // Bottom shelf rail & subtle carved brackets
    ctx.fillStyle = '#3d2314';
    ctx.beginPath();
    ctx.roundRect(p.x, frameBottomY, p.w, 10, 3);
    ctx.fill();
    ctx.fillStyle = '#29160b';
    ctx.fillRect(p.x + 12, frameBottomY + 10, 10, 7);
    ctx.fillRect(p.x + p.w - 22, frameBottomY + 10, 10, 7);

    // Top walkable mahogany cornice plank
    ctx.fillStyle = '#3b2214';
    ctx.beginPath();
    ctx.roundRect(p.x - 2, p.y, p.w + 4, p.h, 4);
    ctx.fill();
    ctx.fillStyle = '#5c3822';
    ctx.fillRect(p.x + 2, p.y + 2, p.w - 4, 5);
    ctx.strokeStyle = '#24130a';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.roundRect(p.x - 2, p.y, p.w + 4, p.h, 4);
    ctx.stroke();
  } else if (p.type === 'standing_bookcase') {
    const bodyTop = p.y + p.h;
    const plinthH = 22;
    const shelfAreaH = Math.max(80, FLOOR_Y - plinthH - bodyTop);
    const shelfCount = Math.max(3, Math.round(shelfAreaH / 64));
    const shelfSpacing = shelfAreaH / shelfCount;
    const bookColors = ['#8c1d18', '#1b4332', '#1e3a5f', '#7c4a15', '#4a1d4f', '#5c2d16', '#2b4c3f', '#6b2737', '#8b5e34'];

    // Recessed mahogany interior back panel & sturdy side stiles to FLOOR_Y
    ctx.fillStyle = '#211108';
    ctx.fillRect(p.x + 8, bodyTop, p.w - 16, FLOOR_Y - bodyTop);
    ctx.fillStyle = '#3d2314';
    ctx.fillRect(p.x + 2, bodyTop, 10, FLOOR_Y - bodyTop);
    ctx.fillRect(p.x + p.w - 12, bodyTop, 10, FLOOR_Y - bodyTop);
    ctx.strokeStyle = '#24130a';
    ctx.lineWidth = 1.8;
    ctx.strokeRect(p.x + 2, bodyTop, p.w - 4, FLOOR_Y - bodyTop);

    // Draw each shelf tier filled with leather-bound books
    for (let s = 0; s < shelfCount; s++) {
      const shelfFloorY = bodyTop + (s + 1) * shelfSpacing - 7;
      const maxBookH = Math.max(24, shelfSpacing - 16);
      let bx = p.x + 14;
      let bi = 0;
      while (bx < p.x + p.w - 24) {
        const seed = Math.abs(Math.sin((p.x + s * 71.3 + bi * 31.7) * 12.9898) * 43758.5453) % 1;
        // Occasional small horizontal book stack for lived-in library feel
        if (bi === 2 && s % 2 === 1 && bx + 30 < p.x + p.w - 16) {
          const stackCols = ['#1b4332', '#8c1d18', '#1e3a5f'];
          for (let st = 0; st < 3; st++) {
            const sy = shelfFloorY - (st + 1) * 7;
            ctx.fillStyle = stackCols[st];
            ctx.fillRect(bx + 1, sy, 26, 6);
            ctx.fillStyle = '#d4a33b';
            ctx.fillRect(bx + 4, sy + 2, 18, 1.5);
          }
          bx += 31;
          bi++;
          continue;
        }
        const bw = 9 + Math.floor(seed * 7);
        if (bx + bw > p.x + p.w - 14) break;
        const bh = Math.min(maxBookH, Math.max(24, Math.floor(maxBookH * (0.68 + ((seed * 19) % 1) * 0.32))));
        const by = shelfFloorY - bh;
        const col = bookColors[(Math.floor(p.x / 13) + s * 3 + bi) % bookColors.length];
        ctx.fillStyle = col;
        ctx.fillRect(bx, by, bw - 1, bh);
        ctx.fillStyle = 'rgba(255, 245, 220, 0.16)';
        ctx.fillRect(bx + 1, by + 1, 2, bh - 2);
        ctx.fillStyle = '#d4a33b';
        ctx.fillRect(bx + 1, by + 5, bw - 3, 2);
        ctx.fillRect(bx + 1, by + bh - 7, bw - 3, 2);
        bx += bw + 1;
        bi++;
      }

      // Horizontal mahogany shelf board
      ctx.fillStyle = '#4a2b18';
      ctx.fillRect(p.x + 10, shelfFloorY, p.w - 20, 7);
      ctx.fillStyle = '#5c3822';
      ctx.fillRect(p.x + 10, shelfFloorY, p.w - 20, 2);
    }

    // Molded mahogany plinth base resting on the floor
    ctx.fillStyle = '#311b0f';
    ctx.beginPath();
    ctx.roundRect(p.x - 1, FLOOR_Y - plinthH, p.w + 2, plinthH, [3, 3, 0, 0]);
    ctx.fill();
    ctx.fillStyle = '#4e2e1b';
    ctx.fillRect(p.x + 4, FLOOR_Y - plinthH + 3, p.w - 8, 4);
    ctx.strokeStyle = '#211108';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(p.x - 1, FLOOR_Y - plinthH, p.w + 2, plinthH);

    // Ornate walkable crown molding at p.y
    ctx.fillStyle = '#3b2214';
    ctx.beginPath();
    ctx.roundRect(p.x - 4, p.y, p.w + 8, p.h, 4);
    ctx.fill();
    ctx.fillStyle = '#5c3822';
    ctx.fillRect(p.x, p.y + 2, p.w, 6);
    ctx.strokeStyle = '#24130a';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.roundRect(p.x - 4, p.y, p.w + 8, p.h, 4);
    ctx.stroke();
  } else if (p.type === 'study_desk') {
    const bodyH = FLOOR_Y - (p.y + p.h);
    const pedW = Math.min(72, Math.floor(p.w * 0.28));
    // Knee-hole shadow back panel
    ctx.fillStyle = '#26150c';
    ctx.fillRect(p.x + pedW, p.y + p.h, p.w - pedW * 2, bodyH - 8);
    ctx.fillStyle = '#3b2214';
    ctx.fillRect(p.x + pedW, p.y + p.h, p.w - pedW * 2, 22);
    // Center pencil drawer handle
    ctx.strokeStyle = '#d4a33b';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(p.x + p.w / 2 - 12, p.y + p.h + 8, 24, 5, 2);
    ctx.stroke();

    // Left & right mahogany drawer pedestals
    [p.x + 4, p.x + p.w - pedW - 4].forEach(px => {
      ctx.fillStyle = '#3f2414';
      ctx.fillRect(px, p.y + p.h, pedW, bodyH);
      ctx.strokeStyle = '#24130a';
      ctx.lineWidth = 2;
      ctx.strokeRect(px, p.y + p.h, pedW, bodyH);
      const drawerCount = 3;
      const dh = (bodyH - 16) / drawerCount;
      for (let d = 0; d < drawerCount; d++) {
        const dy = p.y + p.h + 6 + d * dh;
        ctx.fillStyle = '#4e2e1b';
        ctx.fillRect(px + 6, dy, pedW - 12, dh - 6);
        ctx.strokeStyle = '#2c180d';
        ctx.lineWidth = 1.5;
        ctx.strokeRect(px + 6, dy, pedW - 12, dh - 6);
        // Brass drawer pull
        ctx.fillStyle = '#d4a33b';
        ctx.fillRect(px + pedW / 2 - 9, dy + (dh - 6) / 2 - 2, 18, 4);
      }
    });

    // Molded mahogany desktop & green leather blotter
    ctx.fillStyle = '#3b2214';
    ctx.beginPath();
    ctx.roundRect(p.x - 4, p.y, p.w + 8, p.h, 5);
    ctx.fill();
    ctx.fillStyle = '#5a3620';
    ctx.fillRect(p.x, p.y + 2, p.w, 6);
    ctx.fillStyle = '#14532d';
    ctx.fillRect(p.x + p.w * 0.25, p.y + 2, p.w * 0.5, 5);
    ctx.strokeStyle = '#d4a33b';
    ctx.lineWidth = 1;
    ctx.strokeRect(p.x + p.w * 0.25 + 1, p.y + 2.5, p.w * 0.5 - 2, 4);

    // Classic brass banker's lamp with glowing emerald shade on left of desk
    const lx = p.x + 34;
    const ly = p.y;
    const lampGlow = ctx.createRadialGradient(lx + 4, ly - 24, 4, lx + 4, ly - 10, 56);
    lampGlow.addColorStop(0, 'rgba(253, 224, 71, 0.45)');
    lampGlow.addColorStop(1, 'rgba(253, 224, 71, 0)');
    ctx.fillStyle = lampGlow;
    ctx.beginPath();
    ctx.arc(lx + 4, ly - 14, 56, 0, Math.PI * 2);
    ctx.fill();
    // Brass base & curved neck
    ctx.fillStyle = '#b4832c';
    ctx.beginPath();
    ctx.roundRect(lx - 12, ly - 6, 24, 6, 3);
    ctx.fill();
    ctx.strokeStyle = '#d4a33b';
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.moveTo(lx, ly - 6);
    ctx.lineTo(lx, ly - 34);
    ctx.lineTo(lx + 7, ly - 38);
    ctx.stroke();
    // Emerald green glass banker's shade
    ctx.fillStyle = '#15803d';
    ctx.strokeStyle = '#14532d';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(lx - 11, ly - 30);
    ctx.quadraticCurveTo(lx + 4, ly - 47, lx + 20, ly - 30);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#fef08a';
    ctx.fillRect(lx - 7, ly - 30, 23, 3);

    // Open manuscript book & feathered quill on the right side of desk
    const mx = p.x + p.w - 58;
    ctx.fillStyle = '#78350f';
    ctx.fillRect(mx - 18, ly - 4, 36, 4);
    ctx.fillStyle = '#fef9e7';
    ctx.beginPath();
    ctx.moveTo(mx - 16, ly - 4);
    ctx.quadraticCurveTo(mx - 8, ly - 11, mx, ly - 5);
    ctx.quadraticCurveTo(mx + 8, ly - 11, mx + 16, ly - 4);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = '#d6c7a9';
    ctx.lineWidth = 1;
    ctx.stroke();
    // Inkpot & quill
    ctx.fillStyle = '#1e293b';
    ctx.beginPath();
    ctx.roundRect(mx + 22, ly - 10, 10, 10, 2);
    ctx.fill();
    ctx.strokeStyle = '#f8fafc';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(mx + 27, ly - 9);
    ctx.quadraticCurveTo(mx + 35, ly - 24, mx + 41, ly - 30);
    ctx.stroke();
  } else if (p.type === 'desk_chair') {
    const cx = p.x + p.w / 2;
    const seatBottom = p.y + p.h;
    // Tall tufted oxblood leather backrest behind the seat
    ctx.fillStyle = '#5c1a1b';
    ctx.strokeStyle = '#360d0e';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.roundRect(p.x + 8, p.y - 54, p.w - 16, 56, [14, 14, 4, 4]);
    ctx.fill();
    ctx.stroke();
    // Leather button tufts
    ctx.fillStyle = '#3a0e0f';
    for (const [tx, ty] of [[cx - 12, p.y - 38], [cx + 12, p.y - 38], [cx, p.y - 24], [cx - 12, p.y - 12], [cx + 12, p.y - 12]]) {
      ctx.beginPath();
      ctx.arc(tx, ty, 2.2, 0, Math.PI * 2);
      ctx.fill();
    }
    // Mahogany swivel stem & caster legs down to FLOOR_Y
    ctx.fillStyle = '#3b2214';
    ctx.fillRect(cx - 5, seatBottom, 10, FLOOR_Y - seatBottom - 16);
    ctx.strokeStyle = '#3b2214';
    ctx.lineWidth = 6;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(cx, FLOOR_Y - 18);
    ctx.lineTo(cx - 26, FLOOR_Y - 5);
    ctx.moveTo(cx, FLOOR_Y - 18);
    ctx.lineTo(cx + 26, FLOOR_Y - 5);
    ctx.moveTo(cx, FLOOR_Y - 18);
    ctx.lineTo(cx, FLOOR_Y - 5);
    ctx.stroke();
    // Brass casters
    ctx.fillStyle = '#d4a33b';
    for (const wx of [cx - 26, cx, cx + 26]) {
      ctx.beginPath();
      ctx.arc(wx, FLOOR_Y - 3, 3.5, 0, Math.PI * 2);
      ctx.fill();
    }
    // Mahogany armrests
    ctx.fillStyle = '#4a2b18';
    ctx.beginPath();
    ctx.roundRect(p.x, p.y - 16, 10, 22, 4);
    ctx.roundRect(p.x + p.w - 10, p.y - 16, 10, 22, 4);
    ctx.fill();
    // Walkable tufted leather seat cushion
    ctx.fillStyle = '#742224';
    ctx.strokeStyle = '#3b1011';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(p.x + 2, p.y, p.w - 4, p.h, 6);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = 'rgba(255, 225, 220, 0.2)';
    ctx.fillRect(p.x + 8, p.y + 3, p.w - 16, 4);
  } else if (p.type === 'globe_stand') {
    const cx = p.x + p.w / 2;
    const globeR = 30;
    const globeY = p.y + globeR + 6;
    const standTop = globeY + globeR + 4;

    // Turned dark mahogany tripod pedestal stand down to FLOOR_Y
    ctx.fillStyle = '#3b2214';
    ctx.fillRect(cx - 7, standTop, 14, FLOOR_Y - standTop - 14);
    // Decorative turned wood collars
    ctx.fillStyle = '#52321e';
    ctx.beginPath();
    ctx.roundRect(cx - 12, standTop + 10, 24, 7, 3);
    ctx.roundRect(cx - 10, standTop + (FLOOR_Y - standTop) * 0.48, 20, 7, 3);
    ctx.fill();
    // Tripod curved feet
    ctx.strokeStyle = '#3b2214';
    ctx.lineWidth = 7;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(cx, FLOOR_Y - 18);
    ctx.quadraticCurveTo(cx - 18, FLOOR_Y - 14, cx - 28, FLOOR_Y - 3);
    ctx.moveTo(cx, FLOOR_Y - 18);
    ctx.quadraticCurveTo(cx + 18, FLOOR_Y - 14, cx + 28, FLOOR_Y - 3);
    ctx.stroke();
    ctx.fillStyle = '#52321e';
    ctx.beginPath();
    ctx.roundRect(cx - 18, FLOOR_Y - 12, 36, 12, 4);
    ctx.fill();

    // Antique vintage globe sphere
    ctx.save();
    ctx.beginPath();
    ctx.arc(cx, globeY, globeR, 0, Math.PI * 2);
    ctx.clip();
    const oceanGrad = ctx.createRadialGradient(cx - 9, globeY - 9, 4, cx, globeY, globeR);
    oceanGrad.addColorStop(0, '#a8ccc9');
    oceanGrad.addColorStop(0.65, '#6b9ea0');
    oceanGrad.addColorStop(1, '#3f6c70');
    ctx.fillStyle = oceanGrad;
    ctx.fillRect(cx - globeR, globeY - globeR, globeR * 2, globeR * 2);
    // Warm parchment/olive continents
    ctx.fillStyle = '#c5b07c';
    ctx.beginPath();
    ctx.ellipse(cx - 11, globeY - 8, 11, 8, -0.35, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(cx + 10, globeY - 6, 10, 12, 0.25, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(cx - 6, globeY + 11, 8, 10, 0.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#8b9b63';
    ctx.beginPath();
    ctx.ellipse(cx + 12, globeY + 12, 8, 6, -0.2, 0, Math.PI * 2);
    ctx.fill();
    // Subtle latitude & longitude lines
    ctx.strokeStyle = 'rgba(70, 50, 25, 0.22)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(cx - globeR, globeY);
    ctx.lineTo(cx + globeR, globeY);
    ctx.moveTo(cx - globeR, globeY - 14);
    ctx.lineTo(cx + globeR, globeY - 14);
    ctx.moveTo(cx - globeR, globeY + 14);
    ctx.lineTo(cx + globeR, globeY + 14);
    ctx.stroke();
    ctx.restore();

    // Brass meridian cradle ring around the globe
    ctx.strokeStyle = '#d4a33b';
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.arc(cx, globeY, globeR + 4, -Math.PI * 0.35, Math.PI * 0.85);
    ctx.stroke();
    // Brass equator band
    ctx.strokeStyle = '#b4832c';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.ellipse(cx, globeY, globeR + 4, 6, 0, 0, Math.PI * 2);
    ctx.stroke();

    // Walkable mahogany & brass top horizon crown rim at p.y
    ctx.fillStyle = '#4a2b18';
    ctx.strokeStyle = '#d4a33b';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(p.x, p.y, p.w, 10, 4);
    ctx.fill();
    ctx.stroke();
  } else if (p.type === 'leather_armchair') {
    const sh = p.seatH || (FLOOR_Y - p.y - 20);
    // Tall Victorian wingback behind seat
    ctx.fillStyle = '#5c1a1b';
    ctx.strokeStyle = '#360d0e';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.roundRect(p.x + 12, p.y - 56, p.w - 24, 64, [18, 18, 4, 4]);
    ctx.fill();
    ctx.stroke();
    // Button tufts on wingback
    ctx.fillStyle = '#360d0e';
    for (let tx = p.x + 32; tx < p.x + p.w - 26; tx += 22) {
      ctx.beginPath();
      ctx.arc(tx, p.y - 34, 2.3, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(tx, p.y - 16, 2.3, 0, Math.PI * 2);
      ctx.fill();
    }
    // Lower leather base & mahogany feet
    ctx.fillStyle = '#4a1415';
    ctx.beginPath();
    ctx.roundRect(p.x + 6, p.y + p.h - 4, p.w - 12, sh, 8);
    ctx.fill();
    ctx.fillStyle = '#3b2214';
    ctx.fillRect(p.x + 14, FLOOR_Y - 14, 12, 14);
    ctx.fillRect(p.x + p.w - 26, FLOOR_Y - 14, 12, 14);
    // Rolled leather armrests with brass nailhead trim
    ctx.fillStyle = '#6e2022';
    ctx.beginPath();
    ctx.roundRect(p.x - 4, p.y - 10, 22, 42, 10);
    ctx.roundRect(p.x + p.w - 18, p.y - 10, 22, 42, 10);
    ctx.fill();
    ctx.fillStyle = '#d4a33b';
    for (let ny = p.y - 2; ny <= p.y + 22; ny += 8) {
      ctx.beginPath();
      ctx.arc(p.x + 7, ny, 1.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(p.x + p.w - 7, ny, 1.5, 0, Math.PI * 2);
      ctx.fill();
    }
    // Walkable tufted leather cushion
    ctx.fillStyle = '#7f2628';
    ctx.strokeStyle = '#3b1011';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(p.x + 12, p.y, p.w - 24, p.h, 8);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = 'rgba(255, 225, 215, 0.18)';
    ctx.fillRect(p.x + 18, p.y + 3, p.w - 36, 5);
  } else if (p.type === 'filing_cabinet') {
    const ch = FLOOR_Y - p.y;
    // Tall dark walnut library card-catalog / filing cabinet
    ctx.fillStyle = '#3f2414';
    ctx.fillRect(p.x + 4, p.y + 10, p.w - 8, ch - 10);
    ctx.strokeStyle = '#24130a';
    ctx.lineWidth = 2;
    ctx.strokeRect(p.x + 4, p.y + 10, p.w - 8, ch - 10);
    // Grid of library index drawers with brass label plates
    const cols = 2;
    const rows = 5;
    const pad = 8;
    const dw = (p.w - 16 - pad * (cols + 1)) / cols;
    const dh = (ch - 26 - pad * (rows + 1)) / rows;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const dx = p.x + 8 + pad + c * (dw + pad);
        const dy = p.y + 16 + pad + r * (dh + pad);
        ctx.fillStyle = '#4e2e1b';
        ctx.fillRect(dx, dy, dw, dh);
        ctx.strokeStyle = '#26140a';
        ctx.lineWidth = 1.2;
        ctx.strokeRect(dx, dy, dw, dh);
        // Brass card frame & white index slip
        ctx.fillStyle = '#d4a33b';
        ctx.fillRect(dx + dw / 2 - 11, dy + 4, 22, 9);
        ctx.fillStyle = '#f8f2e4';
        ctx.fillRect(dx + dw / 2 - 8, dy + 6, 16, 5);
        // Small brass knob
        ctx.fillStyle = '#d4a33b';
        ctx.beginPath();
        ctx.arc(dx + dw / 2, dy + dh - 7, 2.5, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    // Molded mahogany top ledge
    ctx.fillStyle = '#3b2214';
    ctx.beginPath();
    ctx.roundRect(p.x, p.y, p.w, p.h, 5);
    ctx.fill();
    ctx.fillStyle = '#5c3822';
    ctx.fillRect(p.x + 4, p.y + 2, p.w - 8, 5);
  } else if (p.type === 'grandfather_clock') {
    const ch = FLOOR_Y - p.y;
    const cx = p.x + p.w / 2;
    // Tall mahogany clock body
    ctx.fillStyle = '#3b2214';
    ctx.fillRect(p.x + 8, p.y + 14, p.w - 16, ch - 14);
    ctx.strokeStyle = '#24130a';
    ctx.lineWidth = 2;
    ctx.strokeRect(p.x + 8, p.y + 14, p.w - 16, ch - 14);
    // Molded plinth base
    ctx.fillStyle = '#2f1a0e';
    ctx.beginPath();
    ctx.roundRect(p.x + 2, FLOOR_Y - 38, p.w - 4, 38, 4);
    ctx.fill();
    ctx.strokeRect(p.x + 2, FLOOR_Y - 38, p.w - 4, 38);

    // Ornate crown hood & walkable top ledge
    ctx.fillStyle = '#4e2e1b';
    ctx.beginPath();
    ctx.roundRect(p.x, p.y, p.w, p.h, 5);
    ctx.fill();
    ctx.fillStyle = '#694025';
    ctx.fillRect(p.x + 4, p.y + 2, p.w - 8, 5);
    ctx.strokeStyle = '#24130a';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.roundRect(p.x, p.y, p.w, p.h, 5);
    ctx.stroke();

    // Ivory clock dial
    const dialY = p.y + 52;
    const dialR = Math.min(26, p.w * 0.32);
    ctx.fillStyle = '#fef9e7';
    ctx.strokeStyle = '#d4a33b';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(cx, dialY, dialR, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    // Hour tick marks
    ctx.strokeStyle = '#3b2214';
    ctx.lineWidth = 1.5;
    for (let h = 0; h < 12; h++) {
      const a = (h / 12) * Math.PI * 2;
      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(a) * (dialR - 6), dialY + Math.sin(a) * (dialR - 6));
      ctx.lineTo(cx + Math.cos(a) * (dialR - 2.5), dialY + Math.sin(a) * (dialR - 2.5));
      ctx.stroke();
    }
    // Clock hands
    const minAng = game.time * 0.25 - Math.PI / 2;
    const hrAng = minAng / 12 + 0.6;
    ctx.strokeStyle = '#1e1b18';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(cx, dialY);
    ctx.lineTo(cx + Math.cos(hrAng) * (dialR * 0.52), dialY + Math.sin(hrAng) * (dialR * 0.52));
    ctx.stroke();
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(cx, dialY);
    ctx.lineTo(cx + Math.cos(minAng) * (dialR * 0.74), dialY + Math.sin(minAng) * (dialR * 0.74));
    ctx.stroke();

    // Glass pendulum case & swinging brass pendulum
    const winTop = dialY + dialR + 14;
    const winH = Math.max(50, FLOOR_Y - 52 - winTop);
    ctx.fillStyle = '#1c1008';
    ctx.strokeStyle = '#8b5e34';
    ctx.lineWidth = 2;
    ctx.fillRect(cx - 18, winTop, 36, winH);
    ctx.strokeRect(cx - 18, winTop, 36, winH);
    const pendAng = Math.sin(game.time * 2.4) * 0.16;
    const pendLen = Math.min(winH - 22, 110);
    const bobX = cx + Math.sin(pendAng) * pendLen;
    const bobY = winTop + 8 + Math.cos(pendAng) * pendLen;
    ctx.strokeStyle = '#d4a33b';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(cx, winTop + 4);
    ctx.lineTo(bobX, bobY);
    ctx.stroke();
    ctx.fillStyle = '#eab308';
    ctx.strokeStyle = '#a16207';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(bobX, bobY, 9, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  } else if (p.type === 'lacquer_cabinet') {
    // Traditional Korean Bandaji (반닫이) paulownia wood chest with wrought-iron swallowtail hinges!
    const ch = FLOOR_Y - (p.y + p.h);
    const midX = p.x + p.w / 2;
    // Carved low Korean wooden plinth base & feet (마대)
    ctx.fillStyle = '#361d0e';
    ctx.fillRect(p.x + 10, FLOOR_Y - 18, 18, 18);
    ctx.fillRect(p.x + p.w - 28, FLOOR_Y - 18, 18, 18);
    ctx.fillRect(p.x + 6, FLOOR_Y - 24, p.w - 12, 8);
    // Warm zelkova/paulownia wood chest body
    const woodGrad = ctx.createLinearGradient(p.x, p.y + p.h, p.x, FLOOR_Y - 22);
    woodGrad.addColorStop(0, '#6e4223');
    woodGrad.addColorStop(1, '#4c2b14');
    ctx.fillStyle = woodGrad;
    ctx.fillRect(p.x + 6, p.y + p.h, p.w - 12, ch - 22);
    ctx.strokeStyle = '#2d170a';
    ctx.lineWidth = 2;
    ctx.strokeRect(p.x + 6, p.y + p.h, p.w - 12, ch - 22);
    // Horizontal half-drop door seam across the middle (characteristic of Bandaji)
    const seamY = p.y + p.h + (ch - 22) * 0.46;
    ctx.strokeStyle = '#261207';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(p.x + 8, seamY);
    ctx.lineTo(p.x + p.w - 8, seamY);
    ctx.stroke();

    // Iconic black wrought-iron swallowtail & butterfly fittings (경첩 & 앞바탕)
    ctx.fillStyle = '#1f1d1b';
    // Corner brackets
    for (const [cx, cy] of [[p.x + 6, p.y + p.h], [p.x + p.w - 22, p.y + p.h], [p.x + 6, FLOOR_Y - 36], [p.x + p.w - 22, FLOOR_Y - 36]]) {
      ctx.fillRect(cx, cy, 16, 12);
    }
    // Two vertical swallowtail strap hinges crossing the drop-door seam
    for (const hx of [p.x + p.w * 0.27, p.x + p.w * 0.73]) {
      ctx.fillRect(hx - 4, seamY - 26, 8, 52);
      ctx.beginPath();
      ctx.moveTo(hx - 10, seamY - 26);
      ctx.lineTo(hx + 10, seamY - 26);
      ctx.lineTo(hx, seamY - 14);
      ctx.closePath();
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(hx - 10, seamY + 26);
      ctx.lineTo(hx + 10, seamY + 26);
      ctx.lineTo(hx, seamY + 14);
      ctx.closePath();
      ctx.fill();
    }
    // Ornate central wrought-iron lockplate & brass ring pull
    ctx.beginPath();
    ctx.arc(midX, seamY - 18, 15, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#d4a33b';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(midX, seamY - 14, 6, 0, Math.PI * 2);
    ctx.stroke();

    // Walkable dark-pine overhanging top board
    ctx.fillStyle = '#4a2a15';
    ctx.beginPath();
    ctx.roundRect(p.x - 4, p.y, p.w + 8, p.h, 4);
    ctx.fill();
    ctx.fillStyle = '#7c4c29';
    ctx.fillRect(p.x, p.y + 3, p.w, 6);
    ctx.strokeStyle = '#2b1609';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.roundRect(p.x - 4, p.y, p.w + 8, p.h, 4);
    ctx.stroke();
  } else if (p.type === 'banquet_table') {
    // Traditional Korean Seollal Soban / Charyesang (소반 / 차례상) low feast table with tteokguk!
    const th = FLOOR_Y - (p.y + p.h);
    // Graceful carved dark-walnut hojakban (curved tiger-leg) legs & stretcher rail
    ctx.fillStyle = '#3b2010';
    ctx.fillRect(p.x + 18, p.y + p.h, 16, th);
    ctx.fillRect(p.x + p.w - 34, p.y + p.h, 16, th);
    // Decorative arched apron beneath tabletop
    ctx.fillStyle = '#4f2c16';
    ctx.beginPath();
    ctx.moveTo(p.x + 12, p.y + p.h);
    ctx.lineTo(p.x + p.w - 12, p.y + p.h);
    ctx.lineTo(p.x + p.w - 18, p.y + p.h + 26);
    ctx.quadraticCurveTo(p.x + p.w / 2, p.y + p.h + 12, p.x + 18, p.y + p.h + 26);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#3b2010';
    ctx.fillRect(p.x + 18, FLOOR_Y - 26, p.w - 36, 8);

    // Rich dark-walnut walkable feast tabletop
    ctx.fillStyle = '#4a2812';
    ctx.beginPath();
    ctx.roundRect(p.x - 4, p.y, p.w + 8, p.h, 5);
    ctx.fill();
    ctx.fillStyle = '#734222';
    ctx.fillRect(p.x, p.y + 2, p.w, 6);
    ctx.strokeStyle = '#2a1508';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.roundRect(p.x - 4, p.y, p.w + 8, p.h, 5);
    ctx.stroke();

    // Steaming porcelain bowl of Seollal Tteokguk (떡국 — rice cake soup!) on left
    const bx = p.x + 56;
    const by = p.y - 1;
    // Soft, rising billowing steam puffs above the tteokguk bowl
    ctx.save();
    const puffCount = 8;
    for (let i = 0; i < puffCount; i++) {
      const t = (game.time * 0.24 + i / puffCount) % 1;
      const py = by - 25 - t * 56;
      const px = bx + Math.sin(t * Math.PI * 1.8 + i * 1.9) * (5 + t * 9) + ((i % 3) - 1) * 5.5;
      const r = 6 + t * 11;
      const fade = Math.sin(t * Math.PI);
      const steamGrad = ctx.createRadialGradient(px, py, r * 0.15, px, py, r);
      steamGrad.addColorStop(0, `rgba(255, 255, 255, ${0.88 * fade})`);
      steamGrad.addColorStop(0.55, `rgba(203, 213, 225, ${0.48 * fade})`);
      steamGrad.addColorStop(1, 'rgba(203, 213, 225, 0)');
      ctx.fillStyle = steamGrad;
      ctx.beginPath();
      ctx.arc(px, py, r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
    // White Joseon porcelain bowl (백자)
    ctx.fillStyle = '#f8fafc';
    ctx.strokeStyle = '#94a3b8';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(bx - 24, by - 20);
    ctx.quadraticCurveTo(bx - 20, by, bx - 10, by);
    ctx.lineTo(bx + 10, by);
    ctx.quadraticCurveTo(bx + 20, by, bx + 24, by - 20);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    // Warm broth, white oval tteok rice cakes, golden egg garnish (지단), green scallion
    ctx.fillStyle = '#fef3c7';
    ctx.beginPath();
    ctx.ellipse(bx, by - 20, 23, 5.5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#ffffff';
    for (const [rx, ry] of [[-9, -20], [1, -21], [10, -19.5]]) {
      ctx.beginPath();
      ctx.ellipse(bx + rx, by + ry, 5.5, 2.5, 0.2, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.fillStyle = '#facc15';
    ctx.fillRect(bx - 5, by - 22.5, 7, 2.5);
    ctx.fillStyle = '#16a34a';
    ctx.fillRect(bx + 3, by - 21.5, 4, 2);

    // Plate of colorful Seollal Hangwa / Yakgwa (한과 & 약과) in center
    const px = p.x + p.w * 0.52;
    ctx.fillStyle = '#9dbeb5';
    ctx.strokeStyle = '#5c7c73';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.ellipse(px, by - 3, 24, 5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    for (const [hx, hy, hc] of [[-10, -7, '#f59e0b'], [0, -9, '#fb7185'], [10, -7, '#fef08a'], [-4, -12, '#86efac'], [6, -12, '#fdba74']]) {
      ctx.fillStyle = hc;
      ctx.beginPath();
      ctx.arc(px + hx, by + hy, 5, 0, Math.PI * 2);
      ctx.fill();
    }

    // Pale-jade Goryeo Celadon teapot (청자 주전자) & cups on right
    const tx = p.x + p.w - 60;
    ctx.fillStyle = '#8fb8ac';
    ctx.strokeStyle = '#4e7368';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.ellipse(tx, by - 12, 15, 12, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(tx, by - 24, 4, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.strokeStyle = '#6e9a8d';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(tx + 14, by - 12);
    ctx.quadraticCurveTo(tx + 24, by - 17, tx + 25, by - 24);
    ctx.stroke();
    // Little celadon teacup beside it
    ctx.fillStyle = '#9ec4b8';
    ctx.strokeStyle = '#4e7368';
    ctx.lineWidth = 1.3;
    ctx.beginPath();
    ctx.roundRect(tx - 30, by - 9, 10, 9, [1, 1, 4, 4]);
    ctx.fill();
    ctx.stroke();
  } else if (p.type === 'lunar_screen') {
    // Traditional Korean Irworobongdo Byeongpung (일월오봉도 병풍) folding screen & Bangseok bench!
    const sh = FLOOR_Y - (p.y + p.h);
    const panels = 4;
    const pw = (p.w - 12) / panels;
    for (let i = 0; i < panels; i++) {
      const px = p.x + 6 + i * pw;
      // Deep indigo Joseon silk panel background
      ctx.fillStyle = '#1e3a5f';
      ctx.fillRect(px + 2, p.y - 74, pw - 4, 76);
      // Pine green mountain peaks across panels
      ctx.fillStyle = i % 2 === 0 ? '#1e6b52' : '#2d7a64';
      ctx.beginPath();
      ctx.moveTo(px + 2, p.y + 2);
      ctx.lineTo(px + pw * 0.5, p.y - 46 - (i === 1 || i === 2 ? 12 : 0));
      ctx.lineTo(px + pw - 2, p.y + 2);
      ctx.closePath();
      ctx.fill();
      // White moon on panel 0, crimson sun on panel 3 (Irworobongdo!)
      if (i === 0) {
        ctx.fillStyle = '#f8fafc';
        ctx.beginPath();
        ctx.arc(px + pw * 0.5, p.y - 58, 7.5, 0, Math.PI * 2);
        ctx.fill();
      } else if (i === 3) {
        ctx.fillStyle = '#ef4444';
        ctx.beginPath();
        ctx.arc(px + pw * 0.5, p.y - 58, 7.5, 0, Math.PI * 2);
        ctx.fill();
      }
      // Subtle waves at base of screen
      ctx.strokeStyle = 'rgba(186, 230, 253, 0.5)';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(px + 4, p.y - 8);
      ctx.quadraticCurveTo(px + pw * 0.5, p.y - 14, px + pw - 4, p.y - 8);
      ctx.stroke();
      // Dark wood silk-mounted screen frame border
      ctx.strokeStyle = '#3b2214';
      ctx.lineWidth = 3.5;
      ctx.strokeRect(px + 1, p.y - 75, pw - 2, 77);
      ctx.strokeStyle = '#d4a33b';
      ctx.lineWidth = 1;
      ctx.strokeRect(px + 4, p.y - 72, pw - 8, 71);
    }
    // Dark-pine hanok wooden maru bench base
    ctx.fillStyle = '#4a2b16';
    ctx.fillRect(p.x + 16, p.y + p.h, 14, sh);
    ctx.fillRect(p.x + p.w - 30, p.y + p.h, 14, sh);
    ctx.fillRect(p.x + 16, FLOOR_Y - 26, p.w - 32, 8);
    // Walkable bench seat with colorful Korean silk bangseok (방석) cushions!
    ctx.fillStyle = '#5c341d';
    ctx.beginPath();
    ctx.roundRect(p.x, p.y, p.w, p.h, 4);
    ctx.fill();
    ctx.fillStyle = '#15803d';
    ctx.beginPath();
    ctx.roundRect(p.x + 14, p.y + 2, 76, 8, 3);
    ctx.fill();
    ctx.fillStyle = '#dc2626';
    ctx.beginPath();
    ctx.roundRect(p.x + p.w - 90, p.y + 2, 76, 8, 3);
    ctx.fill();
    ctx.fillStyle = '#eab308';
    ctx.fillRect(p.x + 48, p.y + 4, 8, 4);
    ctx.fillRect(p.x + p.w - 56, p.y + 4, 8, 4);
  } else if (p.type === 'plum_blossom_stand') {
    // Traditional Joseon Saban Pedestal with milky-white Dalhangari (Moon Jar) & Maehwa blossoms!
    const cx = p.x + p.w / 2;
    const sh = FLOOR_Y - (p.y + p.h);
    // Refined slender Joseon dark-pine pedestal frame (사방탁자 style)
    ctx.fillStyle = '#3b2214';
    ctx.fillRect(p.x + 10, p.y + p.h, 9, sh);
    ctx.fillRect(p.x + p.w - 19, p.y + p.h, 9, sh);
    ctx.fillRect(p.x + 10, p.y + p.h + 18, p.w - 20, 6);
    ctx.fillRect(p.x + 10, FLOOR_Y - 34, p.w - 20, 6);
    // Walkable dark-pine pedestal top
    ctx.fillStyle = '#4a2b16';
    ctx.strokeStyle = '#29160a';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.roundRect(p.x, p.y, p.w, p.h, 4);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#734424';
    ctx.fillRect(p.x + 4, p.y + 2, p.w - 8, 4);

    // Luminous milky-white Joseon Dalhangari (달항아리 / Moon Jar)
    const jarGrad = ctx.createRadialGradient(cx - 6, p.y - 23, 3, cx, p.y - 18, 20);
    jarGrad.addColorStop(0, '#ffffff');
    jarGrad.addColorStop(0.7, '#f4f1e8');
    jarGrad.addColorStop(1, '#d6cfc0');
    ctx.fillStyle = jarGrad;
    ctx.strokeStyle = '#a89f8d';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.ellipse(cx, p.y - 18, 18, 17, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    // Subtle moon-jar neck rim
    ctx.fillStyle = '#f8f5ec';
    ctx.beginPath();
    ctx.roundRect(cx - 8, p.y - 37, 16, 6, 2);
    ctx.fill();
    ctx.stroke();
    // Winter maehwa (plum blossom) branches rising from the moon jar
    ctx.strokeStyle = '#452312';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(cx, p.y - 35);
    ctx.quadraticCurveTo(cx - 12, p.y - 54, cx - 22, p.y - 62);
    ctx.moveTo(cx, p.y - 35);
    ctx.quadraticCurveTo(cx + 14, p.y - 52, cx + 24, p.y - 58);
    ctx.moveTo(cx, p.y - 35);
    ctx.lineTo(cx + 2, p.y - 68);
    ctx.stroke();
    ctx.fillStyle = '#f9a8d4';
    for (const [fx, fy] of [[cx - 22, p.y - 62], [cx - 10, p.y - 52], [cx + 2, p.y - 68], [cx + 14, p.y - 52], [cx + 24, p.y - 58]]) {
      ctx.beginPath();
      ctx.arc(fx, fy, 4.5, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.fillStyle = '#fef08a';
    for (const [fx, fy] of [[cx - 22, p.y - 62], [cx + 2, p.y - 68], [cx + 24, p.y - 58]]) {
      ctx.beginPath();
      ctx.arc(fx, fy, 1.5, 0, Math.PI * 2);
      ctx.fill();
    }
  } else if (p.type === 'dragon_shelf') {
    // Minimalist Joseon dark-pine hanok wall shelf (벽선반) with hanji books & celadon bowl
    ctx.fillStyle = '#3b2214';
    ctx.fillRect(p.x + 14, p.y + p.h, 8, 11);
    ctx.fillRect(p.x + p.w - 22, p.y + p.h, 8, 11);
    ctx.fillStyle = '#4e2e1b';
    ctx.beginPath();
    ctx.roundRect(p.x, p.y, p.w, p.h, 3);
    ctx.fill();
    ctx.fillStyle = '#734424';
    ctx.fillRect(p.x + 4, p.y + 2, p.w - 8, 4.5);
    ctx.strokeStyle = '#29160a';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.roundRect(p.x, p.y, p.w, p.h, 3);
    ctx.stroke();
    // Stack of traditional yellow-cover Korean stitched hanji books (한지 고서) on left
    if (p.w >= 120) {
      for (let b = 0; b < 3; b++) {
        ctx.fillStyle = b === 1 ? '#b45309' : '#d97706';
        ctx.fillRect(p.x + 14, p.y - (b + 1) * 5.5, 32, 5);
        ctx.fillStyle = '#fef9e7';
        ctx.fillRect(p.x + 16, p.y - (b + 1) * 5.5 + 1.5, 28, 2);
      }
    }
    // Pale-jade celadon bowl on right edge of shelf
    const cx = p.x + p.w - 24;
    ctx.fillStyle = '#8fb8ac';
    ctx.strokeStyle = '#4e7368';
    ctx.lineWidth = 1.3;
    ctx.beginPath();
    ctx.arc(cx, p.y - 8, 9, 0, Math.PI);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  } else if (p.type === 'red_envelope_stack') {
    // Traditional Korean Bojagi-wrapped Seollal gift bundles (보자기 선물 꾸러미)
    const gh = FLOOR_Y - p.y;
    const cx = p.x + p.w / 2;
    // Lower bojagi gift box (warm saffron-gold or royal-blue silk)
    const isAlt = Math.floor(p.x / 100) % 2 === 0;
    ctx.fillStyle = isAlt ? '#1d4ed8' : '#0f766e';
    ctx.strokeStyle = isAlt ? '#1e3a8a' : '#115e59';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(p.x + 2, p.y + gh * 0.44, p.w - 4, gh * 0.56, 5);
    ctx.fill();
    ctx.stroke();
    // Diagonal bojagi silk fold sheen
    ctx.fillStyle = 'rgba(255, 255, 255, 0.14)';
    ctx.beginPath();
    ctx.moveTo(p.x + 2, p.y + gh * 0.44);
    ctx.lineTo(cx, FLOOR_Y);
    ctx.lineTo(p.x + p.w - 2, p.y + gh * 0.44);
    ctx.closePath();
    ctx.fill();
    // Upper bojagi gift bundle (vibrant coral-red / pink silk)
    ctx.fillStyle = isAlt ? '#dc2626' : '#e11d48';
    ctx.strokeStyle = '#881337';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(p.x + 6, p.y, p.w - 12, gh * 0.48, 6);
    ctx.fill();
    ctx.stroke();
    // Gold silk tie & knotted bojagi ears on top!
    ctx.fillStyle = '#facc15';
    ctx.fillRect(cx - 4, p.y, 8, gh);
    ctx.fillStyle = isAlt ? '#ef4444' : '#fb7185';
    ctx.strokeStyle = '#881337';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.ellipse(cx - 10, p.y - 4, 10, 5, -0.35, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.ellipse(cx + 10, p.y - 4, 10, 5, 0.35, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#facc15';
    ctx.beginPath();
    ctx.arc(cx, p.y - 2, 4, 0, Math.PI * 2);
    ctx.fill();
  } else if (p.type === 'goal_perch') {
    ctx.fillStyle = '#734a27';
    ctx.beginPath();
    ctx.roundRect(p.x, p.y, p.w, p.h, 12);
    ctx.fill();
    ctx.strokeStyle = '#d4a33b';
    ctx.lineWidth = 3;
    ctx.stroke();
    if (isChristmas) {
      ctx.fillStyle = '#15803d';
      ctx.beginPath();
      ctx.ellipse(p.x + 18, p.y + 12, 10, 5, -0.4, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.ellipse(p.x + 30, p.y + 12, 10, 5, 0.4, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#dc2626';
      ctx.beginPath();
      ctx.arc(p.x + 24, p.y + 13, 3.5, 0, Math.PI * 2);
      ctx.fill();
    } else if (isLunar) {
      // Graceful hanging Korean Norigae (노리개) silk knot charms on both ends of the perch!
      const norigaePair = [
        { nx: p.x + 26, knot: '#dc2626', jade: '#10b981', tassel: '#ef4444' },
        { nx: p.x + p.w - 26, knot: '#2563eb', jade: '#facc15', tassel: '#3b82f6' }
      ];
      for (const n of norigaePair) {
        const sway = Math.sin(game.time * 2.3 + n.nx * 0.02) * 0.07;
        ctx.save();
        ctx.translate(n.nx, p.y + p.h);
        ctx.rotate(sway);
        ctx.strokeStyle = '#eab308';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(0, 9);
        ctx.stroke();
        // Maedeup decorative knot
        ctx.fillStyle = n.knot;
        ctx.beginPath();
        ctx.arc(-4, 12, 3.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.arc(4, 12, 3.5, 0, Math.PI * 2);
        ctx.fill();
        // Round jade/amber ornament medallion
        ctx.fillStyle = n.jade;
        ctx.strokeStyle = '#eab308';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.arc(0, 21, 6.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        // Flowing silk tassel strands
        ctx.strokeStyle = n.tassel;
        ctx.lineWidth = 2;
        for (const tx of [-2.5, 0, 2.5]) {
          ctx.beginPath();
          ctx.moveTo(tx * 0.6, 28);
          ctx.lineTo(tx, 46);
          ctx.stroke();
        }
        ctx.restore();
      }
    }
  }
}
