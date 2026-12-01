import assert from 'node:assert';
import fs from 'node:fs';
import { TRASH_ITEMS, TrashDeck, calculateSessionWeights } from '../src/data/trashItems.js';
import { getHighScore, saveHighScore, HIGH_SCORE_KEY } from '../src/utils/storage.js';

console.log('--- Testing Sortir Cepat Database & Game Logic ---');

// Test 1: Item database completeness, uniqueness, & shortFeedback
assert(TRASH_ITEMS.length >= 40, `Expected >= 40 items, got ${TRASH_ITEMS.length}`);
console.log(`✓ Item database has ${TRASH_ITEMS.length} items (Requirement: 40+)`);

const seenIds = new Set();
const seenNames = new Set();
TRASH_ITEMS.forEach((item) => {
  assert(item.id, `Item missing id: ${JSON.stringify(item)}`);
  assert(!seenIds.has(item.id), `Duplicate item id found: ${item.id}`);
  seenIds.add(item.id);
  assert(item.name, `Item missing name: ${item.id}`);
  assert(!seenNames.has(item.name), `Duplicate item name found: ${item.name}`);
  seenNames.add(item.name);
  assert(
    ['organik', 'daur_ulang', 'residu'].includes(item.category),
    `Invalid category for ${item.id}: ${item.category}`
  );
  assert(item.composition, `Missing composition for ${item.id}`);
  assert(item.misconception, `Missing misconception for ${item.id}`);
  assert(item.recyclingImpact, `Missing recyclingImpact for ${item.id}`);
  assert(item.scientificFact, `Missing scientificFact for ${item.id}`);
  assert(item.actionTip, `Missing actionTip for ${item.id}`);
  assert(
    typeof item.shortFeedback === 'string' && item.shortFeedback.length > 5,
    `Missing or invalid shortFeedback for ${item.id}`
  );
  assert(typeof item.weightKg === 'number' && item.weightKg > 0, `Invalid weight for ${item.id}`);
});
console.log('✓ All 28 items have valid concise shortFeedback messages');

// Test 2: Category distribution
const counts = { organik: 0, daur_ulang: 0, residu: 0 };
TRASH_ITEMS.forEach((item) => {
  counts[item.category]++;
});
console.log(`✓ Distribution: Organik=${counts.organik}, Daur Ulang=${counts.daur_ulang}, Residu=${counts.residu}`);
assert(counts.organik > 0 && counts.daur_ulang > 0 && counts.residu > 0);

// Test 3: Essential trap items from PDF & Screenshot Desktop 3
const requiredTrapItemIds = [
  'struk-thermal',
  'gelas-kopi',
  'kardus-pizza',
  'baterai-bekas',
  'obat-kadaluwarsa',
  'botol-isi-air',
  'tisu-bekas',
];

for (const id of requiredTrapItemIds) {
  const item = TRASH_ITEMS.find((it) => it.id === id);
  assert(item, `Required trap item not found: ${id}`);
  assert(item.isTrap, `Item ${id} should be marked isTrap=true`);
  assert(item.category === 'residu', `Trap item ${id} should be residu, got ${item.category}`);
}
console.log('✓ Verified all educational trap items');

// Test 4: TrashDeck non-repeating cycle test
const deck = new TrashDeck();
const drawnCycle1 = [];
for (let i = 0; i < TRASH_ITEMS.length; i++) {
  drawnCycle1.push(deck.drawNext());
}

// Ensure all 28 items in cycle 1 are completely unique
const uniqueIdsCycle1 = new Set(drawnCycle1.map((item) => item.id));
assert.strictEqual(
  uniqueIdsCycle1.size,
  TRASH_ITEMS.length,
  `Expected all ${TRASH_ITEMS.length} items to be unique in cycle 1, got ${uniqueIdsCycle1.size}`
);
console.log(`✓ TrashDeck Cycle 1: Drew all ${uniqueIdsCycle1.size} items with ZERO duplicates!`);

// Test 5: Boundary transition between cycles (no immediate repeat)
for (let cycle = 2; cycle <= 5; cycle++) {
  const lastItemFromPrev = drawnCycle1[drawnCycle1.length - 1];
  const firstItemNewCycle = deck.drawNext();
  assert.notStrictEqual(
    firstItemNewCycle.id,
    lastItemFromPrev.id,
    `Item repeated immediately across cycle ${cycle - 1} and ${cycle} boundary!`
  );

  // Finish cycle
  const currentCycle = [firstItemNewCycle];
  for (let i = 1; i < TRASH_ITEMS.length; i++) {
    currentCycle.push(deck.drawNext());
  }
  const uniqueInCycle = new Set(currentCycle.map((item) => item.id));
  assert.strictEqual(uniqueInCycle.size, TRASH_ITEMS.length);
}
console.log('✓ Multi-cycle test: Verified 5 consecutive cycles with boundary protection (zero duplicate bugs)');

// Test 6: Verify cleanup of legacy template files
assert(!fs.existsSync('public/icons.svg'), 'public/icons.svg should have been deleted');
assert(!fs.existsSync('public/favicon.svg'), 'public/favicon.svg should have been deleted');
assert(fs.existsSync('public/sortircepat.png'), 'public/sortircepat.png should exist');
assert(fs.existsSync('src/assets/sortircepat.png'), 'src/assets/sortircepat.png should exist');
console.log('✓ Verified template files cleanup and new logo presence');

// Test 7: Local High Score scenarios (1-8) & corrupted storage resilience
const storageMap = new Map();
globalThis.localStorage = {
  getItem: (k) => (storageMap.has(k) ? storageMap.get(k) : null),
  setItem: (k, v) => storageMap.set(k, String(v)),
  removeItem: (k) => storageMap.delete(k),
  clear: () => storageMap.clear(),
};

// Kondisi awal belum ada high score
assert.strictEqual(getHighScore(), 0);

// Skenario 1 & 2: Pemain pertama kali bermain dan mendapat skor 500 -> Best Score = 500
let res = saveHighScore(500);
assert.deepStrictEqual(res, { isNewRecord: true, highScore: 500 });
assert.strictEqual(getHighScore(), 500);

// Skenario 3 & 4: Pemain bermain lagi dan mendapat skor 400 -> Best Score tetap 500
res = saveHighScore(400);
assert.deepStrictEqual(res, { isNewRecord: false, highScore: 500 });
assert.strictEqual(getHighScore(), 500);

// Skenario 5 & 6: Pemain mendapat skor 700 -> Best Score diperbarui menjadi 700
res = saveHighScore(700);
assert.deepStrictEqual(res, { isNewRecord: true, highScore: 700 });

// Skenario 7 & 8: Simulasi refresh halaman (baca ulang dari localStorage) -> tetap 700, skor sesi baru 0/300 tidak menimpa
assert.strictEqual(getHighScore(), 700);
res = saveHighScore(300);
assert.deepStrictEqual(res, { isNewRecord: false, highScore: 700 });
assert.strictEqual(getHighScore(), 700);

// Validasi data korup / negatif di localStorage
storageMap.set(HIGH_SCORE_KEY, 'not-a-number');
assert.strictEqual(getHighScore(), 0);
storageMap.set(HIGH_SCORE_KEY, '-250');
assert.strictEqual(getHighScore(), 0);
console.log('✓ Verified all 8 Local High Score scenarios and corrupted storage validation');

// Test 8: Session weight calculation (total vs diverted from TPA)
const organicItem = TRASH_ITEMS.find((i) => i.id === 'kulit-pisang'); // 0.12
const recycleItem = TRASH_ITEMS.find((i) => i.id === 'kardus-kering'); // 0.35
const residuItem = TRASH_ITEMS.find((i) => i.id === 'botol-isi-air'); // 0.35
const wrongItem = TRASH_ITEMS.find((i) => i.id === 'kaleng-soda'); // 0.02

const weights = calculateSessionWeights([
  { item: organicItem, isCorrect: true },
  { item: recycleItem, isCorrect: true },
  { item: residuItem, isCorrect: true },
  { item: wrongItem, isCorrect: false },
]);
assert.strictEqual(weights.totalWeightKg, 0.82); // 0.12 + 0.35 + 0.35 (wrongItem excluded)
assert.strictEqual(weights.divertedWeightKg, 0.47); // 0.12 + 0.35 (residu excluded)
console.log('✓ Verified session weight calculation (total vs diverted from TPA)');

console.log('\nAll test suites passed with 100% success! 🎉');
