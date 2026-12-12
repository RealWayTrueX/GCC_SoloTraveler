import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';

const html = fs.readFileSync('docs/index.html', 'utf8');
const scripts = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)];
assert.ok(scripts.length >= 1, 'inline script must exist');
const code = scripts[scripts.length - 1][1];

// Extract pure data + pure math by running up to "// ================= LEAFLET MAP"
const purePart = code.split('// ================= LEAFLET MAP')[0];
const sandbox = {
  localStorage: { getItem: () => null, setItem: () => {}, removeItem: () => {} },
  console
};
vm.createContext(sandbox);
vm.runInContext(purePart + '\nthis.__exports = { DESTINATIONS, HOME_COORDS, haversineKm, buildCurvedArc };', sandbox);
const { DESTINATIONS, HOME_COORDS, haversineKm, buildCurvedArc } = sandbox.__exports;

test('has 38 destinations with valid unique schema, 3 photos, captions, and soloGuide', () => {
  assert.equal(DESTINATIONS.length, 38);
  assert.equal(DESTINATIONS.filter(d => d.tier === 'S').length, 13);
  assert.equal(DESTINATIONS.filter(d => d.tier === 'A').length, 13);
  assert.equal(DESTINATIONS.filter(d => d.tier === 'B').length, 7);
  assert.equal(DESTINATIONS.filter(d => d.tier === 'C').length, 5);

  const ids = new Set();
  const ranks = new Set();
  for (let i = 0; i < DESTINATIONS.length; i++) {
    const d = DESTINATIONS[i];
    assert.ok(!ids.has(d.id), `duplicate id ${d.id}`);
    ids.add(d.id);
    assert.equal(d.rank, i, `rank mismatch for ${d.id}: expected ${i}, got ${d.rank}`);
    ranks.add(d.rank);
    assert.match(d.iata, /^[A-Z]{3}$/, `invalid IATA for ${d.id}: ${d.iata}`);
    assert.ok(['S', 'A', 'B', 'C'].includes(d.tier));
    assert.equal(d.coords.length, 2);
    assert.ok(d.seasons.length >= 1);
    assert.ok(Array.isArray(d.imgs) && d.imgs.length === 3, `${d.id} must have 3 imgs`);
    assert.equal(d.img, d.imgs[0], `${d.id} img should match imgs[0]`);
    assert.ok(Array.isArray(d.captions) && d.captions.length === 3, `${d.id} must have 3 captions`);
    for (const url of d.imgs) {
      assert.match(url, /^https:\/\//, `invalid image url in ${d.id}: ${url}`);
    }
    assert.ok(d.soloGuide && d.soloGuide.transport.length > 20, `${d.id} missing soloGuide.transport`);
    assert.ok(d.soloGuide.stay.length > 20, `${d.id} missing soloGuide.stay`);
    assert.ok(d.soloGuide.hacks.length > 20, `${d.id} missing soloGuide.hacks`);
  }
});

test('strict privacy: zero mention of Australia / Australian visa anywhere in docs/index.html', () => {
  for (const forbidden of ['澳签', '澳大利亚', '澳洲', 'Australia', 'Australian']) {
    assert.ok(!html.includes(forbidden), `FORBIDDEN string "${forbidden}" found in docs/index.html`);
  }
});

test('zero raw Markdown syntax leaks in destination text', () => {
  for (const d of DESTINATIONS) {
    const texts = [
      d.name, d.summary, d.why,
      ...d.itinerary, ...d.tips, ...d.captions,
      d.soloGuide.transport, d.soloGuide.stay, d.soloGuide.hacks
    ];
    for (const t of texts) {
      assert.ok(!t.includes('**'), `raw bold markdown found in ${d.id}: ${t}`);
      assert.ok(!t.includes('`'), `raw backtick markdown found in ${d.id}: ${t}`);
    }
  }
});

test('factual, tier reclassification, and safety checks verified', () => {
  const byId = Object.fromEntries(DESTINATIONS.map(d => [d.id, d]));

  // S-tier & A-tier reclassifications
  assert.equal(byId.iceland.tier, 'S');
  assert.equal(byId.cappadocia.tier, 'S');
  assert.equal(byId.greece.tier, 'S');
  assert.ok(byId.greece.name.includes('克里特') && byId.greece.name.includes('扎金索斯'));
  assert.ok(!byId.greece.name.includes('圣托里尼'));
  assert.ok(byId.greece.imgs.every(u => !u.includes('Santorini') && !u.includes('Parthenon')));
  assert.ok(byId.greece.tips.some(t => t.includes('严禁登滩')), 'must include 2025-2026 Navagio beach closure rule');
  assert.equal(byId.kazbegi.tier, 'A');
  assert.equal(byId.almaty.tier, 'A');
  assert.equal(byId.nepal.tier, 'A');
  assert.equal(byId.madeira.tier, 'A');
  assert.equal(byId.namibia.tier, 'C');

  // 5 factual corrections verified
  assert.ok(byId.luxor.flightHrs >= 6, 'luxor reflects non-direct flight time');
  assert.ok(byId.dahab.visa.includes('15天'), 'dahab states official 15-day South Sinai exemption');
  assert.ok(byId.safari.budgetNum >= 15000, 'safari budget updated for $200/day peak Mara fee');
  assert.ok(byId.southafrica.visa.includes('925'), 'southafrica reflects ZAR 925 total ETA fee');
  assert.ok(byId.switzerland.budgetNum >= 10000, 'switzerland solo budget realistic');
  assert.ok(byId.norway.budgetNum >= 11000, 'norway solo budget realistic');

  // Existing invariants preserved
  assert.ok(!byId.croatia.tags.includes('避暑'));
  assert.ok(!byId.greece.seasons.includes('Q3'));
  assert.ok(byId.jordan.seasons.includes('Q1'));
  assert.ok(haversineKm(byId.croatia.coords, byId.balkans.coords) > 100);
  assert.ok(byId.socotra.flightHrs >= 5);
  assert.ok(!html.includes('cartocdn.com'), 'no watermarked CARTO tiles');
  assert.ok(!code.includes('confirm('), 'no native window.confirm');
  assert.ok(!code.includes('alert('), 'no native window.alert');
});

test('geo math & arc generation work accurately', () => {
  const cairo = DESTINATIONS.find(d => d.id === 'cairo');
  const km = haversineKm(HOME_COORDS, cairo.coords);
  assert.ok(km > 2300 && km < 2450, `expected AUH-CAI ~2377km, got ${km}`);
  const arc = buildCurvedArc(HOME_COORDS, cairo.coords, 20);
  assert.equal(arc.length, 21);
  assert.deepEqual(arc[0], HOME_COORDS);
  assert.deepEqual(arc[20], cairo.coords);
});
