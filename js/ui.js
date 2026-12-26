(function (root) {
  'use strict';

  const Data = root.SHGame.Data;
  const Engine = root.SHGame.Engine;
  const Canvas = root.SHGame.Canvas;
  const Audio = root.SHGame.Audio;
  const OddityIcons = root.SHGame.OddityIcons;

  function oddityIconHtml(id, extraCls) {
    return OddityIcons ? OddityIcons.getIconSvg(id, extraCls) : '';
  }

  let state = Engine.createInitialState('normal');
  let selectedDiff = 'normal';
  let usePartsDiscount = true;
  let activeLogFilter = 'all';
  let activeOddityFilter = 'all';
  let activePathView = 'tree'; // tree | world | codex
  let activeMobileView = 'journey'; // vitals | journey | system | sequence | convoy
  let activeTab = 'journey';
  let codexRarityFilter = 'all';
  let codexSearchQuery = '';
  let dirtyTabs = { journey: true, system: true, sequence: true, convoy: true };
  let selectedPathNode = { branch: 'bloodmoon', lv: 3 };
  let lastFrameTime = performance.now();
  let toastTimer = null;

  const $ = id => document.getElementById(id);

  function showToast(msg, color) {
    if (!msg) return;
    const inline = $('toastText');
    if (inline) {
      inline.textContent = msg;
      inline.style.color = color || '#f6c46b';
      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => { inline.textContent = ''; }, 3000);
    }
    const container = $('toastContainer');
    if (container) {
      const card = document.createElement('div');
      card.className = 'toast-card';
      card.style.borderLeftColor = color || '#e89b2d';
      card.textContent = msg;
      container.appendChild(card);
      while (container.children.length > 4) {
        container.removeChild(container.firstChild);
      }
      setTimeout(() => {
        if (card.parentNode) card.parentNode.removeChild(card);
      }, 3200);
    }
    Canvas.addPopup(msg, color || '#f6c46b');
  }

  function updateBodyAtmosphere() {
    if (!document.body) return;
    document.body.dataset.weather = state.weather || 'overcast';
    document.body.dataset.night = state.isNight ? 'true' : 'false';
    document.body.dataset.danger = state.convoyGap >= 65 ? 'true' : 'false';
    document.body.dataset.abyss = state.distanceKm >= 2600 ? 'true' : 'false';
    document.body.dataset.godhood = state.sequenceLevel >= 9 ? 'true' : 'false';
  }

  function updateTabBadges() {
    // System tab: affordable vehicle/module upgrade or repayable overdue loan
    let sysReady = false;
    if (!state.activeUpgrade && !state.loan.defaulted) {
      const vCost = Engine.getVehicleUpgradeCost(state, usePartsDiscount);
      if (vCost && state.kp >= vCost.kp) sysReady = true;
      if (!sysReady) {
        for (const m of Data.MODULES) {
          const mc = Engine.getModuleCost(state, m.id);
          if (mc && state.kp >= mc.kp && state.parts >= mc.parts) {
            sysReady = true;
            break;
          }
        }
      }
    }
    if (state.loan.defaulted && state.kp >= state.loan.amount + 100) sysReady = true;
    $('badgeSystem').classList.toggle('hidden', !sysReady);
    $('mBadgeSystem').classList.toggle('hidden', !sysReady);

    // Sequence & Oddity tab: affordable breakthrough or forge/upgrade
    let seqReady = false;
    const sCost = Engine.getSequenceCost(state);
    if (sCost && state.kp >= sCost.kpCost && state.cigarettes >= sCost.cigCost && state.anomalyMat >= sCost.matCost) seqReady = true;
    if (!seqReady) {
      for (const odd of Data.ODDITIES) {
        const fc = Engine.getOddityForgeCost(state, odd.id);
        if (fc && state.kp >= fc.kp && state.anomalyMat >= fc.mat) {
          seqReady = true;
          break;
        }
      }
    }
    $('badgeSequence').classList.toggle('hidden', !seqReady);
    $('mBadgeSequence').classList.toggle('hidden', !seqReady);

    // Convoy tab: Mechanic repair ready
    const convoyReady = state.mechanicCooldownHours <= 0 && state.stamina >= 12;
    $('badgeConvoy').classList.toggle('hidden', !convoyReady);
    $('mBadgeConvoy').classList.toggle('hidden', !convoyReady);
  }

  function flushActiveTab() {
    if (activeTab === 'journey' && dirtyTabs.journey) { renderJourneyTab(); dirtyTabs.journey = false; }
    else if (activeTab === 'system' && dirtyTabs.system) { renderSystemTab(); dirtyTabs.system = false; }
    else if (activeTab === 'sequence' && dirtyTabs.sequence) { renderSequenceTab(); dirtyTabs.sequence = false; }
    else if (activeTab === 'convoy' && dirtyTabs.convoy) { renderConvoyTab(); dirtyTabs.convoy = false; }
  }

  function renderAll() {
    updateBodyAtmosphere();
    renderHeader();
    renderControls();
    renderVitals();
    dirtyTabs.journey = true;
    dirtyTabs.system = true;
    dirtyTabs.sequence = true;
    dirtyTabs.convoy = true;
    flushActiveTab();
    updateTabBadges();
    renderEventModal();
    renderEndingModal();
  }

  function renderHeader() {
    const zone = Engine.getZone(state.distanceKm);
    $('zoneLabel').textContent = `${zone.name} (${zone.cn})`;
    $('distLabel').textContent = `${state.distanceKm.toFixed(1)} / ${Data.GOAL_KM} km`;
    $('distBar').style.width = `${Math.min(100, (state.distanceKm / Data.GOAL_KM) * 100)}%`;

    const cal = Engine.getCalendarDate(state.day);
    const turboIcon = (!state.paused && Engine.isCalmNightTurbo(state)) ? ' ⏩' : '';
    $('clockLabel').textContent = `N${state.day} (${cal.short}) · ${String(state.hour).padStart(2, '0')}:00 ${state.isNight ? '🌙' : '☀️'}${turboIcon}`;
    const w = Data.WEATHERS[state.weather] || Data.WEATHERS.overcast;
    const wb = $('weatherBadge');
    wb.textContent = `${w.icon} ${w.name}`;
    wb.className = `weather-badge ${state.weather === 'bloodmoon' ? 'bloodmoon' : ''}`;

    const gap = Math.round(state.convoyGap);
    const pill = $('gapAlertPill');
    if (gap >= 65) {
      pill.textContent = `NGUY HIỂM SƯƠNG MÙ! · ${gap}%`;
      pill.className = 'stage-pill pill-left danger';
    } else if (gap >= 30) {
      pill.textContent = `TỤT LẠI PHÍA SAU · ${gap}%`;
      pill.className = 'stage-pill pill-left warn';
    } else {
      pill.textContent = gap <= -5 ? `DẪN TRƯỚC ĐOÀN · ${gap}%` : `ĐANG THEO ĐOÀN · ${gap}%`;
      pill.className = 'stage-pill pill-left safe';
    }

    const pSpeed = Engine.getPlayerSpeed(state);
    const cSpeed = Engine.getConvoySpeed(state);
    $('speedPill').textContent = cSpeed === 0
      ? `Đoàn xe đang cắm trại · Xe bạn: ${pSpeed} km/h`
      : `Xe: ${pSpeed} km/h · Đoàn: ${cSpeed} km/h`;

    const upPill = $('upgradePill');
    if (state.activeUpgrade) {
      upPill.classList.remove('hidden');
      upPill.textContent = `⚙️ ${state.activeUpgrade.name}: còn ${state.activeUpgrade.hoursLeft}h`;
    } else {
      upPill.classList.add('hidden');
    }

    $('radioText').innerHTML = formatRichText(state.radioLine || Data.RADIO_LINES[0]);

    $('btnPause').classList.toggle('active', state.paused);
    $('btnSpeed1').classList.toggle('active', !state.paused && state.speedMult === 1);
    $('btnSpeed2').classList.toggle('active', !state.paused && state.speedMult === 2);
    $('btnSpeed4').classList.toggle('active', !state.paused && state.speedMult === 4);
    $('btnMute').textContent = Audio.isMuted() ? '🔇' : '🔊';
  }

  function renderControls() {
    document.querySelectorAll('.mode-btn').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.mode === state.driveMode);
    });

    $('btnScavenge').disabled = state.scavengeCooldownHours > 0 || !!state.activeEvent || !!state.gameOver;
    $('btnScavenge').innerHTML = state.scavengeCooldownHours > 0
      ? `🔍 Chờ ${state.scavengeCooldownHours}h`
      : '🔍 Sưu Tầm <kbd>E</kbd>';

    const pw = Engine.getPlayerPathway(state);
    $('btnSmokeCalm').disabled = state.cigarettes < 1 || !!state.gameOver;
    const veilBtn = $('btnSmokeVeil');
    veilBtn.disabled = state.sequenceLevel < 1 || state.cigarettes < 2 || !!state.gameOver;
    veilBtn.innerHTML = `${pw.skills.veil.icon} ${pw.skills.veil.name} <kbd>V</kbd>`;
    const bladeBtn = $('btnSmokeBlade');
    bladeBtn.disabled = state.sequenceLevel < 3 || state.cigarettes < 3 || !!state.gameOver;
    bladeBtn.innerHTML = `${pw.skills.strike.icon} ${pw.skills.strike.name} <kbd>X</kbd>`;
    const domBtn = $('btnSmokeDomain');
    if (domBtn) {
      domBtn.disabled = state.sequenceLevel < 7 || state.godDomainCooldown > 0 || state.cigarettes < 5 || !!state.gameOver;
      domBtn.innerHTML = state.godDomainCooldown > 0
        ? `👑 Hồi ${state.godDomainCooldown}h`
        : `${pw.skills.domain.icon} ${pw.skills.domain.name} <kbd>G</kbd>`;
    }
    $('btnUseMed').disabled = state.meds < 1 || state.hp >= 100 || !!state.gameOver;

    const loanBtn = $('btnQuickLoan');
    if (!state.loan.borrowed && state.loan.available) {
      loanBtn.classList.remove('hidden');
      loanBtn.textContent = state.loan.paid ? '💳 Vay 500 KP' : '💳 Vay 300 KP';
    } else {
      loanBtn.classList.add('hidden');
    }
  }

  function setVitalState(rowId, status) {
    const row = $(rowId);
    if (!row) return;
    row.classList.toggle('is-warning', status === 'warn');
    row.classList.toggle('is-critical', status === 'crit');
  }

  function renderVitals() {
    const pCap = Engine.getPowerCap(state);
    const setBar = (valId, barId, val, max, text) => {
      $(valId).textContent = text !== undefined ? text : `${Math.round(val)}`;
      $(barId).style.width = `${Math.max(0, Math.min(100, (val / max) * 100))}%`;
    };

    setBar('valHp', 'barHp', state.hp, 100);
    setBar('valSanity', 'barSanity', state.sanity, 100);
    setBar('valStamina', 'barStamina', state.stamina, 100);
    setBar('valFood', 'barFood', state.food, 80, Math.round(state.food));
    setBar('valWater', 'barWater', state.water, 80, Math.round(state.water));
    setBar('valPower', 'barPower', state.power, pCap, `${Math.round(state.power)}/${pCap}`);
    setBar('valGap', 'barGap', Math.max(0, state.convoyGap), 100, `${Math.round(state.convoyGap)}%`);

    setVitalState('vitalRowHp', state.hp <= 30 ? 'crit' : (state.hp <= 55 ? 'warn' : ''));
    setVitalState('vitalRowSanity', state.sanity <= 30 ? 'crit' : (state.sanity <= 55 ? 'warn' : ''));
    setVitalState('vitalRowStamina', state.stamina <= 20 ? 'crit' : (state.stamina <= 40 ? 'warn' : ''));
    setVitalState('vitalRowFood', state.food <= 4 ? 'crit' : (state.food <= 10 ? 'warn' : ''));
    setVitalState('vitalRowWater', state.water <= 4 ? 'crit' : (state.water <= 10 ? 'warn' : ''));
    const veh = Data.VEHICLES[state.vehicleTier];
    setVitalState('vitalRowPower', veh.powerCost > 0 && state.power <= 8 ? 'crit' : (veh.powerCost > 0 && state.power <= 20 ? 'warn' : ''));
    setVitalState('vitalRowGap', state.convoyGap >= 65 ? 'crit' : (state.convoyGap >= 35 ? 'warn' : ''));

    // Mobile compact vitals strip
    const compactKp = state.kp >= 10000
      ? `${(state.kp / 1000).toFixed(1).replace(/\.0$/, '')}k`
      : Math.floor(state.kp).toLocaleString('vi-VN');
    $('mHp').textContent = Math.round(state.hp);
    $('mSanity').textContent = Math.round(state.sanity);
    $('mFood').textContent = Math.round(state.food);
    $('mWater').textContent = Math.round(state.water);
    $('mKp').textContent = compactKp;
    $('mGap').textContent = `${Math.round(state.convoyGap)}%`;
    $('mPillHp').classList.toggle('is-crit', state.hp <= 30);
    $('mPillSanity').classList.toggle('is-crit', state.sanity <= 30);
    $('mPillFood').classList.toggle('is-crit', state.food <= 4);
    $('mPillWater').classList.toggle('is-crit', state.water <= 4);
    $('mPillGap').classList.toggle('is-crit', state.convoyGap >= 65);

    $('resKp').textContent = Math.floor(state.kp).toLocaleString('vi-VN');
    $('resKpMult').textContent = `x${Engine.getKpMultiplier(state).toFixed(2)}`;
    const lb = $('resLoanBadge');
    if (state.loan.borrowed && !state.loan.paid) {
      lb.textContent = state.loan.defaulted
        ? `QUÁ HẠN! Cần trả ${state.loan.amount + 100} KP`
        : `Nợ ${state.loan.amount} KP · Hạn Ngày ${state.loan.dueDay}`;
    } else {
      lb.textContent = '';
    }

    $('resCig').textContent = state.cigarettes;
    $('resParts').textContent = state.parts;
    $('resBolts').textContent = state.bolts;
    $('resMeds').textContent = state.meds;
    $('resMat').textContent = state.anomalyMat;
    $('resRep').textContent = state.reputation;
    $('resRuth').textContent = state.ruthlessness;

    const dots = Array.from({ length: Data.VEHICLES.length }, (_, i) =>
      `<span class="tier-dot ${i <= state.vehicleTier ? 'filled' : ''}"></span>`
    ).join('');
    const pickupDef = Data.ODDITIES.find(o => o.id === 'pickup');
    const pickupRank = state.oddities.pickup !== undefined && pickupDef ? pickupDef.ranks[state.oddities.pickup] : null;
    const pw = Engine.getPlayerPathway(state);
    const cv = Engine.getPlayerConvoy(state);
    const rar = Data.PATHWAY_RARITIES[pw.rarity] || Data.PATHWAY_RARITIES.common;
    const pName = escapeHtml(state.playerName || 'Trần Dã');
    $('vehicleSummary').innerHTML = `
      <div class="pathway-pill-summary">
        <span class="rarity-badge ${pw.rarity}">${rar.label} · ${pw.weight}%</span>
        <strong style="color:#f8fafc">🧑 ${pName}</strong>
        <strong style="color:${pw.color}">${pw.icon} ${pw.name}</strong>
        <span class="buff-tag" style="font-size:10px;border-color:${cv.color};color:${cv.color}">${cv.icon} ${cv.name}</span>
      </div>
      <div><strong>${veh.name}</strong>${pickupRank ? ` ${oddityIconHtml('pickup', 'oddity-svg-sm')}<span class="oddity-rank-badge ${pickupRank.rankVal <= 1000 ? 'top1000' : ''}">${pickupRank.num}</span>` : ''} <span class="muted">(${veh.cn})</span></div>
      <div class="tier-dots" title="Cấp ${state.vehicleTier}/${Data.VEHICLES.length - 1}">${dots}</div>
      <div class="muted" style="margin-top:5px">Tốc độ: ${veh.speed} km/h · Thủ: ${veh.defense} · Khoang: ${veh.cargo}${veh.mistImmune ? ' · Miễn nhiễm sương' : ''}</div>
    `;

    const buffs = [];
    buffs.push(`${pw.icon} ${pw.name} (${pw.weight}%)`);
    if (state.flags.mechanicCover) buffs.push('🔧 Thợ Cơ Khí Giả (+50%)');
    if (state.flags.tributeZengwu) buffs.push('🔥 Tàn Hồn Tăng Ác (+15% KP)');
    if (state.smokeVeilHours > 0) buffs.push(`${pw.skills.veil.icon} ${pw.skills.veil.name} (${state.smokeVeilHours}h)`);
    if (state.sequenceLevel > 0) buffs.push(`DS${state.sequenceLevel}${state.sequenceLevel === 9 ? ' Thành Thần' : ''}`);
    const activeAllies = Engine.getActiveAllyPerks(state).length;
    if (activeAllies > 0) buffs.push(`🤝 ${activeAllies} Phúc Lợi Đồng Minh`);
    if (Object.keys(state.oddities).length > 0) buffs.push(`🔮 ${Object.keys(state.oddities).length} Kỳ Vật`);
    if (state.loan.defaulted) buffs.push('⚠️ Khóa Nâng Cấp');
    $('buffList').innerHTML = buffs.map(b => `<span class="buff-tag">${b}</span>`).join('');
  }

  function renderJourneyTab() {
    const curZone = Engine.getZone(state.distanceKm);
    const zSpan = Math.max(1, curZone.endKm - curZone.startKm);
    const zPct = Math.min(100, Math.max(0, Math.round(((state.distanceKm - curZone.startKm) / zSpan) * 100)));
    $('activeZoneBanner').innerHTML = `
      <div>
        <strong style="color:#f6c46b">${curZone.name} <span class="muted zone-cn-serif">(${curZone.cn})</span></strong>${curZone.chapters ? ` <span class="buff-tag amber-tag" style="font-size:10px">${escapeHtml(curZone.chapters)}</span>` : ''}
        <div class="muted" style="margin-top:2px">${curZone.desc}</div>
      </div>
      <div style="text-align:right;flex-shrink:0">
        <div class="mono-num" style="font-size:13px;font-weight:800;color:#e89b2d">${zPct}% khu vực</div>
        <div class="muted">Tốc độ đoàn: ${curZone.convoyPace} km/h</div>
      </div>
    `;

    const strip = $('zoneStrip');
    strip.innerHTML = Data.ZONES.map((z, idx) => {
      const done = state.distanceKm >= z.endKm;
      const cur = state.distanceKm >= z.startKm && state.distanceKm < z.endKm;
      const numTag = String(idx + 1).padStart(2, '0');
      return `<div class="zone-chip ${done ? 'done' : (cur ? 'current' : '')}">
        <div class="zone-chip-head">
          <span class="zone-idx mono-num">${done ? '✓' : numTag}</span>
          <strong>${z.name}</strong>
        </div>
        <div class="muted mono-num">${z.startKm}–${z.endKm} km</div>
      </div>`;
    }).join('');
    const curChip = strip.querySelector('.zone-chip.current');
    if (curChip && strip.scrollWidth > strip.clientWidth) {
      strip.scrollLeft = Math.max(0, curChip.offsetLeft - (strip.clientWidth / 2) + (curChip.clientWidth / 2));
    }

    const filtered = state.log.filter(entry => {
      if (activeLogFilter === 'all') return true;
      if (activeLogFilter === 'system') return entry.type === 'system' || entry.type === 'radio';
      if (activeLogFilter === 'warn') return entry.type === 'warn' || entry.type === 'danger';
      if (activeLogFilter === 'good') return entry.type === 'good' || entry.type === 'info';
      return true;
    });
    const feed = $('logFeed');
    feed.innerHTML = filtered.length
      ? filtered.map(entry => `<div class="log-item ${entry.type}">${formatRichText(entry.text)}</div>`).join('')
      : `<div class="muted" style="padding:12px">Chưa có dòng nhật ký nào trong bộ lọc này.</div>`;
  }

  function renderSystemTab() {
    const vBox = $('vehicleUpgradeBox');
    const curVeh = Data.VEHICLES[state.vehicleTier];
    const nextCost = Engine.getVehicleUpgradeCost(state, usePartsDiscount);

    if (state.activeUpgrade) {
      const pct = Math.round(((state.activeUpgrade.hoursTotal - state.activeUpgrade.hoursLeft) / state.activeUpgrade.hoursTotal) * 100);
      vBox.innerHTML = `
        <div class="row-flex">
          <div>
            <strong>⏳ Đang nâng cấp: ${state.activeUpgrade.name}</strong>
            <div class="muted">Còn lại: ${state.activeUpgrade.hoursLeft} / ${state.activeUpgrade.hoursTotal} giờ</div>
          </div>
          <span class="buff-tag mono-num">${pct}%</span>
        </div>
        <div class="progress-track" style="margin-top:8px"><div class="progress-fill" style="width:${pct}%"></div></div>
      `;
    } else if (!nextCost) {
      vBox.innerHTML = `<strong>🏆 Đã đạt đỉnh tiến hóa phương tiện: ${curVeh.name} (${curVeh.cn})!</strong>`;
    } else {
      const nextVeh = Data.VEHICLES[nextCost.tier];
      const canAfford = state.kp >= nextCost.kp && !state.loan.defaulted;
      vBox.innerHTML = `
        <div class="row-flex">
          <div>
            <strong>Tiến Hóa Phương Tiện: ${curVeh.name} → ${nextVeh.name}</strong>
            <div class="item-sub">${nextVeh.desc}</div>
            <div class="item-sub" style="color:#67e8f9;margin-top:4px">
              Tốc độ: ${curVeh.speed} → ${nextVeh.speed} km/h · Thời gian: ${nextCost.hours}h · Thủ: ${curVeh.defense} → ${nextVeh.defense}${nextCost.toolkitDiscountPct > 0 ? ` · Giảm thêm -${nextCost.toolkitDiscountPct}% từ công cụ/con đường/đoàn xe/Kỳ Vật` : ''}
            </div>
            ${nextCost.maxParts > 0 ? `<label class="item-sub" style="display:flex;align-items:center;gap:6px;margin-top:6px;cursor:pointer">
              <input type="checkbox" id="chkUseParts" ${usePartsDiscount ? 'checked' : ''} />
              Dùng Linh Kiện Xe (${nextCost.partsUsed}/${nextCost.maxParts}) giảm ${nextCost.partDiscountPct}% KP
            </label>` : ''}
          </div>
          <button id="btnUpgradeVehicle" class="primary-btn" ${canAfford ? '' : 'disabled'}>
            Nâng Cấp (${nextCost.kp.toLocaleString('vi-VN')} KP)
          </button>
        </div>
      `;
      const chk = $('chkUseParts');
      if (chk) chk.onchange = () => { usePartsDiscount = chk.checked; renderSystemTab(); updateTabBadges(); };
      const btn = $('btnUpgradeVehicle');
      if (btn) btn.onclick = () => {
        const res = Engine.startVehicleUpgrade(state, usePartsDiscount);
        if (res.ok) Audio.playSystemChime();
        showToast(res.msg, res.ok ? '#22d3ee' : '#f87171');
        renderAll();
      };
    }

    const lBox = $('loanBox');
    if (state.loan.borrowed && !state.loan.paid) {
      const due = state.loan.defaulted ? state.loan.amount + 100 : state.loan.amount;
      lBox.innerHTML = `
        <div class="row-flex">
          <div>
            <strong>💳 Khoản Nợ Hệ Thống: ${due} KP</strong>
            <div class="muted">${state.loan.defaulted ? 'ĐÃ QUÁ HẠN! Đang bị phạt HP/tinh thần mỗi ngày và khóa nâng cấp!' : `Hạn thanh toán: Ngày ${state.loan.dueDay}`}</div>
          </div>
          <button id="btnRepayLoan" class="primary-btn" ${state.kp >= due ? '' : 'disabled'}>Tất Toán (${due} KP)</button>
        </div>`;
      const rb = $('btnRepayLoan');
      if (rb) rb.onclick = () => {
        const res = Engine.repayLoan(state);
        if (res.ok) Audio.playUpgradeDone();
        showToast(res.msg, res.ok ? '#4ade80' : '#f87171');
        renderAll();
      };
    } else if (state.loan.available) {
      const amt = state.loan.paid ? 500 : 300;
      lBox.innerHTML = `
        <div class="row-flex">
          <div>
            <strong>💳 Tín Dụng Hệ Thống</strong>
            <div class="muted">Có thể vay ${amt} Điểm Sát Lục (hạn ${state.loan.paid ? 20 : 30} ngày).</div>
          </div>
          <button id="btnBorrowLoanTab" class="primary-btn">Vay ${amt} KP</button>
        </div>`;
      $('btnBorrowLoanTab').onclick = () => {
        const res = Engine.borrowLoan(state);
        if (res.ok) Audio.playSystemChime();
        showToast(res.msg, '#22d3ee');
        renderAll();
      };
    } else {
      lBox.innerHTML = `<div class="muted">💳 Hạn mức vay Hệ Thống đã sử dụng hết.</div>`;
    }

    $('modulesGrid').innerHTML = Data.MODULES.map(mod => {
      const curLv = state.modules[mod.id] || 0;
      const curDef = mod.levels[curLv];
      const cost = Engine.getModuleCost(state, mod.id);
      const canBuy = cost && !state.activeUpgrade && !state.loan.defaulted && state.kp >= cost.kp && state.parts >= cost.parts;
      const pips = [1, 2, 3].map(i => `<span class="rank-pip ${i <= curLv ? 'filled' : ''}"></span>`).join('');
      return `<div class="item-card ${curLv > 0 ? 'owned' : ''}">
        <div>
          <div class="item-title">${mod.icon} ${mod.name} <span class="muted">Lv${curLv}/3</span></div>
          <div class="rank-pips">${pips}</div>
          <div class="item-sub" style="margin-top:5px">Hiện tại: <strong>${curDef.name}</strong> — ${curDef.effect}</div>
          ${cost ? `<div class="item-sub" style="color:#67e8f9;margin-top:4px">Tiếp: ${cost.name} (${cost.kp.toLocaleString('vi-VN')} KP${cost.parts ? `, ${cost.parts} LK` : ''}, ${cost.hours}h)</div>` : `<div class="item-sub" style="color:#4ade80;margin-top:4px">✓ ĐÃ ĐẠT TỐI ĐA</div>`}
        </div>
        ${cost ? `<button class="primary-btn" data-mod="${mod.id}" ${canBuy ? '' : 'disabled'}>Nâng Cấp</button>` : ''}
      </div>`;
    }).join('');

    $('modulesGrid').querySelectorAll('button[data-mod]').forEach(btn => {
      btn.onclick = () => {
        const res = Engine.startModuleUpgrade(state, btn.dataset.mod);
        if (res.ok) Audio.playSystemChime();
        showToast(res.msg, res.ok ? '#22d3ee' : '#f87171');
        renderAll();
      };
    });
  }

  function buildCodexCardsHtml(rarityFilter, query) {
    const q = String(query || '').trim().toLowerCase();
    const list = Data.ALL_PATHWAYS.filter(pw => {
      if (rarityFilter && rarityFilter !== 'all' && pw.rarity !== rarityFilter) return false;
      if (!q) return true;
      return pw.name.toLowerCase().includes(q)
        || pw.cn.toLowerCase().includes(q)
        || pw.owner.toLowerCase().includes(q)
        || pw.category.toLowerCase().includes(q)
        || pw.bonusText.toLowerCase().includes(q)
        || pw.steps.some(s => s.toLowerCase().includes(q));
    });
    if (!list.length) return `<div class="muted" style="padding:12px">Không tìm thấy con đường nào phù hợp.</div>`;
    return list.map(pw => {
      const rar = Data.PATHWAY_RARITIES[pw.rarity] || Data.PATHWAY_RARITIES.common;
      const isCur = state.pathwayId === pw.id;
      const stepsHtml = pw.steps.map((s, i) => `<span><strong>${i + 1}.</strong> ${escapeHtml(s)}</span>`).join(' → ');
      return `<div class="codex-card ${isCur ? 'is-current' : ''}" style="border-left-color:${pw.color}">
        <div class="codex-card-top">
          <div>
            <div class="codex-card-title">${pw.icon} ${escapeHtml(pw.name)} ${isCur ? '<span class="buff-tag" style="font-size:9.5px">Đang chơi</span>' : ''}</div>
            <div class="codex-meta">${escapeHtml(pw.cn)} · ${escapeHtml(pw.category)} · ${escapeHtml(pw.owner)}</div>
          </div>
          <span class="rarity-badge ${pw.rarity}">${rar.label} · ${pw.weight}%</span>
        </div>
        <div class="muted" style="font-size:11.5px">${escapeHtml(pw.desc)}</div>
        <div class="codex-bonus">⚡ ${escapeHtml(pw.bonusText)}</div>
        <div class="codex-steps">${stepsHtml}</div>
      </div>`;
    }).join('');
  }

  function renderCodexModal() {
    const grid = $('codexGrid');
    if (!grid) return;
    grid.innerHTML = buildCodexCardsHtml(codexRarityFilter, codexSearchQuery);
  }

  function openCodexModal() {
    renderCodexModal();
    const modal = $('codexModal');
    if (modal) {
      modal.classList.remove('hidden');
      const card = modal.querySelector('.codex-modal-card');
      if (card) card.scrollTop = 0;
    }
    Audio.playClick();
  }

  function refreshContinueSaveButton() {
    const btn = $('btnContinueSave');
    const meta = $('continueSaveMeta');
    if (!btn) return;
    const saved = Engine.loadState();
    if (!saved) {
      btn.classList.add('hidden');
      return;
    }
    const pw = Engine.getPlayerPathway(saved);
    const cv = Engine.getPlayerConvoy(saved);
    const diffLabel = saved.difficulty === 'bloodmoon' ? 'Huyết Nguyệt' : 'Tiêu Chuẩn';
    if (meta) meta.textContent = `${saved.playerName || 'Trần Dã'} · Ngày ${saved.day} · ${Math.round(saved.distanceKm)} km · ${pw.icon} ${pw.name} DS${saved.sequenceLevel} · ${cv.icon} ${cv.name} · ${diffLabel}`;
    btn.classList.remove('hidden');
    btn.onclick = () => {
      Audio.playSystemChime();
      state = saved;
      state.started = true;
      selectedPathNode = { branch: pw.id === 'smoke' ? (state.sequenceBranch || 'bloodmoon') : pw.id, lv: Math.max(1, state.sequenceLevel || 1) };
      $('introModal').classList.add('hidden');
      renderAll();
      showToast('Đã khôi phục bản lưu!', '#4ade80');
    };
  }

  function openGameMenu() {
    const modal = $('gameMenuModal');
    if (!modal) return;
    const pw = Engine.getPlayerPathway(state);
    const cv = Engine.getPlayerConvoy(state);
    const rar = Data.PATHWAY_RARITIES[pw.rarity] || Data.PATHWAY_RARITIES.common;
    const summary = $('gameMenuSummary');
    if (summary) {
      summary.innerHTML = `<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap">
        <strong style="color:${pw.color}">🧑 ${escapeHtml(state.playerName || 'Trần Dã')} · ${pw.icon} ${escapeHtml(pw.name)}</strong>
        <span class="rarity-badge ${pw.rarity}">${rar.label} · ${pw.weight}%</span>
      </div>
      <div class="muted" style="margin-top:4px">${cv.icon} ${escapeHtml(cv.name)} · Ngày ${state.day} · ${state.distanceKm.toFixed(1)} / ${Data.GOAL_KM} km · DS${state.sequenceLevel} · ${Math.floor(state.kp).toLocaleString('vi-VN')} KP</div>`;
    }
    const gmMute = $('gmMute');
    if (gmMute) {
      gmMute.innerHTML = Audio.isMuted()
        ? '<span class="gm-ico">🔇</span><span class="gm-lbl">Âm Thanh: Tắt</span>'
        : '<span class="gm-ico">🔊</span><span class="gm-lbl">Âm Thanh: Bật</span>';
    }
    modal.classList.remove('hidden');
    Audio.playClick();
  }

  function closeGameMenu() {
    const modal = $('gameMenuModal');
    if (modal) modal.classList.add('hidden');
  }

  function renderPathwayGraph() {
    const wrap = $('pathwayGraphWrap');
    const inspector = $('pathwayInspector');
    if (!wrap || !inspector) return;

    const pw = Engine.getPlayerPathway(state);
    const branchObj = Engine.getSequenceBranch(state);
    const activeBranchId = branchObj.id;

    const treePill = document.querySelector('[data-path-view="tree"]');
    if (treePill) {
      treePill.textContent = pw.id === 'smoke' ? '🌳 Cây Nhánh (3 Nhánh)' : `🌳 Tháp Danh Sách (${pw.name})`;
    }

    if (activePathView === 'codex') {
      wrap.innerHTML = `<div class="codex-grid">${buildCodexCardsHtml('all', '')}</div>`;
      inspector.innerHTML = `<div class="row-flex">
        <div class="muted">Tổng cộng <strong>${Data.ALL_PATHWAYS.length} con đường nguyên tác</strong> · Phổ Thông 46% · Hiếm 30% · Cực Hiếm 18% · Truyền Thuyết 6%.</div>
        <button id="btnOpenCodexTab" type="button" class="secondary-btn small-btn">🔎 Tìm &amp; Lọc Toàn Bộ</button>
      </div>`;
      const openBtn = $('btnOpenCodexTab');
      if (openBtn) openBtn.onclick = openCodexModal;
      return;
    }

    if (activePathView === 'tree' && pw.id !== 'smoke') {
      // Single-pathway vertical ascent tower DS1 -> DS9 -> DS0 for any of the 45 non-smoke pathways
      const W = 540;
      const H = 560;
      const cx = 270;
      const nodeW = 280;
      const nodeH = 34;
      const rowY = lv => 520 - ((lv - 1) * 51);
      let edges = `<path class="path-edge seq0" d="M${cx},${rowY(9) - nodeH / 2} L${cx},56" />`;
      let nodes = '';
      for (let lv = 1; lv < 9; lv++) {
        const lit = state.sequenceLevel >= lv + 1;
        edges += `<line class="path-edge ${lit ? 'active' : ''}" style="${lit ? `stroke:${pw.color}` : ''}" x1="${cx}" y1="${rowY(lv) - nodeH / 2}" x2="${cx}" y2="${rowY(lv + 1) + nodeH / 2}" />`;
      }
      nodes += `<g class="path-node seq0 ${selectedPathNode.branch === 'seq0' ? 'selected' : ''}" data-pbranch="seq0" data-plv="0">
        <rect x="${cx - 110}" y="20" width="220" height="36" />
        <text class="path-node-lv" x="${cx}" y="35" text-anchor="middle" fill="#fda4af">DANH SÁCH 0 · ???</text>
        <text class="path-node-name" x="${cx}" y="48" text-anchor="middle" fill="#ffe4e6">Đôi Mắt Trên Cả Thần Vị</text>
      </g>`;
      for (let lv = 1; lv <= 9; lv++) {
        const t = branchObj.tiers[lv];
        const unlocked = state.sequenceLevel >= lv;
        const current = state.sequenceLevel === lv;
        const isGod = lv === 9;
        const sel = selectedPathNode.branch === pw.id && selectedPathNode.lv === lv;
        nodes += `<g class="path-node ${unlocked ? 'unlocked' : ''} ${current ? 'current' : ''} ${isGod ? 'godhood' : ''} ${sel ? 'selected' : ''}" data-pbranch="${pw.id}" data-plv="${lv}">
          <rect x="${cx - nodeW / 2}" y="${rowY(lv) - nodeH / 2}" width="${nodeW}" height="${nodeH}" style="${unlocked ? `stroke:${pw.color}` : ''}" />
          <text class="path-node-lv" x="${cx}" y="${rowY(lv) - 3}" text-anchor="middle" fill="${isGod ? '#fde68a' : (unlocked ? pw.color : '#94a3b8')}">${isGod ? '👑 DS9 · THẦN VỊ' : `DANH SÁCH ${lv}`}</text>
          <text class="path-node-name" x="${cx}" y="${rowY(lv) + 10}" text-anchor="middle">${escapeHtml(t.shortName)}</text>
        </g>`;
      }
      wrap.innerHTML = `<svg class="pathway-svg" viewBox="0 0 ${W} ${H}">${edges}${nodes}</svg>`;
      wrap.querySelectorAll('.path-node[data-pbranch]').forEach(el => {
        el.onclick = () => {
          selectedPathNode = { branch: el.dataset.pbranch, lv: Number(el.dataset.plv) };
          Audio.playClick();
          renderPathwayGraph();
        };
      });
      if (selectedPathNode.branch === 'seq0') {
        inspector.innerHTML = `<div><strong style="color:#fda4af">DANH SÁCH 0 · ??? (Trên Cả Thần Vị)</strong></div><div class="muted" style="margin-top:4px">Đỉnh cao bí ẩn vượt lên trên cả 46 Con Đường Siêu Phàm.</div>`;
      } else {
        const selLv = Math.max(1, Math.min(9, selectedPathNode.lv || Math.max(1, state.sequenceLevel)));
        const selTier = branchObj.tiers[selLv];
        const selCost = Data.SEQUENCE_COSTS[selLv];
        inspector.innerHTML = `
          <div>
            <strong style="color:${pw.color}">${escapeHtml(selTier.name)}</strong> <span class="muted">(${escapeHtml(selTier.cn)})</span>
            <div class="muted" style="margin-top:3px">${escapeHtml(selTier.desc)}</div>
            <div class="item-sub" style="color:#fde68a;margin-top:4px">${escapeHtml(selTier.skill)}</div>
            <div class="item-sub" style="margin-top:4px">Mốc gốc: ${selCost.kpCost.toLocaleString('vi-VN')} KP · ${selCost.cigCost} Thuốc Lá${selCost.matCost ? ` · ${selCost.matCost} VL Quỷ Dị` : ''} · Hệ số KP +${Math.round(selCost.kpBonus * 100)}%</div>
          </div>`;
      }
      return;
    }

    if (activePathView === 'tree') {
      // Tree View: DS1 -> DS2 -> 3-Branch Fork (DS3 -> DS9) -> Mysterious DS0 ???
      const W = 720;
      const H = 610;
      const branchOrder = ['bloodmoon', 'mist', 'ash'];
      const colX = { bloodmoon: 135, mist: 360, ash: 585 };
      const rowY = lv => 555 - ((lv - 1) * 56); // DS1 at 555, DS9 at 107
      const nodeW = 152;
      const nodeH = 34;

      let edges = '';
      let nodes = '';

      // DS0 ??? apex node
      edges += branchOrder.map(bid => {
        const b = Data.PATHWAY_BRANCHES[bid];
        return `<path class="path-edge seq0" d="M${colX[bid]},${rowY(9) - nodeH / 2} C${colX[bid]},65 360,72 360,52" />`;
      }).join('');

      // Base edges DS1 -> DS2 -> 3 branches at DS3
      const e12Active = state.sequenceLevel >= 2;
      edges += `<line class="path-edge ${e12Active ? 'active' : ''}" style="${e12Active ? `stroke:${branchObj.color}` : ''}" x1="360" y1="${rowY(1) - nodeH / 2}" x2="360" y2="${rowY(2) + nodeH / 2}" />`;

      for (const bid of branchOrder) {
        const b = Data.PATHWAY_BRANCHES[bid];
        const isActiveBranch = activeBranchId === bid;
        const forkActive = isActiveBranch && state.sequenceLevel >= 3;
        edges += `<path class="path-edge ${forkActive ? 'active' : ''}" style="${forkActive ? `stroke:${b.color}` : ''}" d="M360,${rowY(2) - nodeH / 2} C360,${rowY(2) - 34} ${colX[bid]},${rowY(3) + 34} ${colX[bid]},${rowY(3) + nodeH / 2}" />`;
        for (let lv = 3; lv < 9; lv++) {
          const lit = isActiveBranch && state.sequenceLevel >= lv + 1;
          edges += `<line class="path-edge ${lit ? 'active' : ''}" style="${lit ? `stroke:${b.color}` : ''}" x1="${colX[bid]}" y1="${rowY(lv) - nodeH / 2}" x2="${colX[bid]}" y2="${rowY(lv + 1) + nodeH / 2}" />`;
        }
        // Column header
        nodes += `<text class="path-col-title" x="${colX[bid]}" y="${rowY(2) + 38}" text-anchor="middle" fill="${b.color}">${b.shortName}</text>`;
      }

      // Draw DS0 apex
      const sel0 = selectedPathNode.branch === 'seq0';
      nodes += `<g class="path-node seq0 ${sel0 ? 'selected' : ''}" data-pbranch="seq0" data-plv="0">
        <rect x="${360 - 95}" y="18" width="190" height="36" />
        <text class="path-node-lv" x="360" y="33" text-anchor="middle" fill="#fda4af">DANH SÁCH 0 · ???</text>
        <text class="path-node-name" x="360" y="46" text-anchor="middle" fill="#ffe4e6">Đôi Mắt Trên Cả Thần Vị</text>
      </g>`;

      // Shared DS1 & DS2 nodes
      for (const lv of [1, 2]) {
        const t = Data.SEQUENCE_BASE[lv];
        const unlocked = state.sequenceLevel >= lv;
        const current = state.sequenceLevel === lv;
        const sel = selectedPathNode.lv === lv && selectedPathNode.branch === 'base';
        nodes += `<g class="path-node ${unlocked ? 'unlocked' : ''} ${current ? 'current' : ''} ${sel ? 'selected' : ''}" data-pbranch="base" data-plv="${lv}">
          <rect x="${360 - nodeW / 2}" y="${rowY(lv) - nodeH / 2}" width="${nodeW}" height="${nodeH}" style="${unlocked ? `stroke:${branchObj.color}` : ''}" />
          <text class="path-node-lv" x="360" y="${rowY(lv) - 3}" text-anchor="middle">DS${lv}</text>
          <text class="path-node-name" x="360" y="${rowY(lv) + 10}" text-anchor="middle">${t.shortName}</text>
        </g>`;
      }

      // Branch DS3 -> DS9 nodes
      for (const bid of branchOrder) {
        const b = Data.PATHWAY_BRANCHES[bid];
        const isActiveBranch = activeBranchId === bid;
        for (let lv = 3; lv <= 9; lv++) {
          const t = b.tiers[lv];
          const unlocked = isActiveBranch && state.sequenceLevel >= lv;
          const current = isActiveBranch && state.sequenceLevel === lv;
          const isGod = lv === 9;
          const sel = selectedPathNode.branch === bid && selectedPathNode.lv === lv;
          nodes += `<g class="path-node ${unlocked ? 'unlocked' : ''} ${current ? 'current' : ''} ${isGod ? 'godhood' : ''} ${sel ? 'selected' : ''}" data-pbranch="${bid}" data-plv="${lv}">
            <rect x="${colX[bid] - nodeW / 2}" y="${rowY(lv) - nodeH / 2}" width="${nodeW}" height="${nodeH}" style="${unlocked ? `stroke:${b.color}` : ''}" />
            <text class="path-node-lv" x="${colX[bid]}" y="${rowY(lv) - 3}" text-anchor="middle" fill="${isGod ? '#fde68a' : (unlocked ? b.color : '#94a3b8')}">${isGod ? '👑 DS9 · THẦN VỊ' : `DS${lv}`}</text>
            <text class="path-node-name" x="${colX[bid]}" y="${rowY(lv) + 10}" text-anchor="middle">${t.shortName}</text>
          </g>`;
        }
      }

      wrap.innerHTML = `<svg class="pathway-svg" viewBox="0 0 ${W} ${H}">${edges}${nodes}</svg>`;
    } else {
      // World Overview: 4 Canonical Godhood Pathways side by side
      const W = 740;
      const H = 605;
      const xs = [100, 275, 465, 640];
      const nodeW = 148;
      const nodeH = 34;
      const rowY = lv => 555 - ((lv - 1) * 53);

      let edges = '';
      let nodes = '';

      const worldToPathway = { bloodmoon: 'smoke', guide: 'guide', sword: 'sword_immortal', titan: 'titan' };
      Data.WORLD_PATHWAYS.forEach((pw, idx) => {
        const cx = xs[idx];
        nodes += `<text class="path-col-title" x="${cx}" y="586" text-anchor="middle" fill="${pw.color}">${pw.name}</text>`;
        nodes += `<text class="path-col-sub" x="${cx}" y="599" text-anchor="middle">${pw.owner}</text>`;
        edges += `<path class="path-edge seq0" d="M${cx},${rowY(9) - nodeH / 2} C${cx},66 370,74 370,54" />`;
        const isMyPath = (state.pathwayId || 'smoke') === (worldToPathway[pw.id] || pw.id);

        for (let lv = 1; lv <= 9; lv++) {
          if (lv < 9) {
            const lit = isMyPath && state.sequenceLevel >= lv + 1;
            edges += `<line class="path-edge ${lit ? 'active' : ''}" style="${lit ? `stroke:${pw.color}` : ''}" x1="${cx}" y1="${rowY(lv) - nodeH / 2}" x2="${cx}" y2="${rowY(lv + 1) + nodeH / 2}" />`;
          }
          const label = pw.steps[lv - 1];
          const unlocked = isMyPath && state.sequenceLevel >= lv;
          const isGod = lv === 9;
          nodes += `<g class="path-node ${unlocked ? 'unlocked' : ''} ${isGod ? 'godhood' : ''}">
            <rect x="${cx - nodeW / 2}" y="${rowY(lv) - nodeH / 2}" width="${nodeW}" height="${nodeH}" style="${unlocked ? `stroke:${pw.color}` : ''}" />
            <text class="path-node-lv" x="${cx}" y="${rowY(lv) - 3}" text-anchor="middle" fill="${isGod ? '#fde68a' : pw.color}">${isGod ? '👑 DS9 · THẦN' : `DS${lv}`}</text>
            <text class="path-node-name" x="${cx}" y="${rowY(lv) + 10}" text-anchor="middle">${label}</text>
          </g>`;
        }
      });

      nodes += `<g class="path-node seq0">
        <rect x="${370 - 110}" y="18" width="220" height="36" />
        <text class="path-node-lv" x="370" y="33" text-anchor="middle" fill="#fda4af">DANH SÁCH 0 · ???</text>
        <text class="path-node-name" x="370" y="46" text-anchor="middle" fill="#ffe4e6">Đỉnh Cao Trên Mọi Thần Vị</text>
      </g>`;

      wrap.innerHTML = `<svg class="pathway-svg" viewBox="0 0 ${W} ${H}">${edges}${nodes}</svg>`;
    }

    // Bind node click events
    wrap.querySelectorAll('.path-node[data-pbranch]').forEach(el => {
      el.onclick = () => {
        selectedPathNode = { branch: el.dataset.pbranch, lv: Number(el.dataset.plv) };
        Audio.playClick();
        renderPathwayGraph();
      };
    });

    // Inspector box
    if (selectedPathNode.branch === 'seq0') {
      inspector.innerHTML = `
        <div><strong style="color:#fda4af">DANH SÁCH 0 · ??? (Trên Cả Thần Vị)</strong></div>
        <div class="muted" style="margin-top:4px">“Đừng nghĩ Danh Sách 9 là hết đường… Phía trên tầng mây của Thế Giới Chân Thật, vẫn có một đôi mắt lạnh lẽo đang quan sát tất cả.”</div>
      `;
      return;
    }

    const selBranchId = (selectedPathNode.branch === 'base' || !Data.PATHWAY_BRANCHES[selectedPathNode.branch])
      ? activeBranchId
      : selectedPathNode.branch;
    const selBranch = Data.PATHWAY_BRANCHES[selBranchId] || branchObj;
    const selLv = Math.max(1, Math.min(9, selectedPathNode.lv || Math.max(1, state.sequenceLevel)));
    const selTier = selBranch.tiers[selLv];
    const selCost = Data.SEQUENCE_COSTS[selLv];
    const isCurrentBranch = selBranchId === activeBranchId;
    const switchCostText = state.sequenceLevel >= 3 ? ' (Cải tạo nhánh: 1.500 KP)' : ' (Miễn phí trước DS3)';

    inspector.innerHTML = `
      <div class="row-flex">
        <div>
          <strong style="color:${selBranch.color}">${selTier.name}</strong> <span class="muted">(${selTier.cn})</span>
          <div class="muted" style="margin-top:3px">${selTier.desc}</div>
          <div class="item-sub" style="color:#fde68a;margin-top:4px">${selTier.skill}</div>
          <div class="item-sub" style="margin-top:4px">Mốc gốc: ${selCost.kpCost.toLocaleString('vi-VN')} KP · ${selCost.cigCost} Thuốc Lá${selCost.matCost ? ` · ${selCost.matCost} VL Quỷ Dị` : ''} · Hệ số KP +${Math.round(selCost.kpBonus * 100)}%</div>
        </div>
        ${!isCurrentBranch && selectedPathNode.branch !== 'base' ? `<button id="btnSelectBranch" class="primary-btn">Chọn ${selBranch.shortName}${switchCostText}</button>` : `<span class="buff-tag">${isCurrentBranch ? '✓ Nhánh hiện tại' : 'Chung DS1–2'}</span>`}
      </div>
    `;
    const sb = $('btnSelectBranch');
    if (sb) sb.onclick = () => {
      const res = Engine.chooseSequenceBranch(state, selBranchId);
      if (res.ok) Audio.playSystemChime();
      showToast(res.msg, res.ok ? selBranch.color : '#f87171');
      renderAll();
    };
  }

  function renderSequenceTab() {
    const pw = Engine.getPlayerPathway(state);
    const rar = Data.PATHWAY_RARITIES[pw.rarity] || Data.PATHWAY_RARITIES.common;
    const branch = Engine.getSequenceBranch(state);
    const cur = branch.tiers[state.sequenceLevel];
    const seqCost = Engine.getSequenceCost(state);
    const canUp = seqCost && state.kp >= seqCost.kpCost && state.cigarettes >= seqCost.cigCost && state.anomalyMat >= seqCost.matCost;
    const seqPips = Array.from({ length: 9 }, (_, i) =>
      `<span class="rank-pip ${i < state.sequenceLevel ? `filled ${state.sequenceLevel >= 7 ? 'mythic' : ''}` : ''}"></span>`
    ).join('');

    $('sequenceBox').innerHTML = `
      <div class="row-flex">
        <div>
          <strong>${pw.icon} Con Đường Siêu Phàm · <span style="color:${branch.color}">${branch.shortName}</span> <span class="rarity-badge ${pw.rarity}">${rar.label} · ${pw.weight}%</span> · ${cur.name}</strong>
          <div class="rank-pips">${seqPips}</div>
          <div class="item-sub" style="margin-top:4px;color:#cbd5e1">Nội tại: <strong>${escapeHtml(pw.bonusText)}</strong></div>
          <div class="item-sub" style="margin-top:3px">${cur.desc}</div>
          <div class="item-sub" style="color:#fde68a;margin-top:3px">${cur.skill}</div>
          ${seqCost ? `<div class="item-sub" style="color:#67e8f9;margin-top:4px">Đột phá tiếp: ${seqCost.tier.name} (${seqCost.kpCost.toLocaleString('vi-VN')} KP${seqCost.discounted ? ` · ${seqCost.discountLabel}!` : ''} + ${seqCost.cigCost} Thuốc Lá${seqCost.matCost ? ` + ${seqCost.matCost} VL Quỷ Dị` : ''})</div>` : `<div class="item-sub" style="color:#fbbf24;margin-top:4px">👑 Đã đăng lâm Thần Vị Danh Sách 9 — Viết lại Quy Tắc!</div>`}
        </div>
        <div style="display:flex;flex-direction:column;gap:6px;align-items:flex-end">
          ${seqCost ? `<button id="btnAdvanceSeq" class="primary-btn" ${canUp ? '' : 'disabled'}>Đột Phá DS${seqCost.nextLv}</button>` : ''}
          ${pw.id !== 'smoke' ? `<button id="btnSwitchChenYe" class="secondary-btn chenye-btn small-btn">🚬 Chơi Mới Theo Trần Dã</button>` : ''}
        </div>
      </div>
    `;
    const seqBtn = $('btnAdvanceSeq');
    if (seqBtn) seqBtn.onclick = () => {
      const res = Engine.unlockOrUpgradeSequence(state);
      if (res.ok) { Audio.playUpgradeDone(); Canvas.emitSmoke(30); }
      showToast(res.msg, res.ok ? '#fbbf24' : '#f87171');
      renderAll();
    };
    const swBtn = $('btnSwitchChenYe');
    if (swBtn) swBtn.onclick = () => {
      if (confirm('Bắt đầu lượt chơi mới theo chính tuyến Trần Dã (Yên Đồ → Huyết Nguyệt Chi Chủ)?')) {
        Engine.clearSave();
        state = Engine.createInitialState(selectedDiff, { mode: 'chendye', pathwayId: 'smoke' });
        state.started = true;
        selectedPathNode = { branch: 'bloodmoon', lv: 3 };
        Engine.checkEvents(state);
        renderAll();
        showToast('🚬 Chế độ Trần Dã: Yên Đồ → Huyết Nguyệt Chi Chủ!', '#ef4444');
      }
    };

    renderPathwayGraph();

    const sortedOddities = [...Data.ODDITIES].filter(odd => {
      const owned = state.oddities[odd.id] !== undefined;
      if (activeOddityFilter === 'owned') return owned;
      if (activeOddityFilter === 'forgeable') return odd.forgeable && !owned;
      return true;
    }).sort((a, b) => {
      const aOwned = state.oddities[a.id] !== undefined;
      const bOwned = state.oddities[b.id] !== undefined;
      if (aOwned && !bOwned) return -1;
      if (!aOwned && bOwned) return 1;
      const aRank = aOwned ? a.ranks[state.oddities[a.id]].rankVal : a.ranks[0].rankVal;
      const bRank = bOwned ? b.ranks[state.oddities[b.id]].rankVal : b.ranks[0].rankVal;
      return aRank - bRank;
    });

    $('odditiesGrid').innerHTML = sortedOddities.length ? sortedOddities.map(odd => {
      const rank = state.oddities[odd.id];
      const owned = rank !== undefined;
      const curRank = owned ? odd.ranks[rank] : null;
      const forgeCost = Engine.getOddityForgeCost(state, odd.id);
      const nextRank = forgeCost ? forgeCost.rank : null;
      const canForge = forgeCost && state.kp >= forgeCost.kp && state.anomalyMat >= forgeCost.mat;
      const isMythic = curRank && curRank.rankVal <= 100;
      const isTop1000 = curRank && !isMythic && curRank.rankVal <= 1000;
      const badgeCls = isMythic ? 'mythic' : (isTop1000 ? 'top1000' : '');
      const cardTierCls = isMythic ? 'tier-mythic' : (isTop1000 ? 'tier-top1000' : (owned ? 'owned' : ''));
      const pips = odd.ranks.map((_, i) =>
        `<span class="rank-pip ${owned && i <= rank ? `filled ${isMythic ? 'mythic' : ''}` : ''}"></span>`
      ).join('');

      const icoTierCls = owned ? (isMythic ? 'is-mythic' : (isTop1000 ? 'is-top1000' : 'is-owned')) : 'is-locked';

      return `<div class="item-card ${cardTierCls}">
        <div>
          <div class="oddity-card-head">
            <div class="oddity-ico-box ${icoTierCls}">${oddityIconHtml(odd.id)}</div>
            <div class="oddity-head-meta">
              <div class="item-title">${owned ? `<span class="oddity-rank-badge ${badgeCls}">${curRank.num}</span>${curRank.label}` : `<span class="oddity-rank-badge">${odd.ranks[0].num}</span>${odd.name}`}</div>
              <div class="rank-pips">${pips}</div>
            </div>
          </div>
          <div class="item-sub" style="margin-top:5px">${odd.effect}</div>
          ${owned ? `<div class="item-quote">${curRank.quote}</div>` : `<div class="item-sub" style="margin-top:3px">${odd.forgeable ? 'Có thể rèn bằng Hệ Thống.' : 'Mở khóa qua cốt truyện hoặc nâng cấp Xe/Vũ Khí.'}</div>`}
          ${nextRank ? `<div class="item-sub" style="color:#67e8f9;margin-top:4px">${owned ? 'Thăng hạng' : 'Rèn'}: ${nextRank.num} ${nextRank.label} (${forgeCost.kp.toLocaleString('vi-VN')} KP${forgeCost.discountPct ? ` -${forgeCost.discountPct}%` : ''} + ${forgeCost.mat} VL Quỷ Dị)</div>` : ''}
        </div>
        ${nextRank ? `<button class="primary-btn" data-odd="${odd.id}" ${canForge ? '' : 'disabled'}>${owned ? 'Thăng Hạng' : 'Rèn Kỳ Vật'}</button>` : ''}
      </div>`;
    }).join('') : `<div class="muted" style="padding:12px">Không có Kỳ Vật nào khớp bộ lọc này.</div>`;

    $('odditiesGrid').querySelectorAll('button[data-odd]').forEach(btn => {
      btn.onclick = () => {
        const res = Engine.forgeOrUpgradeOddity(state, btn.dataset.odd);
        if (res.ok) Audio.playUpgradeDone();
        showToast(res.msg, res.ok ? '#a78bfa' : '#f87171');
        renderAll();
      };
    });
  }

  function renderConvoyTab() {
    const cv = Engine.getPlayerConvoy(state);
    const banner = $('activeConvoyBanner');
    if (banner) {
      banner.style.borderLeftColor = cv.color || '#22d3ee';
      banner.innerHTML = `<div class="row-flex">
        <div>
          <strong style="color:${cv.color}">${cv.icon} ${escapeHtml(cv.name)}</strong> <span class="muted">(${escapeHtml(cv.cn)}) · Thủ lĩnh: ${escapeHtml(cv.leader)}</span>
          <div class="muted" style="margin-top:3px">“${escapeHtml(cv.doctrine)}”</div>
          <div class="item-sub" style="color:#fde68a;margin-top:4px">⚡ Phúc lợi đoàn xe: <strong>${escapeHtml(cv.bonusText)}</strong></div>
        </div>
        <span class="buff-tag" style="border-color:${cv.color};color:${cv.color}">${cv.weight}%</span>
      </div>`;
    }
    const mechBtn = $('btnMechanicJob');
    mechBtn.disabled = state.mechanicCooldownHours > 0 || state.stamina < 12;
    mechBtn.textContent = state.mechanicCooldownHours > 0 ? `Nghỉ ${state.mechanicCooldownHours}h` : 'Nhận Sửa Xe';
    const mechCard = mechBtn.closest('.mechanic-card');
    if (mechCard) {
      const subP = mechCard.querySelector('p.muted');
      if (subP) {
        subP.textContent = state.flags.mechanicCover
          ? 'Đang kích hoạt vỏ bọc Chuỗi Thợ Cơ Khí Giả: +50% Thuốc Lá, Lương Thực & Uy Tín!'
          : 'Sửa vặt xe đoàn (kích hoạt +50% thưởng sau sự kiện thẩm vấn của Chử Triệt ở ~185 km).';
      }
    }

    $('npcGrid').innerHTML = Data.CONVOY_NPCS.map(npc => {
      const aff = state.npcAffinity[npc.id] || 0;
      const pct = Math.max(0, Math.min(100, Math.round((aff + 100) / 2)));
      const color = aff >= 30 ? '#4ade80' : (aff < 0 ? '#f87171' : '#38bdf8');
      const perkActive = npc.perkTitle && aff >= 45;
      const perkHtml = npc.perkTitle
        ? `<div class="item-sub" style="margin-top:5px;color:${perkActive ? '#4ade80' : '#94a3b8'}">
            ${perkActive ? '✓' : '🔒'} <strong>${npc.perkTitle}</strong>: ${npc.perkDesc}${!perkActive ? ' <em>(+45)</em>' : ''}
          </div>`
        : `<div class="item-sub" style="margin-top:5px;color:#fca5a5">${npc.perkDesc}</div>`;
      return `<div class="item-card ${perkActive ? 'owned' : ''}">
        <div>
          <div class="item-title">${npc.avatar} ${npc.name}</div>
          <div class="item-sub">${npc.role}</div>
          <div class="item-sub" style="margin-top:4px">${npc.desc}</div>
          ${perkHtml}
        </div>
        <div class="aff-wrap">
          <div class="item-sub" style="display:flex;justify-content:space-between">
            <span>Thiện cảm</span><strong style="color:${color}" class="mono-num">${aff >= 0 ? '+' : ''}${aff}</strong>
          </div>
          <div class="aff-track"><div class="aff-fill" style="width:${pct}%;background:${color}"></div></div>
        </div>
      </div>`;
    }).join('');

    const repBonus = state.reputation >= 55;
    $('barterGrid').innerHTML = Data.BARTER_ITEMS.map(item => {
      let affordable = true;
      for (const k in item.cost) {
        if ((state[k] || 0) < item.cost[k]) affordable = false;
      }
      return `<div class="item-card">
        <div>
          <div class="item-title">${item.label}${repBonus ? ' <span class="buff-tag" style="font-size:9.5px">+20% Uy Tín</span>' : ''}</div>
          <div class="item-sub">${item.desc}</div>
        </div>
        <button class="secondary-btn" data-barter="${item.id}" ${affordable ? '' : 'disabled'}>Trao Đổi</button>
      </div>`;
    }).join('');

    $('barterGrid').querySelectorAll('button[data-barter]').forEach(btn => {
      btn.onclick = () => {
        const res = Engine.barter(state, btn.dataset.barter);
        if (res.ok) Audio.playClick();
        showToast(res.msg, res.ok ? '#4ade80' : '#f87171');
        renderAll();
      };
    });
  }

  function renderEventModal() {
    const modal = $('eventModal');
    const ev = state.activeEvent;
    if (!ev || state.gameOver) {
      modal.classList.add('hidden');
      return;
    }
    modal.classList.remove('hidden');

    const card = $('eventModalCard');
    if (card) card.className = `modal-card event-card cat-${ev.category}`;

    const badge = $('evBadge');
    const labels = {
      story: 'CỐT TRUYỆN CHÍNH',
      anomaly: 'QUỶ DỊ XUẤT HIỆN',
      scavenge: 'SƯU TẦM VẬT TƯ',
      convoy: 'ĐOÀN XE & NHÂN TÂM'
    };
    badge.textContent = labels[ev.category] || 'SỰ KIỆN';
    badge.className = `modal-badge ${ev.category}`;

    const pw = Engine.getPlayerPathway(state);
    const isCustomPw = pw.id !== 'smoke';
    const hasCustomName = state.playerName && state.playerName !== 'Trần Dã';
    const adapt = txt => (isCustomPw || hasCustomName) ? Engine.adaptTextForPathway(state, txt) : txt;
    $('evCn').textContent = (isCustomPw && ev.id === 'story_sequence_awakening') ? pw.cn : (ev.cn || '');
    $('evTitle').textContent = (isCustomPw && ev.id === 'story_sequence_awakening')
      ? `Dược Tề Siêu Phàm — ${pw.icon} ${pw.name}`
      : ((isCustomPw && ev.id === 'story_branch_choice') ? `Thôn Thần Tượng — Lĩnh Ngộ ${pw.name}` : adapt(ev.title));
    $('evText').innerHTML = formatRichText((isCustomPw && ev.id === 'story_sequence_awakening')
      ? `Lọ dược tề tỏa sáng đúng với thiên phú của bạn: ${pw.icon} ${pw.name} (${Data.PATHWAY_RARITIES[pw.rarity].label} · ${pw.weight}%). ${pw.desc}`
      : ((isCustomPw && ev.id === 'story_branch_choice')
        ? `Thôn Trưởng Đầu To kinh ngạc nhìn ánh sáng của ${pw.icon} ${pw.name}. Ông trao lại tinh hoa thần tượng giúp bạn thăng tiến trên con đường riêng của mình!`
        : adapt(ev.text)));

    const hintEl = $('evRuleHint');
    if (ev.ruleHint) {
      hintEl.classList.remove('hidden');
      const prefix = state.oddities.radio !== undefined ? '📻 [Radio #01257]: ' : '💡 Manh mối: ';
      let hintText = ev.ruleHint;
      if (isCustomPw && ev.id === 'story_sequence_awakening') {
        hintText = `Thức tỉnh ${pw.name} (${pw.steps[0]})! Nhớ chừa sẵn Thuốc Lá để kích hoạt kỹ năng.`;
      } else if (isCustomPw && ev.id === 'story_branch_choice') {
        hintText = `Thôn Trưởng Đầu To truyền lại tinh hoa giúp ${pw.name} mở lối đột phá DS3+!`;
      } else {
        hintText = adapt(hintText);
      }
      hintEl.innerHTML = formatRichText(prefix + hintText);
    } else {
      hintEl.classList.add('hidden');
    }

    const list = $('evChoices');
    list.innerHTML = '';
    ev.choices.forEach((choice, idx) => {
      const ok = Engine.meetsRequirement(state, choice);
      let labelText = choice.label;
      let subText = choice.sub || '';
      if (isCustomPw && ev.id === 'story_sequence_awakening' && idx === 0) {
        labelText = `Cắm thẳng vào cánh tay! Thức tỉnh DS1: ${pw.steps[0]}!`;
      } else if (isCustomPw && ev.id === 'story_branch_choice') {
        labelText = idx === 0
          ? `Hấp thu tinh hoa Thần Tượng cho ${pw.name}`
          : `Lĩnh ngộ góc nhìn thứ ${idx + 1} củng cố đạo tâm ${pw.name}`;
        subText = `Lĩnh ngộ ${pw.name} | +1.800 KP, +1 VL Quỷ Dị, +6 Thuốc Lá, +12 Tinh Thần`;
      } else {
        labelText = adapt(labelText);
        subText = adapt(subText);
      }
      const btn = document.createElement('button');
      btn.className = 'choice-btn';
      btn.disabled = !ok;
      const idxLabel = String(idx + 1).padStart(2, '0');
      btn.innerHTML = `<span class="choice-num mono-num">${idxLabel}</span>
        <div class="choice-body">
          <div class="choice-main">${escapeHtml(labelText)}</div>
          <div class="choice-sub">${escapeHtml(subText)}${!ok ? ' — (Chưa đủ điều kiện)' : ''}</div>
        </div>`;
      btn.onclick = () => {
        const res = Engine.applyEventChoice(state, idx);
        if (!res.ok) {
          showToast(res.msg, '#f87171');
          return;
        }
        if (res.category === 'anomaly') Audio.playCombatHit();
        else Audio.playSystemChime();

        $('outcomeText').innerHTML = formatRichText(res.result);
        $('outcomeModal').classList.remove('hidden');
        renderAll();
      };
      list.appendChild(btn);
    });
  }

  function renderEndingModal() {
    const modal = $('endingModal');
    if (!state.gameOver) {
      modal.classList.add('hidden');
      return;
    }
    modal.classList.remove('hidden');
    const map = {
      victory: {
        badge: 'ĐẠI KẾT CỤC · DANH SÁCH 9 THÀNH THẦN',
        title: 'Đăng Lâm Thần Vị — Đối Mặt Danh Sách 0!',
        desc: 'Từ một chiếc Xe Đạp Thồ Nhị Bát gỉ sét ở Ngoại Ô Giang Thành, vượt qua 4.500 km máu lửa và 18 tầng địa ngục, bạn đã bước lên Thần Vị Danh Sách 9 và viết lại Thiết Luật mới cho nhân gian!'
      },
      mist: {
        badge: 'TỬ VONG · THIẾT LUẬT SỐ 1',
        title: 'Bị Sương Mù Quỷ Dị Nuốt Chửng',
        desc: 'Bạn đã để đoàn xe khuất khỏi tầm mắt. Đèn hậu đỏ cuối cùng tắt lịm giữa màn sương đặc...'
      },
      hp: {
        badge: 'TỬ VONG',
        title: 'Gục Ngã Trên Quốc Lộ',
        desc: 'Thương tích và đói khát đã đánh gục bạn trước khi nhìn thấy ánh đèn cuối cùng.'
      },
      sanity: {
        badge: 'TỬ VONG · Ô NHIỄM',
        title: 'Lý Trí Tan Vỡ',
        desc: 'Huyết Nguyệt và tiếng thì thầm đã biến bạn thành một phần của bóng tối vĩnh hằng.'
      }
    };
    const info = map[state.gameOver] || map.hp;
    $('endBadge').textContent = info.badge;
    $('endTitle').textContent = info.title;
    $('endDesc').textContent = info.desc;

    const peakVeh = Data.VEHICLES[state.stats.peakVehicleTier] || Data.VEHICLES[0];
    const endPw = Engine.getPlayerPathway(state);
    const endCv = Engine.getPlayerConvoy(state);
    const endRar = Data.PATHWAY_RARITIES[endPw.rarity] || Data.PATHWAY_RARITIES.common;
    const endBranch = Engine.getSequenceBranch(state);
    const endTier = endBranch.tiers[state.sequenceLevel];
    let bestOddId = null;
    let bestOddLabel = 'Chưa có';
    let bestVal = Infinity;
    for (const odd of Data.ODDITIES) {
      const rIdx = state.oddities[odd.id];
      if (rIdx !== undefined && odd.ranks[rIdx] && odd.ranks[rIdx].rankVal < bestVal) {
        bestVal = odd.ranks[rIdx].rankVal;
        bestOddId = odd.id;
        bestOddLabel = `${odd.ranks[rIdx].num} ${odd.ranks[rIdx].label}`;
      }
    }
    const bestOddHtml = bestOddId
      ? `<span class="end-odd-wrap">${oddityIconHtml(bestOddId, 'oddity-svg-sm')}<span>${bestOddLabel}</span></span>`
      : bestOddLabel;
    $('endStats').innerHTML = `
      <div class="end-stat"><strong>${state.day}</strong>Ngày sống sót</div>
      <div class="end-stat"><strong>${Math.round(state.distanceKm)} km</strong>Quãng đường</div>
      <div class="end-stat"><strong>${state.totalKpEarned.toLocaleString('vi-VN')}</strong>Tổng KP kiếm được</div>
      <div class="end-stat"><strong>${peakVeh.name}</strong>${endCv.icon} ${endCv.name}</div>
      <div class="end-stat"><strong>${endPw.icon} ${endPw.name}</strong>${escapeHtml(state.playerName || 'Trần Dã')} · ${endRar.label} · DS${state.sequenceLevel} (${endTier.shortName})</div>
      <div class="end-stat"><strong>${bestOddHtml}</strong>Kỳ Vật hạng cao nhất</div>
    `;
  }

  function escapeHtml(str) {
    return String(str || '').replace(/[&<>"']/g, s => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[s]));
  }

  function formatRichText(str) {
    return escapeHtml(str)
      .replace(/\*\*([^*\n]+)\*\*/g, '<strong>$1</strong>')
      .replace(/\*([^*\n]+)\*/g, '<em>$1</em>');
  }

  function handleShortcut(e) {
    if (e.key === 'Escape') {
      if (!$('codexModal').classList.contains('hidden')) $('codexModal').classList.add('hidden');
      else if (!$('guideModal').classList.contains('hidden')) $('guideModal').classList.add('hidden');
      else if (!$('gameMenuModal').classList.contains('hidden')) closeGameMenu();
      return;
    }
    const tag = (e.target && e.target.tagName) || '';
    if (tag === 'INPUT' || tag === 'TEXTAREA') return;
    if (!$('outcomeModal').classList.contains('hidden')) {
      if (e.key === 'Enter' || e.code === 'Space') {
        e.preventDefault();
        $('btnOutcomeOk').click();
      }
      return;
    }
    if (!$('eventModal').classList.contains('hidden')) {
      if (/^[1-9]$/.test(e.key)) {
        const idx = Number(e.key) - 1;
        const btns = $('evChoices').querySelectorAll('.choice-btn');
        if (btns[idx] && !btns[idx].disabled) {
          e.preventDefault();
          btns[idx].click();
        }
      }
      return;
    }
    if (!state.started || state.gameOver) return;
    if (!$('introModal').classList.contains('hidden')) return;
    if (!$('codexModal').classList.contains('hidden')) return;
    if (!$('gameMenuModal').classList.contains('hidden')) return;

    const k = e.key.toLowerCase();
    if (e.code === 'Space') {
      e.preventDefault();
      state.paused = !state.paused;
      Audio.playClick();
      renderHeader();
    } else if (k === '1') document.querySelector('[data-mode="camp"]').click();
    else if (k === '2') document.querySelector('[data-mode="eco"]').click();
    else if (k === '3') document.querySelector('[data-mode="cruise"]').click();
    else if (k === '4') document.querySelector('[data-mode="boost"]').click();
    else if (k === 'e') !$('btnScavenge').disabled && $('btnScavenge').click();
    else if (k === 'c') !$('btnSmokeCalm').disabled && $('btnSmokeCalm').click();
    else if (k === 'v') !$('btnSmokeVeil').disabled && $('btnSmokeVeil').click();
    else if (k === 'x') !$('btnSmokeBlade').disabled && $('btnSmokeBlade').click();
    else if (k === 'g') $('btnSmokeDomain') && !$('btnSmokeDomain').disabled && $('btnSmokeDomain').click();
    else if (k === 'h') !$('btnUseMed').disabled && $('btnUseMed').click();
    else if (k === '[') {
      state.paused = false;
      state.speedMult = state.speedMult === 4 ? 2 : 1;
      Audio.playClick();
      renderHeader();
    } else if (k === ']') {
      state.paused = false;
      state.speedMult = state.speedMult === 1 ? 2 : 4;
      Audio.playClick();
      renderHeader();
    }
  }

  function bindEvents() {
    document.querySelectorAll('.diff-btn').forEach(btn => {
      btn.onclick = () => {
        selectedDiff = btn.dataset.diff;
        document.querySelectorAll('.diff-btn').forEach(b => b.classList.toggle('active', b === btn));
      };
    });

    $('btnRandomName').onclick = () => {
      const pool = Data.RANDOM_SURVIVOR_NAMES || ['Lâm Phong'];
      const picked = pool[Math.floor(Math.random() * pool.length)];
      if ($('playerNameInput')) $('playerNameInput').value = picked;
      Audio.playClick();
    };

    $('btnStartRandom').onclick = () => {
      Audio.playRadioStatic();
      const rawName = ($('playerNameInput') && $('playerNameInput').value) || '';
      state = Engine.createInitialState(selectedDiff, { mode: 'random', playerName: rawName });
      state.started = true;
      const pw = Engine.getPlayerPathway(state);
      const cv = Engine.getPlayerConvoy(state);
      const rar = Data.PATHWAY_RARITIES[pw.rarity] || Data.PATHWAY_RARITIES.common;
      selectedPathNode = { branch: pw.id === 'smoke' ? 'bloodmoon' : pw.id, lv: pw.id === 'smoke' ? 3 : 1 };
      $('introModal').classList.add('hidden');
      Engine.checkEvents(state);
      renderAll();
      showToast(`🎲 ${state.playerName} · ${pw.icon} ${pw.name} (${rar.label} · ${pw.weight}%) · ${cv.icon} ${cv.name}!`, pw.color);
    };

    $('btnStartChenYe').onclick = () => {
      Audio.playRadioStatic();
      state = Engine.createInitialState(selectedDiff, { mode: 'chendye', pathwayId: 'smoke' });
      state.started = true;
      selectedPathNode = { branch: 'bloodmoon', lv: 3 };
      $('introModal').classList.add('hidden');
      Engine.checkEvents(state);
      renderAll();
      showToast('🚬 Chế độ Trần Dã: Yên Đồ → Huyết Nguyệt Chi Chủ!', '#ef4444');
    };

    $('btnOpenCodex').onclick = openCodexModal;
    $('btnCodexTop').onclick = openCodexModal;
    $('btnIntroGuide').onclick = () => { $('guideModal').classList.remove('hidden'); Audio.playClick(); };
    $('btnCloseGuideTop').onclick = () => $('guideModal').classList.add('hidden');
    $('btnMobileMenu').onclick = openGameMenu;
    $('btnCloseGameMenu').onclick = closeGameMenu;
    $('gameMenuModal').onclick = e => {
      if (e.target === $('gameMenuModal')) closeGameMenu();
    };
    $('gmMute').onclick = () => { Audio.toggleMute(); renderHeader(); openGameMenu(); };
    $('gmSave').onclick = () => {
      const ok = Engine.saveState(state);
      showToast(ok ? 'Đã lưu tiến trình!' : 'Không thể lưu.', ok ? '#4ade80' : '#f87171');
      closeGameMenu();
    };
    $('gmCodex').onclick = () => { closeGameMenu(); openCodexModal(); };
    $('gmGuide').onclick = () => { closeGameMenu(); $('guideModal').classList.remove('hidden'); Audio.playClick(); };
    $('gmChenYe').onclick = () => {
      if (confirm('Bắt đầu lượt chơi mới theo chính tuyến Trần Dã (Yên Đồ → Huyết Nguyệt Chi Chủ)?')) {
        Engine.clearSave();
        state = Engine.createInitialState(selectedDiff, { mode: 'chendye', pathwayId: 'smoke' });
        state.started = true;
        selectedPathNode = { branch: 'bloodmoon', lv: 3 };
        closeGameMenu();
        Engine.checkEvents(state);
        renderAll();
        showToast('🚬 Chế độ Trần Dã: Yên Đồ → Huyết Nguyệt Chi Chủ!', '#ef4444');
      }
    };
    $('gmMainMenu').onclick = () => {
      if (state.started && !state.gameOver) Engine.saveState(state);
      state.paused = true;
      closeGameMenu();
      refreshContinueSaveButton();
      renderHeader();
      $('introModal').classList.remove('hidden');
    };
    $('btnCloseCodex').onclick = () => $('codexModal').classList.add('hidden');
    $('codexModal').onclick = e => {
      if (e.target === $('codexModal')) $('codexModal').classList.add('hidden');
    };
    $('codexSearch').oninput = e => {
      codexSearchQuery = e.target.value || '';
      renderCodexModal();
    };
    document.querySelectorAll('[data-codex-rarity]').forEach(btn => {
      btn.onclick = () => {
        codexRarityFilter = btn.dataset.codexRarity;
        document.querySelectorAll('[data-codex-rarity]').forEach(b => b.classList.toggle('active', b === btn));
        renderCodexModal();
      };
    });

    refreshContinueSaveButton();

    $('btnOutcomeOk').onclick = () => {
      $('outcomeModal').classList.add('hidden');
      if (!state.gameOver && !state.activeEvent) state.paused = false;
      renderAll();
    };

    $('btnPause').onclick = () => { state.paused = true; Audio.playClick(); renderHeader(); };
    $('btnSpeed1').onclick = () => { state.paused = false; state.speedMult = 1; Audio.playClick(); renderHeader(); };
    $('btnSpeed2').onclick = () => { state.paused = false; state.speedMult = 2; Audio.playClick(); renderHeader(); };
    $('btnSpeed4').onclick = () => { state.paused = false; state.speedMult = 4; Audio.playClick(); renderHeader(); };
    $('btnMute').onclick = () => { Audio.toggleMute(); renderHeader(); };
    $('btnSave').onclick = () => {
      const ok = Engine.saveState(state);
      showToast(ok ? 'Đã lưu tiến trình!' : 'Không thể lưu.', ok ? '#4ade80' : '#f87171');
    };
    $('btnGuide').onclick = () => $('guideModal').classList.remove('hidden');
    $('btnCloseGuide').onclick = () => $('guideModal').classList.add('hidden');
    $('guideModal').onclick = e => {
      if (e.target === $('guideModal')) $('guideModal').classList.add('hidden');
    };
    $('btnNew').onclick = () => {
      if (confirm('Bắt đầu lại hành trình mới từ Ngày 1?')) {
        Engine.clearSave();
        refreshContinueSaveButton();
        $('introModal').classList.remove('hidden');
      }
    };
    $('btnRestartEnding').onclick = () => {
      Engine.clearSave();
      refreshContinueSaveButton();
      $('endingModal').classList.add('hidden');
      $('introModal').classList.remove('hidden');
    };

    document.querySelectorAll('.mode-btn').forEach(btn => {
      btn.onclick = () => {
        state.driveMode = btn.dataset.mode;
        Audio.playClick();
        renderControls();
        renderHeader();
      };
    });

    $('btnScavenge').onclick = () => {
      const res = Engine.triggerScavenge(state);
      if (!res.ok) showToast(res.msg, '#f87171');
      else if (res.event.category === 'anomaly') Audio.playAnomalyAlert();
      else Audio.playClick();
      renderAll();
    };

    $('btnSmokeCalm').onclick = () => {
      const res = Engine.useSmokeSkill(state, 'smoke_calm');
      if (res.ok) { Audio.playSmokePuff(); Canvas.emitSmoke(12); }
      showToast(res.msg, res.ok ? '#cbd5e1' : '#f87171');
      renderAll();
    };
    $('btnSmokeVeil').onclick = () => {
      const res = Engine.useSmokeSkill(state, 'smoke_veil');
      if (res.ok) { Audio.playSmokePuff(); Canvas.emitSmoke(26); }
      showToast(res.msg, res.ok ? '#67e8f9' : '#f87171');
      renderAll();
    };
    $('btnSmokeBlade').onclick = () => {
      const res = Engine.useSmokeSkill(state, 'smoke_blade');
      if (res.ok) { Audio.playCombatHit(); Canvas.emitSmoke(24); }
      showToast(res.msg, res.ok ? '#a78bfa' : '#f87171');
      renderAll();
    };
    $('btnSmokeDomain').onclick = () => {
      const res = Engine.useSmokeSkill(state, 'smoke_domain');
      if (res.ok) { Audio.playUpgradeDone(); Canvas.emitSmoke(42); }
      showToast(res.msg, res.ok ? '#fbbf24' : '#f87171');
      renderAll();
    };
    $('btnUseMed').onclick = () => {
      const res = Engine.useMedkit(state);
      if (res.ok) Audio.playClick();
      showToast(res.msg, res.ok ? '#4ade80' : '#f87171');
      renderAll();
    };
    $('btnQuickLoan').onclick = () => {
      const res = Engine.borrowLoan(state);
      if (res.ok) Audio.playSystemChime();
      showToast(res.msg, res.ok ? '#22d3ee' : '#f87171');
      renderAll();
    };

    $('btnMechanicJob').onclick = () => {
      const res = Engine.doMechanicRepair(state);
      if (res.ok) Audio.playSystemChime();
      showToast(res.msg, res.ok ? '#4ade80' : '#f87171');
      renderAll();
    };

    document.querySelectorAll('.tab-btn').forEach(btn => {
      btn.onclick = () => {
        setMobileView(btn.dataset.tab, false);
        Audio.playClick();
      };
    });

    document.querySelectorAll('[data-mobile-view]').forEach(btn => {
      btn.onclick = () => {
        setMobileView(btn.dataset.mobileView, true);
        Audio.playClick();
      };
    });

    $('mobileVitalsStrip').onclick = () => {
      setMobileView('vitals', true);
      Audio.playClick();
    };

    document.querySelectorAll('[data-log-filter]').forEach(btn => {
      btn.onclick = () => {
        activeLogFilter = btn.dataset.logFilter;
        document.querySelectorAll('[data-log-filter]').forEach(b => b.classList.toggle('active', b === btn));
        renderJourneyTab();
      };
    });

    document.querySelectorAll('[data-odd-filter]').forEach(btn => {
      btn.onclick = () => {
        activeOddityFilter = btn.dataset.oddFilter;
        document.querySelectorAll('[data-odd-filter]').forEach(b => b.classList.toggle('active', b === btn));
        renderSequenceTab();
      };
    });

    document.querySelectorAll('[data-path-view]').forEach(btn => {
      btn.onclick = () => {
        activePathView = btn.dataset.pathView;
        document.querySelectorAll('[data-path-view]').forEach(b => b.classList.toggle('active', b === btn));
        renderPathwayGraph();
      };
    });

    window.addEventListener('keydown', handleShortcut);
    document.addEventListener('visibilitychange', () => {
      if (document.hidden && state.started && !state.gameOver) Engine.saveState(state);
    });
    window.addEventListener('pagehide', () => {
      if (state.started && !state.gameOver) Engine.saveState(state);
    });
  }

  function loop(now) {
    const dt = (now - lastFrameTime) / 1000;
    lastFrameTime = now;

    if (state.started && !state.paused && !state.activeEvent && !state.gameOver) {
      const sim = Engine.stepSimulation(state, dt);
      if (sim.ticked) {
        if (sim.lastTick && sim.lastTick.upgraded) {
          Audio.playUpgradeDone();
          showToast(`Hoàn tất: ${sim.lastTick.upgraded.name}!`, '#4ade80');
        }
        if (sim.lastTick && sim.lastTick.triggered) {
          if (sim.lastTick.triggered.category === 'anomaly') Audio.playAnomalyAlert();
          else Audio.playRadioStatic();
        }
        if (state.convoyGap >= 70 && state.hour % 2 === 0) Audio.playWarningBeep();
        if (sim.lastTick && sim.lastTick.newDay) Engine.saveState(state);
        renderAll();
      }
    }

    Canvas.render(state, dt);
    requestAnimationFrame(loop);
  }

  function setMobileView(view, shouldScroll) {
    activeMobileView = view || 'journey';
    if (document.body) document.body.dataset.mobileView = activeMobileView;

    if (activeMobileView !== 'vitals') {
      activeTab = activeMobileView;
      document.querySelectorAll('.tab-btn').forEach(b => b.classList.toggle('active', b.dataset.tab === activeMobileView));
      document.querySelectorAll('.tab-pane').forEach(p => p.classList.toggle('active', p.id === `tab-${activeMobileView}`));
      flushActiveTab();
    }
    document.querySelectorAll('[data-mobile-view]').forEach(b => {
      b.classList.toggle('active', b.dataset.mobileView === activeMobileView);
    });

    if (shouldScroll && window.innerWidth <= 820) {
      const targetEl = activeMobileView === 'vitals' ? $('leftCol') : $('rightCol');
      if (targetEl && typeof targetEl.scrollIntoView === 'function') {
        targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  }

  function boot() {
    Canvas.init($('highwayCanvas'));
    bindEvents();
    setMobileView(activeMobileView, false);
    renderAll();
    requestAnimationFrame(loop);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})(typeof window !== 'undefined' ? window : globalThis);
