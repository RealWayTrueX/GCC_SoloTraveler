import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';

const html = fs.readFileSync('docs/index.html', 'utf8');
const scripts = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)];
assert.ok(scripts.length >= 1, 'inline script must exist');
const code = scripts[scripts.length - 1][1];

// Extract pure data + pure math by running up to "// ================= MAPLIBRE 3D GLOBE ENGINE"
const purePart = code.split('// ================= MAPLIBRE 3D GLOBE ENGINE')[0];
const sandbox = {
  localStorage: { getItem: () => null, setItem: () => {}, removeItem: () => {} },
  console
};
vm.createContext(sandbox);
vm.runInContext(purePart + '\nthis.__exports = { DESTINATIONS, HOME_COORDS, haversineKm, buildCurvedArc, toLngLat, buildGeodesicLngLat };', sandbox);
const { DESTINATIONS, HOME_COORDS, haversineKm, buildCurvedArc, toLngLat, buildGeodesicLngLat } = sandbox.__exports;

test('has 40 destinations with valid unique schema, 3 photos, captions, and soloGuide', () => {
  assert.equal(DESTINATIONS.length, 40);
  assert.equal(DESTINATIONS.filter(d => d.tier === 'S').length, 14);
  assert.equal(DESTINATIONS.filter(d => d.tier === 'A').length, 14);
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
      d.soloGuide.transport, d.soloGuide.stay, d.soloGuide.hacks,
      ...(d.diveNote ? [d.diveNote.badge, d.diveNote.title, d.diveNote.detail] : [])
    ];
    for (const t of texts) {
      assert.ok(!t.includes('**'), `raw bold markdown found in ${d.id}: ${t}`);
      assert.ok(!t.includes('`'), `raw backtick markdown found in ${d.id}: ${t}`);
    }
  }
});

test('gameplay filter tags (水/徒步/旅居/短程特种兵) and dive progression roadmap verified', () => {
  const byId = Object.fromEntries(DESTINATIONS.map(d => [d.id, d]));

  assert.ok(!html.includes('OW潜水'), 'old OW潜水 label must be removed');
  assert.ok(html.includes('data-tag="水"'));
  assert.ok(html.includes('data-tag="徒步"'));
  assert.ok(html.includes('data-tag="旅居"'));
  assert.ok(html.includes('data-tag="短程特种兵"'));

  assert.ok(DESTINATIONS.filter(d => d.tags.includes('水')).length >= 12);
  assert.ok(DESTINATIONS.filter(d => d.tags.includes('徒步')).length >= 15);
  assert.ok(DESTINATIONS.filter(d => d.tags.includes('旅居')).length >= 8);
  assert.ok(DESTINATIONS.filter(d => d.tags.includes('短程特种兵')).length >= 12);
  assert.equal(DESTINATIONS.filter(d => d.tags.includes('潜水')).length, 0, 'legacy 潜水 tag should be replaced by 水');

  assert.ok(byId.dahab.diveNote && byId.dahab.diveNote.detail.includes('AOW') && byId.dahab.diveNote.detail.includes('沉船'));
  assert.ok(byId.maldives.diveNote && byId.maldives.diveNote.detail.includes('AOW'));
  assert.ok(byId.saudi.diveNote && byId.saudi.diveNote.detail.includes('Ann Ann'));
  assert.ok(byId.jordan.diveNote && byId.jordan.diveNote.detail.includes('Cedar Pride'));
  assert.ok(byId.oman.diveNote && byId.oman.diveNote.detail.includes('Al Munassir'));
});

test('factual, tier reclassification, and safety checks verified', () => {
  const byId = Object.fromEntries(DESTINATIONS.map(d => [d.id, d]));

  assert.equal(byId.iceland.tier, 'S');
  assert.equal(byId.cappadocia.tier, 'S');
  assert.equal(byId.greece.tier, 'S');
  assert.equal(byId.barcelona.tier, 'S');
  assert.equal(byId.barcelona.iata, 'BCN');
  assert.ok(!byId.barcelona.seasons.includes('Q3'), 'Barcelona slice must avoid Jun-Aug peak heat/crowds');
  assert.equal(byId.lisbon.tier, 'A');
  assert.equal(byId.lisbon.iata, 'LIS');
  assert.ok(byId.lisbon.name.includes('里斯本') && byId.lisbon.name.includes('辛特拉'));
  assert.ok(byId.greece.name.includes('克里特') && byId.greece.name.includes('扎金索斯'));
  assert.ok(!byId.greece.name.includes('圣托里尼'));
  assert.ok(byId.greece.imgs.every(u => !u.includes('Santorini') && !u.includes('Parthenon')));
  assert.ok(byId.greece.tips.some(t => t.includes('严禁登滩')), 'must include 2025-2026 Navagio beach closure rule');
  assert.equal(byId.kazbegi.tier, 'A');
  assert.equal(byId.almaty.tier, 'A');
  assert.equal(byId.nepal.tier, 'A');
  assert.equal(byId.madeira.tier, 'A');
  assert.equal(byId.namibia.tier, 'C');

  assert.ok(byId.luxor.flightHrs >= 6, 'luxor reflects non-direct flight time');
  assert.ok(byId.dahab.visa.includes('15天'), 'dahab states official 15-day South Sinai exemption');
  assert.ok(byId.safari.budgetNum >= 15000, 'safari budget updated for $200/day peak Mara fee');
  assert.ok(byId.southafrica.visa.includes('925'), 'southafrica reflects ZAR 925 total ETA fee');
  assert.ok(byId.switzerland.budgetNum >= 10000, 'switzerland solo budget realistic');
  assert.ok(byId.norway.budgetNum >= 11000, 'norway solo budget realistic');

  assert.ok(!byId.croatia.tags.includes('避暑'));
  assert.ok(!byId.greece.seasons.includes('Q3'));
  assert.ok(byId.jordan.seasons.includes('Q1'));
  assert.ok(haversineKm(byId.croatia.coords, byId.balkans.coords) > 100);
  assert.ok(byId.socotra.flightHrs >= 5);
  assert.ok(!html.includes('cartocdn.com'), 'no watermarked CARTO tiles');
  assert.ok(!html.includes('leaflet@'), 'legacy Leaflet CDN must be removed');
  assert.ok(html.includes('maplibre-gl@5.6.0'), 'MapLibre GL JS 5.6.0 must be configured');
  assert.ok(html.includes('proj-toggle-btn'), '3D/2D projection toggle button must exist');
  assert.ok(!code.includes('confirm('), 'no native window.confirm');
  assert.ok(!code.includes('alert('), 'no native window.alert');
});

test('true spherical great-circle math & GeoJSON coordinate conversion work accurately', () => {
  const cairo = DESTINATIONS.find(d => d.id === 'cairo');
  const iceland = DESTINATIONS.find(d => d.id === 'iceland');
  const km = haversineKm(HOME_COORDS, cairo.coords);
  assert.ok(km > 2300 && km < 2450, `expected AUH-CAI ~2377km, got ${km}`);

  const arc = buildCurvedArc(HOME_COORDS, cairo.coords, 20);
  assert.equal(arc.length, 21);
  assert.ok(Math.abs(arc[0][0] - HOME_COORDS[0]) < 1e-6 && Math.abs(arc[0][1] - HOME_COORDS[1]) < 1e-6);
  assert.ok(Math.abs(arc[20][0] - cairo.coords[0]) < 1e-6 && Math.abs(arc[20][1] - cairo.coords[1]) < 1e-6);

  // Spherical great-circle from AUH (24.43N, 54.65E) to Iceland (64.15N, -21.94W)
  // must arch significantly NORTH of the linear latitude midpoint (~44.29N)
  const iceArc = buildCurvedArc(HOME_COORDS, iceland.coords, 40);
  const midLat = iceArc[20][0];
  const linearMidLat = (HOME_COORDS[0] + iceland.coords[0]) / 2;
  assert.ok(midLat > linearMidLat + 4, `expected great-circle midpoint (${midLat.toFixed(2)}) > linear midpoint + 4 (${(linearMidLat + 4).toFixed(2)})`);

  // Verify [lng, lat] order for MapLibre GeoJSON
  assert.deepEqual(Array.from(toLngLat([24.43, 54.65])), [54.65, 24.43]);
  const geo = buildGeodesicLngLat(HOME_COORDS, iceland.coords, 30);
  assert.equal(geo.length, 31);
  assert.ok(Math.abs(geo[0][0] - HOME_COORDS[1]) < 1e-6 && Math.abs(geo[0][1] - HOME_COORDS[0]) < 1e-6);
  assert.ok(Math.abs(geo[30][0] - iceland.coords[1]) < 1e-6 && Math.abs(geo[30][1] - iceland.coords[0]) < 1e-6);
});
