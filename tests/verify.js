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
    for (const k of Object.keys(obj)) {
      assertNoNaN(obj[k], `${prefix}.${k}`);
    }
  }
}

console.log('0) Checking zero remaining "Siêu Nhiên" strings & DOM ID parity...');
for (const rel of ['index.html', 'styles.css', 'js/data.js', 'js/engine.js', 'js/canvas.js', 'js/ui.js', 'js/audio.js']) {
  const txt = fs.readFileSync(path.join(ROOT, rel), 'utf8');
  assert.ok(!/siêu nhiên/i.test(txt), `Found forbidden "Siêu Nhiên" in ${rel}`);
}
const htmlSrc = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
const uiSrc = fs.readFileSync(path.join(ROOT, 'js/ui.js'), 'utf8');
const dynamicIds = new Set(['chkUseParts', 'btnUpgradeVehicle', 'btnRepayLoan', 'btnBorrowLoanTab', 'btnAdvanceSeq']);
const idRefs = [...new Set([...uiSrc.matchAll(/\$\('([^']+)'\)/g)].map(m => m[1]))];
const missingIds = idRefs.filter(id => !dynamicIds.has(id) && !htmlSrc.includes(`id="${id}"`));
assert.deepStrictEqual(missingIds, [], `Missing DOM IDs in index.html: ${missingIds.join(', ')}`);
console.log(`   DOM ID parity OK (${idRefs.length} refs checked)`);

console.log('1) Testing initial state & 12 zones / 3000km goal...');
assert.strictEqual(Data.GOAL_KM, 3000);
assert.strictEqual(Data.ZONES.length, 12);
assert.strictEqual(Data.ODDITIES.length, 12);
assert.strictEqual(Data.STORY_EVENTS.length, 18);
const sNorm = Engine.createInitialState('normal');
const sHard = Engine.createInitialState('bloodmoon');
assert.ok(sHard.food < sNorm.food);
assertNoNaN(sNorm);
assertNoNaN(sHard);

console.log('2) Testing migrateState from legacy v1 save...');
const v1Save = {
  version: 1,
  difficulty: 'normal',
  day: 12,
  hour: 8,
  distanceKm: 420,
  kp: 850,
  npcAffinity: { chuche: 40 },
  oddities: { cleaver: 0 }
};
const migrated = Engine.migrateState(v1Save);
assert.strictEqual(migrated.version, 2);
assert.strictEqual(migrated.distanceKm, 420);
assert.strictEqual(migrated.npcAffinity.chuche, 40);
assert.strictEqual(typeof migrated.npcAffinity.jiangrou, 'number');
assert.strictEqual(typeof migrated.npcAffinity.xuwan_fan, 'number');
assertNoNaN(migrated);

console.log('3) Testing Vehicle upgrades Tier 0 -> Tier 5 (Pickup #02899 -> #00899 -> #00785)...');
let st = Engine.createInitialState('normal');
st.kp = 100000;
st.parts = 40;
st.food = 800;
st.water = 800;
for (let target = 1; target <= 5; target++) {
  const cost = Engine.getVehicleUpgradeCost(st, true);
  assert.strictEqual(cost.tier, target);
  assert.ok(Engine.startVehicleUpgrade(st, true).ok);
  let guard = 0;
  while (st.activeUpgrade && guard++ < 100) {
    st.activeEvent = null;
    st.hp = 100;
    st.sanity = 100;
    st.convoyGap = 0;
    st.distanceKm = 0;
    Engine.tickHour(st);
  }
  assert.ok(!st.activeUpgrade);
  assert.strictEqual(st.vehicleTier, target);
}
assert.strictEqual(st.oddities.pickup, 4, 'Tier 5 should promote pickup oddity to #00785 (rank 4)');
assertNoNaN(st);

console.log('4) Testing Sequence awakening Lv1 -> Lv6 (Phá Cục Giả) + Chấp Niệm 0213 discount...');
st = Engine.createInitialState('normal');
st.kp = 100000;
st.cigarettes = 150;
for (let lv = 1; lv <= 4; lv++) {
  assert.ok(Engine.unlockOrUpgradeSequence(st).ok);
  assert.strictEqual(st.sequenceLevel, lv);
}
const fullLv5Cost = Engine.getSequenceCost(st).kpCost;
Engine.grantOddity(st, 'obsession', 0);
const discountedLv5Cost = Engine.getSequenceCost(st).kpCost;
assert.ok(discountedLv5Cost < fullLv5Cost, 'Chấp Niệm 0213 should discount Sequence Lv5-6 cost');
assert.ok(Engine.unlockOrUpgradeSequence(st).ok);
assert.strictEqual(st.sequenceLevel, 5);
assert.ok(Engine.unlockOrUpgradeSequence(st).ok);
assert.strictEqual(st.sequenceLevel, 6);
assert.ok(Engine.useSmokeSkill(st, 'smoke_blade').ok);
assertNoNaN(st);

console.log('5) Testing all 12 Oddities forging/ranking & Hắc Vô Thường save...');
st = Engine.createInitialState('normal');
st.kp = 500000;
st.anomalyMat = 100;
for (const odd of Data.ODDITIES) {
  if (odd.forgeable) {
    assert.ok(Engine.forgeOrUpgradeOddity(st, odd.id).ok, `Failed to forge ${odd.id}`);
  } else {
    Engine.grantOddity(st, odd.id, 0);
  }
  while (st.oddities[odd.id] < odd.ranks.length - 1) {
    assert.ok(Engine.forgeOrUpgradeOddity(st, odd.id).ok, `Failed to upgrade ${odd.id}`);
  }
}
assert.strictEqual(Object.keys(st.oddities).length, 12);
// Test #00001 Hắc Vô Thường lethal HP save once
st.hp = 0;
assert.strictEqual(Engine.checkEndings(st), null, 'Hắc Vô Thường should block one lethal HP drop');
assert.ok(st.hp > 0);
assertNoNaN(st);

console.log('6) Exhaustive test across ALL 18 story & ' + Data.RANDOM_EVENTS.length + ' random events...');
const allEvents = [...Data.STORY_EVENTS, ...Data.RANDOM_EVENTS];
for (const ev of allEvents) {
  ev.choices.forEach((choice, idx) => {
    const testState = Engine.createInitialState('normal');
    testState.kp = 50000;
    testState.bolts = 20;
    testState.cigarettes = 30;
    testState.food = 60;
    testState.water = 60;
    testState.power = 60;
    testState.sequenceLevel = 6;
    testState.vehicleTier = 5;
    testState.oddities = {
      cleaver: 0, baiguishi: 0, pickup: 0, radio: 0, lighter: 0, crossbow: 0,
      lantern: 0, sunglasses: 0, butterfly: 0, blackheart: 0, obsession: 0, blackwuchang: 0
    };
    testState.npcAffinity = { chuche: 50, nana: 50, tieshi: 50, qiangzi: 0, pinkgirl: 50, jiangrou: 50, xuwan_fan: 50 };
    testState.activeEvent = ev;
    const res = Engine.applyEventChoice(testState, idx);
    assert.ok(res.ok, `Choice ${idx} failed in event ${ev.id}: ${res.msg}`);
    assertNoNaN(testState, `after:${ev.id}#${idx}`);
  });
}

console.log('7) Testing Mist death ending & Victory ending at 3000 km...');
st = Engine.createInitialState('normal');
st.convoyGap = 99;
st.driveMode = 'camp';
st.hour = 10;
Engine.tickHour(st);
assert.strictEqual(st.gameOver, 'mist');

st = Engine.createInitialState('normal');
st.distanceKm = 2995;
st.vehicleTier = 5;
st.driveMode = 'cruise';
st.power = 100;
Engine.tickHour(st);
assert.strictEqual(st.gameOver, 'victory');

console.log('ALL TESTS PASSED! (' + allEvents.length + ' events, 12 oddities, 12 zones, Seq 1-6 verified)');
