(function (root) {
  'use strict';

  const Data = root.SHGame.Data;
  const Engine = root.SHGame.Engine;

  let canvas = null;
  let ctx = null;
  let dpr = 1;
  let width = 800;
  let height = 270;
  let scroll = 0;
  let animTime = 0;
  let dustParticles = [];
  let embers = [];
  let smokeParticles = [];
  let popups = [];
  let stars = [];

  function initDust() {
    dustParticles = [];
    for (let i = 0; i < 65; i++) {
      dustParticles.push({
        x: Math.random() * 1400,
        y: Math.random() * 320,
        vx: 140 + Math.random() * 180,
        vy: 12 + Math.random() * 28,
        size: 1 + Math.random() * 2.5,
        alpha: 0.25 + Math.random() * 0.45
      });
    }
    embers = [];
    for (let i = 0; i < 28; i++) {
      embers.push({
        x: Math.random() * 1400,
        y: Math.random() * 300,
        vx: -18 - Math.random() * 36,
        vy: -14 - Math.random() * 24,
        r: 1 + Math.random() * 2,
        phase: Math.random() * Math.PI * 2
      });
    }
    stars = [];
    for (let i = 0; i < 55; i++) {
      stars.push({
        x: Math.random(),
        y: Math.random() * 0.52,
        r: 0.6 + Math.random() * 1.4,
        phase: Math.random() * Math.PI * 2
      });
    }
  }

  let resizeTimer = null;
  function resize() {
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    if (rect.width < 10 || rect.height < 10) return;
    const maxDpr = rect.width < 500 ? 1.5 : 2;
    dpr = Math.min(maxDpr, window.devicePixelRatio || 1);
    width = rect.width;
    height = rect.height;
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
  }

  function scheduleResize(delay) {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(resize, delay || 80);
  }

  function init(canvasEl) {
    canvas = canvasEl;
    if (!canvas) return;
    ctx = canvas.getContext('2d');
    initDust();
    resize();
    window.addEventListener('resize', () => scheduleResize(80));
    window.addEventListener('orientationchange', () => scheduleResize(140));
  }

  function addPopup(text, color) {
    popups.push({
      text,
      color: color || '#67e8f9',
      x: width * 0.34 + (Math.random() - 0.5) * 40,
      y: height * 0.54,
      vy: -34,
      life: 1.6,
      maxLife: 1.6
    });
  }

  function emitSmoke(count) {
    const baseX = width * 0.34;
    const baseY = height * 0.72;
    for (let i = 0; i < (count || 12); i++) {
      smokeParticles.push({
        x: baseX + (Math.random() - 0.5) * 32,
        y: baseY - Math.random() * 24,
        vx: -25 - Math.random() * 38,
        vy: -12 - Math.random() * 20,
        r: 8 + Math.random() * 14,
        life: 1.5 + Math.random() * 1.2,
        maxLife: 2.7
      });
    }
  }

  function drawSky(state) {
    const g = ctx.createLinearGradient(0, 0, 0, height * 0.72);
    if (state.distanceKm >= 4050) {
      // Zone 15: Thế Giới Chân Thật · Thần Vị Chi Môn (Golden-Crimson Divine Horizon)
      g.addColorStop(0, '#12051f');
      g.addColorStop(0.45, '#4b112c');
      g.addColorStop(0.82, '#9a3412');
      g.addColorStop(1, '#d97706');
    } else if (state.distanceKm >= 2600) {
      g.addColorStop(0, '#0f0418');
      g.addColorStop(0.5, '#2b0920');
      g.addColorStop(1, '#58111c');
    } else if (state.weather === 'bloodmoon') {
      g.addColorStop(0, '#160409');
      g.addColorStop(0.55, '#3b0a14');
      g.addColorStop(1, '#5d141c');
    } else if (state.isNight) {
      g.addColorStop(0, '#070a14');
      g.addColorStop(0.55, '#111a2c');
      g.addColorStop(1, '#1d273b');
    } else if (state.weather === 'sandstorm') {
      g.addColorStop(0, '#4f2c12');
      g.addColorStop(0.6, '#874c20');
      g.addColorStop(1, '#b67438');
    } else if (state.weather === 'mist') {
      g.addColorStop(0, '#1d272c');
      g.addColorStop(0.6, '#39484d');
      g.addColorStop(1, '#55656b');
    } else if (state.weather === 'sunny') {
      g.addColorStop(0, '#1b3554');
      g.addColorStop(0.55, '#4c6d87');
      g.addColorStop(1, '#c9935b');
    } else {
      g.addColorStop(0, '#1a2330');
      g.addColorStop(0.55, '#333f4f');
      g.addColorStop(1, '#596169');
    }
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, width, height);

    // Abyssal rift streaks in late zones (Ch.1745 -> DS9 Thành Thần!)
    if (state.distanceKm >= 2600) {
      const intense = state.distanceKm >= 3150;
      ctx.save();
      ctx.strokeStyle = `rgba(248, 113, 113, ${(intense ? 0.34 : 0.22) + 0.14 * Math.sin(animTime * 2.5)})`;
      ctx.lineWidth = intense ? 2.6 : 2;
      ctx.beginPath();
      ctx.moveTo(width * 0.12, 0);
      ctx.lineTo(width * 0.24, height * 0.24);
      ctx.lineTo(width * 0.19, height * 0.44);
      ctx.stroke();
      ctx.strokeStyle = `rgba(167, 139, 250, ${(intense ? 0.36 : 0.25) + 0.12 * Math.sin(animTime * 3.1)})`;
      ctx.beginPath();
      ctx.moveTo(width * 0.62, 0);
      ctx.lineTo(width * 0.56, height * 0.28);
      ctx.lineTo(width * 0.68, height * 0.48);
      ctx.stroke();
      if (intense) {
        ctx.strokeStyle = `rgba(251, 191, 36, ${0.22 + 0.16 * Math.sin(animTime * 3.8)})`;
        ctx.beginPath();
        ctx.moveTo(width * 0.42, 0);
        ctx.lineTo(width * 0.46, height * 0.22);
        ctx.lineTo(width * 0.39, height * 0.42);
        ctx.stroke();
      }
      ctx.restore();
    }

    // Stars at night
    if (state.isNight) {
      for (const s of stars) {
        const twinkle = 0.45 + 0.5 * Math.sin(animTime * 2.1 + s.phase);
        ctx.fillStyle = state.weather === 'bloodmoon'
          ? `rgba(255, 190, 190, ${twinkle * 0.65})`
          : `rgba(220, 235, 255, ${twinkle * 0.75})`;
        ctx.beginPath();
        ctx.arc(s.x * width, s.y * height, s.r, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // Sun or Moon / Blood Moon
    if (state.isNight) {
      const mx = width * 0.76;
      const my = height * 0.22;
      const isBlood = state.weather === 'bloodmoon';
      const glow = ctx.createRadialGradient(mx, my, 8, mx, my, isBlood ? 95 : 62);
      if (isBlood) {
        glow.addColorStop(0, 'rgba(255, 45, 55, 0.92)');
        glow.addColorStop(0.32, 'rgba(210, 20, 35, 0.52)');
        glow.addColorStop(1, 'rgba(120, 10, 20, 0)');
      } else {
        glow.addColorStop(0, 'rgba(225, 235, 255, 0.85)');
        glow.addColorStop(0.35, 'rgba(150, 180, 225, 0.28)');
        glow.addColorStop(1, 'rgba(100, 130, 180, 0)');
      }
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(mx, my, isBlood ? 95 : 62, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = isBlood ? '#e02d38' : '#efe7da';
      ctx.beginPath();
      ctx.arc(mx, my, isBlood ? 24 : 18, 0, Math.PI * 2);
      ctx.fill();

      // Blood Moon eclipse blotches & eerie crimson ring
      if (isBlood) {
        ctx.save();
        ctx.fillStyle = 'rgba(72, 6, 14, 0.52)';
        ctx.beginPath();
        ctx.arc(mx - 6, my + 4, 8, 0, Math.PI * 2);
        ctx.arc(mx + 9, my - 7, 5.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = 'rgba(120, 12, 22, 0.6)';
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(mx - 18, my - 6);
        ctx.lineTo(mx - 5, my + 1);
        ctx.lineTo(mx + 4, my - 4);
        ctx.lineTo(mx + 16, my + 8);
        ctx.stroke();
        ctx.strokeStyle = `rgba(248, 113, 113, ${0.22 + 0.1 * Math.sin(animTime * 2)})`;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.arc(mx, my, 36 + Math.sin(animTime * 1.6) * 2.5, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }
    } else {
      const progress = Math.max(0, Math.min(1, (state.hour - 5) / 15));
      const sx = width * (0.14 + progress * 0.74);
      const sy = height * (0.48 - Math.sin(progress * Math.PI) * 0.34);
      const sunAlpha = state.weather === 'sunny' ? 0.95 : 0.42;
      const glow = ctx.createRadialGradient(sx, sy, 6, sx, sy, 74);
      glow.addColorStop(0, `rgba(255, 232, 170, ${sunAlpha})`);
      glow.addColorStop(0.4, `rgba(255, 178, 92, ${sunAlpha * 0.38})`);
      glow.addColorStop(1, 'rgba(255, 140, 60, 0)');
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(sx, sy, 74, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = `rgba(255, 240, 198, ${sunAlpha})`;
      ctx.beginPath();
      ctx.arc(sx, sy, 17, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  function drawSkyline(state) {
    const horizonY = height * 0.66;

    // Far parallax mountain / hill ridge
    const ridgeOffset = (scroll * 0.05) % 400;
    ctx.fillStyle = state.distanceKm >= 2600
      ? '#1a0a24'
      : (state.weather === 'bloodmoon' ? '#2c0910' : (state.isNight ? '#0e1624' : '#323e4c'));
    ctx.beginPath();
    ctx.moveTo(0, horizonY);
    for (let x = -ridgeOffset - 400; x <= width + 400; x += 80) {
      const peak = 28 + Math.abs(Math.sin(x * 0.008)) * 42;
      ctx.lineTo(x, horizonY - peak);
    }
    ctx.lineTo(width, horizonY);
    ctx.closePath();
    ctx.fill();

    // Ruined city skyline
    const farOffset = (scroll * 0.12) % 240;
    ctx.fillStyle = state.isNight ? '#0a0f18' : (state.weather === 'bloodmoon' ? '#1f070b' : '#252e38');

    for (let x = -farOffset - 240; x < width + 240; x += 60) {
      const seed = Math.abs(Math.sin(Math.floor((x + farOffset) / 60) * 12.9898) * 43758.5453) % 1;
      const bh = 28 + seed * 68;
      const bw = 28 + (seed * 24);
      ctx.fillRect(x, horizonY - bh, bw, bh + 4);
      // Occasional broken ruin spire
      if (seed > 0.72) {
        ctx.fillRect(x + bw * 0.3, horizonY - bh - 18, 6, 18);
      }
    }

    // Zone 12 (Thị Trấn Hương Xuyên, Ch.1787): looming peeking bald giant behind a tall ruin
    if (state.distanceKm >= 2600 && state.distanceKm < 3150) {
      const gx = width * 0.68;
      const buildingH = 92;
      ctx.save();
      ctx.globalAlpha = 0.68;
      ctx.fillStyle = '#0d0609';
      // Giant peeking head & shoulder
      ctx.beginPath();
      ctx.ellipse(gx + 26, horizonY - buildingH - 18, 17, 22, 0.18, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(gx + 34, horizonY - buildingH + 20, 26, Math.PI, 0);
      ctx.fill();
      // Dim pale peeking eyes staring down the highway
      const eyeGlow = 0.38 + 0.25 * Math.sin(animTime * 2.2);
      ctx.fillStyle = `rgba(254, 215, 170, ${eyeGlow})`;
      ctx.beginPath();
      ctx.arc(gx + 20, horizonY - buildingH - 16, 2.2, 0, Math.PI * 2);
      ctx.arc(gx + 29, horizonY - buildingH - 14, 2.2, 0, Math.PI * 2);
      ctx.fill();
      // Tall ruined apartment block obscuring half the giant
      ctx.globalAlpha = 0.92;
      ctx.fillStyle = '#12080c';
      ctx.fillRect(gx - 28, horizonY - buildingH, 48, buildingH + 4);
      ctx.restore();
    }

    // Mid-ground ruined highway overpass piers / broken bridge spans
    const pierStep = 340;
    const pierOff = (scroll * 0.26) % pierStep;
    ctx.fillStyle = state.isNight ? '#0e0c0b' : (state.weather === 'bloodmoon' ? '#240b0e' : '#2d2824');
    for (let x = -pierOff - pierStep; x < width + pierStep; x += pierStep) {
      ctx.fillRect(x, horizonY - 34, 11, 36);
      ctx.fillRect(x - 42, horizonY - 38, 108, 7);
    }

    // Ground strip behind road
    ctx.fillStyle = state.weather === 'sandstorm' ? '#5c3618' : (state.isNight ? '#11100e' : '#262320');
    ctx.fillRect(0, horizonY, width, height - horizonY);
  }

  function drawRoad(state) {
    const roadTop = height * 0.67;
    const roadH = height - roadTop;
    const grad = ctx.createLinearGradient(0, roadTop, 0, height);
    grad.addColorStop(0, '#2a2e33');
    grad.addColorStop(1, '#15181c');
    ctx.fillStyle = grad;
    ctx.fillRect(0, roadTop, width, roadH);

    // Shoulder guard line
    ctx.fillStyle = 'rgba(232, 155, 45, 0.36)';
    ctx.fillRect(0, roadTop + 2, width, 2);

    // Reflective cat's-eye road studs
    const studStep = 84;
    const studOff = scroll % studStep;
    for (let x = -studOff - studStep; x < width + studStep; x += studStep) {
      ctx.fillStyle = state.isNight
        ? (state.weather === 'bloodmoon' ? 'rgba(248, 113, 113, 0.85)' : 'rgba(246, 196, 107, 0.78)')
        : 'rgba(214, 198, 165, 0.36)';
      ctx.fillRect(x, roadTop + 5, 5, 2.5);
    }

    // Scrolling dashed center lane
    const laneY = roadTop + roadH * 0.56;
    const dashStep = 76;
    const offset = scroll % dashStep;
    ctx.fillStyle = 'rgba(235, 208, 148, 0.54)';
    for (let x = -offset - dashStep; x < width + dashStep; x += dashStep) {
      ctx.fillRect(x, laneY, 38, 4);
    }

    // Chinese Expressway Overhead Steel Gantry Signs
    const gantryStep = 780;
    const gantryOff = (scroll * 0.72) % gantryStep;
    const curZone = Engine.getZone(state.distanceKm);
    const isAbyss = state.distanceKm >= 2600;
    const shortCn = (curZone.cn || '序列公路').slice(0, 6);
    for (let x = -gantryOff - gantryStep; x < width + gantryStep; x += gantryStep) {
      const baseY = roadTop + 2;
      ctx.fillStyle = '#36312d';
      ctx.fillRect(x, baseY - 104, 5, 104);
      ctx.fillRect(x - 16, baseY - 104, 92, 4);
      ctx.fillStyle = isAbyss ? '#4c1116' : '#143825';
      ctx.fillRect(x - 8, baseY - 116, 78, 22);
      ctx.strokeStyle = isAbyss ? 'rgba(248, 113, 113, 0.72)' : 'rgba(235, 240, 232, 0.68)';
      ctx.lineWidth = 1.2;
      ctx.strokeRect(x - 8, baseY - 116, 78, 22);
      ctx.fillStyle = isAbyss ? '#fecaca' : '#f1f5f0';
      ctx.font = 'bold 10px "Segoe UI", "Microsoft YaHei", "PingFang SC", sans-serif';
      ctx.fillText(`◄ ${shortCn}`, x - 2, baseY - 102);
    }

    // Roadside kilometer signposts
    const signStep = 440;
    const signOff = (scroll * 0.92) % signStep;
    for (let x = -signOff - signStep; x < width + signStep; x += signStep) {
      const baseY = roadTop + 4;
      ctx.fillStyle = '#524940';
      ctx.fillRect(x, baseY - 26, 2.5, 26);
      ctx.fillStyle = isAbyss ? '#5a161b' : '#18402b';
      ctx.fillRect(x - 16, baseY - 36, 36, 12);
      ctx.strokeStyle = 'rgba(239, 231, 218, 0.55)';
      ctx.lineWidth = 1;
      ctx.strokeRect(x - 16, baseY - 36, 36, 12);
      ctx.fillStyle = '#f8f3ea';
      ctx.font = 'bold 8px Consolas, monospace';
      const approxKm = Math.min(Data.GOAL_KM, Math.round(state.distanceKm));
      ctx.fillText(`KM${approxKm}`, x - 13, baseY - 27);
    }

    // Highway lampposts + eerie shadows at night
    const lampStep = 260;
    const lampOff = (scroll * 0.88) % lampStep;
    for (let x = -lampOff - lampStep; x < width + lampStep; x += lampStep) {
      const baseY = roadTop + 2;
      ctx.fillStyle = '#333b44';
      ctx.fillRect(x, baseY - 68, 4, 68);
      ctx.fillRect(x, baseY - 68, 18, 3);

      if (state.isNight) {
        const flicker = Math.sin(animTime * 9 + x * 0.1) > -0.78;
        if (flicker) {
          const lg = ctx.createRadialGradient(x + 16, baseY - 64, 2, x + 16, baseY - 40, 48);
          lg.addColorStop(0, 'rgba(255, 210, 120, 0.52)');
          lg.addColorStop(1, 'rgba(255, 180, 60, 0)');
          ctx.fillStyle = lg;
          ctx.beginPath();
          ctx.arc(x + 16, baseY - 40, 48, 0, Math.PI * 2);
          ctx.fill();

          // Rare shadow under lamppost (taboo #2!)
          if (Math.sin(x * 0.03) > 0.65) {
            ctx.fillStyle = 'rgba(5, 5, 10, 0.85)';
            ctx.fillRect(x + 9, baseY - 22, 6, 22);
            ctx.beginPath();
            ctx.arc(x + 12, baseY - 25, 3.2, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }
    }
  }

  function drawConvoyAhead(state) {
    // Visual gap: 0 = near ahead, 100 = vanished off right edge
    const gap = Math.max(-20, Math.min(100, state.convoyGap));
    const narrow = width < 480;
    const baseRight = narrow
      ? width * 0.78 + (gap * 0.003 * width)
      : width * 0.72 + (gap * 0.0038 * width);
    const roadY = height * 0.76;

    // Fade slightly when very far
    const alpha = Math.max(0.12, 1 - Math.max(0, gap - 55) / 55);
    ctx.save();
    ctx.globalAlpha = alpha;
    if (narrow) {
      ctx.translate(baseRight, roadY);
      ctx.scale(0.82, 0.82);
      ctx.translate(-baseRight, -roadY);
    }

    // Bus silhouette
    drawSilhouetteCar(baseRight - 72, roadY - 12, 54, 22, '#242d37', state.isNight);
    // Lead Off-Road SUV (Chử Triệt / Na Na)
    drawSilhouetteCar(baseRight, roadY - 6, 46, 18, '#36414c', state.isNight);
    // Cyclist in convoy
    ctx.strokeStyle = '#607080';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.arc(baseRight - 105, roadY + 2, 5, 0, Math.PI * 2);
    ctx.arc(baseRight - 90, roadY + 2, 5, 0, Math.PI * 2);
    ctx.stroke();

    // Label when convoy is within sight
    if (gap < 90) {
      ctx.fillStyle = 'rgba(203, 213, 225, 0.72)';
      ctx.font = '10px system-ui, sans-serif';
      ctx.fillText('ĐOÀN XE', baseRight - 10, roadY - 22);
    }
    ctx.restore();
  }

  function drawSilhouetteCar(x, y, w, h, color, night) {
    ctx.fillStyle = color;
    ctx.fillRect(x, y - h + 6, w, h - 6);
    ctx.fillRect(x + w * 0.14, y - h, w * 0.62, 8);
    // Wheels
    ctx.fillStyle = '#0e1114';
    ctx.beginPath();
    ctx.arc(x + w * 0.22, y + 2, 4.5, 0, Math.PI * 2);
    ctx.arc(x + w * 0.78, y + 2, 4.5, 0, Math.PI * 2);
    ctx.fill();
    // Haunting crimson taillights + trailing fog haze
    const tx = x - 1;
    const ty = y - h + 12;
    const tlGlow = ctx.createRadialGradient(tx, ty, 1, tx, ty, night ? 26 : 14);
    tlGlow.addColorStop(0, 'rgba(255, 65, 65, 0.95)');
    tlGlow.addColorStop(0.35, 'rgba(220, 38, 38, 0.45)');
    tlGlow.addColorStop(1, 'rgba(185, 28, 28, 0)');
    ctx.fillStyle = tlGlow;
    ctx.beginPath();
    ctx.arc(tx, ty, night ? 26 : 14, 0, Math.PI * 2);
    ctx.fill();
    if (night) {
      const haze = ctx.createLinearGradient(tx, ty, tx - 38, ty);
      haze.addColorStop(0, 'rgba(239, 68, 68, 0.34)');
      haze.addColorStop(1, 'rgba(239, 68, 68, 0)');
      ctx.fillStyle = haze;
      ctx.fillRect(tx - 38, ty - 5, 38, 10);
    }
    ctx.fillStyle = '#ff4d4f';
    ctx.fillRect(x - 1, y - h + 10, 3.5, 4.5);
    if (night) {
      const hg = ctx.createLinearGradient(x + w, y - 4, x + w + 55, y - 4);
      hg.addColorStop(0, 'rgba(255, 244, 196, 0.42)');
      hg.addColorStop(1, 'rgba(255, 244, 196, 0)');
      ctx.fillStyle = hg;
      ctx.beginPath();
      ctx.moveTo(x + w, y - h + 10);
      ctx.lineTo(x + w + 55, y - h - 4);
      ctx.lineTo(x + w + 55, y + 10);
      ctx.lineTo(x + w, y);
      ctx.closePath();
      ctx.fill();
    }
  }

  function drawPlayerVehicle(state) {
    const narrow = width < 480;
    const x = narrow ? width * 0.28 : width * 0.32;
    const roadY = height * 0.805;
    const moving = state.driveMode !== 'camp' && !state.paused && !state.gameOver;
    const bob = moving ? Math.sin(animTime * 16) * (state.vehicleTier === 0 ? 1.8 : 1.0) : 0;
    const y = roadY + bob;
    const tier = state.vehicleTier;

    ctx.save();
    ctx.translate(x, y);
    if (narrow) ctx.scale(0.84, 0.84);

    const pw = Engine.getPlayerPathway(state);
    const pwColor = pw && pw.color ? pw.color : '#e89b2d';

    // Pathway resonance aura (DS1+) & DS7-9 Godhood Halo Aura
    if (state.sequenceLevel >= 1) {
      const isGod = state.sequenceLevel >= 9;
      const isHigh = state.sequenceLevel >= 7;
      const haloR = isGod ? 118 : (isHigh ? 90 : 54);
      const hg = ctx.createRadialGradient(0, -24, 10, 0, -24, haloR);
      if (isGod) {
        hg.addColorStop(0, 'rgba(246, 196, 107, 0.46)');
        hg.addColorStop(0.55, 'rgba(224, 49, 49, 0.22)');
        hg.addColorStop(1, 'rgba(246, 196, 107, 0)');
      } else {
        ctx.save();
        ctx.globalAlpha = isHigh ? 0.32 : 0.14;
        hg.addColorStop(0, pwColor);
        hg.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = hg;
        ctx.beginPath();
        ctx.arc(0, -24, haloR, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
      if (isGod) {
        ctx.fillStyle = hg;
        ctx.beginPath();
        ctx.arc(0, -24, haloR, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = `rgba(246, 196, 107, ${0.46 + 0.2 * Math.sin(animTime * 3)})`;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(0, -24, 74 + Math.sin(animTime * 2) * 3, 0, Math.PI * 2);
        ctx.stroke();
      }
    }

    // Yên Ẩn smoke aura
    if (state.smokeVeilHours > 0) {
      const sg = ctx.createRadialGradient(0, -16, 6, 0, -16, 60);
      sg.addColorStop(0, 'rgba(148, 163, 184, 0.45)');
      sg.addColorStop(1, 'rgba(148, 163, 184, 0)');
      ctx.fillStyle = sg;
      ctx.beginPath();
      ctx.arc(0, -16, 60, 0, Math.PI * 2);
      ctx.fill();
    }

    // Oddity #06512 lantern warm aura
    if (state.oddities.lantern !== undefined) {
      const lg = ctx.createRadialGradient(20, -24, 2, 20, -24, 48);
      lg.addColorStop(0, 'rgba(251, 191, 36, 0.5)');
      lg.addColorStop(1, 'rgba(251, 191, 36, 0)');
      ctx.fillStyle = lg;
      ctx.beginPath();
      ctx.arc(20, -24, 48, 0, Math.PI * 2);
      ctx.fill();
    }

    // Ground shadow
    ctx.fillStyle = 'rgba(0, 0, 0, 0.45)';
    const shW = 28 + tier * 14;
    ctx.beginPath();
    ctx.ellipse(0, 10, shW, 5.5, 0, 0, Math.PI * 2);
    ctx.fill();

    // Headlight beam at night for tier >= 2 (sodium/halogen -> spectral teal System beam)
    if (state.isNight && tier >= 2) {
      const hlX = 28 + tier * 5;
      const beam = ctx.createLinearGradient(hlX, -14, hlX + 155, -14);
      beam.addColorStop(0, tier >= 4 ? 'rgba(94, 234, 212, 0.46)' : 'rgba(253, 212, 128, 0.46)');
      beam.addColorStop(1, 'rgba(253, 212, 128, 0)');
      ctx.fillStyle = beam;
      ctx.beginPath();
      ctx.moveTo(hlX, -18);
      ctx.lineTo(hlX + 155, -42);
      ctx.lineTo(hlX + 155, 16);
      ctx.lineTo(hlX, -6);
      ctx.closePath();
      ctx.fill();
    }

    const wheelAngle = moving ? animTime * (10 + tier * 3) : 0;

    if (tier === 0) {
      // Tier 0: 28" Rusty Bicycle (二八大杠)
      drawWheel(-18, 0, 10, wheelAngle, '#94a3b8');
      drawWheel(18, 0, 10, wheelAngle, '#94a3b8');
      ctx.strokeStyle = '#64748b';
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.moveTo(-18, 0); ctx.lineTo(-2, -16); ctx.lineTo(14, -15); ctx.lineTo(18, 0);
      ctx.moveTo(-2, -16); ctx.lineTo(-2, 0); ctx.lineTo(14, -15);
      ctx.moveTo(12, -23); ctx.lineTo(16, -23);
      ctx.stroke();
      // Cargo bundle
      ctx.fillStyle = '#78350f';
      ctx.fillRect(-26, -20, 16, 11);
      // Rider
      ctx.fillStyle = '#e2e8f0';
      ctx.beginPath(); ctx.arc(0, -34, 5, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#38bdf8';
      ctx.lineWidth = 3.2;
      ctx.beginPath(); ctx.moveTo(-1, -29); ctx.lineTo(3, -14); ctx.moveTo(0, -25); ctx.lineTo(12, -22); ctx.stroke();
    } else if (tier === 1) {
      // Tier 1: Off-road Cargo Tricycle
      drawWheel(-22, 1, 11, wheelAngle, '#475569');
      drawWheel(22, 1, 11, wheelAngle, '#475569');
      ctx.fillStyle = '#334155';
      ctx.fillRect(-34, -18, 32, 15);
      ctx.strokeStyle = '#0ea5e9';
      ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(-2, -14); ctx.lineTo(18, -16); ctx.lineTo(22, 0); ctx.stroke();
      // Cargo
      ctx.fillStyle = '#b45309';
      ctx.fillRect(-31, -25, 22, 8);
      // Rider
      ctx.fillStyle = '#f1f5f9';
      ctx.beginPath(); ctx.arc(5, -34, 5.2, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#22d3ee';
      ctx.lineWidth = 3.5;
      ctx.beginPath(); ctx.moveTo(4, -29); ctx.lineTo(6, -15); ctx.moveTo(5, -25); ctx.lineTo(16, -21); ctx.stroke();
    } else if (tier === 2) {
      // Tier 2: Canopy Electric Trike
      drawWheel(-26, 2, 11.5, wheelAngle, '#334155');
      drawWheel(24, 2, 11.5, wheelAngle, '#334155');
      ctx.fillStyle = '#1e293b';
      ctx.fillRect(-38, -22, 46, 20);
      ctx.fillStyle = '#0f766e';
      ctx.fillRect(-38, -36, 48, 15);
      // Front shield
      ctx.fillStyle = '#38bdf8';
      ctx.fillRect(12, -26, 16, 22);
      ctx.fillStyle = '#fef08a';
      ctx.fillRect(26, -16, 4, 6);
      // Solar roof bar
      if (state.modules.solar > 0) {
        ctx.fillStyle = '#1d4ed8';
        ctx.fillRect(-34, -40, 38, 4);
      }
    } else if (tier === 3) {
      // Tier 3: Doomsday Pickup #2899
      drawWheel(-30, 3, 12.5, wheelAngle, '#1e293b');
      drawWheel(28, 3, 12.5, wheelAngle, '#1e293b');
      ctx.fillStyle = '#334155';
      ctx.fillRect(-46, -24, 92, 22);
      ctx.fillStyle = '#475569';
      ctx.fillRect(-8, -40, 38, 18);
      // Armored windows
      ctx.fillStyle = '#38bdf8';
      ctx.fillRect(10, -35, 16, 9);
      // Front ram bumper
      ctx.fillStyle = '#94a3b8';
      ctx.fillRect(45, -20, 7, 18);
      // Glowing cyan trim
      ctx.fillStyle = '#22d3ee';
      ctx.fillRect(-44, -12, 86, 2.5);
    } else if (tier === 4) {
      // Tier 4: Monster Pickup (#00899) with writhing shadow tentacles
      drawTentacles(3, '#0f172a', '#22d3ee', animTime);
      drawWheel(-36, 4, 14, wheelAngle, '#0f172a');
      drawWheel(34, 4, 14, wheelAngle, '#0f172a');
      ctx.fillStyle = '#1e293b';
      ctx.fillRect(-54, -44, 108, 40);
      ctx.fillStyle = '#334155';
      ctx.fillRect(-52, -40, 62, 30);
      // Eco dome
      ctx.fillStyle = 'rgba(34, 197, 94, 0.55)';
      ctx.fillRect(-46, -50, 34, 8);
      // Cockpit window
      ctx.fillStyle = '#67e8f9';
      ctx.fillRect(26, -34, 22, 12);
      // Heavy bull bar
      ctx.fillStyle = '#cbd5e1';
      ctx.fillRect(54, -26, 8, 22);
      ctx.fillStyle = '#f59e0b';
      ctx.fillRect(-52, -16, 104, 3);
    } else {
      // Tier 5: Ultimate Monster Pickup (#00785 神之触手)
      drawTentacles(5, '#1e1033', '#a78bfa', animTime);
      drawWheel(-44, 5, 15, wheelAngle, '#0f172a');
      drawWheel(0, 5, 15, wheelAngle, '#0f172a');
      drawWheel(44, 5, 15, wheelAngle, '#0f172a');
      // Ward aura
      const wg = ctx.createRadialGradient(0, -24, 18, 0, -24, 92);
      wg.addColorStop(0, 'rgba(34, 211, 238, 0.34)');
      wg.addColorStop(0.6, 'rgba(139, 92, 246, 0.16)');
      wg.addColorStop(1, 'rgba(34, 211, 238, 0)');
      ctx.fillStyle = wg;
      ctx.beginPath();
      ctx.arc(0, -24, 92, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#0f172a';
      ctx.fillRect(-66, -50, 132, 46);
      ctx.fillStyle = '#1e293b';
      ctx.fillRect(-58, -62, 92, 16);
      ctx.strokeStyle = '#22d3ee';
      ctx.lineWidth = 2;
      ctx.strokeRect(-65, -49, 130, 44);
      // Energy slits
      ctx.fillStyle = '#67e8f9';
      ctx.fillRect(36, -38, 24, 11);
      ctx.fillStyle = '#a78bfa';
      ctx.fillRect(-50, -56, 70, 4);
      // Ram prow
      ctx.fillStyle = '#38bdf8';
      ctx.beginPath(); ctx.moveTo(66, -42); ctx.lineTo(80, -14); ctx.lineTo(66, -4); ctx.closePath(); ctx.fill();
    }

    // Glowing orange cigarette ember for Yên Chi Sứ Đồ / active smoke skill
    if (state.pathwayId === 'smoke' || state.smokeVeilHours > 0) {
      const ex = tier <= 1 ? (tier === 0 ? 6 : 10) : (tier === 2 ? 18 : (tier === 3 ? 22 : (tier === 4 ? 36 : 46)));
      const ey = tier <= 1 ? -32 : -29;
      const emberPulse = 0.65 + 0.35 * Math.sin(animTime * 5.2);
      const eg = ctx.createRadialGradient(ex, ey, 0.5, ex, ey, 6.5);
      eg.addColorStop(0, `rgba(255, 150, 50, ${emberPulse})`);
      eg.addColorStop(1, 'rgba(255, 90, 20, 0)');
      ctx.fillStyle = eg;
      ctx.beginPath();
      ctx.arc(ex, ey, 6.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#ffedd5';
      ctx.beginPath();
      ctx.arc(ex, ey, 1.3, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.restore();
  }

  function drawTentacles(count, fillColor, rimColor, t) {
    ctx.save();
    for (let i = 0; i < count; i++) {
      const sideX = -38 + (i * 18);
      const wave = Math.sin(t * 3.4 + i * 1.4) * 14;
      const tipY = -66 - (i % 2) * 12;
      ctx.strokeStyle = fillColor;
      ctx.lineWidth = 7;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(sideX, -28);
      ctx.quadraticCurveTo(sideX + wave, -48, sideX - wave * 0.65, tipY);
      ctx.stroke();
      ctx.strokeStyle = rimColor;
      ctx.lineWidth = 1.6;
      ctx.stroke();
    }
    ctx.restore();
  }

  function drawWheel(x, y, r, angle, rimColor) {
    ctx.save();
    ctx.translate(x, y);
    ctx.fillStyle = '#090d12';
    ctx.beginPath();
    ctx.arc(0, 0, r, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = rimColor;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(0, 0, r * 0.65, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(Math.cos(angle) * r * 0.65, Math.sin(angle) * r * 0.65);
    ctx.lineTo(-Math.cos(angle) * r * 0.65, -Math.sin(angle) * r * 0.65);
    ctx.stroke();
    ctx.restore();
  }

  function drawCreepingMist(state) {
    const gap = Math.max(0, state.convoyGap);
    const mistStrength = state.weather === 'mist' ? 0.36 : 0.16;
    const reach = Math.min(width * 0.56, width * (0.11 + Math.max(0, gap - 25) * 0.0062));

    const g = ctx.createLinearGradient(0, 0, reach, 0);
    g.addColorStop(0, `rgba(12, 11, 10, ${Math.min(0.95, 0.72 + gap * 0.003)})`);
    g.addColorStop(0.55, `rgba(42, 40, 38, ${Math.min(0.75, mistStrength + gap * 0.0045)})`);
    g.addColorStop(1, 'rgba(42, 40, 38, 0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, reach, height);

    // 3 layered rolling mist waves along the left creeping boundary
    for (let layer = 0; layer < 3; layer++) {
      ctx.beginPath();
      ctx.moveTo(0, 0);
      const baseR = reach * (0.62 + layer * 0.22);
      for (let y = 0; y <= height; y += 22) {
        const wave = Math.sin(animTime * (0.8 + layer * 0.35) + y * 0.025 + layer * 2.1) * (12 + layer * 5);
        ctx.lineTo(Math.max(12, baseR + wave), y);
      }
      ctx.lineTo(0, height);
      ctx.closePath();
      ctx.fillStyle = layer === 0
        ? `rgba(18, 16, 15, ${0.34 + gap * 0.002})`
        : (layer === 1
          ? `rgba(54, 52, 50, ${0.18 + mistStrength * 0.3})`
          : `rgba(110, 106, 102, ${0.1 + mistStrength * 0.18})`);
      ctx.fill();
    }

    // Subtle eldritch eyes peering out when straggling
    if (gap >= 50) {
      const eyeAlpha = Math.min(0.88, (gap - 48) / 48) * (0.6 + 0.4 * Math.sin(animTime * 4));
      ctx.fillStyle = `rgba(248, 113, 113, ${eyeAlpha})`;
      const eyeY = height * 0.58;
      ctx.beginPath();
      ctx.arc(reach * 0.32, eyeY, 2.5, 0, Math.PI * 2);
      ctx.arc(reach * 0.32 + 11, eyeY, 2.5, 0, Math.PI * 2);
      ctx.arc(reach * 0.18, eyeY - 24, 2, 0, Math.PI * 2);
      ctx.arc(reach * 0.18 + 8, eyeY - 24, 2, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  function drawWeatherAndParticles(state, dt) {
    // Low drifting ground fog when misting or straggling
    if (state.weather === 'mist' || state.convoyGap > 38) {
      const fogAlpha = Math.min(0.32, 0.1 + (state.weather === 'mist' ? 0.14 : 0) + Math.max(0, state.convoyGap - 38) * 0.002);
      const fg = ctx.createLinearGradient(0, height * 0.55, 0, height * 0.88);
      fg.addColorStop(0, 'rgba(148, 163, 184, 0)');
      fg.addColorStop(0.5, `rgba(148, 163, 184, ${fogAlpha})`);
      fg.addColorStop(1, 'rgba(148, 163, 184, 0)');
      ctx.fillStyle = fg;
      ctx.fillRect(0, height * 0.55, width, height * 0.33);
    }

    // Boost speed streaks
    if (state.driveMode === 'boost' && !state.paused && !state.gameOver) {
      ctx.save();
      ctx.strokeStyle = 'rgba(103, 232, 249, 0.24)';
      ctx.lineWidth = 1.4;
      for (let i = 0; i < 6; i++) {
        const sy = height * (0.28 + (i * 0.095));
        const sx = ((width + 180) - ((animTime * 900 + i * 210) % (width + 260)));
        ctx.beginPath();
        ctx.moveTo(sx, sy);
        ctx.lineTo(sx + 68, sy);
        ctx.stroke();
      }
      ctx.restore();
    }

    // Sandstorm or fog streaks
    if (state.weather === 'sandstorm' || state.weather === 'mist') {
      const isSand = state.weather === 'sandstorm';
      const limit = width < 500 ? Math.min(32, dustParticles.length) : dustParticles.length;
      for (let i = 0; i < limit; i++) {
        const p = dustParticles[i];
        p.x -= p.vx * dt * (isSand ? 1.9 : 0.45);
        p.y += p.vy * dt * (isSand ? 0.9 : 0.1);
        if (p.x < -20) {
          p.x = width + 20;
          p.y = Math.random() * height;
        }
        if (p.y > height + 10) p.y = -10;
        ctx.fillStyle = isSand
          ? `rgba(234, 179, 102, ${p.alpha * 0.72})`
          : `rgba(203, 213, 225, ${p.alpha * 0.25})`;
        ctx.fillRect(p.x, p.y, isSand ? p.size * 3.8 : p.size * 5.2, isSand ? p.size * 0.9 : p.size * 1.8);
      }
    }

    // Ambient ash / Blood-Moon / Abyss / DS7+ drifting embers
    const fiery = state.weather === 'bloodmoon' || state.distanceKm >= 2600 || state.sequenceLevel >= 7;
    const emberLimit = width < 500 ? Math.min(14, embers.length) : embers.length;
    for (let i = 0; i < emberLimit; i++) {
      const e = embers[i];
      e.x += e.vx * dt;
      e.y += e.vy * dt + Math.sin(animTime * 2 + e.phase) * 8 * dt;
      if (e.x < -10) { e.x = width + 10; e.y = Math.random() * height; }
      if (e.y < -10) { e.y = height + 5; e.x = Math.random() * width; }
      const flicker = 0.45 + 0.5 * Math.sin(animTime * 5 + e.phase);
      ctx.fillStyle = fiery
        ? (state.sequenceLevel >= 9 && i % 2 === 0
          ? `rgba(246, 196, 107, ${flicker * 0.72})`
          : `rgba(248, 113, 113, ${flicker * 0.65})`)
        : `rgba(186, 176, 162, ${flicker * 0.25})`;
      ctx.beginPath();
      ctx.arc(e.x, e.y, fiery ? e.r : e.r * 0.75, 0, Math.PI * 2);
      ctx.fill();
    }

    // Smoke emitter during Yên Ẩn or manual puff
    if (state.smokeVeilHours > 0 && Math.random() < 0.25) {
      emitSmoke(1);
    }
    for (let i = smokeParticles.length - 1; i >= 0; i--) {
      const s = smokeParticles[i];
      s.x += s.vx * dt;
      s.y += s.vy * dt;
      s.r += 9 * dt;
      s.life -= dt;
      if (s.life <= 0) {
        smokeParticles.splice(i, 1);
        continue;
      }
      const a = (s.life / s.maxLife) * 0.42;
      ctx.fillStyle = `rgba(203, 213, 225, ${a})`;
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fill();
    }

    // Floating popups
    for (let i = popups.length - 1; i >= 0; i--) {
      const p = popups[i];
      p.y += p.vy * dt;
      p.life -= dt;
      if (p.life <= 0) {
        popups.splice(i, 1);
        continue;
      }
      const a = Math.min(1, (p.life / p.maxLife) * 1.6);
      ctx.save();
      ctx.globalAlpha = a;
      ctx.font = 'bold 13px system-ui, sans-serif';
      ctx.fillStyle = '#020617';
      ctx.fillText(p.text, p.x + 1, p.y + 1);
      ctx.fillStyle = p.color;
      ctx.fillText(p.text, p.x, p.y);
      ctx.restore();
    }
  }

  function render(state, dt) {
    if (!ctx || !canvas || (typeof document !== 'undefined' && document.hidden)) return;
    const clampedDt = Math.min(0.1, Math.max(0.001, dt || 0.016));
    animTime += clampedDt;

    const pSpeed = state.paused || state.gameOver ? 0 : Engine.getPlayerSpeed(state);
    scroll += pSpeed * clampedDt * 5.2 * (state.speedMult || 1);

    ctx.save();
    ctx.scale(dpr, dpr);
    drawSky(state);
    drawSkyline(state);
    drawRoad(state);
    drawConvoyAhead(state);
    drawPlayerVehicle(state);
    drawCreepingMist(state);
    drawWeatherAndParticles(state, clampedDt);
    ctx.restore();
  }

  root.SHGame = root.SHGame || {};
  root.SHGame.Canvas = {
    init,
    resize,
    render,
    addPopup,
    emitSmoke
  };
})(typeof window !== 'undefined' ? window : globalThis);
