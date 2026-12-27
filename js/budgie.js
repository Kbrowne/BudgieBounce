// =========================================================================
// 6. DRAWING THE BLUE BUDGERIGAR
// =========================================================================
function drawBudgie(c, cx, cy, facing, state, wingPhase, runPhase, flying, santaHat = false, lunarHat = false) {
  c.save();
  c.translate(cx, cy);
  c.scale(facing, 1);
  if (state === 'climb') {
    c.rotate(-0.42);
  } else if (flying) {
    c.rotate(0.42 + Math.sin(wingPhase) * 0.06);
    c.translate(0, -Math.sin(wingPhase) * 2.5);
  } else if (state === 'run') {
    c.rotate(0.08 * Math.sin(runPhase * 2));
  } else if (state === 'fall') {
    c.rotate(0.14);
  }

  const legSwing = state === 'run' ? Math.sin(runPhase) * 6 : (state === 'climb' ? Math.sin(runPhase) * 4.5 : 0);
  c.strokeStyle = '#d9a7a0';
  c.lineWidth = 3;
  c.lineCap = 'round';

  if (flying) {
    c.beginPath();
    c.moveTo(-4, 10);
    c.lineTo(-10, 14);
    c.moveTo(0, 10);
    c.lineTo(-6, 15);
    c.stroke();
  } else {
    c.beginPath();
    c.moveTo(-2 - legSwing * 0.5, 10);
    c.lineTo(-4 - legSwing, 18);
    c.lineTo(4 - legSwing, 19);
    c.stroke();

    c.beginPath();
    c.moveTo(3 + legSwing * 0.5, 10);
    c.lineTo(4 + legSwing, 18);
    c.lineTo(12 + legSwing, 19);
    c.stroke();
    c.fillStyle = '#9aa3ad';
    c.fillRect(1.5 + legSwing * 0.8, 12.5, 5, 3);
  }

  c.save();
  c.translate(-12, 5);
  c.rotate(state === 'climb' ? -0.35 : (flying ? -0.45 + Math.sin(wingPhase) * 0.08 : 0.08));
  c.fillStyle = '#26384c';
  c.beginPath();
  c.moveTo(0, -3);
  c.lineTo(-26, 2);
  c.lineTo(-24, 5);
  c.lineTo(0, 4);
  c.closePath();
  c.fill();
  c.restore();

  const bodyGrad = c.createRadialGradient(5, 2, 2, 0, 2, 20);
  bodyGrad.addColorStop(0, '#9cb9d6');
  bodyGrad.addColorStop(0.6, '#7699bd');
  bodyGrad.addColorStop(1, '#587899');
  c.fillStyle = bodyGrad;
  c.beginPath();
  c.ellipse(0, 1, 14, 15, -0.15, 0, Math.PI * 2);
  c.fill();

  c.save();
  const isFlapping = flying || state === 'fall';
  const flapSin = Math.sin(wingPhase);
  const flapY = flying ? flapSin * 18 : (state === 'fall' ? flapSin * 6 - 7 : 0);
  c.translate(-2, -1 + flapY * 0.35);
  if (flying) {
    c.rotate(flapSin * 1.1 - 0.3);
    c.scale(1, 0.8 + Math.abs(flapSin) * 0.45);
  } else if (state === 'fall') {
    c.rotate(-0.45 + flapSin * 0.35);
  }
  if (isFlapping && flapSin > 0.45) {
    c.strokeStyle = 'rgba(255, 255, 255, 0.65)';
    c.lineWidth = 2;
    c.beginPath();
    c.arc(-10, 8, 9, 0.4, 2.2);
    c.stroke();
  }
  c.fillStyle = '#f2efe9';
  c.beginPath();
  c.ellipse(-6, 3, 13, 7, -0.12, 0, Math.PI * 2);
  c.fill();
  c.strokeStyle = '#1f2328';
  c.lineWidth = 1.9;
  for (let i = 0; i < 4; i++) {
    c.beginPath();
    c.arc(-11 + i * 4.5, 1 + (i % 2), 3.6, -Math.PI * 0.7, Math.PI * 0.7);
    c.stroke();
  }
  c.strokeStyle = '#dbe4ed';
  c.lineWidth = 2;
  c.beginPath();
  c.moveTo(-16, 4);
  c.lineTo(-4, 7);
  c.stroke();
  c.restore();

  c.fillStyle = '#f7f5f0';
  c.beginPath();
  c.ellipse(7, -11, 10.5, 9.5, 0.08, 0, Math.PI * 2);
  c.fill();

  c.strokeStyle = '#25292e';
  c.lineWidth = 1.3;
  for (let i = 0; i < 4; i++) {
    c.beginPath();
    c.arc(2 - i * 1.4, -12 + i * 1.6, 5.5, -2.4, -0.9);
    c.stroke();
  }

  c.fillStyle = '#1b1f24';
  c.beginPath();
  c.arc(8, -4.5, 1.8, 0, Math.PI * 2);
  c.arc(4, -3, 1.4, 0, Math.PI * 2);
  c.fill();

  c.fillStyle = '#738ca8';
  c.beginPath();
  c.ellipse(6.5, -7.2, 2.8, 1.8, 0.2, 0, Math.PI * 2);
  c.fill();

  c.fillStyle = '#d4a644';
  c.beginPath();
  c.moveTo(15.5, -12.5);
  c.quadraticCurveTo(22, -10.5, 17.8, -5.5);
  c.lineTo(14.8, -7.5);
  c.closePath();
  c.fill();
  c.fillStyle = '#d9b5aa';
  c.beginPath();
  c.ellipse(16, -12.5, 2.2, 1.4, 0.2, 0, Math.PI * 2);
  c.fill();

  c.fillStyle = '#111417';
  c.beginPath();
  c.arc(11.5, -12.5, 2.3, 0, Math.PI * 2);
  c.fill();
  c.fillStyle = '#ffffff';
  c.beginPath();
  c.arc(12.3, -13.2, 0.8, 0, Math.PI * 2);
  c.fill();

  if (santaHat) {
    c.save();
    c.translate(6, -19.5);
    c.rotate(-0.18);
    // Red Santa hat cone drooping playfully back
    c.fillStyle = '#dc2626';
    c.strokeStyle = '#7f1d1d';
    c.lineWidth = 1.5;
    c.beginPath();
    c.moveTo(-8.5, 1.5);
    c.quadraticCurveTo(-2, -14, -12, -9.5);
    c.quadraticCurveTo(-1, -18, 8.5, 1.5);
    c.closePath();
    c.fill();
    c.stroke();
    // Fluffy white fur trim band
    c.fillStyle = '#ffffff';
    c.strokeStyle = '#cbd5e1';
    c.lineWidth = 1.3;
    c.beginPath();
    c.roundRect(-9.5, -2, 19, 5, 2.5);
    c.fill();
    c.stroke();
    // Fluffy white pom-pom on the trailing tip
    c.beginPath();
    c.arc(-12.5, -9.5, 3.6, 0, Math.PI * 2);
    c.fill();
    c.stroke();
    c.restore();
  } else if (lunarHat) {
    // Traditional Korean Seollal Bokgeon (복건) silk cap with gold trim & trailing ribbons
    c.save();
    c.translate(6.5, -19.5);
    c.rotate(-0.14);
    // Deep royal-indigo silk hood with pleated back tail
    c.fillStyle = '#1e3a5f';
    c.strokeStyle = '#0f172a';
    c.lineWidth = 1.5;
    c.beginPath();
    c.moveTo(-10, 2);
    c.quadraticCurveTo(-7, -11, 2, -9.5);
    c.quadraticCurveTo(9, -8, 8.5, 2);
    c.closePath();
    c.fill();
    c.stroke();
    // Gold-leaf Seollal forehead band & auspicious coral gem
    c.fillStyle = '#eab308';
    c.fillRect(-8.5, -1, 17, 3.2);
    c.fillStyle = '#dc2626';
    c.beginPath();
    c.arc(2.5, -4, 2.2, 0, Math.PI * 2);
    c.fill();
    // Flowing jade & crimson silk ties trailing behind
    c.strokeStyle = '#dc2626';
    c.lineWidth = 2;
    c.beginPath();
    c.moveTo(-9, 0.5);
    c.quadraticCurveTo(-15, 3, -17, 7);
    c.stroke();
    c.strokeStyle = '#10b981';
    c.lineWidth = 1.8;
    c.beginPath();
    c.moveTo(-8.5, -1.5);
    c.quadraticCurveTo(-14, -1, -16, 3);
    c.stroke();
    c.restore();
  }

  c.restore();
}

function drawPreview() {
  const pc = document.getElementById('budgie-preview').getContext('2d');
  pc.clearRect(0, 0, 130, 90);
  drawBudgie(pc, 68, 52, 1, 'idle', game.time * 8, 0, false);
}
