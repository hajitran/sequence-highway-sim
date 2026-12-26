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
const dynamicIds = new Set(['chkUseParts', 'btnUpgradeVehicle', 'btnRepayLoan', 'btnBorrowLoanTab', 'btnAdvanceSeq', 'btnSelectBranch']);
const idRefs = [...new Set([...uiSrc.matchAll(/\$\('([^']+)'\)/g)].map(m => m[1]))];
const missingIds = idRefs.filter(id => !dynamicIds.has(id) && !htmlSrc.includes(`id="${id}"`));
assert.deepStrictEqual(missingIds, [], `Missing DOM IDs in index.html: ${missingIds.join(', ')}`);
console.log(`   DOM ID parity OK (${idRefs.length} refs checked)`);

console.log('1) Testing counts: 4500km, 15 zones, 13 oddities, 25 story, 31 random...');
assert.strictEqual(Data.GOAL_KM, 4500);
assert.strictEqual(Data.ZONES.length, 15);
assert.strictEqual(Data.ODDITIES.length, 13);
assert.strictEqual(Data.STORY_EVENTS.length, 25);
assert.strictEqual(Data.RANDOM_EVENTS.length, 31);
assert.strictEqual(Object.keys(Data.PATHWAY_BRANCHES).length, 3);
assert.strictEqual(Data.WORLD_PATHWAYS.length, 4);

console.log('2) Testing migrateState from v1 & v2 saves to v3 + canonical sequence names...');
const v1 = { version: 1, difficulty: 'normal', day: 10, distanceKm: 300, kp: 500, npcAffinity: { chuche: 40 }, oddities: { cleaver: 0 } };
const m1 = Engine.migrateState(v1);
assert.strictEqual(m1.version, 3);
assert.strictEqual(m1.sequenceBranch, 'bloodmoon');
assert.strictEqual(m1.godDomainCooldown, 0);
const v2 = { version: 2, difficulty: 'bloodmoon', day: 55, distanceKm: 2850, sequenceLevel: 6, kp: 50000 };
const m2 = Engine.migrateState(v2);
assert.strictEqual(m2.version, 3);
assert.strictEqual(m2.sequenceLevel, 6);
assert.strictEqual(m2.sequenceBranch, 'bloodmoon');

// Canonical sequence title checks directly from novel
assert.strictEqual(Data.PATHWAY_BRANCHES.bloodmoon.tiers[1].shortName, 'Yên Đồ');
assert.strictEqual(Data.PATHWAY_BRANCHES.bloodmoon.tiers[2].shortName, 'Vụ Chướng Sư');
assert.strictEqual(Data.PATHWAY_BRANCHES.bloodmoon.tiers[3].shortName, 'Phi Chú');
assert.strictEqual(Data.PATHWAY_BRANCHES.bloodmoon.tiers[4].shortName, 'Khủng Cụ');
assert.strictEqual(Data.PATHWAY_BRANCHES.mist.tiers[3].shortName, 'Mê Vụ Chi Chủ');
assert.ok(Data.WORLD_PATHWAYS.some(p => p.steps.includes('Tí Hộ Đại Quan') && p.steps.includes('Phá Cục Giả')));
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

console.log('4) Testing all 13 Oddities forging & max ranking (#00088, #00199, #00002)...');
let st = Engine.createInitialState('normal');
st.kp = 900000;
st.anomalyMat = 200;
for (const odd of Data.ODDITIES) {
  if (odd.forgeable) assert.ok(Engine.forgeOrUpgradeOddity(st, odd.id).ok, `Failed forge ${odd.id}`);
  else Engine.grantOddity(st, odd.id, 0);
  while (st.oddities[odd.id] < odd.ranks.length - 1) {
    assert.ok(Engine.forgeOrUpgradeOddity(st, odd.id).ok, `Failed upgrade ${odd.id}`);
  }
}
assert.strictEqual(Object.keys(st.oddities).length, 13);
assert.strictEqual(st.oddities.baiguishi, 3, 'baiguishi max rank #00088');
assert.strictEqual(st.oddities.pickup, 5, 'pickup max rank #00199');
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

console.log('6) Exhaustive test across ALL 25 story + 31 random = 56 events...');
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
    t.anomalyMat = 20;
    t.sequenceLevel = 9;
    t.sequenceBranch = (choice.req && choice.req.branch) ? choice.req.branch : 'mist';
    t.vehicleTier = 5;
    t.oddities = {
      cleaver: 0, baiguishi: 0, pickup: 0, radio: 0, lighter: 0, crossbow: 0,
      lantern: 0, sunglasses: 0, butterfly: 0, blackheart: 0, obsession: 0, blackwuchang: 0, godshard: 0
    };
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

console.log('ALL TESTS PASSED! (56 events, 13 oddities, 15 zones, 3 branches DS1-9, 6 ally perks verified)');
