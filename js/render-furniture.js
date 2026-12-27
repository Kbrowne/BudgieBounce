// =========================================================================
// 8a. RENDER PLATFORMS & FURNITURE
// =========================================================================
function drawPlatform(p, isChristmas) {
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
    ctx.fillStyle = '#fff9f0';
    ctx.strokeStyle = '#c4b49a';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(p.x, p.y, p.w, p.h, 4);
    ctx.fill();
    ctx.stroke();
  } else if (p.type === 'bookshelf' || p.type === 'shelf_high') {
    ctx.fillStyle = '#6e4928';
    ctx.beginPath();
    ctx.roundRect(p.x, p.y, p.w, p.h, 4);
    ctx.fill();
    ctx.fillStyle = '#996a3f';
    ctx.fillRect(p.x + 4, p.y + 2, p.w - 8, 5);
  } else if (p.type === 'picture_frame') {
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
      ctx.ellipse(p.x + 30, p.y + 12, 10, 5, 0.4, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#dc2626';
      ctx.beginPath();
      ctx.arc(p.x + 24, p.y + 13, 3.5, 0, Math.PI * 2);
      ctx.fill();
    }
  }
}
