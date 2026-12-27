// =========================================================================
// 7. UPDATE LOOP
// =========================================================================
function update(dt) {
  if (game.state === 'paused') {
    jumpJustPressed = false;
    return;
  }

  game.time += dt;

  // Update moving pleated window blind middle rails
  for (const rail of blindRails) {
    rail.prevY = rail.y;
    rail.y = rail.midY + Math.sin(game.time * rail.speed + rail.phase) * rail.amp;
    rail.dy = rail.y - rail.prevY;
  }

  // Bell pendulum physics
  const bellTarget = goal.bellRinging ? 0 : Math.sin(game.time * 2.1) * 0.08;
  const bellSpring = goal.bellRinging ? 28 : 10;
  const bellDamp = goal.bellRinging ? 2.2 : 4;
  goal.bellVel += ((bellTarget - goal.bellAngle) * bellSpring - goal.bellVel * bellDamp) * dt;
  goal.bellAngle += goal.bellVel * dt;

  if (game.state === 'title') {
    drawPreview();
    return;
  }

  if (game.state !== 'playing') {
    updateParticles(dt);
    return;
  }

  if (player.invuln > 0) player.invuln -= dt;
  if (player.flapCooldown > 0) player.flapCooldown -= dt;
  if (player.cordCooldown > 0) player.cordCooldown -= dt;
  if (game.shake > 0) game.shake = Math.max(0, game.shake - dt * 28);

  const moveDir = (keys.right ? 1 : 0) - (keys.left ? 1 : 0);
  const pcxCheck = player.x + player.w / 2;

  if (player.climbing && player.climbCord) {
    const cord = player.climbCord;
    const distFromCord = Math.abs(pcxCheck - cord.x);
    const withinY = player.y + player.h >= cord.topY - 8 && player.y <= cord.bottomY + 12;

    if (!withinY || distFromCord > 36) {
      player.climbing = false;
      player.climbCord = null;
    } else if (moveDir !== 0) {
      player.climbing = false;
      player.climbCord = null;
      player.cordCooldown = 0.35;
      player.facing = moveDir;
      player.vx = moveDir * 240;
      player.vy = keys.jump ? -390 : -180;
      player.peakY = player.y;
      AudioEngine.jump();
    } else {
      player.x += (cord.x - player.w / 2 - player.x) * Math.min(1, dt * 14);
      player.vx = 0;
      player.grounded = false;
      player.flying = false;
      player.peakY = player.y;
      const climbDir = (keys.down ? 1 : 0) - (keys.jump ? 1 : 0);
      player.vy = climbDir * 155;
      player.y += player.vy * dt;
      if (climbDir !== 0) {
        player.climbPhase += dt * 16;
        player.runPhase += dt * 14;
      }
      if (player.y < cord.topY - 22) {
        player.y = cord.topY - 22;
        player.vy = 0;
      }
      if (player.y + player.h > cord.bottomY) {
        player.y = cord.bottomY - player.h;
        player.vy = 0;
      }
    }
  } else if ((keys.jump || keys.down) && player.cordCooldown <= 0 && moveDir === 0) {
    for (const cord of blindCords) {
      if (Math.abs(pcxCheck - cord.x) < 24 && player.y + player.h > cord.topY && player.y < cord.bottomY - 6) {
        player.climbing = true;
        player.climbCord = cord;
        player.ridingRail = null;
        player.vy = 0;
        player.vx = 0;
        player.facing = 1;
        player.peakY = player.y;
        AudioEngine.flap();
        break;
      }
    }
  }

  if (!player.climbing) {
    // Carry Budgie smoothly along any moving blind rail she is standing on
    if (player.grounded && player.ridingRail) {
      player.y += player.ridingRail.dy;
      player.peakY = player.y;
    }

    const maxSpeed = keys.fly ? 295 : 265;
    const accel = player.grounded ? 1900 : 1200;
    const friction = player.grounded ? 1500 : 300;

    if (moveDir !== 0) {
      player.vx += moveDir * accel * dt;
      if (Math.abs(player.vx) > maxSpeed) player.vx = Math.sign(player.vx) * maxSpeed;
      player.facing = moveDir;
      player.runPhase += dt * (Math.abs(player.vx) * 0.07);
    } else {
      if (Math.abs(player.vx) < friction * dt) player.vx = 0;
      else player.vx -= Math.sign(player.vx) * friction * dt;
    }

    if (player.grounded && Math.abs(player.vx) > 190) {
      player.pMeter = Math.min(100, player.pMeter + dt * 78);
    } else if (!player.flying) {
      player.pMeter = Math.max(0, player.pMeter - dt * 24);
    }

    if (jumpJustPressed && player.grounded) {
      player.vy = -515;
      player.grounded = false;
      player.ridingRail = null;
      player.peakY = player.y;
      AudioEngine.jump();
      spawnParticles(player.x + player.w / 2, player.y + player.h, 5, '#e8dcc5', 60, 4, 150);
    }

    const wantsFly = keys.fly || (keys.jump && !player.grounded);
    if (wantsFly && (player.pMeter >= 99 || player.flying)) {
      if (!player.flying) {
        player.flying = true;
        player.flightTimer = 2.6;
      }
      if (player.flightTimer > 0) {
        player.flightTimer -= dt;
        player.vy -= 1420 * dt;
        if (player.vy < -280) player.vy = -280;
        player.wingPhase += dt * 28;
        player.peakY = player.y;
        if (player.flapCooldown <= 0) {
          player.flapCooldown = 0.16;
          AudioEngine.flap();
        }
        if (player.flightTimer <= 0) {
          player.flying = false;
          player.pMeter = 0;
        }
      }
    } else if (!wantsFly && player.flying) {
      player.flying = false;
    }

    let grav = 1220;
    const isGliding = !player.grounded && player.vy > 0 && keys.jump;
    if (isGliding) {
      grav = 380;
      if (player.vy > 135) player.vy = 135;
      player.wingPhase += dt * 22;
      player.peakY = player.y;
    }
    player.vy = Math.min(780, player.vy + grav * dt);

    if (!player.grounded && player.y < player.peakY) {
      player.peakY = player.y;
    }

    const fallDist = player.y - player.peakY;
    const warnEl = document.getElementById('fall-warning');
    if (!player.grounded && fallDist > 165 && !isGliding && !player.flying) {
      warnEl.classList.remove('hidden');
    } else {
      warnEl.classList.add('hidden');
    }

    player.x += player.vx * dt;
    if (player.x < 10) { player.x = 10; player.vx = 0; }
    if (player.x + player.w > WORLD_W - 10) { player.x = WORLD_W - 10 - player.w; player.vx = 0; }

    const prevBottom = player.y + player.h;
    player.y += player.vy * dt;
    player.grounded = false;
    player.ridingRail = null;

    for (const p of platforms) {
      const overlapX = player.x + player.w > p.x + 4 && player.x < p.x + p.w - 4;
      if (!overlapX) continue;
      if (player.vy >= 0 && prevBottom <= p.y + 14 && player.y + player.h >= p.y) {
        const totalFall = player.y - player.peakY;
        player.y = p.y - player.h;
        player.vy = 0;
        player.grounded = true;
        if (player.flying && player.flightTimer < 2.2) {
          player.flying = false;
        }
        if (totalFall > 275) {
          damagePlayer(1, 'fall');
        }
        player.peakY = player.y;
        break;
      }
    }

    // Moving pleated window blind floating middle rails
    if (!player.grounded) {
      for (const rail of blindRails) {
        const overlapX = player.x + player.w > rail.x + 4 && player.x < rail.x + rail.w - 4;
        if (!overlapX) continue;
        const railThreshold = Math.max(rail.prevY, rail.y) + 14;
        if (player.vy >= 0 && prevBottom <= railThreshold && player.y + player.h >= rail.y) {
          const totalFall = player.y - player.peakY;
          player.y = rail.y - player.h;
          player.vy = 0;
          player.grounded = true;
          player.ridingRail = rail;
          if (player.flying && player.flightTimer < 2.2) {
            player.flying = false;
          }
          if (totalFall > 275) {
            damagePlayer(1, 'fall');
          }
          player.peakY = player.y;
          break;
        }
      }
    }

    if (player.y < 30) {
      player.y = 30;
      if (player.vy < 0) player.vy = 0;
    }
  }

  // Millet Collection
  const pcx = player.x + player.w / 2;
  const pcy = player.y + player.h / 2;
  for (const m of millets) {
    if (m.collected) continue;
    const dx = pcx - m.x;
    const dy = pcy - m.y;
    if (dx * dx + dy * dy < 30 * 30) {
      m.collected = true;
      game.milletCollected++;
      game.score += 100;
      AudioEngine.millet();
      spawnParticles(m.x, m.y, 8, '#ffd447', 110, 4, 180, 'sparkle');

      if (game.milletCollected % 20 === 0 && player.hp < player.maxHp) {
        player.hp = Math.min(player.maxHp, player.hp + 1);
        AudioEngine.tone(523, 0.12, 'triangle', 0.14);
        setTimeout(() => AudioEngine.tone(659, 0.12, 'triangle', 0.14), 90);
        setTimeout(() => AudioEngine.tone(784, 0.22, 'triangle', 0.15), 180);
        spawnParticles(pcx, pcy, 12, '#fb7185', 140, 5, 100, 'sparkle');
      }
    }
  }

  // Enemies (Rolling Dust Balls + Big Dust Bunny Bosses)
  for (const e of enemies) {
    if (!e.alive) continue;
    if (e.graceTimer > 0) e.graceTimer -= dt;
    e.x += e.vx * dt;
    e.rot += (e.vx / e.r) * dt;
    if (e.x < e.minX) {
      e.x = e.minX;
      e.vx = Math.abs(e.vx);
    } else if (e.x > e.maxX) {
      e.x = e.maxX;
      e.vx = -Math.abs(e.vx);
    }

    const dx = pcx - e.x;
    const dy = pcy - e.y;
    const dist = Math.hypot(dx, dy);
    if (dist < e.r + 17) {
      const isStomp = player.vy > 0 && (player.y + player.h - 10) < e.y;
      if (isStomp) {
        player.vy = -380;
        player.peakY = player.y;
        if (e.isBoss) {
          splitBossDustBunny(e);
        } else {
          e.alive = false;
          game.score += 200;
          AudioEngine.stomp();
          spawnParticles(e.x, e.y, 12, '#9ca3af', 140, 5, 140);
          grantChristmasHatIfFirst();
        }
      } else if (e.graceTimer <= 0) {
        damagePlayer(1, 'enemy');
      }
    }
  }

  // Interactive Metal Window Latches
  for (const l of latches) {
    if (l.inSink) continue;

    const overlapX = player.x + player.w > l.x && player.x < l.x + l.w;
    const overlapY = player.y + player.h > l.y - 4 && player.y < l.y + l.h + 4;
    if (overlapX && overlapY && Math.abs(player.vx) > 20) {
      const pushDir = player.vx > 0 ? 1 : -1;
      l.vx = pushDir * Math.max(135, Math.abs(player.vx) * 0.9);
      l.x += pushDir * 2;
    }

    l.x += l.vx * dt;
    if (l.grounded) {
      l.vx *= Math.pow(0.08, dt);
      if (Math.abs(l.vx) < 8) l.vx = 0;
    } else {
      l.vy = Math.min(720, l.vy + 1150 * dt);
      l.rot += (l.vx >= 0 ? 1 : -1) * 5 * dt;
    }

    const prevLatchBottom = l.y + l.h;
    l.y += l.vy * dt;

    let supported = false;
    let landedPlatform = null;
    for (const p of platforms) {
      const hx = l.x + l.w > p.x + 2 && l.x < p.x + p.w - 2;
      if (!hx) continue;
      if (l.vy >= 0 && prevLatchBottom <= p.y + 16 && l.y + l.h >= p.y) {
        if (!l.grounded && l.vy > 100) {
          l.vx *= 0.45;
          if (l.vy > 220) {
            AudioEngine.thud();
            spawnParticles(l.x + l.w / 2, p.y, 6, '#94a3b8', 80, 4, 180);
          }
          l.rot = 0;
        }
        l.y = p.y - l.h;
        l.vy = 0;
        l.grounded = true;
        supported = true;
        landedPlatform = p;
        break;
      }
    }
    if (!supported) {
      l.grounded = false;
      if (l.y + l.h > l.homeLedgeY + 6) {
        l.fallen = true;
        l.knockedOff = true;
      }
    } else if (landedPlatform && landedPlatform.y > l.homeLedgeY + 4) {
      l.fallen = true;
      l.knockedOff = true;
    }

    // Kitchen Sink Puzzle: a window latch pushed off a windowsill into the sink reveals the Secret Key!
    if (l.fallen && landedPlatform && landedPlatform.type === 'kitchen_sink') {
      const lcx = l.x + l.w / 2;
      if (lcx >= landedPlatform.x + landedPlatform.w * 0.1 && lcx <= landedPlatform.x + landedPlatform.w * 0.9) {
        l.inSink = true;
        l.vx = 0;
        l.vy = 0;
        l.grounded = true;
        l.rot = 0.14;
        const basinLeft = landedPlatform.x + landedPlatform.w * 0.16;
        const basinRight = landedPlatform.x + landedPlatform.w * 0.84 - l.w;
        l.x = Math.max(basinLeft, Math.min(basinRight, l.x));
        l.y = landedPlatform.y - l.h + 7;
        AudioEngine.splash();
        spawnParticles(lcx, landedPlatform.y, 14, '#38bdf8', 145, 4.5, 290, 'circle');
        spawnParticles(lcx, landedPlatform.y, 8, '#e0f2fe', 115, 3.5, 240, 'circle');
        if (!secretKey.active && !secretKey.collected) {
          secretKey.active = true;
          secretKey.x = landedPlatform.x + landedPlatform.w / 2;
          secretKey.y = landedPlatform.y - 6;
          secretKey.baseY = landedPlatform.y - 66;
          secretKey.vy = -270;
          AudioEngine.keyAppear();
          spawnParticles(secretKey.x, landedPlatform.y - 10, 18, '#ffd74a', 160, 5, 100, 'sparkle');
          showSecretToast('✨ Splash! A Secret Key popped out of the sink!');
        }
      }
    }

    if (!l.grounded && l.vy > 60) {
      for (const e of enemies) {
        if (!e.alive) continue;
        const dx = (l.x + l.w / 2) - e.x;
        const dy = (l.y + l.h / 2) - e.y;
        if (Math.hypot(dx, dy) < e.r + 18) {
          game.latchKill = true;
          if (e.isBoss) {
            splitBossDustBunny(e);
          } else {
            e.alive = false;
            game.score += 300;
            AudioEngine.stomp();
            spawnParticles(e.x, e.y, 16, '#94a3b8', 170, 6, 120);
            grantChristmasHatIfFirst();
          }
        }
      }
    }
  }

  // Secret Key animation & pickup
  if (secretKey.active && !secretKey.collected) {
    if (secretKey.y > secretKey.baseY || secretKey.vy < 0) {
      secretKey.vy += 620 * dt;
      secretKey.y += secretKey.vy * dt;
      if (secretKey.vy > 0 && secretKey.y >= secretKey.baseY) {
        secretKey.y = secretKey.baseY;
        secretKey.vy = 0;
      }
    }
    if (Math.random() < dt * 7) {
      spawnParticles(secretKey.x + (Math.random() - 0.5) * 20, secretKey.y + (Math.random() - 0.5) * 20, 1, '#fde047', 40, 3.5, -20, 'sparkle');
    }
    const kBobY = secretKey.y + (secretKey.vy === 0 ? Math.sin(game.time * 4.5) * 5 : 0);
    if (Math.hypot(pcx - secretKey.x, pcy - kBobY) < 36) {
      secretKey.collected = true;
      game.score += 500;
      AudioEngine.keyCollect();
      spawnParticles(secretKey.x, kBobY, 16, '#ffd74a', 170, 5.5, 90, 'sparkle');
      spawnParticles(secretKey.x, kBobY, 10, '#ef4444', 150, 4.5, 110, 'sparkle');
      spawnParticles(secretKey.x, kBobY, 10, '#22c55e', 150, 4.5, 110, 'sparkle');
      unlockChristmasLevel();
    }
  }

  // Check if all dust ball enemies are defeated to unlock the bell!
  const aliveCount = enemies.filter(e => e.alive).length;
  if (!goal.bellUnlocked && aliveCount === 0 && enemies.length > 0) {
    goal.bellUnlocked = true;
    goal.bellVel = 10;
    AudioEngine.bell();
    spawnParticles(goal.x + 58, goal.y + 38, 16, '#ffd74a', 150, 5, 80, 'sparkle');
    spawnParticles(goal.x + 58, goal.y + 32, 6, '#7dd3fc', 120, 14, -40, 'note');
  }

  if (goal.bellUnlocked && Math.hypot(pcx - goal.x, pcy - (goal.y + 26)) < 48) {
    endGame('win');
  }

  const lookDownOffset = (player.grounded && keys.down) ? 185 : 0;
  const targetCamX = Math.max(0, Math.min(WORLD_W - VIEW_W, player.x + player.w / 2 - VIEW_W * 0.42));
  const targetCamY = Math.max(0, Math.min(WORLD_H - VIEW_H, player.y + player.h / 2 - VIEW_H * 0.56 + lookDownOffset));
  game.camX += (targetCamX - game.camX) * Math.min(1, dt * 6.5);
  game.camY += (targetCamY - game.camY) * Math.min(1, dt * (lookDownOffset > 0 ? 4.5 : 5.2));

  updateParticles(dt);
  updateHUD();
  jumpJustPressed = false;
}

function updateParticles(dt) {
  for (let i = particles.length - 1; i >= 0; i--) {
    const pt = particles[i];
    pt.life -= dt;
    if (pt.life <= 0) {
      particles.splice(i, 1);
      continue;
    }
    pt.vy += pt.gravity * dt;
    if (pt.shape === 'feather') {
      pt.vx *= Math.pow(0.18, dt);
      pt.vy = Math.min(pt.vy, 65);
      pt.sway += dt * 7;
      pt.x += (pt.vx + Math.sin(pt.sway) * 28) * dt;
      pt.y += pt.vy * dt;
      pt.rot += pt.vrot * dt * 0.6;
    } else {
      pt.x += pt.vx * dt;
      pt.y += pt.vy * dt;
    }
  }
}
