'use strict';

const assert = require('assert');
const fs = require('fs');
const path = require('path');
const Data = require('../js/data.js');
const Engine = require('../js/engine.js');

const ROOT = path.resolve(__dirname, '..');

function assertNoNaN(obj, prefix = 'state') {
  if (typeof obj === 'number') {
    assert.ok(!Number.isNaN(obj) && Number.isFinite(obj), `Invalid number at ${prefix}: ${obj}`);
    return;
  }
  if (Array.isArray(obj)) {
    obj.forEach((item, i) => assertNoNaN(item, `${prefix}[${i}]`));
    return;
  }
  if (obj && typeof obj === 'object') {
    for (const k of Object.keys(obj)) assertNoNaN(obj[k], `${prefix}.${k}`);
  }
}

console.log('0) Checking zero remaining "Siêu Nhiên" strings & DOM ID parity...');
for (const rel of ['index.html', 'styles.css', 'js/data.js', 'js/engine.js', 'js/canvas.js', 'js/ui.js', 'js/audio.js']) {
  const txt = fs.readFileSync(path.join(ROOT, rel), 'utf8');
  assert.ok(!/siêu nhiên/i.test(txt), `Found forbidden "Siêu Nhiên" in ${rel}`);
}
const htmlSrc = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
const uiSrc = fs.readFileSync(path.join(ROOT, 'js/ui.js'), 'utf8');
const dynamicIds = new Set(['chkUseParts', 'btnUpgradeVehicle', 'btnRepayLoan', 'btnBorrowLoanTab', 'btnAdvanceSeq', 'btnSelectBranch', 'btnSwitchChenYe', 'btnOpenCodexTab']);
const idRefs = [...new Set([...uiSrc.matchAll(/\$\('([^']+)'\)/g)].map(m => m[1]))];
const missingIds = idRefs.filter(id => !dynamicIds.has(id) && !htmlSrc.includes(`id="${id}"`));
assert.deepStrictEqual(missingIds, [], `Missing DOM IDs in index.html: ${missingIds.join(', ')}`);
console.log(`   DOM ID parity OK (${idRefs.length} refs checked)`);

console.log('1) Testing counts: 4500km, 15 zones, 23 oddities, 76 story, 102 random (178 events)...');
assert.strictEqual(Data.GOAL_KM, 4500);
assert.strictEqual(Data.ZONES.length, 15);
assert.strictEqual(Data.ODDITIES.length, 23);
assert.strictEqual(Data.STORY_EVENTS.length, 76);
assert.strictEqual(Data.RANDOM_EVENTS.length, 102);
assert.ok(Data.STORY_EVENTS.some(e => e.id === 'story_my_script_1787'), 'Ch.1787 climax event must exist');
for (const keyId of ['story_sky_colosseum_880', 'story_chenye_death_fear_738', 'story_white_sedan_1500', 'story_sky_burning_madness_1646', 'story_sword_tribulation_nana_528', 'story_hundred_ghost_study_795', 'story_human_spark_1185']) {
  assert.ok(Data.STORY_EVENTS.some(e => e.id === keyId), `Missing story event: ${keyId}`);
}
assert.strictEqual(Object.keys(Data.PATHWAY_BRANCHES).length, 3);
assert.strictEqual(Data.WORLD_PATHWAYS.length, 4);
{
  const evIds = new Set();
  for (const e of [...Data.STORY_EVENTS, ...Data.RANDOM_EVENTS]) {
    assert.ok(!evIds.has(e.id), `Duplicate event ID: ${e.id}`);
    evIds.add(e.id);
  }
  for (let i = 1; i < Data.STORY_EVENTS.length; i++) {
    assert.ok(Data.STORY_EVENTS[i].trigger.km >= Data.STORY_EVENTS[i - 1].trigger.km,
      `STORY_EVENTS out of km order at ${Data.STORY_EVENTS[i].id}`);
  }
}

console.log('2) Testing migrateState from v1, v2, v3 & v4 saves to v5 + canonical sequence names...');
const v1 = { version: 1, difficulty: 'normal', day: 10, distanceKm: 300, kp: 500, npcAffinity: { chuche: 40 }, oddities: { cleaver: 0 } };
const m1 = Engine.migrateState(v1);
assert.strictEqual(m1.version, 5);
assert.strictEqual(m1.lastRandomEventId, null);
assert.strictEqual(m1.sequenceBranch, 'bloodmoon');
assert.strictEqual(m1.pathwayId, 'smoke');
assert.strictEqual(m1.playMode, 'chendye');
assert.strictEqual(m1.godDomainCooldown, 0);
const v2 = { version: 2, difficulty: 'bloodmoon', day: 55, distanceKm: 2850, sequenceLevel: 6, kp: 50000 };
const m2 = Engine.migrateState(v2);
assert.strictEqual(m2.version, 5);
assert.strictEqual(m2.sequenceLevel, 6);
assert.strictEqual(m2.sequenceBranch, 'bloodmoon');
assert.strictEqual(m2.pathwayId, 'smoke');
const v3 = { version: 3, difficulty: 'normal', day: 20, distanceKm: 900, sequenceLevel: 4, sequenceBranch: 'mist', kp: 12000 };
const m3 = Engine.migrateState(v3);
assert.strictEqual(m3.version, 5);
assert.strictEqual(m3.sequenceBranch, 'mist');
assert.strictEqual(m3.pathwayId, 'smoke');
const v4 = { version: 4, difficulty: 'normal', day: 30, distanceKm: 1200, sequenceLevel: 5, sequenceBranch: 'ash', kp: 20000, pathwayId: 'mechanic', convoyId: 'skull' };
const m4 = Engine.migrateState(v4);
assert.strictEqual(m4.version, 5);
assert.strictEqual(m4.pathwayId, 'mechanic');
assert.strictEqual(m4.convoyId, 'skull');

// Canonical sequence title checks directly from novel
assert.strictEqual(Data.PATHWAY_BRANCHES.bloodmoon.tiers[1].shortName, 'Yên Đồ');
assert.strictEqual(Data.PATHWAY_BRANCHES.bloodmoon.tiers[2].shortName, 'Vụ Chướng Sư');
assert.strictEqual(Data.PATHWAY_BRANCHES.bloodmoon.tiers[3].shortName, 'Phi Chú');
assert.strictEqual(Data.PATHWAY_BRANCHES.bloodmoon.tiers[4].shortName, 'Khủng Cụ');
assert.strictEqual(Data.PATHWAY_BRANCHES.mist.tiers[3].shortName, 'Mê Vụ Chi Chủ');
assert.ok(Data.WORLD_PATHWAYS.some(p => p.steps.includes('Tị Hộ Đại Quan') && p.steps.includes('Phá Cục Giả')));
assert.ok(Data.WORLD_PATHWAYS.some(p => p.steps.includes('Khai Phong Cảnh') && p.steps.includes('Ngưng Cương · Tông')));
assert.ok(Data.WORLD_PATHWAYS.some(p => p.steps.includes('Huyết Nhục Học Đồ') && p.steps.includes('Song Lô Cự Nhân')));

console.log('3) Testing all 3 Sequence Branches Lv1 -> Lv9 + godshard discount + Thần Vực...');
for (const bid of ['mist', 'ash', 'bloodmoon']) {
  const st = Engine.createInitialState('normal');
  st.kp = 800000;
  st.cigarettes = 400;
  st.anomalyMat = 80;
  assert.ok(Engine.chooseSequenceBranch(st, bid).ok);
  for (let lv = 1; lv <= 6; lv++) {
    assert.ok(Engine.unlockOrUpgradeSequence(st).ok, `${bid} failed at DS${lv}`);
    assert.strictEqual(st.sequenceLevel, lv);
  }
  const fullLv7 = Engine.getSequenceCost(st).kpCost;
  Engine.grantOddity(st, 'godshard', 0);
  const discLv7 = Engine.getSequenceCost(st).kpCost;
  assert.ok(discLv7 < fullLv7, 'godshard #00002 must discount DS7-9');
  for (let lv = 7; lv <= 9; lv++) {
    assert.ok(Engine.unlockOrUpgradeSequence(st).ok, `${bid} failed at DS${lv}`);
    assert.strictEqual(st.sequenceLevel, lv);
  }
  const kpBefore = st.kp;
  assert.ok(Engine.useSmokeSkill(st, 'smoke_domain').ok, `${bid} smoke_domain failed`);
  assert.ok(st.kp > kpBefore, 'smoke_domain should award KP');
  assert.ok(st.godDomainCooldown > 0);
  assertNoNaN(st, `branch:${bid}`);
}

console.log('4) Testing all 23 Oddities & variants forging & max ranking (#00088, #00199, #00006, #00009, #00108, #00399)...');
let st = Engine.createInitialState('normal');
st.kp = 900000;
st.anomalyMat = 300;
for (const odd of Data.ODDITIES) {
  if (odd.forgeable) assert.ok(Engine.forgeOrUpgradeOddity(st, odd.id).ok, `Failed forge ${odd.id}`);
  else Engine.grantOddity(st, odd.id, 0);
  while (st.oddities[odd.id] < odd.ranks.length - 1) {
    assert.ok(Engine.forgeOrUpgradeOddity(st, odd.id).ok, `Failed upgrade ${odd.id}`);
  }
}
assert.strictEqual(Object.keys(st.oddities).length, 23);
assert.strictEqual(st.oddities.ghost_buddha_relic, 1, 'ghost_buddha_relic max rank #00108');
assert.strictEqual(st.oddities.baiguishi, 3, 'baiguishi max rank #00088');
assert.strictEqual(st.oddities.pickup, 5, 'pickup max rank #00199');
assert.strictEqual(st.oddities.crossbow, 4, 'crossbow max rank #00399');
assert.strictEqual(st.oddities.vending_coin, 1, 'vending_coin max rank #00006');
assert.strictEqual(st.oddities.empty_whale_scale, 1, 'empty_whale_scale max rank #00009');
assertNoNaN(st);

console.log('5) Testing lore linkages (branch story, Zengwu sacrifice, ally perks, mechanic cover)...');
{
  // story_branch_choice sets branch (index 0 = bloodmoon, 1 = mist, 2 = ash)
  const sb = Engine.createInitialState('normal');
  sb.activeEvent = Data.STORY_EVENTS.find(e => e.id === 'story_branch_choice');
  assert.ok(Engine.applyEventChoice(sb, 0).ok);
  assert.strictEqual(sb.sequenceBranch, 'bloodmoon', 'Choice 0 should set bloodmoon branch');
  const bmEv = Data.RANDOM_EVENTS.find(e => e.id === 'anom_bloodmoon_gaze');
  const bmChoice = bmEv.choices.find(c => c.req && c.req.branch === 'bloodmoon');
  assert.ok(bmChoice && Engine.meetsRequirement(sb, bmChoice), 'bloodmoon branch choice must unlock');

  // story_baiguishi_forge consumes cleaver & sets tributeZengwu (+15% KP)
  const z = Engine.createInitialState('normal');
  z.oddities.cleaver = 2;
  const kpMultBefore = Engine.getKpMultiplier(z);
  z.activeEvent = Data.STORY_EVENTS.find(e => e.id === 'story_baiguishi_forge');
  assert.ok(Engine.applyEventChoice(z, 0).ok);
  assert.strictEqual(z.oddities.cleaver, undefined, 'cleaver should be consumed');
  assert.strictEqual(z.flags.tributeZengwu, true, 'tributeZengwu flag should be set');
  assert.strictEqual(z.oddities.baiguishi, 1, 'baiguishi should start at #00932');
  assert.ok(Engine.getKpMultiplier(z) > kpMultBefore, 'KP mult should increase');

  // All 6 allied NPC perks activate at >= 45
  const ap = Engine.createInitialState('normal');
  assert.strictEqual(Engine.getActiveAllyPerks(ap).length, 0);
  for (const id of ['chuche', 'nana', 'tieshi', 'pinkgirl', 'jiangrou', 'xuwan_fan']) {
    ap.npcAffinity[id] = 45;
  }
  assert.strictEqual(Engine.getActiveAllyPerks(ap).length, 6, 'All 6 allied perks should activate');
  // mechanicCover flag boosts doMechanicRepair
  const mNo = Engine.createInitialState('normal');
  const mYes = Engine.createInitialState('normal');
  mYes.flags.mechanicCover = true;
  Engine.doMechanicRepair(mNo);
  Engine.doMechanicRepair(mYes);
  assert.ok(mYes.cigarettes > mNo.cigarettes, 'mechanicCover must boost repair rewards');

  // Every Oddity is either forgeable or granted by an event/vehicle/weapon
  const allEvs = [...Data.STORY_EVENTS, ...Data.RANDOM_EVENTS];
  for (const o of Data.ODDITIES) {
    const granted = allEvs.some(e => e.choices.some(c => {
      const g = c.effect && c.effect.grantOddity;
      return Array.isArray(g) ? g.includes(o.id) : g === o.id;
    })) || o.id === 'pickup' || o.id === 'crossbow';
    assert.ok(o.forgeable || granted, `Oddity ${o.id} must be obtainable`);
  }
}

console.log('6) Exhaustive test across ALL 76 story + 102 random = 178 events...');
const allEvents = [...Data.STORY_EVENTS, ...Data.RANDOM_EVENTS];
for (const ev of allEvents) {
  ev.choices.forEach((choice, idx) => {
    const t = Engine.createInitialState('normal');
    t.kp = 200000;
    t.bolts = 30;
    t.cigarettes = 60;
    t.food = 100;
    t.water = 100;
    t.power = 100;
    t.meds = 10;
    t.anomalyMat = 20;
    t.sequenceLevel = 9;
    t.pathwayId = (choice.req && choice.req.pathway)
      ? choice.req.pathway
      : ((choice.reqAny && choice.reqAny.pathway && choice.reqAny.pathway.length) ? choice.reqAny.pathway[0] : 'smoke');
    t.sequenceBranch = (choice.req && choice.req.branch) ? choice.req.branch : 'mist';
    t.vehicleTier = 5;
    t.oddities = {};
    for (const odd of Data.ODDITIES) t.oddities[odd.id] = 0;
    t.npcAffinity = { chuche: 50, nana: 50, tieshi: 50, qiangzi: 0, pinkgirl: 50, jiangrou: 50, xuwan_fan: 50 };
    t.activeEvent = ev;
    const res = Engine.applyEventChoice(t, idx);
    assert.ok(res.ok, `Choice ${idx} failed in ${ev.id}: ${res.msg}`);
    assertNoNaN(t, `after:${ev.id}#${idx}`);
  });
}

console.log('7) Testing Mist death ending & Victory at 4500 km...');
st = Engine.createInitialState('normal');
st.convoyGap = 99;
st.driveMode = 'camp';
st.hour = 10;
Engine.tickHour(st);
assert.strictEqual(st.gameOver, 'mist');

st = Engine.createInitialState('normal');
st.distanceKm = 4495;
st.vehicleTier = 5;
st.sequenceLevel = 9;
st.driveMode = 'cruise';
st.power = 100;
Engine.tickHour(st);
assert.strictEqual(st.gameOver, 'victory');

console.log('8) Testing ALL 46 canonical pathways, exact rarity sums, weighted roll & DS1->DS9 progression...');
{
  assert.strictEqual(Data.ALL_PATHWAYS.length, 46, 'Expected 46 canonical pathways');
  const uniqueIds = new Set(Data.ALL_PATHWAYS.map(p => p.id));
  assert.strictEqual(uniqueIds.size, 46, 'All pathway IDs must be unique');
  const totals = { common: 0, rare: 0, epic: 0, mythic: 0 };
  for (const pw of Data.ALL_PATHWAYS) {
    totals[pw.rarity] += pw.weight;
    assert.strictEqual(pw.steps.length, 9, `${pw.id} must have 9 steps`);
    assert.ok(pw.skills && pw.skills.veil && pw.skills.strike && pw.skills.domain, `${pw.id} missing skills`);
    assert.ok(pw.bonusText && pw.bonusText.length > 0, `${pw.id} missing bonusText`);
  }
  const round2 = v => Math.round(v * 100) / 100;
  assert.strictEqual(round2(totals.common), 46);
  assert.strictEqual(round2(totals.rare), 30);
  assert.strictEqual(round2(totals.epic), 18);
  assert.strictEqual(round2(totals.mythic), 6);
  assert.strictEqual(round2(totals.common + totals.rare + totals.epic + totals.mythic), 100);

  // Weighted random roll distribution sanity (5,000 samples)
  const counts = { common: 0, rare: 0, epic: 0, mythic: 0 };
  for (let i = 0; i < 5000; i++) {
    const rolled = Engine.rollRandomPathway();
    counts[rolled.rarity]++;
  }
  assert.ok(counts.common > counts.rare && counts.rare > counts.epic && counts.epic > counts.mythic && counts.mythic > 0,
    `Unexpected rarity distribution: ${JSON.stringify(counts)}`);

  // Random mode vs Chen Ye mode
  const cy = Engine.createInitialState('normal', { mode: 'chendye', pathwayId: 'smoke' });
  assert.strictEqual(cy.pathwayId, 'smoke');
  assert.strictEqual(cy.playMode, 'chendye');
  assert.strictEqual(cy.sequenceBranch, 'bloodmoon');
  const rnd = Engine.createInitialState('normal', { mode: 'random', rng: () => 0.995 });
  assert.strictEqual(rnd.playMode, 'random');
  assert.strictEqual(rnd.pathwayId, 'omniscient_god');

  // Full DS1 -> DS9 + skill activation across ALL 46 pathways
  for (const pw of Data.ALL_PATHWAYS) {
    const pState = Engine.createInitialState('normal', { mode: 'random', pathwayId: pw.id });
    pState.kp = 800000;
    pState.cigarettes = 400;
    pState.anomalyMat = 80;
    for (let lv = 1; lv <= 9; lv++) {
      assert.ok(Engine.unlockOrUpgradeSequence(pState).ok, `${pw.id} failed DS${lv}`);
      assert.strictEqual(pState.sequenceLevel, lv);
    }
    assert.ok(Engine.useSmokeSkill(pState, 'smoke_veil').ok, `${pw.id} veil failed`);
    assert.ok(Engine.useSmokeSkill(pState, 'smoke_blade').ok, `${pw.id} strike failed`);
    assert.ok(Engine.useSmokeSkill(pState, 'smoke_domain').ok, `${pw.id} domain failed`);
    assertNoNaN(pState, `pathway:${pw.id}`);
  }
}

console.log('9) Testing novel calendar (13/10/2030), snappy 1x/2x/4x speed, calm night turbo & auto-camp...');
{
  assert.strictEqual(Engine.getCalendarDate(1).full, '13/10/2030');
  assert.strictEqual(Engine.getCalendarDate(1).short, '13/10');
  assert.strictEqual(Engine.getCalendarDate(20).full, '01/11/2030');

  const sp = Engine.createInitialState('normal');
  sp.started = true;
  sp.paused = false;
  sp.hour = 10;
  sp.speedMult = 4;
  sp.weather = 'sunny';
  sp.triggeredStories = ['story_radio_fall'];
  sp.randomEventCooldown = 10;
  const simDay = Engine.stepSimulation(sp, 0.5); // 0.5 * 1.5 * 4 = 3 hours
  assert.ok(simDay.ticked, '4x speed should tick quickly');
  assert.strictEqual(sp.hour, 13, `Expected hour 13, got ${sp.hour}`);

  // Calm night turbo & smart auto-camp stamina recovery
  const nt = Engine.createInitialState('normal');
  nt.started = true;
  nt.paused = false;
  nt.hour = 22;
  nt.weather = 'overcast';
  nt.convoyGap = 0;
  nt.driveMode = 'cruise';
  nt.stamina = 40;
  assert.strictEqual(Engine.isCalmNightTurbo(nt), true);
  Engine.tickHour(nt);
  assert.ok(nt.stamina > 40, 'Auto-camped convoy night should recover stamina');
  assert.strictEqual(Engine.isCalmNightTurbo(Object.assign({}, nt, { weather: 'bloodmoon' })), false);
}

console.log('10) Testing non-smoke pathway bug fixes (branch leak, Blood Moon immunity, text adaptation, oasis race)...');
{
  const mech = Engine.createInitialState('normal', { mode: 'random', pathwayId: 'mechanic' });
  mech.sequenceLevel = 6;
  const bmEv = Data.RANDOM_EVENTS.find(e => e.id === 'anom_bloodmoon_gaze');
  const bmChoice = bmEv.choices.find(c => c.req && c.req.branch === 'bloodmoon');
  assert.strictEqual(Engine.meetsRequirement(mech, bmChoice), false, 'mechanic must NOT satisfy req.branch=bloodmoon');
  assert.strictEqual(Engine.chooseSequenceBranch(mech, 'mist').ok, false, 'non-smoke cannot switch smoke branch');

  // Blood Moon immunity must NOT leak to mechanic
  const mechBm = Engine.createInitialState('normal', { mode: 'random', pathwayId: 'mechanic' });
  mechBm.sequenceLevel = 6;
  mechBm.weather = 'bloodmoon';
  mechBm.hour = 22;
  mechBm.sanity = 100;
  mechBm.food = 50; mechBm.water = 50;
  mechBm.triggeredStories = Data.STORY_EVENTS.map(e => e.id);
  mechBm.randomEventCooldown = 99;
  const bmSon = Engine.createInitialState('normal', { mode: 'random', pathwayId: 'bloodmoon_son' });
  bmSon.sequenceLevel = 6;
  bmSon.weather = 'bloodmoon';
  bmSon.hour = 22;
  bmSon.sanity = 100;
  bmSon.food = 50; bmSon.water = 50;
  bmSon.triggeredStories = Data.STORY_EVENTS.map(e => e.id);
  bmSon.randomEventCooldown = 99;
  Engine.tickHour(mechBm);
  Engine.tickHour(bmSon);
  assert.ok(bmSon.sanity > mechBm.sanity, 'bloodmoon_son should resist Blood Moon far better than mechanic');
  assert.strictEqual(Engine.meetsRequirement(bmSon, bmChoice), true, 'bloodmoon_son should unlock bloodmoon choice');

  // story_sequence_awakening & story_branch_choice text adaptation
  mech.activeEvent = Data.STORY_EVENTS.find(e => e.id === 'story_sequence_awakening');
  const awRes = Engine.applyEventChoice(mech, 0);
  assert.ok(awRes.ok && awRes.result.includes('Thợ Cơ Khí') && !awRes.result.includes('Yên Đồ'), `Bad awakening text: ${awRes.result}`);
  mech.activeEvent = Data.STORY_EVENTS.find(e => e.id === 'story_branch_choice');
  const brRes = Engine.applyEventChoice(mech, 0);
  assert.ok(brRes.ok && brRes.result.includes('Thợ Cơ Khí') && !brRes.result.includes('Huyết Nguyệt Chi Chủ'), `Bad branch text: ${brRes.result}`);

  // story_oasis_race #1 checks vehicleTier: 3 or athlete
  const raceEv = Data.STORY_EVENTS.find(e => e.id === 'story_oasis_race');
  const raceChoice = raceEv.choices[1];
  const lowVeh = Engine.createInitialState('normal', { mode: 'random', pathwayId: 'mechanic' });
  lowVeh.vehicleTier = 2; lowVeh.sequenceLevel = 6;
  assert.strictEqual(Engine.meetsRequirement(lowVeh, raceChoice), false, 'Tier 2 mechanic should NOT match Xe Cấp 3+');
  lowVeh.vehicleTier = 3;
  assert.strictEqual(Engine.meetsRequirement(lowVeh, raceChoice), true, 'Tier 3 mechanic should match Xe Cấp 3+');
}

console.log('11) Testing ALL 13 canonical novel convoys (weights=100, Trần Dã lock, random roll, tickHour)...');
{
  assert.strictEqual(Data.ALL_CONVOYS.length, 13, 'Expected 13 canonical convoys');
  const cIds = new Set();
  let weightSum = 0;
  for (const cv of Data.ALL_CONVOYS) {
    assert.ok(!cIds.has(cv.id), `Duplicate convoy ID: ${cv.id}`);
    cIds.add(cv.id);
    weightSum += cv.weight;
    const cs = Engine.createInitialState('normal', { mode: 'random', convoyId: cv.id });
    assert.strictEqual(cs.convoyId, cv.id);
    cs.triggeredStories = Data.STORY_EVENTS.map(e => e.id);
    cs.randomEventCooldown = 99;
    Engine.tickHour(cs);
    assertNoNaN(cs, `convoy:${cv.id}`);
  }
  assert.strictEqual(Math.round(weightSum * 100) / 100, 100, 'Convoy weights must sum to 100');
  const cy = Engine.createInitialState('normal', { mode: 'chendye' });
  assert.strictEqual(cy.convoyId, 'fair', 'Chen Ye mode must lock fair convoy');
  const seenConvoys = new Set();
  for (let i = 0; i < 400; i++) seenConvoys.add(Engine.rollRandomConvoy().id);
  assert.ok(seenConvoys.size >= 8, `Expected diverse random convoys, got ${seenConvoys.size}`);
}

console.log('12) Testing custom playerName in Random mode & Trần Dã lock...');
{
  const named = Engine.createInitialState('normal', { mode: 'random', playerName: '   Lâm   Phong   ' });
  assert.strictEqual(named.playerName, 'Lâm Phong');
  const adapted = Engine.adaptTextForPathway(named, 'Trần Dã, Trần Tiên Sinh, Hắc Tâm Trần, Dã Tử');
  assert.ok(!adapted.includes('Trần Dã') && adapted.includes('Lâm Phong'), `Adaptation failed: ${adapted}`);
  const blankRnd = Engine.createInitialState('normal', { mode: 'random', playerName: '   ' });
  assert.ok(Data.RANDOM_SURVIVOR_NAMES.includes(blankRnd.playerName), `Unexpected auto name: ${blankRnd.playerName}`);
  const cyNamed = Engine.createInitialState('normal', { mode: 'chendye', playerName: 'Should Be Ignored' });
  assert.strictEqual(cyNamed.playerName, 'Trần Dã');
}

console.log('13) Testing v5.0 regression invariants (zero softlock, rank monotonicity, 9 new oddities, bugfixes)...');
{
  // Zero-softlock invariant across ALL 135 events
  for (const ev of allEvents) {
    assert.ok(ev.choices.some(c => !c.req && !c.reqAny), `Softlock risk in ${ev.id}: no free fallback choice!`);
  }
  // Strict oddity rank monotonicity
  for (const odd of Data.ODDITIES) {
    for (let i = 1; i < odd.ranks.length; i++) {
      assert.ok(odd.ranks[i].rankVal < odd.ranks[i - 1].rankVal,
        `Non-decreasing rank in ${odd.id}: ${odd.ranks[i - 1].num} -> ${odd.ranks[i].num}`);
    }
  }
  // anom_scissor_woman#3 requires bolts >= 2
  const sw = Data.RANDOM_EVENTS.find(e => e.id === 'anom_scissor_woman');
  const noBolt = Engine.createInitialState('normal');
  noBolt.bolts = 0;
  assert.strictEqual(Engine.meetsRequirement(noBolt, sw.choices[3]), false, 'scissor woman bolt shot must require bolts');

  // doMechanicRepair preserves surplus food
  const mf = Engine.createInitialState('normal');
  mf.food = 200;
  Engine.doMechanicRepair(mf);
  assert.ok(mf.food >= 200, `Surplus food was truncated: ${mf.food}`);

  // getOddityForgeCost includes convoy discountPct
  const ot = Engine.createInitialState('normal', { mode: 'random', convoyId: 'opera_troupe' });
  assert.ok(Engine.getOddityForgeCost(ot, 'cleaver').discountPct >= 14, 'opera_troupe forge discountPct missing');

  // triggerScavenge daytime guard (never returns nightOnly event)
  for (let i = 0; i < 80; i++) {
    const sc = Engine.createInitialState('normal');
    sc.distanceKm = 2500;
    sc.isNight = false;
    sc.hour = 12;
    const res = Engine.triggerScavenge(sc);
    assert.ok(res.ok && !res.event.nightOnly, `Daytime scavenge returned nightOnly event: ${res.event && res.event.id}`);
  }

  // New oddities live mechanics
  const oTest = Engine.createInitialState('normal');
  oTest.triggeredStories = Data.STORY_EVENTS.map(e => e.id);
  oTest.randomEventCooldown = 99;
  oTest.hour = 23;
  oTest.isNight = true;
  oTest.food = 50; oTest.water = 50; oTest.hp = 60; oTest.bolts = 5;
  const kpDay = Engine.getKpMultiplier(oTest);
  Engine.grantOddity(oTest, 'silent_vanish', 0);
  assert.ok(Engine.getKpMultiplier(oTest) > kpDay + 0.25, 'silent_vanish night KP bonus missing');
  const spdBase = Engine.getPlayerSpeed(oTest);
  Engine.grantOddity(oTest, 'empty_whale_scale', 0);
  assert.ok(Engine.getPlayerSpeed(oTest) > spdBase, 'empty_whale_scale speed bonus missing');
  const upBase = Engine.getVehicleUpgradeCost(oTest, false).kp;
  Engine.grantOddity(oTest, 'vending_coin', 0);
  assert.ok(Engine.getVehicleUpgradeCost(oTest, false).kp < upBase, 'vending_coin upgrade discount missing');
  const bTest = Engine.createInitialState('normal');
  bTest.cigarettes = 1;
  const foodBefore = bTest.food;
  Engine.barter(bTest, 'buy_food');
  const bCoin = Engine.createInitialState('normal');
  bCoin.cigarettes = 1;
  Engine.grantOddity(bCoin, 'vending_coin', 0);
  Engine.barter(bCoin, 'buy_food');
  assert.ok((bCoin.food - foodBefore) > (bTest.food - foodBefore), 'vending_coin barter bonus missing');
  Engine.grantOddity(oTest, 'flesh_revolver', 0);
  Engine.grantOddity(oTest, 'demon_bracelet', 0);
  const boltsBefore = oTest.bolts;
  Engine.tickHour(oTest); // 23 -> 0 (newDay)
  assert.ok(oTest.bolts >= boltsBefore + 2, `flesh_revolver did not grant bolts: ${boltsBefore} -> ${oTest.bolts}`);
  assert.ok(oTest.hp > 60, `demon_bracelet did not heal on newDay: ${oTest.hp}`);

  // adaptTextForPathway replaces Vụ Chướng Sư and Phi Chú
  const mechAd = Engine.createInitialState('normal', { mode: 'random', pathwayId: 'mechanic' });
  const adTxt = Engine.adaptTextForPathway(mechAd, 'Từ Yên Đồ lên Vụ Chướng Sư rồi Phi Chú');
  assert.ok(!adTxt.includes('Vụ Chướng Sư') && !adTxt.includes('Phi Chú'), `Bad adaptation: ${adTxt}`);
}

console.log('14) Testing v5.1 event pacing & anti-spam cooldowns...');
{
  const cdSt = Engine.createInitialState('normal');
  cdSt.activeEvent = Data.STORY_EVENTS[0];
  Engine.applyEventChoice(cdSt, 0);
  assert.ok(cdSt.storyCooldownHours >= 5, `Expected storyCooldownHours >= 5, got ${cdSt.storyCooldownHours}`);
  assert.ok(cdSt.randomEventCooldown >= 10, `Expected randomEventCooldown >= 10, got ${cdSt.randomEventCooldown}`);
  assert.ok(cdSt.realEventLockSec >= 4, `Expected realEventLockSec >= 4, got ${cdSt.realEventLockSec}`);

  // Queued stories are never skipped when crossing multiple km thresholds
  const qSt = Engine.createInitialState('normal');
  qSt.distanceKm = 120; // crosses km=0, km=55, km=105
  qSt.randomEventCooldown = 99;
  const first = Engine.checkEvents(qSt);
  assert.strictEqual(first.id, 'story_radio_fall');
  Engine.applyEventChoice(qSt, 0);
  assert.strictEqual(Engine.checkEvents(qSt), null, 'Should respect story cooldown');
  qSt.storyCooldownHours = 0;
  const second = Engine.checkEvents(qSt);
  assert.strictEqual(second.id, 'story_great_willow_mart', 'Second queued story must still fire');

  // Real-time anti-spam check across 1x, 2x, 4x speeds (60s real time each)
  for (const mult of [1, 2, 4]) {
    const ps = Engine.createInitialState('normal');
    ps.started = true;
    ps.paused = false;
    ps.speedMult = mult;
    ps.food = 999; ps.water = 999; ps.hp = 100; ps.sanity = 100; ps.power = 100; ps.vehicleTier = 2;
    // Resolve intro event at t=0 first
    Engine.checkEvents(ps);
    if (ps.activeEvent) { Engine.applyEventChoice(ps, 0); ps.paused = false; }
    let realSec = 0;
    let lastEvSec = 0;
    const gaps = [];
    while (realSec < 60 && !ps.gameOver) {
      realSec += 0.1;
      Engine.stepSimulation(ps, 0.1);
      if (ps.activeEvent) {
        gaps.push(realSec - lastEvSec);
        lastEvSec = realSec;
        const idx = ps.activeEvent.choices.findIndex(c => Engine.meetsRequirement(ps, c));
        Engine.applyEventChoice(ps, idx >= 0 ? idx : 0);
        ps.paused = false;
        ps.food = 999; ps.water = 999; ps.hp = 100; ps.sanity = 100; ps.convoyGap = 0;
      }
    }
    assert.ok(gaps.length > 0, `No events fired at ${mult}x over 60s`);
    const avg = gaps.reduce((a, b) => a + b, 0) / gaps.length;
    const min = Math.min(...gaps);
    assert.ok(avg >= 5.0, `Speed ${mult}x avg gap too fast: ${avg.toFixed(2)}s`);
    assert.ok(min >= 3.5, `Speed ${mult}x min gap too fast: ${min.toFixed(2)}s`);
  }
}

console.log('15) Testing v5.6 canonical names, lore fidelity & rich-text formatting...');
{
  const dataSrcRaw = fs.readFileSync(path.join(__dirname, '..', 'js', 'data.js'), 'utf8');
  for (const banned of ['Tí Hộ', 'Mài Đao Nhân', 'Ngụy Bất Đồng', 'Hùng Bãi', 'Đua Thí', 'Mạt Tịch Thập Tam', 'Tôn Thiến Thiến & Na Na']) {
    assert.ok(!dataSrcRaw.includes(banned), `Found outdated/incorrect term in data.js: ${banned}`);
  }

  const nanaNpc = Data.CONVOY_NPCS.find(n => n.id === 'nana');
  const pinkNpc = Data.CONVOY_NPCS.find(n => n.id === 'pinkgirl');
  assert.strictEqual(nanaNpc.name, 'Từ Lệ Na');
  assert.ok(nanaNpc.role.includes('Cộng Sinh'));
  assert.ok(pinkNpc.name.includes('Tôn Thiến Thiến') && pinkNpc.name.includes('Na Na'));
  assert.ok(pinkNpc.role.includes('Kiếm Tiên'));

  assert.ok(Data.getConvoyById('light').leader.includes('Trương Trọng Sơn'));
  assert.ok(Data.getConvoyById('shepherd').leader.includes('Dương Hãn'));
  assert.ok(Data.getConvoyById('happy_family').leader.includes('Triệu Đại Ma'));
  assert.ok(Data.getConvoyById('brave').leader.includes('Lý Tại Hoán'));

  const pwChecks = [
    ['mechanic', 'Hạ Bác'],
    ['alchemist', 'Vi Bất Đồng'],
    ['array_master', 'Tra Ô'],
    ['elemental', 'Tiểu Thập Tam'],
    ['fiend', 'Cao Cửu'],
    ['magician', 'Lư Kiệt'],
    ['dream', 'An Mộng'],
    ['demon', 'Hữu Manh Manh'],
    ['invoke_god', 'Viên Thập Nhị'],
    ['titan', 'Hùng Bảo Xuân']
  ];
  for (const [id, expected] of pwChecks) {
    assert.ok(Data.getPathwayById(id).owner.includes(expected), `Pathway ${id} owner missing ${expected}`);
  }
  assert.ok(Data.getPathwayById('guide').steps.includes('Tị Hộ Đại Quan'));

  const uiSrcRaw = fs.readFileSync(path.join(__dirname, '..', 'js', 'ui.js'), 'utf8');
  assert.ok(uiSrcRaw.includes('function formatRichText('), 'ui.js missing formatRichText');
  for (const target of ["$('evText').innerHTML = formatRichText", 'hintEl.innerHTML = formatRichText', "$('outcomeText').innerHTML = formatRichText", "$('radioText').innerHTML = formatRichText", 'formatRichText(entry.text)']) {
    assert.ok(uiSrcRaw.includes(target), `ui.js missing rich text render: ${target}`);
  }
}

console.log('16) Testing v5.7 custom SVG oddity icons & compact layout invariants...');
{
  const OddityIcons = require('../js/oddity-icons.js');
  assert.strictEqual(OddityIcons.IDS.length, Data.ODDITIES.length, 'Icon count must match Data.ODDITIES');
  const seenSvgs = new Set();
  for (const odd of Data.ODDITIES) {
    assert.ok(OddityIcons.ICONS[odd.id], `Missing custom SVG icon for oddity: ${odd.id}`);
    const svg = OddityIcons.getIconSvg(odd.id);
    assert.ok(svg.startsWith('<svg ') && svg.includes('viewBox="0 0 40 40"') && svg.endsWith('</svg>'), `Invalid SVG markup for ${odd.id}`);
    assert.ok(!svg.includes('<defs>'), `Avoid shared <defs> IDs in ${odd.id}`);
    assert.ok(!seenSvgs.has(svg), `Duplicate SVG markup detected for ${odd.id}`);
    seenSvgs.add(svg);
  }
  const uiSrcV57 = fs.readFileSync(path.join(__dirname, '..', 'js', 'ui.js'), 'utf8');
  assert.ok(uiSrcV57.includes('OddityIcons.getIconSvg') && uiSrcV57.includes('oddity-ico-box'), 'ui.js must render custom oddity SVG icons');
  const cssSrcV57 = fs.readFileSync(path.join(__dirname, '..', 'styles.css'), 'utf8');
  assert.ok(cssSrcV57.includes('grid-template-columns: repeat(2, minmax(0, 1fr))'), 'Compact 2-col vital-list missing');
  assert.ok(cssSrcV57.includes('grid-template-columns: repeat(3, minmax(0, 1fr))'), 'Compact 3-col res-grid missing');
  assert.ok(cssSrcV57.includes('.oddity-ico-box') && cssSrcV57.includes('minmax(0, 1fr)'), 'Oddity icon box or grid containment missing');
  const htmlSrcV57 = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
  assert.ok(htmlSrcV57.includes('js/oddity-icons.js?v=5.8'), 'index.html must load oddity-icons.js?v=5.8');
}

console.log('17) Testing v5.8 Ch.1788–1792 update (Quỷ Phật, Nhất Tuyến Lô, Phạm Hòe DS6, Tầng 4)...');
{
  const allEvs = [...Data.STORY_EVENTS, ...Data.RANDOM_EVENTS];
  for (const id of [
    'story_clown_field_factory_1788',
    'story_one_line_skull_laosan_1790',
    'story_ghost_buddha_4th_layer_1792',
    'anom_five_head_onelineskull_1792',
    'convoy_clown_surgery_draft_1788'
  ]) {
    assert.ok(allEvs.some(e => e.id === id), `Missing v5.8 event: ${id}`);
  }
  const z12 = Data.ZONES.find(z => z.id === 'eighteen_hell');
  assert.strictEqual(z12.chapters, 'Ch.1716–1792');
  const fanNpc = Data.CONVOY_NPCS.find(n => n.id === 'xuwan_fan');
  assert.ok(fanNpc.name.includes('Phạm Hòe') && fanNpc.role.includes('DS6'), 'xuwan_fan NPC must reflect Phạm Hòe DS6');

  // Test ghost_buddha_relic live mechanics (+12% speed & -25% negative event HP damage)
  const spBase = Engine.createInitialState('normal');
  spBase.weather = 'sunny'; spBase.power = 100; spBase.stamina = 100; spBase.driveMode = 'cruise';
  const baseSpd = Engine.getPlayerSpeed(spBase);
  Engine.grantOddity(spBase, 'ghost_buddha_relic', 0);
  const buddhaSpd = Engine.getPlayerSpeed(spBase);
  assert.ok(buddhaSpd > baseSpd * 1.09, `ghost_buddha_relic speed bonus failed: ${baseSpd} -> ${buddhaSpd}`);

  const dmgBase = Engine.createInitialState('normal');
  dmgBase.hp = 100;
  dmgBase.activeEvent = { id: 't_dmg', category: 'anomaly', choices: [{ label: 'Test', effect: { hp: -20 }, result: 'Ouch' }] };
  Engine.applyEventChoice(dmgBase, 0);
  const dmgBuddha = Engine.createInitialState('normal');
  dmgBuddha.hp = 100;
  Engine.grantOddity(dmgBuddha, 'ghost_buddha_relic', 0);
  dmgBuddha.activeEvent = { id: 't_dmg', category: 'anomaly', choices: [{ label: 'Test', effect: { hp: -20 }, result: 'Ouch' }] };
  Engine.applyEventChoice(dmgBuddha, 0);
  assert.strictEqual(dmgBase.hp, 80);
  assert.strictEqual(dmgBuddha.hp, 85);
}

console.log('ALL TESTS PASSED! (v5.8: Ch.1792 Layer 4, 23 oddities & custom SVG icons, compact layout, 178 events, 13 convoys, 15 zones, 46 pathways DS1-9 verified)');
