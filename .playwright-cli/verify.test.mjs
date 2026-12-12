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
vm.runInContext(purePart + '\nthis.__exports = { DESTINATIONS, HOME_COORDS, haversineKm, buildCurvedArc, toLngLat, buildGeodesicLngLat, analyzeTimeWindow, evaluateDestCountryHoliday, scoreDestinationWeather, scoreDestinationForToday, selectDailyRecommendation };', sandbox);
const { DESTINATIONS, HOME_COORDS, haversineKm, buildCurvedArc, toLngLat, buildGeodesicLngLat, analyzeTimeWindow, evaluateDestCountryHoliday, scoreDestinationWeather, scoreDestinationForToday, selectDailyRecommendation } = sandbox.__exports;

test('has 34 curated destinations (S:13, A:15, B:2, C:4) with unique sequential ranks, 3 photos, captions, and soloGuide', () => {
  assert.equal(DESTINATIONS.length, 34);
  assert.equal(DESTINATIONS.filter(d => d.tier === 'S').length, 13);
  assert.equal(DESTINATIONS.filter(d => d.tier === 'A').length, 15);
  assert.equal(DESTINATIONS.filter(d => d.tier === 'B').length, 2);
  assert.equal(DESTINATIONS.filter(d => d.tier === 'C').length, 4);

  const ids = new Set();
  for (let i = 0; i < DESTINATIONS.length; i++) {
    const d = DESTINATIONS[i];
    assert.ok(!ids.has(d.id), `duplicate id ${d.id}`);
    ids.add(d.id);
    assert.equal(d.rank, i, `rank mismatch for ${d.id}: expected ${i}, got ${d.rank}`);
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

  for (const removedId of ['baku', 'trabzon', 'tunisia', 'prague', 'armenia', 'zanzibar']) {
    assert.ok(!ids.has(removedId), `removed filler destination "${removedId}" must not exist`);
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

  const shortHaul = DESTINATIONS.filter(d => d.tags.includes('短程特种兵'));
  assert.ok(shortHaul.length >= 10, `expected >= 10 short-haul destinations, got ${shortHaul.length}`);
  for (const d of shortHaul) {
    assert.ok(d.flightHrs <= 5, `短程特种兵 destination ${d.id} exceeds 5h flight (${d.flightHrs}h)`);
  }

  assert.ok(!byId.barcelona.tags.includes('短程特种兵'), 'Barcelona (7h) must not be tagged 短程特种兵');
  assert.ok(!byId.lisbon.tags.includes('短程特种兵'), 'Lisbon (8h) must not be tagged 短程特种兵');
  assert.ok(!byId.namibia.tags.includes('旅居'), 'Namibia overland tour must not be tagged 旅居');
  assert.ok(byId.balkans.tags.includes('旅居'), 'Balkans 2-hub slow stay must be tagged 旅居');

  assert.ok(DESTINATIONS.filter(d => d.tags.includes('水')).length >= 12);
  assert.ok(DESTINATIONS.filter(d => d.tags.includes('徒步')).length >= 15);
  assert.ok(DESTINATIONS.filter(d => d.tags.includes('旅居')).length >= 7);
  assert.equal(DESTINATIONS.filter(d => d.tags.includes('潜水')).length, 0, 'legacy 潜水 tag should be replaced by 水');

  assert.ok(byId.dahab.diveNote && byId.dahab.diveNote.detail.includes('AOW') && byId.dahab.diveNote.detail.includes('沉船'));
  assert.ok(byId.maldives.diveNote && byId.maldives.diveNote.detail.includes('AOW'));
  assert.ok(byId.saudi.diveNote && byId.saudi.diveNote.detail.includes('Ann Ann'));
  assert.ok(byId.jordan.diveNote && byId.jordan.diveNote.detail.includes('Cedar Pride'));
  assert.ok(byId.oman.diveNote && byId.oman.diveNote.detail.includes('Al Munassir'));
});

test('audit purification, tier reclassification, and factual safety checks verified', () => {
  const byId = Object.fromEntries(DESTINATIONS.map(d => [d.id, d]));

  assert.equal(byId.iceland.tier, 'S');
  assert.equal(byId.cappadocia.tier, 'S');
  assert.equal(byId.greece.tier, 'S');
  assert.equal(byId.barcelona.tier, 'S');
  assert.equal(byId.barcelona.iata, 'BCN');
  assert.ok(!byId.barcelona.seasons.includes('Q3'), 'Barcelona slice must avoid Jun-Aug peak heat/crowds');

  // Luxor moved from S to A with Dahab combo
  assert.equal(byId.luxor.tier, 'A');
  assert.ok(byId.luxor.flightHrs >= 6, 'luxor reflects non-direct flight time');

  // Purified Sicily (amalfi) & Andalusia (spain)
  assert.equal(byId.amalfi.iata, 'CTA');
  assert.ok(byId.amalfi.name.includes('西西里') && !byId.amalfi.name.includes('阿马尔菲'));
  assert.ok(byId.spain.name.includes('安达卢西亚') && !byId.spain.name.includes('马略卡'));
  assert.ok(!byId.spain.tags.includes('水') && byId.spain.tags.includes('徒步'));

  // Folded optional branches
  assert.ok(byId.safari.diveNote && byId.safari.diveNote.detail.includes('桑给巴尔'));
  assert.ok(byId.kazbegi.itinerary.some(s => s.includes('亚美尼亚')) || byId.kazbegi.tips.some(s => s.includes('亚美尼亚')));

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

  assert.ok(byId.dahab.visa.includes('15天'), 'dahab states official 15-day South Sinai exemption');
  assert.ok(byId.safari.budgetNum >= 15000, 'safari budget updated for $200/day peak Mara fee');
  assert.ok(byId.southafrica.visa.includes('925'), 'southafrica reflects ZAR 925 total ETA fee');
  assert.ok(byId.switzerland.budgetNum >= 10000, 'switzerland solo budget realistic');
  assert.ok(byId.norway.budgetNum >= 11000, 'norway solo budget realistic');

  assert.ok(!byId.croatia.tags.includes('避暑'));
  assert.ok(!byId.greece.seasons.includes('Q3'));
  assert.ok(byId.jordan.seasons.includes('Q1'));
  assert.ok(haversineKm(byId.croatia.coords, byId.balkans.coords) > 100, 'Croatia and Balkans pins must stay > 100km apart');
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

  const iceArc = buildCurvedArc(HOME_COORDS, iceland.coords, 40);
  const midLat = iceArc[20][0];
  const linearMidLat = (HOME_COORDS[0] + iceland.coords[0]) / 2;
  assert.ok(midLat > linearMidLat + 4, `expected great-circle midpoint (${midLat.toFixed(2)}) > linear midpoint + 4 (${(linearMidLat + 4).toFixed(2)})`);

  assert.deepEqual(Array.from(toLngLat([24.43, 54.65])), [54.65, 24.43]);
  const geo = buildGeodesicLngLat(HOME_COORDS, iceland.coords, 30);
  assert.equal(geo.length, 31);
  assert.ok(Math.abs(geo[0][0] - HOME_COORDS[1]) < 1e-6 && Math.abs(geo[0][1] - HOME_COORDS[0]) < 1e-6);
  assert.ok(Math.abs(geo[30][0] - iceland.coords[1]) < 1e-6 && Math.abs(geo[30][1] - iceland.coords[0]) < 1e-6);
});

test('KU academic calendar & UAE holiday window detection works accurately', () => {
  // Active KU Winter Break (Dec 25, 2026)
  const winter = analyzeTimeWindow(new Date(2026, 11, 25));
  assert.equal(winter.kind, 'active_long');
  assert.ok(winter.holidayName.includes('哈里发大学寒假'));
  assert.ok(winter.availableDays >= 10);

  // Upcoming KU Winter Break within 14 days (Dec 12, 2026 -> 9 days until Dec 21)
  const preWinter = analyzeTimeWindow(new Date(2026, 11, 12));
  assert.equal(preWinter.kind, 'upcoming_long');
  assert.equal(preWinter.daysUntil, 9);
  assert.ok(preWinter.label.includes('哈里发大学寒假'));

  // Active UAE National Day (Dec 2, 2026)
  const natDay = analyzeTimeWindow(new Date(2026, 11, 2));
  assert.equal(natDay.kind, 'active_short');
  assert.ok(natDay.holidayName.includes('国庆'));

  // Active KU Spring Break 2027 (Apr 6, 2027)
  const spring = analyzeTimeWindow(new Date(2027, 3, 6));
  assert.equal(spring.kind, 'active_long');
  assert.ok(spring.holidayName.includes('春假'));

  // Regular semester week (Oct 14, 2026)
  const normal = analyzeTimeWindow(new Date(2026, 9, 14));
  assert.equal(normal.kind, 'weekend');
  assert.equal(normal.availableDays, 4);
});

test('destination-country holiday, seasonal gates, and live weather scoring work accurately', () => {
  const byId = Object.fromEntries(DESTINATIONS.map(d => [d.id, d]));

  // Barcelona Sant Jordi festival boost
  const bcnSantJordi = evaluateDestCountryHoliday(byId.barcelona, new Date(2026, 3, 23));
  assert.ok(bcnSantJordi.score >= 15 && bcnSantJordi.note.includes('Sant Jordi'));

  // Socotra monsoon hard penalty in July
  const socotraJuly = evaluateDestCountryHoliday(byId.socotra, new Date(2026, 6, 15));
  assert.ok(socotraJuly.score <= -30);

  // Oman Salalah Khareef monsoon boost in August
  const omanAug = evaluateDestCountryHoliday(byId.oman, new Date(2026, 7, 10));
  assert.ok(omanAug.score >= 14 && omanAug.note.includes('Khareef'));

  // Weather scoring: clear cold Iceland aurora sky > thunderstorm
  const iceClear = scoreDestinationWeather(byId.iceland, { tempMax: 1, tempMin: -4, rain5d: 0, weatherCode: 0 });
  const iceStorm = scoreDestinationWeather(byId.iceland, { tempMax: 2, tempMin: -2, rain5d: 55, weatherCode: 95 });
  assert.ok(iceClear.score > iceStorm.score + 30);
  assert.equal(iceClear.isSevere, false);
  assert.equal(iceStorm.isSevere, true);
});

test('daily recommendation policy: 1/day lock, multi-day continuity, never visited, instant switch on visited', () => {
  const visited = { cairo: true };
  const day1 = new Date(2026, 11, 12);
  const day2 = new Date(2026, 11, 13);
  const day3 = new Date(2026, 11, 14);

  const weatherGood = {};
  DESTINATIONS.forEach(d => {
    weatherGood[d.id] = { tempMax: 22, tempMin: 14, rain5d: 0.5, weatherCode: 0 };
  });

  // Pre-weather placeholder (weatherLoaded: false) cleanly upgrades when live weather arrives with rain at initial pick
  const preWeather = selectDailyRecommendation(DESTINATIONS, visited, day1, {}, null);
  const preSaved = {
    dateKey: preWeather.dateKey,
    destId: preWeather.pick.id,
    streakDays: 1,
    firstDateKey: preWeather.firstDateKey,
    weatherLoaded: false
  };
  const rainyForInitial = { ...weatherGood, [preWeather.pick.id]: { tempMax: 4, tempMin: 0, rain5d: 35, weatherCode: 63 } };
  const upgraded = selectDailyRecommendation(DESTINATIONS, visited, day1, rainyForInitial, preSaved);
  assert.notEqual(upgraded.pick.id, preWeather.pick.id, 'live bad weather should upgrade initial pre-weather placeholder');
  assert.equal(upgraded.weatherLoaded, true);

  // Day 1: picks 1 unvisited destination (never cairo)
  const rec1 = selectDailyRecommendation(DESTINATIONS, visited, day1, weatherGood, null);
  assert.ok(rec1.pick && rec1.pick.id !== 'cairo');
  assert.equal(rec1.streakDays, 1);

  const saved1 = {
    dateKey: rec1.dateKey,
    destId: rec1.pick.id,
    streakDays: rec1.streakDays,
    firstDateKey: rec1.firstDateKey,
    weatherLoaded: true
  };

  // Same day reload: strictly locked to same pick
  const rec1Reload = selectDailyRecommendation(DESTINATIONS, visited, day1, weatherGood, saved1);
  assert.equal(rec1Reload.pick.id, rec1.pick.id);
  assert.equal(rec1Reload.streakDays, 1);

  // Day 2 & Day 3: continuous multi-day recommendation keeps same pick while unvisited & good weather
  const rec2 = selectDailyRecommendation(DESTINATIONS, visited, day2, weatherGood, saved1);
  assert.equal(rec2.pick.id, rec1.pick.id);
  assert.equal(rec2.streakDays, 2);

  const saved2 = {
    dateKey: rec2.dateKey,
    destId: rec2.pick.id,
    streakDays: rec2.streakDays,
    firstDateKey: rec2.firstDateKey,
    weatherLoaded: true
  };
  const rec3 = selectDailyRecommendation(DESTINATIONS, visited, day3, weatherGood, saved2);
  assert.equal(rec3.pick.id, rec1.pick.id);
  assert.equal(rec3.streakDays, 3);

  // Mark current pick as visited -> immediately switches to a DIFFERENT unvisited destination!
  const visitedNow = { ...visited, [rec1.pick.id]: true };
  const recAfterVisited = selectDailyRecommendation(DESTINATIONS, visitedNow, day3, weatherGood, saved2);
  assert.ok(recAfterVisited.pick);
  assert.notEqual(recAfterVisited.pick.id, rec1.pick.id);
  assert.notEqual(recAfterVisited.pick.id, 'cairo');
  assert.equal(recAfterVisited.streakDays, 1);

  // All destinations visited -> clean allVisited fallback
  const allDone = Object.fromEntries(DESTINATIONS.map(d => [d.id, true]));
  const recDone = selectDailyRecommendation(DESTINATIONS, allDone, day3, weatherGood, null);
  assert.equal(recDone.pick, null);
  assert.equal(recDone.allVisited, true);
});
