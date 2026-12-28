(function (root) {
  'use strict';

  let Data = null;
  if (typeof module !== 'undefined' && module.exports) {
    Data = require('./data.js');
  } else if (root.SHGame && root.SHGame.Data) {
    Data = root.SHGame.Data;
  }

  const SAVE_KEY = 'sh_sim_save_v1';

  function clamp(v, min, max) {
    if (Number.isNaN(v) || !Number.isFinite(v)) return min;
    return Math.max(min, Math.min(max, v));
  }

  function getZone(km) {
    const k = clamp(km, 0, Data.GOAL_KM);
    for (let i = Data.ZONES.length - 1; i >= 0; i--) {
      if (k >= Data.ZONES[i].startKm) return Data.ZONES[i];
    }
    return Data.ZONES[0];
  }

  function getPowerCap(state) {
    const base = 100;
    const solarLv = state.modules.solar || 0;
    return base + solarLv * 45 + state.vehicleTier * 20;
  }

  function getResourceCap(state) {
    const veh = Data.VEHICLES[state.vehicleTier] || Data.VEHICLES[0];
    return veh.cargo;
  }

  function rollRandomPathway(rng) {
    const rand = typeof rng === 'function' ? rng() : Math.random();
    const list = Data.ALL_PATHWAYS || [];
    if (!list.length) return Data.getPathwayById('smoke');
    const total = list.reduce((sum, p) => sum + (p.weight || 0), 0);
    let target = Math.max(0, Math.min(0.999999999, rand)) * total;
    for (const pw of list) {
      target -= (pw.weight || 0);
      if (target <= 0) return pw;
    }
    return list[list.length - 1];
  }

  function getPlayerPathway(state) {
    const id = (state && state.pathwayId) ? state.pathwayId : 'smoke';
    return Data.getPathwayById(id);
  }

  function getSequenceBranch(state) {
    const pw = getPlayerPathway(state);
    if (!pw || pw.id === 'smoke') {
      const id = state && state.sequenceBranch && Data.PATHWAY_BRANCHES[state.sequenceBranch]
        ? state.sequenceBranch
        : 'bloodmoon';
      return Data.PATHWAY_BRANCHES[id];
    }
    return {
      id: pw.id,
      name: `${pw.icon} ${pw.name}`,
      shortName: pw.name,
      cn: pw.cn,
      color: pw.color,
      tagline: pw.desc,
      domainSkill: `Thần Vực: ${pw.skills.domain.name}`,
      tiers: Data.buildPathwayTiers(pw),
      isCustomPathway: true
    };
  }

  function rollRandomConvoy(rng) {
    const rand = typeof rng === 'function' ? rng() : Math.random();
    const list = Data.ALL_CONVOYS || [];
    if (!list.length) return { id: 'fair', name: 'Đoàn Xe Công Bằng', cn: '公平车队', icon: '⚖️', color: '#22d3ee', weight: 100, leader: 'Chử Triệt', doctrine: '', bonusText: '', bonuses: {}, startDelta: {} };
    const total = list.reduce((sum, c) => sum + (c.weight || 0), 0);
    let target = Math.max(0, Math.min(0.999999999, rand)) * total;
    for (const cv of list) {
      target -= (cv.weight || 0);
      if (target <= 0) return cv;
    }
    return list[list.length - 1];
  }

  function getPlayerConvoy(state) {
    const id = (state && state.convoyId) ? state.convoyId : 'fair';
    return Data.getConvoyById ? Data.getConvoyById(id) : { id: 'fair', name: 'Đoàn Xe Công Bằng', cn: '公平车队', icon: '⚖️', color: '#22d3ee', weight: 16, leader: 'Chử Triệt', doctrine: '', bonusText: '', bonuses: {}, startDelta: {} };
  }

  function getSequenceTiers(state) {
    return getSequenceBranch(state).tiers;
  }

  function getModuleCost(state, moduleId) {
    const mod = Data.MODULES.find(m => m.id === moduleId);
    if (!mod) return null;
    const curLv = state.modules[moduleId] || 0;
    if (curLv >= mod.levels.length - 1) return null;
    const next = mod.levels[curLv + 1];
    const toolkitDiscount = (state.modules.toolkit || 0) * 0.08;
    const pwDiscount = (getPlayerPathway(state).bonuses || {}).upgradeDiscount || 0;
    const cvDiscount = (getPlayerConvoy(state).bonuses || {}).upgradeDiscount || 0;
    const oddDiscount = state.oddities && state.oddities.vending_coin !== undefined ? 0.15 : 0;
    const totalMult = Math.max(0.35, 1 - toolkitDiscount - pwDiscount - cvDiscount - oddDiscount);
    const kp = Math.max(40, Math.round(next.kp * totalMult));
    return {
      moduleId,
      name: next.name,
      nextLevel: curLv + 1,
      kp,
      baseKp: next.kp,
      parts: next.parts || 0,
      hours: next.hours,
      effect: next.effect
    };
  }

  function getVehicleUpgradeCost(state, useParts) {
    const nextTier = state.vehicleTier + 1;
    if (nextTier >= Data.VEHICLES.length) return null;
    const veh = Data.VEHICLES[nextTier];
    const toolkitDiscount = (state.modules.toolkit || 0) * 0.08;
    const pwDiscount = (getPlayerPathway(state).bonuses || {}).upgradeDiscount || 0;
    const cvDiscount = (getPlayerConvoy(state).bonuses || {}).upgradeDiscount || 0;
    const oddDiscount = state.oddities && state.oddities.vending_coin !== undefined ? 0.15 : 0;
    const maxParts = veh.maxPartsDiscount || 0;
    const partsUsed = useParts ? Math.min(maxParts, Math.floor(state.parts)) : 0;
    const partDiscount = maxParts > 0 ? (partsUsed / maxParts) * 0.35 : 0;
    const totalMult = Math.max(0.35, 1 - partDiscount - toolkitDiscount - pwDiscount - cvDiscount - oddDiscount);
    const kp = Math.max(100, Math.round(veh.kpCost * totalMult));
    return {
      tier: nextTier,
      name: veh.name,
      baseKp: veh.kpCost,
      kp,
      partsUsed,
      maxParts,
      hours: veh.hours,
      partDiscountPct: Math.round(partDiscount * 100),
      toolkitDiscountPct: Math.round((toolkitDiscount + pwDiscount + cvDiscount + oddDiscount) * 100)
    };
  }

  function getOddityForgeCost(state, oddityId) {
    const def = Data.ODDITIES.find(o => o.id === oddityId);
    if (!def) return null;
    const curRank = state.oddities[oddityId];
    const targetRank = curRank === undefined ? (def.forgeable ? 0 : -1) : (curRank + 1);
    if (targetRank < 0 || targetRank >= def.ranks.length) return null;
    const r = def.ranks[targetRank];
    const pwDiscount = (getPlayerPathway(state).bonuses || {}).forgeDiscount || 0;
    const cvDiscount = (getPlayerConvoy(state).bonuses || {}).forgeDiscount || 0;
    const totalDisc = Math.min(0.5, pwDiscount + cvDiscount);
    const kp = r.kp > 0 ? Math.max(50, Math.round(r.kp * (1 - totalDisc))) : 0;
    return {
      rankIdx: targetRank,
      rank: r,
      kp,
      baseKp: r.kp,
      mat: r.mat,
      discountPct: Math.round(totalDisc * 100),
      isForge: curRank === undefined
    };
  }

  function getSequenceCost(state) {
    const tiers = getSequenceTiers(state);
    const nextLv = state.sequenceLevel + 1;
    if (nextLv >= tiers.length || nextLv >= Data.SEQUENCE_COSTS.length) return null;
    const tier = tiers[nextLv];
    const base = Data.SEQUENCE_COSTS[nextLv];
    let kpCost = base.kpCost;
    let discountLabel = '';
    if (nextLv >= 5 && nextLv <= 6 && state.oddities.obsession !== undefined) {
      kpCost = Math.round(kpCost * 0.65);
      discountLabel = 'Giảm 35% nhờ Chấp Niệm 0213';
    } else if (nextLv >= 7 && state.oddities.godshard !== undefined) {
      kpCost = Math.round(kpCost * 0.65);
      discountLabel = 'Giảm 35% nhờ Mảnh Thần Cách #00002';
    }
    return {
      nextLv,
      tier,
      kpCost,
      cigCost: base.cigCost,
      matCost: base.matCost || 0,
      discounted: !!discountLabel,
      discountLabel
    };
  }

  function getActiveAllyPerks(state) {
    const out = [];
    for (const npc of Data.CONVOY_NPCS) {
      if (npc.perkTitle && (state.npcAffinity[npc.id] || 0) >= 45) out.push(npc.id);
    }
    return out;
  }

  function hasAllyPerk(state, npcId) {
    return (state.npcAffinity && (state.npcAffinity[npcId] || 0) >= 45);
  }

  function getKpMultiplier(state) {
    let mult = 1.0;
    const seqBase = Data.SEQUENCE_COSTS[state.sequenceLevel];
    if (seqBase) mult += seqBase.kpBonus || 0;
    for (const odd of Data.ODDITIES) {
      const rank = state.oddities[odd.id];
      if (rank !== undefined && rank >= 0 && odd.ranks[rank]) {
        mult += odd.ranks[rank].kpBonus || 0;
      }
    }
    if (state.oddities && state.oddities.silent_vanish !== undefined && state.isNight) mult += 0.18;
    if (state.flags && state.flags.tributeZengwu) mult += 0.15;
    if (hasAllyPerk(state, 'nana')) mult += 0.15;
    if (hasAllyPerk(state, 'pinkgirl')) mult += 0.1;
    if (state.difficulty === 'bloodmoon') mult += 0.15;

    const pw = getPlayerPathway(state);
    const b = pw.bonuses || {};
    const scale = state.sequenceLevel >= 5 ? 1.25 : (state.sequenceLevel >= 1 ? 1.0 : 0.5);
    if (b.kpBonus) mult += b.kpBonus * scale;
    if (b.odditySynergy) mult += b.odditySynergy * Object.keys(state.oddities || {}).length;
    const cvBonus = getPlayerConvoy(state).bonuses || {};
    if (cvBonus.kpBonus) mult += cvBonus.kpBonus;
    return mult;
  }

  function sanitizePlayerName(raw, playMode) {
    if (playMode !== 'random') return 'Trần Dã';
    const cleaned = String(raw || '').replace(/\s+/g, ' ').trim().slice(0, 24);
    if (cleaned) return cleaned;
    const pool = Data.RANDOM_SURVIVOR_NAMES || ['Lữ Khách'];
    return pool[Math.floor(Math.random() * pool.length)] || 'Lữ Khách';
  }

  function createInitialState(difficulty, options) {
    const diff = difficulty === 'bloodmoon' ? 'bloodmoon' : 'normal';
    const opts = options && typeof options === 'object' ? options : {};
    const playMode = opts.mode === 'random' ? 'random' : 'chendye';
    let pathway = null;
    if (opts.pathwayId) {
      pathway = Data.getPathwayById(opts.pathwayId);
    } else if (playMode === 'random') {
      pathway = rollRandomPathway(opts.rng);
    } else {
      pathway = Data.getPathwayById('smoke');
    }
    let convoy = null;
    if (opts.convoyId) {
      convoy = Data.getConvoyById(opts.convoyId);
    } else if (playMode === 'random') {
      convoy = rollRandomConvoy(opts.convoyRng);
    } else {
      convoy = Data.getConvoyById('fair');
    }
    const npcAffinity = {};
    for (const npc of Data.CONVOY_NPCS) {
      npcAffinity[npc.id] = npc.initialAffinity;
    }

    const state = {
      version: 5,
      difficulty: diff,
      playMode,
      playerName: sanitizePlayerName(opts.playerName, playMode),
      pathwayId: pathway.id,
      convoyId: convoy.id,
      started: false,
      paused: true,
      speedMult: 1,
      day: 1,
      hour: 10,
      hourProgress: 0,
      distanceKm: 0,
      convoyGap: 0,
      driveMode: 'cruise',
      weather: 'overcast',
      isNight: false,

      hp: 100,
      sanity: 100,
      stamina: 100,

      food: diff === 'bloodmoon' ? 14 : 20,
      water: diff === 'bloodmoon' ? 14 : 18,
      power: 20,
      cigarettes: diff === 'bloodmoon' ? 6 : 9,
      parts: 2,
      bolts: 10,
      meds: 2,
      anomalyMat: 0,
      kp: 0,
      totalKpEarned: 0,

      reputation: 25,
      ruthlessness: 30,

      vehicleTier: 0,
      modules: {
        blanket: 0,
        canopy: 0,
        solar: 0,
        ecofarm: 0,
        weapon: 0,
        toolkit: 0
      },
      sequenceLevel: 0,
      sequenceBranch: 'bloodmoon', // bloodmoon (canonical) | mist | ash
      oddities: {},

      loan: {
        available: true,
        borrowed: false,
        amount: 300,
        dueDay: 31,
        paid: false,
        defaulted: false,
        secondLoanTaken: false
      },

      activeUpgrade: null,
      smokeVeilHours: 0,
      godDomainCooldown: 0,
      mechanicCooldownHours: 0,
      scavengeCooldownHours: 0,
      storyCooldownHours: 0,
      randomEventCooldown: 6,
      realEventLockSec: 0,
      lastRandomEventId: null,
      mistSavedOnce: false,
      wuchangSavedOnce: false,

      flags: {
        mechanicCover: false
      },
      npcAffinity,
      triggeredStories: [],
      activeEvent: null,
      log: [],
      radioLine: Data.RADIO_LINES[0],

      stats: {
        peakVehicleTier: 0,
        anomaliesHandled: 0,
        odditiesOwned: 0,
        scavengesDone: 0,
        banditsDefeated: 0,
        daysSurvived: 1
      },
      gameOver: null
    };

    const sd = convoy.startDelta || {};
    for (const k in sd) {
      if (k === 'reputation' || k === 'ruthlessness') state[k] = clamp(state[k] + sd[k], 0, 100);
      else {
        state[k] = Math.max(0, (state[k] || 0) + sd[k]);
        if (k === 'kp' && sd[k] > 0) state.totalKpEarned += sd[k];
      }
    }

    addLog(state, 'system', `Ngày 1 (10:00): ${state.playerName} khởi hành từ Ngoại Ô Giang Thành trên chiếc Xe Đạp Thồ Nhị Bát (二八大杠).`);
    const rar = Data.PATHWAY_RARITIES[pathway.rarity] || Data.PATHWAY_RARITIES.common;
    if (playMode === 'random') {
      addLog(state, 'system', `【THỨC TỈNH THIÊN PHÚ NGẪU NHIÊN】 ${pathway.icon} ${pathway.name} (${rar.label} · ${pathway.weight}%). ${pathway.bonusText}`);
      addLog(state, 'system', `【ĐOÀN XE XUẤT PHÁT】 ${convoy.icon} ${convoy.name} (${convoy.cn}) — ${convoy.bonusText}`);
    } else {
      addLog(state, 'system', `【CHẾ ĐỘ TRẦN DÃ】 Định mệnh khóa chặt: ${pathway.icon} ${pathway.name} → Huyết Nguyệt Chi Chủ! · ${convoy.icon} ${convoy.name}`);
    }
    addLog(state, 'radio', '“Thượng Hỗ đã trở thành vùng cấm! Thiết luật số 1: ĐỪNG TỤT LẠI!”');
    return state;
  }

  function migrateState(parsed) {
    if (!parsed || typeof parsed !== 'object') return null;
    const base = createInitialState(parsed.difficulty || 'normal', { mode: 'chendye', pathwayId: 'smoke' });
    const merged = Object.assign({}, base, parsed);
    merged.modules = Object.assign({}, base.modules, parsed.modules || {});
    merged.loan = Object.assign({}, base.loan, parsed.loan || {});
    merged.flags = Object.assign({}, base.flags, parsed.flags || {});
    merged.stats = Object.assign({}, base.stats, parsed.stats || {});
    merged.npcAffinity = Object.assign({}, base.npcAffinity, parsed.npcAffinity || {});
    merged.oddities = Object.assign({}, parsed.oddities || {});
    merged.triggeredStories = Array.isArray(parsed.triggeredStories) ? parsed.triggeredStories : [];
    merged.log = Array.isArray(parsed.log) ? parsed.log : base.log;
    merged.sequenceBranch = (parsed.sequenceBranch && Data.PATHWAY_BRANCHES[parsed.sequenceBranch])
      ? parsed.sequenceBranch
      : 'bloodmoon';
    merged.pathwayId = (parsed.pathwayId && Data.ALL_PATHWAYS.some(p => p.id === parsed.pathwayId))
      ? parsed.pathwayId
      : 'smoke';
    merged.convoyId = (parsed.convoyId && Data.ALL_CONVOYS.some(c => c.id === parsed.convoyId))
      ? parsed.convoyId
      : 'fair';
    merged.playMode = parsed.playMode === 'random' ? 'random' : 'chendye';
    merged.playerName = (typeof parsed.playerName === 'string' && parsed.playerName.trim())
      ? parsed.playerName.replace(/\s+/g, ' ').trim().slice(0, 24)
      : 'Trần Dã';
    merged.godDomainCooldown = typeof parsed.godDomainCooldown === 'number' ? parsed.godDomainCooldown : 0;
    merged.storyCooldownHours = typeof parsed.storyCooldownHours === 'number' ? parsed.storyCooldownHours : 0;
    merged.realEventLockSec = 0;
    merged.lastRandomEventId = typeof parsed.lastRandomEventId === 'string' ? parsed.lastRandomEventId : null;
    merged.version = 5;
    return merged;
  }

  function addLog(state, type, text) {
    const tag = `[N${state.day} ${String(state.hour).padStart(2, '0')}:00]`;
    state.log.unshift({ type: type || 'info', text: `${tag} ${text}` });
    if (state.log.length > 60) state.log.length = 60;
  }

  function isNightHour(hour) {
    return hour >= 20 || hour < 5;
  }

  function getCalendarDate(day) {
    const baseUtc = Date.UTC(2030, 9, 13); // 13/10/2030 — Chapter 1 start date
    const d = new Date(baseUtc + Math.max(0, Math.floor((day || 1) - 1)) * 86400000);
    const dd = String(d.getUTCDate()).padStart(2, '0');
    const mm = String(d.getUTCMonth() + 1).padStart(2, '0');
    const yyyy = d.getUTCFullYear();
    return { full: `${dd}/${mm}/${yyyy}`, short: `${dd}/${mm}` };
  }

  function isCalmNightTurbo(state) {
    if (!state) return false;
    const convoyCamped = state.hour >= 21 || state.hour < 5;
    return convoyCamped && state.weather !== 'bloodmoon' && state.convoyGap < 45;
  }

  function getConvoySpeed(state) {
    if (state.hour >= 21 || state.hour < 5) return 0;
    const zone = getZone(state.distanceKm);
    let pace = zone.convoyPace;
    if (state.difficulty === 'bloodmoon') pace *= 1.08;
    const cvSpd = (getPlayerConvoy(state).bonuses || {}).convoySpeedBonus || 0;
    if (cvSpd) pace *= (1 + cvSpd);
    if (state.weather === 'sandstorm') pace *= 0.85;
    if (state.weather === 'mist') pace *= 0.92;
    return Math.round(pace * 10) / 10;
  }

  function getPlayerSpeed(state) {
    if (state.driveMode === 'camp') return 0;
    const veh = Data.VEHICLES[state.vehicleTier] || Data.VEHICLES[0];
    let mult = 1.0;
    if (state.driveMode === 'eco') mult = 0.78;
    if (state.driveMode === 'boost') mult = 1.38;

    let speed = veh.speed * mult;
    const pwSpeedBonus = (getPlayerPathway(state).bonuses || {}).speedBonus || 0;
    const cvSpeedBonus = (getPlayerConvoy(state).bonuses || {}).speedBonus || 0;
    const whaleSpeedBonus = state.oddities && state.oddities.empty_whale_scale !== undefined ? 0.1 : 0;
    const buddhaSpeedBonus = state.oddities && state.oddities.ghost_buddha_relic !== undefined ? 0.12 : 0;
    if (pwSpeedBonus || cvSpeedBonus || whaleSpeedBonus || buddhaSpeedBonus) speed *= (1 + pwSpeedBonus + cvSpeedBonus + whaleSpeedBonus + buddhaSpeedBonus);
    if (state.sequenceLevel >= 9) speed *= 1.18;
    else if (state.sequenceLevel >= 7) speed *= 1.08;

    if (veh.powerCost > 0 && state.power <= 0.1) speed *= 0.55;
    if (veh.staminaCost > 0 && state.stamina <= 5) speed *= 0.65;
    if (state.weather === 'sandstorm') {
      const canopyLv = state.modules.canopy || 0;
      const sunBonus = state.oddities.sunglasses !== undefined ? 0.1 : 0;
      speed *= Math.min(1.0, 0.78 + canopyLv * 0.05 + sunBonus);
    }
    if (state.weather === 'mist' && !veh.mistImmune) {
      speed *= state.oddities.empty_whale_scale !== undefined ? 0.97 : (state.oddities.lantern !== undefined ? 0.96 : 0.88);
    }
    if (state.activeUpgrade && state.activeUpgrade.type === 'vehicle') speed *= 0.75;
    return Math.round(speed * 10) / 10;
  }

  function borrowLoan(state) {
    if (state.gameOver) return { ok: false, msg: 'Trò chơi đã kết thúc.' };
    if (state.loan.borrowed && !state.loan.paid) return { ok: false, msg: 'Bạn đang có khoản nợ chưa trả!' };
    if (!state.loan.available && state.loan.secondLoanTaken) return { ok: false, msg: 'Hệ Thống không cho vay thêm nữa.' };
    const isSecond = state.loan.paid && !state.loan.secondLoanTaken;
    const amount = isSecond ? 500 : 300;
    const dueDays = isSecond ? 20 : 30;
    state.loan.available = false;
    state.loan.borrowed = true;
    state.loan.paid = false;
    state.loan.defaulted = false;
    state.loan.amount = amount;
    state.loan.dueDay = state.day + dueDays;
    if (isSecond) state.loan.secondLoanTaken = true;
    state.kp += amount;
    state.totalKpEarned += amount;
    addLog(state, 'system', `【Hệ Thống cho vay thành công: +${amount} Điểm Sát Lục! Hạn trả: Ngày ${state.loan.dueDay}】`);
    return { ok: true, msg: `Đã vay ${amount} Điểm Sát Lục (hạn Ngày ${state.loan.dueDay}).` };
  }

  function repayLoan(state) {
    if (!state.loan.borrowed || state.loan.paid) return { ok: false, msg: 'Hiện không có khoản nợ nào cần trả.' };
    const totalDue = state.loan.defaulted ? state.loan.amount + 100 : state.loan.amount;
    if (state.kp < totalDue) return { ok: false, msg: `Cần ${totalDue} Điểm Sát Lục để thanh toán.` };
    state.kp -= totalDue;
    state.loan.paid = true;
    state.loan.borrowed = false;
    state.loan.defaulted = false;
    if (!state.loan.secondLoanTaken) state.loan.available = true;
    addLog(state, 'system', `【Đã tất toán nợ Hệ Thống (${totalDue} KP)!】`);
    return { ok: true, msg: `Đã trả hết nợ (${totalDue} KP)!` };
  }

  function startVehicleUpgrade(state, useParts) {
    if (state.gameOver) return { ok: false, msg: 'Trò chơi đã kết thúc.' };
    if (state.loan.defaulted) return { ok: false, msg: 'Nợ Hệ Thống quá hạn! Hãy trả nợ trước khi nâng cấp.' };
    if (state.activeUpgrade) return { ok: false, msg: 'Đang có hạng mục nâng cấp chờ hoàn tất.' };
    const cost = getVehicleUpgradeCost(state, useParts);
    if (!cost) return { ok: false, msg: 'Phương tiện đã đạt cấp tối đa!' };
    if (state.kp < cost.kp) return { ok: false, msg: `Cần ${cost.kp.toLocaleString('vi-VN')} Điểm Sát Lục!` };
    if (state.parts < cost.partsUsed) return { ok: false, msg: 'Không đủ Linh Kiện Xe!' };

    state.kp -= cost.kp;
    state.parts -= cost.partsUsed;
    state.activeUpgrade = { type: 'vehicle', target: cost.tier, name: cost.name, hoursTotal: cost.hours, hoursLeft: cost.hours };
    const partNote = cost.partsUsed > 0 ? ` (giảm giá nhờ ${cost.partsUsed} Linh Kiện)` : '';
    addLog(state, 'system', `【Bắt đầu nâng cấp phương tiện → ${cost.name}${partNote}. Thời gian: ${cost.hours} giờ!】`);
    return { ok: true, msg: `Đang nâng cấp lên ${cost.name} (${cost.hours}h).` };
  }

  function startModuleUpgrade(state, moduleId) {
    if (state.gameOver) return { ok: false, msg: 'Trò chơi đã kết thúc.' };
    if (state.loan.defaulted) return { ok: false, msg: 'Nợ Hệ Thống quá hạn! Hãy trả nợ trước khi nâng cấp.' };
    if (state.activeUpgrade) return { ok: false, msg: 'Đang có hạng mục nâng cấp chờ hoàn tất.' };
    const cost = getModuleCost(state, moduleId);
    if (!cost) return { ok: false, msg: 'Mô-đun đã đạt cấp tối đa!' };
    if (state.kp < cost.kp) return { ok: false, msg: `Cần ${cost.kp.toLocaleString('vi-VN')} Điểm Sát Lục!` };
    if (state.parts < cost.parts) return { ok: false, msg: `Cần ${cost.parts} Linh Kiện Xe!` };

    state.kp -= cost.kp;
    state.parts -= cost.parts;
    state.activeUpgrade = { type: 'module', target: moduleId, nextLevel: cost.nextLevel, name: cost.name, hoursTotal: cost.hours, hoursLeft: cost.hours };
    addLog(state, 'system', `【Bắt đầu nâng cấp mô-đun → ${cost.name}. Thời gian: ${cost.hours} giờ!】`);
    return { ok: true, msg: `Đang nâng cấp ${cost.name} (${cost.hours}h).` };
  }

  function grantOddity(state, oddityId, minRank) {
    const def = Data.ODDITIES.find(o => o.id === oddityId);
    if (!def) return;
    const rankTarget = Math.min(def.ranks.length - 1, Math.max(0, minRank || 0));
    if (state.oddities[oddityId] === undefined) {
      state.oddities[oddityId] = rankTarget;
      state.stats.odditiesOwned = Object.keys(state.oddities).length;
      const r = def.ranks[rankTarget];
      addLog(state, 'system', `【Chúc mừng! Thức tỉnh Kỳ Vật ${r.num} · ${r.label}!】`);
    } else if (state.oddities[oddityId] < rankTarget) {
      const oldNum = def.ranks[state.oddities[oddityId]].num;
      state.oddities[oddityId] = rankTarget;
      const r = def.ranks[rankTarget];
      addLog(state, 'system', `【Kỳ Vật thăng hạng! ${oldNum} → ${r.num} ${r.label}!】`);
    }
  }

  function finishActiveUpgrade(state) {
    const up = state.activeUpgrade;
    if (!up) return null;
    state.activeUpgrade = null;
    if (up.type === 'vehicle') {
      state.vehicleTier = up.target;
      state.stats.peakVehicleTier = Math.max(state.stats.peakVehicleTier, state.vehicleTier);
      const veh = Data.VEHICLES[state.vehicleTier];
      addLog(state, 'system', `【NÂNG CẤP HOÀN TẤT! Phương tiện tiến hóa thành: ${veh.name} (${veh.cn})!】`);
      if (veh.grantOddity) grantOddity(state, veh.grantOddity, veh.promotePickupRank || 0);
      if (state.vehicleTier >= 2) state.power = Math.min(getPowerCap(state), state.power + 30);
      return { type: 'vehicle', name: veh.name };
    }
    if (up.type === 'module') {
      state.modules[up.target] = up.nextLevel;
      addLog(state, 'system', `【NÂNG CẤP HOÀN TẤT! Mô-đun đạt cấp ${up.nextLevel}: ${up.name}!】`);
      if (up.target === 'weapon' && up.nextLevel >= 3) grantOddity(state, 'crossbow', 0);
      if (up.target === 'solar' && up.nextLevel === 1) state.power = Math.min(getPowerCap(state), state.power + 25);
      return { type: 'module', name: up.name };
    }
    return null;
  }

  function chooseSequenceBranch(state, branchId) {
    if (state.gameOver) return { ok: false, msg: 'Trò chơi đã kết thúc.' };
    if (state.pathwayId && state.pathwayId !== 'smoke') {
      return { ok: false, msg: 'Chỉ Yên Chi Sứ Đồ (Trần Dã) mới có 3 nhánh rẽ DS3!' };
    }
    if (!Data.PATHWAY_BRANCHES[branchId]) return { ok: false, msg: 'Nhánh không hợp lệ.' };
    if (state.sequenceBranch === branchId) return { ok: true, msg: 'Đang đi trên nhánh này.' };
    const branch = Data.PATHWAY_BRANCHES[branchId];
    if (state.sequenceLevel >= 3) {
      const switchCost = 1500;
      if (state.kp < switchCost) return { ok: false, msg: `Cần ${switchCost.toLocaleString('vi-VN')} KP để cải tạo nhánh ở Danh Sách 3+!` };
      state.kp -= switchCost;
      state.sequenceBranch = branchId;
      addLog(state, 'system', `【CẢI TẠO NHÁNH SIÊU PHÀM! Chuyển sang ${branch.name} (${branch.cn})!】`);
      return { ok: true, msg: `Đã chuyển sang ${branch.shortName}!` };
    }
    state.sequenceBranch = branchId;
    addLog(state, 'system', `【Định hướng Danh Sách 3+: Chọn ${branch.name}!】`);
    return { ok: true, msg: `Đã chọn ${branch.shortName}!` };
  }

  function unlockOrUpgradeSequence(state) {
    if (state.gameOver) return { ok: false, msg: 'Trò chơi đã kết thúc.' };
    const cost = getSequenceCost(state);
    if (!cost) return { ok: false, msg: 'Đã đạt đỉnh cao Danh Sách 9 — THÀNH THẦN!' };
    if (state.kp < cost.kpCost) return { ok: false, msg: `Cần ${cost.kpCost.toLocaleString('vi-VN')} Điểm Sát Lục.` };
    if (state.cigarettes < cost.cigCost) return { ok: false, msg: `Cần ${cost.cigCost} Thuốc Lá để dẫn khói.` };
    if (state.anomalyMat < cost.matCost) return { ok: false, msg: `Cần ${cost.matCost} Vật Liệu Quỷ Dị.` };

    state.kp -= cost.kpCost;
    state.cigarettes -= cost.cigCost;
    state.anomalyMat -= cost.matCost;
    state.sequenceLevel = cost.nextLv;
    state.sanity = clamp(state.sanity + 22, 0, 100);
    if (state.sequenceLevel === 9) {
      state.hp = 100;
      state.sanity = 100;
      addLog(state, 'system', `【ĐĂNG LÂM THẦN VỊ DANH SÁCH 9! Bạn đã thành ${cost.tier.name} (${cost.tier.cn})!】`);
    } else {
      addLog(state, 'system', `【DANH SÁCH ĐỘT PHÁ! Bạn đạt ${cost.tier.name} (${cost.tier.cn})!】`);
    }
    return { ok: true, msg: `Đột phá ${cost.tier.name}!` };
  }

  function useSmokeSkill(state, skillType) {
    if (state.gameOver) return { ok: false, msg: 'Trò chơi đã kết thúc.' };
    const pw = getPlayerPathway(state);
    const hasLighter = state.oddities.lighter !== undefined;
    const bonusSan = hasLighter ? 5 : 0;
    const bonusDur = hasLighter ? 2 : 0;

    if (skillType === 'smoke_calm') {
      if (state.cigarettes < 1) return { ok: false, msg: 'Hết Thuốc Lá rồi!' };
      state.cigarettes -= 1;
      state.sanity = clamp(state.sanity + 12 + bonusSan, 0, 100);
      state.stamina = clamp(state.stamina + 4, 0, 100);
      addLog(state, 'info', `Bạn châm 1 điếu thuốc giữa màn sương (+${12 + bonusSan} Tinh Thần, +4 Thể Lực).`);
      return { ok: true, msg: `+${12 + bonusSan} Tinh Thần, +4 Thể Lực` };
    }
    if (skillType === 'smoke_veil') {
      const veilName = pw.skills.veil.name;
      if (state.sequenceLevel < 1) return { ok: false, msg: `Cần thức tỉnh DS1 để dùng ${veilName}!` };
      if (state.cigarettes < 2) return { ok: false, msg: `Cần 2 Thuốc Lá để thi triển ${veilName}!` };
      state.cigarettes -= 2;
      state.smokeVeilHours = 6 + state.sequenceLevel * 2 + bonusDur;
      state.convoyGap = clamp(state.convoyGap - 10, -20, 100);
      state.sanity = clamp(state.sanity + 8 + bonusSan, 0, 100);
      addLog(state, 'system', `【${veilName} kích hoạt (${state.smokeVeilHours}h)! Che mờ sinh khí trước Quỷ Dị.】`);
      return { ok: true, msg: `${veilName} (${state.smokeVeilHours}h) đã kích hoạt!` };
    }
    if (skillType === 'smoke_blade') {
      const strikeName = pw.skills.strike.name;
      if (state.sequenceLevel < 3) return { ok: false, msg: `Cần đạt Danh Sách 3+ để dùng ${strikeName}!` };
      if (state.cigarettes < 3) return { ok: false, msg: `Cần 3 Thuốc Lá để thi triển ${strikeName}!` };
      state.cigarettes -= 3;
      const baseKp = state.sequenceLevel >= 9 ? 4800 : (state.sequenceLevel >= 7 ? 2800 : (state.sequenceLevel >= 6 ? 1800 : (state.sequenceLevel >= 4 ? 1100 : 720)));
      const allyBoost = hasAllyPerk(state, 'jiangrou') ? 1.25 : 1.0;
      const oddStrikeBoost = (state.oddities.blood_tear !== undefined ? 1.15 : 1.0)
        * (state.oddities.fire_dragon_sword !== undefined ? 1.15 : 1.0)
        * (state.oddities.diesheng_blade !== undefined ? 1.2 : 1.0);
      const bonusKp = Math.round(baseKp * getKpMultiplier(state) * allyBoost * oddStrikeBoost);
      state.kp += bonusKp;
      state.totalKpEarned += bonusKp;
      let extraMatMsg = '';
      if (state.oddities.diesheng_blade !== undefined && Math.random() < 0.3) {
        state.anomalyMat += 1;
        extraMatMsg = ', +1 VL Quỷ Dị (Diệt Sinh)';
      }
      state.sanity = clamp(state.sanity + 6 + bonusSan, 0, 100);
      state.convoyGap = clamp(state.convoyGap - 8, -20, 100);
      state.stats.anomaliesHandled++;
      addLog(state, 'system', `【${strikeName}!】 Công phá bóng tối! +${bonusKp.toLocaleString('vi-VN')} KP${extraMatMsg}!`);
      return { ok: true, msg: `${strikeName}! +${bonusKp.toLocaleString('vi-VN')} KP${extraMatMsg}` };
    }
    if (skillType === 'smoke_domain') {
      if (state.sequenceLevel < 7) return { ok: false, msg: 'Cần đạt Danh Sách 7+ để khai mở Thần Vực!' };
      if (state.godDomainCooldown > 0) return { ok: false, msg: `Thần Vực đang hồi (${state.godDomainCooldown}h).` };
      if (state.cigarettes < 5) return { ok: false, msg: 'Cần 5 Thuốc Lá để khai mở Thần Vực!' };
      state.cigarettes -= 5;
      state.godDomainCooldown = 3;
      const branch = getSequenceBranch(state);
      const baseKp = state.sequenceLevel >= 9 ? 12000 : (state.sequenceLevel >= 8 ? 6500 : 3500);
      const allyBoost = hasAllyPerk(state, 'jiangrou') ? 1.25 : 1.0;
      const oddDomBoost = (state.oddities.blood_tear !== undefined ? 1.15 : 1.0)
        * (state.oddities.diesheng_blade !== undefined ? 1.2 : 1.0);
      const bonusKp = Math.round(baseKp * getKpMultiplier(state) * allyBoost * oddDomBoost);
      state.kp += bonusKp;
      state.totalKpEarned += bonusKp;
      state.anomalyMat += 1;
      state.convoyGap = clamp(state.convoyGap - 30, -15, 100);
      state.hp = clamp(state.hp + 15, 0, 100);
      state.sanity = clamp(state.sanity + 22 + bonusSan, 0, 100);
      state.stats.anomaliesHandled++;
      addLog(state, 'system', `【${branch.domainSkill}!】 Quỷ dị tan biến như sương gặp nắng! +${bonusKp.toLocaleString('vi-VN')} KP, +1 VL Quỷ Dị!`);
      return { ok: true, msg: `${branch.domainSkill}! +${bonusKp.toLocaleString('vi-VN')} KP` };
    }
    return { ok: false, msg: 'Kỹ năng không hợp lệ.' };
  }

  function forgeOrUpgradeOddity(state, oddityId) {
    if (state.gameOver) return { ok: false, msg: 'Trò chơi đã kết thúc.' };
    const def = Data.ODDITIES.find(o => o.id === oddityId);
    if (!def) return { ok: false, msg: 'Không tìm thấy Kỳ Vật.' };
    const costInfo = getOddityForgeCost(state, oddityId);
    if (!costInfo) {
      return state.oddities[oddityId] === undefined
        ? { ok: false, msg: 'Kỳ Vật này mở khóa qua cốt truyện hoặc nâng cấp Xe/Vũ Khí.' }
        : { ok: false, msg: 'Kỳ Vật đã ở thứ hạng tối đa!' };
    }
    const target = costInfo.rank;
    if (state.kp < costInfo.kp) return { ok: false, msg: `Cần ${costInfo.kp.toLocaleString('vi-VN')} Điểm Sát Lục.` };
    if (state.anomalyMat < costInfo.mat) return { ok: false, msg: `Cần ${costInfo.mat} Vật Liệu Quỷ Dị.` };
    state.kp -= costInfo.kp;
    state.anomalyMat -= costInfo.mat;
    if (costInfo.isForge) {
      state.oddities[oddityId] = costInfo.rankIdx;
      state.stats.odditiesOwned = Object.keys(state.oddities).length;
      addLog(state, 'system', `【RÈN THÀNH CÔNG Kỳ Vật ${target.num} · ${target.label}!】 ${target.quote}`);
      return { ok: true, msg: `Đã sở hữu ${target.num} ${target.label}!` };
    }
    const oldNum = def.ranks[state.oddities[oddityId]].num;
    state.oddities[oddityId] = costInfo.rankIdx;
    addLog(state, 'system', `【Kỳ Vật thăng hạng! ${oldNum} → ${target.num} ${target.label}!】 ${target.quote}`);
    return { ok: true, msg: `Thăng hạng ${target.num} ${target.label}!` };
  }

  function useMedkit(state) {
    if (state.gameOver) return { ok: false, msg: 'Trò chơi đã kết thúc.' };
    if (state.meds < 1) return { ok: false, msg: 'Hết Thuốc Men!' };
    const medMult = 1 + ((getPlayerPathway(state).bonuses || {}).medBonus || 0);
    const hpGain = Math.round(38 * medMult);
    const sanGain = Math.round(6 * medMult);
    state.meds -= 1;
    state.hp = clamp(state.hp + hpGain, 0, 100);
    state.sanity = clamp(state.sanity + sanGain, 0, 100);
    addLog(state, 'info', `Bạn dùng 1 phần Thuốc Men (+${hpGain} Sinh Lực, +${sanGain} Tinh Thần).`);
    return { ok: true, msg: `+${hpGain} Sinh Lực` };
  }

  function doMechanicRepair(state) {
    if (state.gameOver) return { ok: false, msg: 'Trò chơi đã kết thúc.' };
    if (state.mechanicCooldownHours > 0) return { ok: false, msg: `Cần nghỉ ${state.mechanicCooldownHours}h trước khi nhận sửa xe tiếp.` };
    if (state.stamina < 12) return { ok: false, msg: 'Thể lực quá thấp để sửa xe!' };
    const toolLv = state.modules.toolkit || 0;
    const coverMult = (state.flags && state.flags.mechanicCover ? 1.5 : 1.0) * (1 + ((getPlayerPathway(state).bonuses || {}).mechanicBoost || 0));
    state.stamina = clamp(state.stamina - 12, 0, 100);
    state.mechanicCooldownHours = 4;
    const cigGain = Math.round((2 + toolLv) * coverMult);
    const foodGain = Math.round((6 + toolLv * 3) * coverMult);
    const repGain = Math.round((8 + toolLv * 3) * coverMult);
    state.cigarettes += cigGain;
    const foodCap = Math.max(state.food, getResourceCap(state) + 60);
    state.food = Math.min(foodCap, state.food + foodGain);
    state.reputation = clamp(state.reputation + repGain, 0, 100);
    state.npcAffinity.chuche = clamp((state.npcAffinity.chuche || 0) + 6, -100, 100);
    const coverTag = state.flags && state.flags.mechanicCover ? ' (Vỏ bọc Thợ Cơ Khí +50%)' : '';
    if (toolLv >= 3 && Math.random() < 0.35) {
      state.parts += 1;
      addLog(state, 'good', `Sửa xe đoàn${coverTag}: +${cigGain} Thuốc Lá, +${foodGain} Lương Thực, +1 Linh Kiện dư!`);
      return { ok: true, msg: `+${cigGain} Thuốc, +${foodGain} Lương Thực, +1 LK!` };
    }
    addLog(state, 'good', `Sửa xe đoàn${coverTag}: +${cigGain} Thuốc Lá, +${foodGain} Lương Thực, +${repGain} Uy Tín.`);
    return { ok: true, msg: `+${cigGain} Thuốc Lá, +${foodGain} Lương Thực` };
  }

  function barter(state, itemId) {
    if (state.gameOver) return { ok: false, msg: 'Trò chơi đã kết thúc.' };
    const item = Data.BARTER_ITEMS.find(b => b.id === itemId);
    if (!item) return { ok: false, msg: 'Mặt hàng không tồn tại.' };
    for (const key in item.cost) {
      if ((state[key] || 0) < item.cost[key]) return { ok: false, msg: 'Không đủ vật tư trao đổi.' };
    }
    for (const key in item.cost) state[key] -= item.cost[key];
    const repBonus = (state.reputation >= 55 ? 1.2 : 1.0)
      * (hasAllyPerk(state, 'chuche') ? 1.15 : 1.0)
      * (state.oddities && state.oddities.vending_coin !== undefined ? 1.2 : 1.0)
      * (1 + ((getPlayerPathway(state).bonuses || {}).barterBonus || 0) + ((getPlayerConvoy(state).bonuses || {}).barterBonus || 0));
    for (const key in item.gain) {
      let amount = item.gain[key];
      if ((key === 'food' || key === 'water' || key === 'bolts') && repBonus > 1) {
        amount = Math.round(amount * repBonus);
      }
      state[key] = (state[key] || 0) + amount;
    }
    addLog(state, 'info', `Giao dịch đoàn xe: ${item.label}.`);
    return { ok: true, msg: 'Giao dịch thành công!' };
  }

  function meetsRequirement(state, choice) {
    if (choice.req) {
      for (const k in choice.req) {
        if (k === 'seqLv') { if (state.sequenceLevel < choice.req[k]) return false; }
        else if (k === 'vehicleTier') { if (state.vehicleTier < choice.req[k]) return false; }
        else if (k === 'oddity') { if (state.oddities[choice.req[k]] === undefined) return false; }
        else if (k === 'pathway') { if (state.pathwayId !== choice.req[k]) return false; }
        else if (k === 'branch') {
          const isSmokeBranch = (!state.pathwayId || state.pathwayId === 'smoke') && state.sequenceBranch === choice.req[k];
          const isBmSon = choice.req[k] === 'bloodmoon' && state.pathwayId === 'bloodmoon_son';
          if (!isSmokeBranch && !isBmSon) return false;
        }
        else if ((state[k] || 0) < choice.req[k]) return false;
      }
    }
    if (choice.reqAny) {
      let anyOk = false;
      if (choice.reqAny.oddity) {
        for (const id of choice.reqAny.oddity) {
          if (state.oddities[id] !== undefined) anyOk = true;
        }
      }
      if (choice.reqAny.seqLv !== undefined && state.sequenceLevel >= choice.reqAny.seqLv) anyOk = true;
      if (choice.reqAny.vehicleTier !== undefined && state.vehicleTier >= choice.reqAny.vehicleTier) anyOk = true;
      if (choice.reqAny.power !== undefined && state.power >= choice.reqAny.power) anyOk = true;
      if (choice.reqAny.pathway && Array.isArray(choice.reqAny.pathway) && choice.reqAny.pathway.includes(state.pathwayId)) anyOk = true;
      if (choice.reqAny.npc) {
        for (const nid in choice.reqAny.npc) {
          if ((state.npcAffinity[nid] || 0) >= choice.reqAny.npc[nid]) anyOk = true;
        }
      }
      if (!anyOk) return false;
    }
    return true;
  }

  function adaptTextForPathway(state, text) {
    let str = String(text || '');
    const pw = getPlayerPathway(state);
    if (pw && pw.id !== 'smoke') {
      str = str
        .replace(/Yên Ẩn/g, pw.skills.veil.name)
        .replace(/Yên Trảm/g, pw.skills.strike.name)
        .replace(/Vụ Chướng Sư/g, pw.steps[1])
        .replace(/Phi Chú/g, pw.steps[2])
        .replace(/Yên Đồ/g, pw.steps[0])
        .replace(/Yên Chi Sứ Đồ/g, pw.name);
    }
    const pName = (state && state.playerName) ? state.playerName : 'Trần Dã';
    if (pName && pName !== 'Trần Dã') {
      str = str
        .replace(/Trần Tiên Sinh/g, pName)
        .replace(/Hắc Tâm Trần/g, `Hắc Tâm ${pName}`)
        .replace(/Dã Tử/g, pName)
        .replace(/Trần Dã/g, pName);
    }
    return str;
  }

  function applyEventChoice(state, choiceIndex) {
    const ev = state.activeEvent;
    if (!ev) return { ok: false, msg: 'Không có sự kiện nào đang mở.' };
    const choice = ev.choices[choiceIndex];
    if (!choice) return { ok: false, msg: 'Lựa chọn không hợp lệ.' };
    if (!meetsRequirement(state, choice)) return { ok: false, msg: 'Chưa đủ điều kiện để chọn phương án này!' };

    const eff = choice.effect || {};
    if (eff.borrowLoan) borrowLoan(state);
    if (eff.advanceSequenceFree) {
      state.sequenceLevel = Math.min(Data.SEQUENCE_COSTS.length - 1, Math.max(1, state.sequenceLevel + 1));
    }
    if (eff.advanceToSeq !== undefined) {
      state.sequenceLevel = Math.min(Data.SEQUENCE_COSTS.length - 1, Math.max(state.sequenceLevel, eff.advanceToSeq));
    }
    if (eff.setBranch && Data.PATHWAY_BRANCHES[eff.setBranch]) {
      if (!state.pathwayId || state.pathwayId === 'smoke') {
        state.sequenceBranch = eff.setBranch;
        addLog(state, 'system', `【ĐỊNH HƯỚNG NHÁNH】 ${Data.PATHWAY_BRANCHES[eff.setBranch].name}`);
      } else {
        state.anomalyMat += 1;
        addLog(state, 'system', `【LĨNH NGỘ CON ĐƯỜNG】 ${getPlayerPathway(state).name} hấp thu tinh hoa thần tượng (+1 VL Quỷ Dị)!`);
      }
    }
    if (eff.consumeOddity && state.oddities[eff.consumeOddity] !== undefined) {
      delete state.oddities[eff.consumeOddity];
      state.stats.odditiesOwned = Object.keys(state.oddities).length;
    }
    if (eff.grantOddity) {
      if (Array.isArray(eff.grantOddity)) eff.grantOddity.forEach(id => grantOddity(state, id, 0));
      else grantOddity(state, eff.grantOddity, 0);
    }
    if (eff.upgradeOddityRank) {
      for (const id in eff.upgradeOddityRank) grantOddity(state, id, eff.upgradeOddityRank[id]);
    }
    if (eff.flag) state.flags[eff.flag] = true;
    if (eff.npc) {
      for (const nid in eff.npc) {
        state.npcAffinity[nid] = clamp((state.npcAffinity[nid] || 0) + eff.npc[nid], -100, 100);
      }
    }

    const kpMult = getKpMultiplier(state);
    if (eff.kp) {
      const deltaKp = eff.kp > 0 ? Math.round(eff.kp * kpMult) : eff.kp;
      state.kp = Math.max(0, state.kp + deltaKp);
      if (deltaKp > 0) state.totalKpEarned += deltaKp;
    }
    if (eff.hp) {
      const hpDelta = (eff.hp < 0 && state.oddities && state.oddities.ghost_buddha_relic !== undefined)
        ? Math.round(eff.hp * 0.75)
        : eff.hp;
      state.hp = clamp(state.hp + hpDelta, 0, 100);
    }
    if (eff.sanity) state.sanity = clamp(state.sanity + eff.sanity, 0, 100);
    if (eff.stamina) state.stamina = clamp(state.stamina + eff.stamina, 0, 100);
    const scavMult = (ev.category === 'scavenge' ? (hasAllyPerk(state, 'tieshi') ? 1.25 : 1.0) * (1 + ((getPlayerPathway(state).bonuses || {}).scavengeBonus || 0) + ((getPlayerConvoy(state).bonuses || {}).scavengeBonus || 0)) : 1.0);
    if (eff.food) state.food = Math.max(0, state.food + (eff.food > 0 ? Math.round(eff.food * scavMult) : eff.food));
    if (eff.water) state.water = Math.max(0, state.water + (eff.water > 0 ? Math.round(eff.water * scavMult) : eff.water));
    if (eff.power) state.power = clamp(state.power + eff.power, 0, getPowerCap(state));
    if (eff.cigarettes) state.cigarettes = Math.max(0, state.cigarettes + eff.cigarettes);
    if (eff.parts) state.parts = Math.max(0, state.parts + eff.parts);
    if (eff.bolts) state.bolts = Math.max(0, state.bolts + eff.bolts);
    if (eff.meds) state.meds = Math.max(0, state.meds + eff.meds);
    if (eff.anomalyMat) state.anomalyMat = Math.max(0, state.anomalyMat + eff.anomalyMat);
    if (eff.reputation) state.reputation = clamp(state.reputation + eff.reputation, 0, 100);
    if (eff.ruthlessness) state.ruthlessness = clamp(state.ruthlessness + eff.ruthlessness, 0, 100);
    if (eff.gap) state.convoyGap = clamp(state.convoyGap + eff.gap, -20, 100);

    if (ev.category === 'anomaly') state.stats.anomaliesHandled++;
    if (ev.category === 'scavenge') state.stats.scavengesDone++;
    if (ev.id === 'human_bandit_ambush' || ev.id === 'human_night_thief') state.stats.banditsDefeated++;

    const pw = getPlayerPathway(state);
    const isCustomPw = pw && pw.id !== 'smoke';
    const hasCustomName = state.playerName && state.playerName !== 'Trần Dã';
    let resultText = choice.result || 'Đã hoàn tất lựa chọn.';
    if (isCustomPw && ev.id === 'story_sequence_awakening' && choiceIndex === 0) {
      resultText = `Máu sôi lên mạnh mẽ! Bạn đã thức tỉnh DS1: ${pw.steps[0]} (${pw.name}) — mở khóa ${pw.skills.veil.name}!`;
    } else if (isCustomPw && ev.id === 'story_branch_choice') {
      resultText = `Tinh hoa Thần Tượng hòa nhập vào con đường ${pw.name}! Nhận +1 VL Quỷ Dị & tài nguyên thăng tiến DS3!`;
    } else if (isCustomPw || hasCustomName) {
      resultText = adaptTextForPathway(state, resultText);
    }

    const logType = ev.category === 'anomaly' ? 'warn' : (ev.category === 'story' ? 'system' : 'good');
    const logTitle = hasCustomName ? adaptTextForPathway(state, ev.title) : ev.title;
    addLog(state, logType, `${logTitle}: ${resultText}`);
    if (eff.kpLog) addLog(state, 'system', eff.kpLog);

    state.activeEvent = null;
    if (ev.category === 'story') {
      state.storyCooldownHours = Math.max(state.storyCooldownHours || 0, 9);
      state.randomEventCooldown = Math.max(state.randomEventCooldown || 0, 12);
      state.realEventLockSec = Math.max(state.realEventLockSec || 0, 6.0);
    } else {
      state.randomEventCooldown = Math.max(state.randomEventCooldown || 0, 14);
      state.storyCooldownHours = Math.max(state.storyCooldownHours || 0, 4);
      state.realEventLockSec = Math.max(state.realEventLockSec || 0, 7.0);
    }
    checkEndings(state);
    return { ok: true, result: resultText, category: ev.category };
  }

  function triggerScavenge(state) {
    if (state.gameOver) return { ok: false, msg: 'Trò chơi đã kết thúc.' };
    if (state.activeEvent) return { ok: false, msg: 'Hãy xử lý sự kiện hiện tại trước!' };
    if (state.scavengeCooldownHours > 0) return { ok: false, msg: `Vừa sưu tầm xong, chờ ${state.scavengeCooldownHours}h nữa.` };
    if (state.stamina < 10) return { ok: false, msg: 'Thể lực không đủ để dừng xe sưu tầm!' };

    state.scavengeCooldownHours = 3;
    state.randomEventCooldown = Math.max(state.randomEventCooldown || 0, 8);
    state.convoyGap = clamp(state.convoyGap + (state.isNight ? 6 : 8), -20, 100);

    let anomalyRisk = state.isNight ? 0.55 : (state.weather === 'mist' ? 0.35 : 0.16);
    if (state.isNight && state.oddities && state.oddities.silent_vanish !== undefined) anomalyRisk *= 0.65;
    const pool = Math.random() < anomalyRisk
      ? Data.RANDOM_EVENTS.filter(e => e.category === 'anomaly' && e.minKm <= state.distanceKm + 100 && (!e.nightOnly || state.isNight))
      : Data.RANDOM_EVENTS.filter(e => e.category === 'scavenge' && e.minKm <= state.distanceKm + 200);

    const picked = pool[Math.floor(Math.random() * pool.length)] || Data.RANDOM_EVENTS[0];
    state.activeEvent = picked;
    state.paused = true;
    addLog(state, picked.category === 'anomaly' ? 'warn' : 'info', `Rẽ vào ven đường sưu tầm: gặp "${picked.title}"!`);
    return { ok: true, event: picked };
  }

  function pickRandomWeather(state) {
    const zone = getZone(state.distanceKm);
    if (state.isNight) {
      const bmChance = state.difficulty === 'bloodmoon' ? 0.36 : 0.18;
      if (Math.random() < bmChance) return 'bloodmoon';
      if (Math.random() < zone.mistChance) return 'mist';
      return 'overcast';
    }
    const r = Math.random();
    if (r < zone.sandstormChance) return 'sandstorm';
    if (r < zone.sandstormChance + zone.mistChance) return 'mist';
    if (r < 0.72) return 'sunny';
    return 'overcast';
  }

  function checkEvents(state, opts) {
    if (state.activeEvent || state.gameOver) return null;
    if (opts && opts.respectRealLock && (state.realEventLockSec || 0) > 0) return null;

    if ((state.storyCooldownHours || 0) <= 0) {
      for (const story of Data.STORY_EVENTS) {
        if (state.triggeredStories.includes(story.id)) continue;
        const kmOk = story.trigger.km === undefined || state.distanceKm >= story.trigger.km;
        const dayOk = story.trigger.day === undefined || state.day >= story.trigger.day;
        if (kmOk && dayOk) {
          state.triggeredStories.push(story.id);
          state.activeEvent = story;
          state.paused = true;
          addLog(state, 'system', `【CỐT TRUYỆN】 ${story.title}`);
          return story;
        }
      }
    }

    if ((state.randomEventCooldown || 0) > 0) return null;
    const zone = getZone(state.distanceKm);
    let chance = zone.anomalyRate * 0.45 + (state.isNight ? 0.035 : 0.02);
    if (isCalmNightTurbo(state)) chance *= 0.5;
    if (state.convoyGap > 50) chance += 0.07;
    if (state.isNight && state.oddities && state.oddities.blood_tear !== undefined) chance *= 0.8;
    if (state.smokeVeilHours > 0) chance *= 0.45;
    if (hasAllyPerk(state, 'chuche')) chance *= 0.85;
    if (state.driveMode === 'camp' && !state.isNight) chance *= 0.7;

    if (Math.random() < chance) {
      let candidates = Data.RANDOM_EVENTS.filter(ev => {
        if (ev.minKm > state.distanceKm) return false;
        if (ev.nightOnly && !state.isNight) return false;
        return true;
      });
      if (candidates.length > 1 && state.lastRandomEventId) {
        candidates = candidates.filter(ev => ev.id !== state.lastRandomEventId);
      }
      if (candidates.length > 0) {
        const weights = candidates.map(ev => ev.minKm >= zone.startKm - 250 ? 2.6 : 1.0);
        const totalW = weights.reduce((a, b) => a + b, 0);
        let roll = Math.random() * totalW;
        let picked = candidates[candidates.length - 1];
        for (let i = 0; i < candidates.length; i++) {
          roll -= weights[i];
          if (roll <= 0) { picked = candidates[i]; break; }
        }
        state.lastRandomEventId = picked.id;
        state.activeEvent = picked;
        state.paused = true;
        state.randomEventCooldown = 12;
        state.storyCooldownHours = Math.max(state.storyCooldownHours || 0, 3);
        addLog(state, picked.category === 'anomaly' ? 'warn' : 'info', `Phát hiện sự kiện: ${picked.title}`);
        return picked;
      }
    }
    return null;
  }

  function checkEndings(state) {
    if (state.gameOver) return state.gameOver;
    if (state.distanceKm >= Data.GOAL_KM) {
      state.distanceKm = Data.GOAL_KM;
      state.gameOver = 'victory';
      state.paused = true;
      const tier = getSequenceTiers(state)[state.sequenceLevel];
      addLog(state, 'system', `【DANH SÁCH 9 THÀNH THẦN!】 Chạm tới Thế Giới Chân Thật trên đỉnh ${tier.name} — và đôi mắt Danh Sách 0 đang dõi theo!`);
      return 'victory';
    }
    if (state.convoyGap >= 100) {
      if (!state.mistSavedOnce && (state.smokeVeilHours > 0 || state.oddities.pickup !== undefined)) {
        state.mistSavedOnce = true;
        state.convoyGap = 58;
        state.hp = clamp(state.hp - 18, 1, 100);
        state.sanity = clamp(state.sanity - 14, 1, 100);
        addLog(state, 'warn', `【THOÁT HIỂM TRONG GANG TẤC!】 ${getPlayerPathway(state).skills.veil.name} / Quái Vật Bán Tải kéo bạn trở lại đoàn xe!`);
        return null;
      }
      state.gameOver = 'mist';
      state.paused = true;
      addLog(state, 'danger', '【TỤT LẠI PHÍA SAU】 Đoàn xe biến mất. Sương mù quỷ dị đã nuốt chửng bạn...');
      return 'mist';
    }
    if (state.hp <= 0) {
      if (!state.wuchangSavedOnce && state.oddities.blackwuchang !== undefined) {
        state.wuchangSavedOnce = true;
        state.hp = 35;
        state.sanity = clamp(state.sanity + 15, 0, 100);
        addLog(state, 'system', '【Át Chủ Bài #00001 Hắc Vô Thường bộc phát!】 Chặn đứng một đòn chí mạng!');
        return null;
      }
      state.hp = 0;
      state.gameOver = 'hp';
      state.paused = true;
      addLog(state, 'danger', '【GỤC NGÃ】 Cơ thể bạn đã đạt giới hạn trên quốc lộ tận thế...');
      return 'hp';
    }
    if (state.sanity <= 0) {
      state.sanity = 0;
      state.gameOver = 'sanity';
      state.paused = true;
      addLog(state, 'danger', '【ĐIÊN LOẠN】 Huyết Nguyệt và lời thì thầm đã nghiền nát lý trí...');
      return 'sanity';
    }
    return null;
  }

  function tickHour(state, opts) {
    if (state.gameOver || state.activeEvent) return { events: [], upgraded: null };

    const veh = Data.VEHICLES[state.vehicleTier] || Data.VEHICLES[0];
    const blanketLv = state.modules.blanket || 0;
    const canopyLv = state.modules.canopy || 0;
    const solarLv = state.modules.solar || 0;
    const ecoLv = state.modules.ecofarm || 0;
    const hasLantern = state.oddities.lantern !== undefined;
    const hasSunglasses = state.oddities.sunglasses !== undefined;
    const hasButterfly = state.oddities.butterfly !== undefined;
    const hasBlackheart = state.oddities.blackheart !== undefined;
    const hasGodshard = state.oddities.godshard !== undefined;
    const hasUmbrella = state.oddities.corpse_umbrella !== undefined;
    const hasBracelet = state.oddities.demon_bracelet !== undefined;
    const hasFireSword = state.oddities.fire_dragon_sword !== undefined;
    const hasFleshGun = state.oddities.flesh_revolver !== undefined;

    state.hour += 1;
    let newDay = false;
    if (state.hour >= 24) {
      state.hour = 0;
      state.day += 1;
      state.stats.daysSurvived = state.day;
      newDay = true;
    }
    state.isNight = isNightHour(state.hour);

    if (state.smokeVeilHours > 0) state.smokeVeilHours = Math.max(0, state.smokeVeilHours - 1);
    if (state.godDomainCooldown > 0) state.godDomainCooldown = Math.max(0, state.godDomainCooldown - 1);
    if (state.mechanicCooldownHours > 0) state.mechanicCooldownHours = Math.max(0, state.mechanicCooldownHours - 1);
    if (state.scavengeCooldownHours > 0) state.scavengeCooldownHours = Math.max(0, state.scavengeCooldownHours - 1);
    if (state.storyCooldownHours > 0) state.storyCooldownHours = Math.max(0, state.storyCooldownHours - 1);
    if (state.randomEventCooldown > 0) state.randomEventCooldown = Math.max(0, state.randomEventCooldown - 1);

    if (state.hour === 5 || state.hour === 20 || state.hour % 4 === 0) state.weather = pickRandomWeather(state);

    if (state.hour % 3 === 0) {
      const talkers = [];
      if (state.oddities.baiguishi !== undefined) talkers.push('baiguishi');
      if (state.oddities.cleaver !== undefined) talkers.push('cleaver');
      if (state.oddities.blackwuchang !== undefined) talkers.push('blackwuchang');
      if (state.oddities.godshard !== undefined) talkers.push('godshard');
      if (state.oddities.diesheng_blade !== undefined) talkers.push('diesheng_blade');
      if (state.oddities.fire_dragon_sword !== undefined) talkers.push('fire_dragon_sword');
      if (state.oddities.empty_whale_scale !== undefined) talkers.push('empty_whale_scale');
      if (state.oddities.vending_coin !== undefined) talkers.push('vending_coin');
      if (state.oddities.demon_bracelet !== undefined) talkers.push('demon_bracelet');
      if (state.oddities.ghost_buddha_relic !== undefined) talkers.push('ghost_buddha_relic');
      if (talkers.length > 0 && Math.random() < 0.32) {
        const oid = talkers[Math.floor(Math.random() * talkers.length)];
        const odef = Data.ODDITIES.find(o => o.id === oid);
        const r = odef.ranks[state.oddities[oid]];
        state.radioLine = `[${r.num} ${r.label}]: ${r.quote}`;
      } else {
        state.radioLine = Data.RADIO_LINES[Math.floor(Math.random() * Data.RADIO_LINES.length)];
      }
    }

    const convoySpeed = getConvoySpeed(state);
    const autoNightCamp = convoySpeed === 0 && (state.driveMode === 'cruise' || state.driveMode === 'eco') && state.convoyGap <= 10;
    const playerSpeed = autoNightCamp ? 0 : getPlayerSpeed(state);
    state.distanceKm = clamp(state.distanceKm + playerSpeed, 0, Data.GOAL_KM);

    let gapDelta = (convoySpeed - playerSpeed) * 0.55;
    const pwBonuses = getPlayerPathway(state).bonuses || {};
    const cvBonuses = getPlayerConvoy(state).bonuses || {};
    if (gapDelta > 0) {
      if (state.oddities.pickup !== undefined) gapDelta *= 0.78;
      if (state.oddities.empty_whale_scale !== undefined) gapDelta *= 0.8;
      if (pwBonuses.gapResist) gapDelta *= (1 - pwBonuses.gapResist);
      if (cvBonuses.gapResist) gapDelta *= (1 - cvBonuses.gapResist);
    }
    if ((state.driveMode === 'camp' || autoNightCamp) && convoySpeed === 0) {
      gapDelta = Math.max(-1, Math.min(0, -state.convoyGap * 0.08));
    }
    state.convoyGap = clamp(state.convoyGap + gapDelta, -20, 100);

    let foodDrain = state.driveMode === 'boost' ? 0.95 : ((state.driveMode === 'camp' || autoNightCamp) ? 0.45 : 0.65);
    let waterDrain = state.driveMode === 'boost' ? 1.1 : ((state.driveMode === 'camp' || autoNightCamp) ? 0.5 : 0.72);
    if (state.weather === 'sandstorm' || state.weather === 'sunny') waterDrain += 0.15;
    state.food = Math.max(0, state.food - foodDrain);
    state.water = Math.max(0, state.water - waterDrain);

    if (state.driveMode === 'camp' || autoNightCamp) {
      state.stamina = clamp(state.stamina + (state.driveMode === 'camp' ? 9.5 : 6.5), 0, 100);
      state.hp = clamp(state.hp + (state.driveMode === 'camp' ? 1.2 : 0.8) + blanketLv * 0.5 + (hasButterfly ? 1.0 : 0) + (hasAllyPerk(state, 'xuwan_fan') ? 1.0 : 0), 0, 100);
      state.sanity = clamp(state.sanity + (state.driveMode === 'camp' ? 1.2 : 0.8) + blanketLv * 0.4, 0, 100);
    } else {
      let stamCost = veh.staminaCost;
      if (state.driveMode === 'eco') stamCost *= 0.65;
      if (state.driveMode === 'boost') stamCost *= 1.55;
      state.stamina = clamp(state.stamina - stamCost, 0, 100);
    }

    const powerCap = getPowerCap(state);
    if (solarLv > 0) {
      const solarDay = [0, 2.8, 5.8, 10.0][solarLv] || 0;
      const solarNight = [0, 0, 1.5, 4.0][solarLv] || 0;
      let gain = state.isNight ? solarNight : solarDay;
      if (!state.isNight && state.weather === 'sunny') gain *= 1.25;
      if (!state.isNight && state.weather === 'sandstorm') gain *= 0.6;
      state.power = clamp(state.power + gain, 0, powerCap);
    }
    if (state.driveMode !== 'camp' && !autoNightCamp && veh.powerCost > 0) {
      let pCost = veh.powerCost;
      if (state.driveMode === 'eco') pCost *= 0.72;
      if (state.driveMode === 'boost') pCost *= 1.45;
      state.power = clamp(state.power - pCost, 0, powerCap);
    }

    if (state.food <= 0) { state.hp = clamp(state.hp - 2.4, 0, 100); state.stamina = clamp(state.stamina - 3, 0, 100); }
    if (state.water <= 0) { state.hp = clamp(state.hp - 3.2, 0, 100); state.sanity = clamp(state.sanity - 1.5, 0, 100); }

    let envSanityLoss = 0;
    let envHpLoss = 0;
    if (state.isNight) {
      const blanketMult = [1.0, 0.65, 0.4, 0.15][blanketLv] || 1;
      envSanityLoss += 0.9 * blanketMult * (hasButterfly ? 0.75 : 1.0);
    }
    if (state.weather === 'bloodmoon') {
      const bloodMult = (((!state.pathwayId || state.pathwayId === 'smoke') && state.sequenceBranch === 'bloodmoon' && state.sequenceLevel >= 4) || pwBonuses.bloodmoonImmune) ? 0.1 : 1.0;
      const canopyMult = [1.0, 0.75, 0.5, 0.25][canopyLv] || 1;
      const lanternMult = hasLantern ? 0.55 : 1.0;
      const sunMult = hasSunglasses ? 0.65 : 1.0;
      const seqResist = 1 - Math.min(0.75, state.sequenceLevel * 0.1);
      envSanityLoss += 2.2 * bloodMult * canopyMult * lanternMult * sunMult * (hasUmbrella ? 0.7 : 1.0) * seqResist;
    } else if (state.weather === 'mist' && !veh.mistImmune) {
      envSanityLoss += 1.0 * (hasLantern ? 0.55 : 1.0) * (hasFireSword ? 0.75 : 1.0);
    } else if (state.weather === 'sandstorm') {
      const canopyMult = [1.0, 0.75, 0.5, 0.25][canopyLv] || 1;
      const pinkMult = hasAllyPerk(state, 'pinkgirl') ? 0.75 : 1.0;
      envHpLoss += 1.3 * canopyMult * (hasSunglasses ? 0.65 : 1.0) * (hasUmbrella ? 0.7 : 1.0) * pinkMult;
    }

    if (hasBlackheart) envSanityLoss *= 0.65;
    if (hasFireSword && state.distanceKm >= 2600) envSanityLoss *= 0.75;
    if (hasBracelet) envHpLoss *= 0.78;
    if (hasGodshard) { envSanityLoss *= 0.5; envHpLoss *= 0.6; }
    if (pwBonuses.sanityResist) envSanityLoss *= Math.max(0.25, 1 - pwBonuses.sanityResist);
    if (cvBonuses.sanityResist) envSanityLoss *= Math.max(0.25, 1 - cvBonuses.sanityResist);
    if (pwBonuses.damageResist) envHpLoss *= Math.max(0.25, 1 - pwBonuses.damageResist);
    if (cvBonuses.damageResist) envHpLoss *= Math.max(0.25, 1 - cvBonuses.damageResist);
    if (state.distanceKm >= 2600 && hasAllyPerk(state, 'xuwan_fan')) envSanityLoss *= 0.7;
    if (state.sequenceLevel >= 9) { envSanityLoss *= 0.15; envHpLoss *= 0.25; }
    if (state.smokeVeilHours > 0) { envSanityLoss *= 0.25; envHpLoss *= 0.4; }

    if (state.convoyGap >= 65) {
      envSanityLoss += 2.6;
      envHpLoss += 1.5;
      if (state.hour % 2 === 0) addLog(state, 'danger', 'CẢNH BÁO: Tụt lại quá xa đoàn xe! Sương mù quỷ dị đang áp sát!');
    }

    state.sanity = clamp(state.sanity - envSanityLoss, 0, 100);
    state.hp = clamp(state.hp - envHpLoss, 0, 100);

    let upgraded = null;
    if (state.activeUpgrade) {
      state.activeUpgrade.hoursLeft -= 1;
      if (state.activeUpgrade.hoursLeft <= 0) upgraded = finishActiveUpgrade(state);
    }

    if (newDay) {
      if (ecoLv > 0 || pwBonuses.dailyFood || pwBonuses.dailyWater || pwBonuses.dailyHp || hasBracelet || hasFleshGun) {
        const wGain = ([0, 6, 11, 18][ecoLv] || 0) + (pwBonuses.dailyWater || 0);
        const fGain = ([0, 0, 9, 16][ecoLv] || 0) + (pwBonuses.dailyFood || 0);
        const hGain = (pwBonuses.dailyHp || 0) + (hasBracelet ? 4 : 0);
        const bGain = hasFleshGun ? 2 : 0;
        state.water += wGain;
        state.food += fGain;
        if (bGain > 0) state.bolts += bGain;
        if (hGain > 0) state.hp = clamp(state.hp + hGain, 0, 100);
        if (ecoLv >= 3) state.sanity = clamp(state.sanity + 5, 0, 100);
        const parts = [];
        if (wGain) parts.push(`+${wGain} Nước`);
        if (fGain) parts.push(`+${fGain} Lương Thực`);
        if (hGain) parts.push(`+${hGain} HP`);
        if (bGain) parts.push(`+${bGain} Nỏ Tiễn`);
        addLog(state, 'good', `Tài nguyên đầu ngày: ${parts.join(', ')}.`);
      }
      if (state.loan.borrowed && !state.loan.paid && state.day > state.loan.dueDay) {
        state.loan.defaulted = true;
        state.hp = clamp(state.hp - 12, 0, 100);
        state.sanity = clamp(state.sanity - 12, 0, 100);
        addLog(state, 'danger', `【PHẠT NỢ HỆ THỐNG!】 Quá hạn trả nợ (Ngày ${state.loan.dueDay})! Mất 12 HP & 12 Tinh Thần, khóa nâng cấp cho đến khi trả ${state.loan.amount + 100} KP!`);
      }
    }

    checkEndings(state);
    const triggered = !state.gameOver ? checkEvents(state, opts) : null;
    return { upgraded, triggered, newDay };
  }

  function stepSimulation(state, dtSeconds) {
    if (!state.started || state.paused || state.activeEvent || state.gameOver) return { ticked: false };
    if (state.realEventLockSec > 0) state.realEventLockSec = Math.max(0, state.realEventLockSec - dtSeconds);
    const nightTurbo = isCalmNightTurbo(state) ? 2.2 : 1.0;
    const hoursPerRealSec = 1.5 * (state.speedMult || 1) * nightTurbo;
    state.hourProgress += dtSeconds * hoursPerRealSec;
    let ticked = false;
    let lastTick = null;
    while (state.hourProgress >= 1.0 && !state.paused && !state.activeEvent && !state.gameOver) {
      state.hourProgress -= 1.0;
      lastTick = tickHour(state, { respectRealLock: true });
      ticked = true;
    }
    return { ticked, lastTick };
  }

  function saveState(state) {
    try {
      if (typeof localStorage !== 'undefined') { localStorage.setItem(SAVE_KEY, JSON.stringify(state)); return true; }
    } catch (e) { return false; }
    return false;
  }

  function loadState() {
    try {
      if (typeof localStorage !== 'undefined') {
        const raw = localStorage.getItem(SAVE_KEY);
        if (!raw) return null;
        const parsed = JSON.parse(raw);
        if (parsed && parsed.version >= 1 && parsed.version <= 5) {
          return migrateState(parsed);
        }
      }
    } catch (e) { return null; }
    return null;
  }

  function clearSave() {
    try { if (typeof localStorage !== 'undefined') localStorage.removeItem(SAVE_KEY); } catch (e) {}
  }

  const Engine = {
    SAVE_KEY,
    clamp,
    getZone,
    getPowerCap,
    getResourceCap,
    getSequenceBranch,
    getSequenceTiers,
    rollRandomPathway,
    getPlayerPathway,
    rollRandomConvoy,
    getPlayerConvoy,
    getOddityForgeCost,
    getActiveAllyPerks,
    hasAllyPerk,
    getModuleCost,
    getVehicleUpgradeCost,
    getSequenceCost,
    getKpMultiplier,
    getConvoySpeed,
    getPlayerSpeed,
    getCalendarDate,
    isCalmNightTurbo,
    createInitialState,
    sanitizePlayerName,
    migrateState,
    addLog,
    borrowLoan,
    repayLoan,
    startVehicleUpgrade,
    startModuleUpgrade,
    grantOddity,
    finishActiveUpgrade,
    chooseSequenceBranch,
    unlockOrUpgradeSequence,
    useSmokeSkill,
    forgeOrUpgradeOddity,
    useMedkit,
    doMechanicRepair,
    barter,
    meetsRequirement,
    applyEventChoice,
    adaptTextForPathway,
    triggerScavenge,
    checkEvents,
    checkEndings,
    tickHour,
    stepSimulation,
    saveState,
    loadState,
    clearSave
  };

  root.SHGame = root.SHGame || {};
  root.SHGame.Engine = Engine;

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = Engine;
  }
})(typeof window !== 'undefined' ? window : globalThis);
