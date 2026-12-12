/* Word Vault 2.0 — daily word unscramble puzzle with 60 Second Rush. Plain JS, no dependencies. */
(function () {
'use strict';
// First 16 daily vaults: FINAL|final clue|five words (3-7 letters, in order):clue. The capital letter in each word is extracted.
var DAILY = [
"BRASS|Golden alloy of gleaming fittings|weB:A spider's trap|Safe:Strongbox for valuables|guArd:Sentry on watch|secRet:Kept hidden from others|Shackle:Curved bar of a padlock",
"VAULT|A bank's strongest room|hUt:Small simple shelter|Lock:It opens with a key|riVet:Metal pin joining steel plates|bAsket:Woven picnic carrier|lanTern:Portable light with a handle",
"CHIME|Sound of a clock striking|Elf:Santa's little helper|Clue:Hint for a detective|Music:Melody and rhythm|sprIng:Season after winter|wHisper:Speak very softly",
"PRIZE|Reward for the winner|Zip:Jacket fastener|foRk:Pronged eating utensil|Piano:Instrument with 88 keys|puzzlE:Brain teaser to solve|vIctory:Triumphant win",
"STORM|Thunder, wind and rain|bOx:Cardboard container|Moth:Night flyer drawn to light|River:Water flowing to the sea|Tunnel:Passage dug through a hill|monSoon:Season of heavy rains",
"QUEST|A hero's long search|cUp:Small vessel for tea|Quiz:Short test of knowledge|Swamp:Boggy wetland|knighT:Armoured rider with a lance|journEy:Long trip from place to place",
"GLOBE|Spinning model of the Earth|Egg:Breakfast item in a shell|Bulb:It lights up a lamp|Onion:Layered vegetable that brings tears|isLand:Land surrounded by water|voyaGer:Long-distance traveller",
"FLAME|Tongue of fire|Fog:Thick low mist|Lynx:Wild cat with tufted ears|Ember:Glowing remnant in the hearth|Magnet:It attracts iron|volcAno:Mountain that erupts",
"CROWN|Jewelled headwear for a coronation|Wig:Hairpiece|kiNg:Ruler on a throne|Royal:Regal, like a prince or princess|palaCe:Grand official residence|mOnarch:Sovereign head of state",
"JEWEL|Precious cut stone|Jam:Fruity spread for toast|opaL:Milky iridescent gemstone|Watch:Timepiece on a wrist|bronzE:Third-place medal metal|pEndant:Ornament hanging from a necklace",
"COMET|Icy traveller with a glowing tail|Eve:Day before a holiday|Twin:One of a matching pair|Orbit:Path around a star|roCket:Launch vehicle to space|Mercury:Planet closest to the Sun",
"MAGIC|A conjurer's art|Imp:Mischievous little sprite|Myth:Ancient legend|triCk:Sleight of hand|wizArd:Spell-casting sage|juGgler:Performer keeping balls in the air",
"HONEY|Sweet golden spread from a comb|bEe:Striped pollinator|Hive:Home of a colony|sYrup:Thick sweet topping for pancakes|pOllen:Fine yellow flower dust|buzziNg:Humming like an insect",
"BEACH|Sandy shore|Eel:Slippery snake-like fish|Buoy:Floating marker at sea|Algae:Green pond growth|sHrimp:Small pink crustacean|Captain:Commander of a ship",
"GLOVE|Covering for a hand|loG:Fuel for a fireplace|wOol:Sheep's fleece|chiLl:Unpleasant coldness|wintEr:Coldest season|shiVers:Trembles from the cold",
"LUCKY|Blessed by good fortune|Key:It turns in a lock|Club:Suit of black cards|Yacht:Elegant sailing vessel|gambLe:Risk money on chance|fortUne:Vast wealth or fate"
];
// Secret words for generated daily vaults (day 17 onwards, in this order) and practice vaults.
var EXTRA = [
"CABIN|Small wooden house in the woods","ROBIN|Red-breasted garden bird","BRICK|Baked clay building block","PLANT|Leafy thing in a pot",
"WORLD|The planet we all share","MONEY|Coins and banknotes","TOKEN|Small disc used instead of a coin","CANDY|Sugary treat",
"HOTEL|Place to stay overnight","PILOT|One who flies a plane","BLOOM|Flower in full display","CHAIR|Seat with a back",
"UNCLE|A parent's brother","TULIP|Dutch spring flower","YOUTH|The time of being young","ANKLE|Joint above the foot",
"MERCY|Compassion shown to the defeated","OLIVE|Small fruit pressed for oil","EMPTY|Containing nothing","ROBOT|Mechanical helper",
"HABIT|Routine that is hard to break","NOVEL|Long work of fiction","GIANT|Enormous fairy-tale being","TRAIN|Carriages pulled along rails",
"LIGHT|It banishes the dark","POWER|Strength or electricity","BRAVE|Showing courage","CLOCK|It tells the time",
"KOALA|Eucalyptus-munching marsupial","LUNCH|Midday meal","QUILT|Patchwork bed cover","RADIO|Wireless broadcast receiver",
"SUGAR|Sweet crystals for tea","THUMB|Shortest digit on a hand","VOICE|What a singer uses","WAGON|Four-wheeled cart",
"YOUNG|Not old","CHALK|Blackboard writing stick","DRINK|Something to sip","FLOCK|Group of sheep or birds",
"HURRY|Move with haste","IVORY|Creamy white of piano keys","JUDGE|One who presides in court","KNOCK|Rap on a door",
"MOVIE|Film at the cinema","PANDA|Black and white bamboo eater","SWIFT|Very fast","PROUD|Pleased with an achievement"
];
// Extra bolt words by length (3, 4, 5, 6, 7 letters) for generated vaults, practice and Rush.
var WORDS = [
"SKY:Blue expanse overhead|FOX:Cunning red-furred animal|JOB:Paid work|GYM:Place to work out|PIG:Farm animal that oinks|COW:Animal that moos|HEN:Egg-laying farm bird|ICE:Frozen water|OAK:Tree that grows from an acorn|JUG:Pitcher for water|MUD:Wet, sticky earth|FLY:Buzzing insect|TOY:Child's plaything|HAT:Worn on the head|MIX:Stir together|WAX:Candle material|ZOO:Park of wild animals|CUB:Young bear or lion|SIX:Half a dozen|KID:Young goat or child|PEN:Writing tool with ink|IVY:Climbing evergreen plant|FUR:Animal's soft coat|RUG:Small floor covering",
"FROG:Pond hopper that croaks|DUCK:Bird that quacks|GOLD:Precious yellow metal|JUMP:Leap into the air|HAWK:Sharp-eyed bird of prey|MILK:White drink from a cow|WIND:Moving air|FISH:Swimmer with fins and gills|BIRD:Feathered flyer|CAVE:Hollow in a rock face|BOOK:Bound pages to read|HELP:Give assistance|YOGA:Stretching exercise from India|KIWI:Fuzzy green fruit|TAXI:Cab for hire|JOKE:Something told for a laugh|DESK:Table for working at|PUMP:It inflates a tyre|GIFT:Present for someone|HOPE:Wish for the best|VIEW:Scenery from a window|ROOF:Top of a house|NAVY:A country's fleet|ZERO:Nothing at all",
"TIGER:Striped big cat|HOUSE:Building to live in|QUEEN:Female monarch|ZEBRA:Striped African grazer|JUICE:Drink squeezed from fruit|MOUSE:Small rodent or computer pointer|FRUIT:Apples and pears, for example|WHALE:Largest sea mammal|PIZZA:Italian pie with toppings|TOWEL:Cloth for drying off|KNIFE:Blade for cutting food|DANCE:Move to music|BISON:Shaggy plains grazer|VIDEO:Moving pictures on a screen|EAGLE:Majestic bird of prey|FLOUR:Powder for baking bread|WHEAT:Grain ground for flour|TRUCK:Heavy goods vehicle|GHOST:Spooky spirit|JELLY:Wobbly dessert|PUPPY:Young dog|DAISY:Small white meadow flower|BADGE:Pin showing membership|HIPPO:Hefty river dweller, for short",
"BRIDGE:Crossing over a river|DRAGON:Fire-breathing beast|JUNGLE:Dense tropical forest|MONKEY:Tree-swinging primate|ORANGE:Citrus fruit and a colour|PENCIL:Writing tool with graphite|RABBIT:Long-eared hopper|TURTLE:Reptile with a shell|WINDOW:Glass opening in a wall|YELLOW:Colour of a banana|BUTTON:Shirt fastener|CANDLE:Wax stick with a wick|GUITAR:Six-stringed instrument|HAMMER:Tool for driving nails|KITTEN:Young cat|MIRROR:Glass that shows your reflection|PEPPER:Spicy partner of salt|PLANET:World circling a star|TICKET:Pass for a journey or show|VIOLIN:Bowed string instrument|WALNUT:Wrinkled brain-shaped nut|ANCHOR:It holds a ship in place|BOTTLE:Glass container with a neck|COFFEE:Morning brew",
"BALLOON:Inflated party decoration|CHIMNEY:Smoke escapes through it|DOLPHIN:Playful sea mammal|FACTORY:Building where goods are made|GIRAFFE:Tallest land animal|HARVEST:Gathering of crops|LIBRARY:Building full of books|MYSTERY:Puzzling unsolved case|NETWORK:Connected system|OCTOPUS:Eight-armed sea creature|PENGUIN:Flightless Antarctic bird|RAINBOW:Arc of colours after rain|TRUMPET:Brass instrument with valves|VILLAGE:Small rural settlement|WHISTLE:Referee's signal|BLANKET:Warm bed cover|COMPASS:It always points north|DIAMOND:Hardest gemstone|FEATHER:Part of a bird's plumage|HOLIDAY:Time off for a trip|JUSTICE:Fairness under the law|KINGDOM:Realm of a monarch|PYRAMID:Ancient Egyptian tomb|MACHINE:Device with moving parts"
];
var LINK = 'https://wordunscramble.eu/daily-word-game/', KEY = 'wordVault.v1', EPOCH = Date.UTC(2026, 11, 12) / 864e5, N = DAILY.length, RUSH_MS = 60000;

function parse(s) {
  var p = s.split('|');
  return { final: p[0], clue: p[1], words: p.slice(2).map(function (x) {
    var q = x.split(':'); return { w: q[0].toUpperCase(), m: q[0].search(/[A-Z]/), clue: q[1] };
  }) };
}
function rng(seed) { // mulberry32
  var a = seed >>> 0;
  return function () { a = a + 0x6D2B79F5 | 0; var t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
}
function shuf(arr, r) { var a = arr.slice(), i, j, t; for (i = a.length - 1; i > 0; i--) { j = Math.floor(r() * (i + 1)); t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
function scramble(word, r) { var o, n = 0; do { o = shuf(word.split(''), r); } while (o.join('') === word && ++n < 60); return o; }
function sorted(s) { return s.split('').sort().join(''); }
// Returns '' when a puzzle is solvable: lengths 3..7 in order and marked letters are an anagram of the final word.
function validate(p) {
  if (!p || !/^[A-Z]{5}$/.test(p.final) || p.words.length !== 5 || !p.clue) return 'bad final';
  var ex = '';
  for (var i = 0; i < 5; i++) {
    var w = p.words[i];
    if (!/^[A-Z]+$/.test(w.w) || w.w.length !== i + 3 || w.m < 0 || w.m >= w.w.length || !w.clue) return 'bad word ' + w.w;
    ex += w.w[w.m];
  }
  return sorted(ex) === sorted(p.final) ? '' : 'extraction ' + ex + ' != ' + p.final;
}
function perms(a) { if (a.length < 2) return [a]; var o = []; a.forEach(function (x, i) { perms(a.slice(0, i).concat(a.slice(i + 1))).forEach(function (p) { o.push([x].concat(p)); }); }); return o; }
// Word pool by length. Each word belongs to half 0 or 1, so vaults on consecutive days never share a word.
var PERMS = perms([0, 1, 2, 3, 4]), POOL = [[], [], [], [], []];
DAILY.forEach(function (s) { parse(s).words.forEach(function (w, k) { POOL[k].push({ w: w.w, clue: w.clue }); }); });
WORDS.forEach(function (s, k) { s.split('|').forEach(function (x) { var q = x.split(':'); POOL[k].push({ w: q[0], clue: q[1] }); }); });
POOL.forEach(function (p) { p.forEach(function (w, i) { w.c = i % 2; }); });
// Builds a vault for a secret word: one pool word per length, each holding one letter of the secret. Null when impossible.
function build(fin, r, half, ban) {
  var all = shuf(PERMS, r), a, k;
  for (a = 0; a < all.length; a++) {
    var words = [];
    for (k = 0; k < 5; k++) {
      var ch = fin.final[all[a][k]], c = shuf(POOL[k], r).filter(function (w) { return w.w.indexOf(ch) >= 0 && (half < 0 || w.c === half) && !(ban && ban[w.w]); })[0];
      if (!c) break;
      var at = []; c.w.split('').forEach(function (x, i) { if (x === ch) at.push(i); });
      words.push({ w: c.w, m: at[Math.floor(r() * at.length)], clue: c.clue });
    }
    if (words.length === 5) return { final: fin.final, clue: fin.clue, words: words };
  }
  return null;
}
function banOf(p) { var b = {}; p.words.forEach(function (w) { b[w.w] = 1; }); return b; }
// The vault for a UTC day: 16 hand-made vaults first, then deterministic generated ones that never reuse those boards.
function dailyPuzzle(day) {
  var n = day - EPOCH;
  if (n >= 0 && n < N) return parse(DAILY[n]);
  var g = n < 0 ? -n : n - N, fin = parse(EXTRA[g % EXTRA.length]), r = rng(day * 7919 + 13);
  return build(fin, r, g % 2, n === N ? banOf(parse(DAILY[N - 1])) : null) || build(fin, r, -1) || parse(DAILY[g % N]);
}
// A practice vault that never uses today's secret word or bolt words.
function practicePuzzle(seed, day) {
  var r = rng(seed), t = dailyPuzzle(day), ban = banOf(t), fs = shuf(EXTRA.concat(DAILY), r), i, fin, p;
  for (i = 0; i < fs.length; i++) { fin = parse(fs[i]); if (fin.final !== t.final && (p = build(fin, r, -1, ban))) return p; }
  return dailyPuzzle(day + 2 + Math.floor(r() * 300));
}
// The word sequence of one Rush: short words first, no repeats.
function rushWords(seed) {
  var r = rng(seed), q = POOL.map(function (p) { return shuf(p, r); }), at = [0, 0, 0, 0, 0], L = [3, 3, 4, 4, 5, 4, 5, 5, 6, 5, 6, 7], out = [], i, k;
  q[2] = shuf(q[2].concat(EXTRA.map(function (s) { var p = s.split('|'); return { w: p[0], clue: p[1] }; })), r);
  for (i = 0; i < 90; i++) { k = (i < L.length ? L[i] : 4 + Math.floor(r() * 4)) - 3; out.push(q[k][at[k]++ % q[k].length]); }
  return out;
}
function rushPoints(len, combo) { return Math.round(len * 10 * (1 + (Math.min(combo, 5) - 1) / 2)); }
function levelXP(L) { return 20 * L * (L - 1); }
function levelOf(xp) { var L = Math.max(1, Math.floor((1 + Math.sqrt(1 + xp / 5)) / 2)); while (levelXP(L + 1) <= xp) L++; while (L > 1 && levelXP(L) > xp) L--; return L; }
function rankOf(L) { return L <= 5 ? 'Beginner' : L <= 10 ? 'Word Hunter' : L <= 20 ? 'Code Breaker' : L <= 35 ? 'Vault Expert' : L <= 50 ? 'Word Master' : 'Legendary'; }
// Daily missions: [day counter, target, XP, text]. Every day has the first one plus two others.
var MIS = [['dw', 1, 40, 'Crack today\u2019s Daily Vault'], ['w', 12, 30, 'Solve 12 words in any mode'], ['rw', 8, 30, 'Solve 8 words in 60 Second Rush'], ['rs', 800, 35, 'Score 800 in one Rush'], ['cb', 5, 30, 'Chain a 5-word combo in Rush'], ['pf', 1, 40, 'Crack the Daily Vault without letter hints'], ['pw', 1, 25, 'Crack a practice vault']];
function missionsFor(day) { var r = shuf([1, 2, 3, 4, 5, 6], rng(day * 97 + 5)); return [0, r[0], r[1]]; }
if (typeof module !== 'undefined' && module.exports) module.exports = { DAILY: DAILY.map(parse), EXTRA: EXTRA, POOL: POOL, MIS: MIS, N: N, EPOCH: EPOCH, validate: validate, dailyPuzzle: dailyPuzzle, practicePuzzle: practicePuzzle, scramble: scramble, rng: rng, rushWords: rushWords, rushPoints: rushPoints, levelOf: levelOf, levelXP: levelXP, rankOf: rankOf, missionsFor: missionsFor };
if (typeof document === 'undefined') return;

// ---------- storage ----------
function num(v, d) { return typeof v === 'number' && isFinite(v) && v >= 0 ? Math.floor(v) : d; }
function arr(a, n, max) { var o = [], i; for (i = 0; i < n; i++) o[i] = Math.min(num(a && +a[i], 0), max); return o; }
function cleanRun(g) {
  if (!g || typeof g !== 'object' || !Array.isArray(g.solved) || !Array.isArray(g.hints) || typeof g.id !== 'number') return null;
  var o = { id: g.id, solved: arr(g.solved, 5, 1), hints: arr(g.hints, 6, 7), clues: arr(g.clues, 6, 1), rw: arr(g.rw, 6, 1), cur: Math.min(num(g.cur, 0), 5), t: num(g.t, 0), xp: num(g.xp, 0), done: g.done === true, started: g.started === true };
  if (Number.isInteger(g.boardDay)) o.boardDay = g.boardDay;
  if (o.done) o.solved = [1, 1, 1, 1, 1];
  return o;
}
function cleanRush(r) {
  if (!r || typeof r !== 'object' || typeof r.seed !== 'number' || typeof r.end !== 'number') return null;
  return { seed: num(r.seed, 1), end: Math.min(r.end, Date.now() + RUSH_MS), i: num(r.i, 0), score: num(r.score, 0), combo: num(r.combo, 0), max: num(r.max, 0), n: num(r.n, 0), skips: num(r.skips, 0), xp: num(r.xp, 0) };
}
function newDay(t) { return { id: t, w: 0, rw: 0, rs: 0, cb: 0, dw: 0, pf: 0, pw: 0, c: [0, 0, 0] }; }
function load() {
  var d = { sound: false, stats: { played: 0, won: 0, streak: 0, best: 0, perfect: 0, bestTime: 0, total: 0, last: -9 }, daily: null, practice: null, xp: 0, words: 0, mis: 0, rush: { best: 0, plays: 0, combo: 0, words: 0 }, run: null, day: null, tro: {}, hist: {}, fl: {}, ch: null }, k;
  try {
    var o = JSON.parse(localStorage.getItem(KEY));
    if (o && typeof o === 'object') {
      if (typeof o.sound === 'boolean') d.sound = o.sound;
      if (o.stats && typeof o.stats === 'object') for (k in d.stats) if (typeof o.stats[k] === 'number' && isFinite(o.stats[k])) d.stats[k] = o.stats[k];
      d.daily = cleanRun(o.daily); d.practice = cleanRun(o.practice); d.run = cleanRush(o.run);
      // Saves from version 1 had no XP: credit the vaults already cracked.
      d.xp = typeof o.xp === 'number' ? num(o.xp, 0) : num(d.stats.won, 0) * 100;
      d.words = num(o.words, 0); d.mis = num(o.mis, 0);
      if (o.rush && typeof o.rush === 'object') for (k in d.rush) d.rush[k] = num(o.rush[k], 0);
      if (o.day && typeof o.day === 'object' && typeof o.day.id === 'number') { d.day = newDay(o.day.id); for (k in d.day) if (k !== 'id' && k !== 'c') d.day[k] = num(o.day[k], 0); d.day.c = arr(o.day.c, 3, 1); }
      ['tro', 'hist', 'fl'].forEach(function (n) { var s = o[n]; if (s && typeof s === 'object' && !Array.isArray(s)) for (k in s) if (num(s[k], 0)) d[n][k] = num(s[k], 0); });
      if (o.ch && typeof o.ch === 'object') d.ch = { d: num(o.ch.d, 0), t: num(o.ch.t, 0), h: num(o.ch.h, 0) };
    }
  } catch (e) {}
  // Version 1 kept only the current streak: rebuild those calendar days.
  if (d.stats.last > 0 && !d.hist[d.stats.last]) for (k = 0; k < Math.min(d.stats.streak, 60); k++) d.hist[d.stats.last - k] = 1;
  return d;
}
function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} }
function newRun(id) { return { id: id, solved: [0, 0, 0, 0, 0], hints: [0, 0, 0, 0, 0, 0], clues: [0, 0, 0, 0, 0, 0], rw: [0, 0, 0, 0, 0, 0], cur: 0, t: 0, xp: 0, done: false, started: false }; }

// ---------- state ----------
var S = load(), mode = 'daily', P, G = null, A = '', MK = -1, RW = [], tiles = [], order = [], busy = false, last = -1, ang = 0, drag = null, skipClick = false, msgT = 0, tq = [], tOn = false;
var RM = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
function $(id) { return document.getElementById(id); }
var $safe = $('safe'), $bolts = $('bolts'), $slots = $('slots'), $rack = $('rack'), $clue = $('clue'), $msg = $('msg'), $play = $('play'), $win = $('win'), $dlg = $('dlg'), $dial = $('dial'), $timer = $('timer');
function today() { return Math.floor(Date.now() / 864e5); }
function fmt(s) { return Math.floor(s / 60) + ':' + ('0' + s % 60).slice(-2); }
function at(i) { for (var k = 0; k < tiles.length; k++) if (tiles[k].slot === i) return tiles[k]; return null; }
function sum(a) { return a.reduce(function (x, y) { return x + y; }, 0); }
function later(fn, ms) { setTimeout(fn, RM ? Math.min(ms, 120) : ms); }
function locked() { return busy || (mode === 'rush' ? !S.run : !G || G.done); }
function day() { var t = today(); if (!S.day || S.day.id !== t) S.day = newDay(t); return S.day; }
function fact(v, l) { return '<div><b>' + v + '</b><span>' + l + '</span></div>'; }

// ---------- XP, missions, trophies ----------
var TRO = [
  ['first', 'First Crack', 'Open a Daily Vault', function () { return S.stats.won >= 1; }],
  ['clean', 'Clean Hands', 'Daily Vault with no letter hints', function () { return S.stats.perfect >= 1; }],
  ['blind', 'Sixth Sense', 'Daily Vault without opening a clue', function () { return S.fl.blind; }],
  ['fast', 'Quick Fingers', 'Daily Vault in under 2:00', function () { return S.stats.bestTime > 0 && S.stats.bestTime < 120; }],
  ['s3', 'On a Roll', '3-day streak', function () { return S.stats.best >= 3; }],
  ['s7', 'Week Warden', '7-day streak', function () { return S.stats.best >= 7; }],
  ['r1', 'Rush Rookie', 'Score 1,000 in Rush', function () { return S.rush.best >= 1000; }],
  ['r2', 'Rush Royalty', 'Score 2,500 in Rush', function () { return S.rush.best >= 2500; }],
  ['cb', 'Chain Reaction', '8-word combo in Rush', function () { return S.rush.combo >= 8; }],
  ['w100', 'Centurion', 'Solve 100 words', function () { return S.words >= 100; }],
  ['m10', 'Mission Control', 'Complete 10 missions', function () { return S.mis >= 10; }],
  ['lv6', 'Word Hunter', 'Reach level 6', function () { return levelOf(S.xp) >= 6; }],
  ['duel', 'Duelist', 'Beat a friend\u2019s challenge', function () { return S.fl.duel; }]
];
function toast(t) { tq.push(t); if (!tOn) nextToast(); }
function nextToast() {
  var t = tq.shift(), el = $('toast');
  if (!t) { tOn = false; return; }
  tOn = true; el.textContent = t; el.className = 'show';
  setTimeout(function () { el.className = ''; setTimeout(nextToast, 250); }, 2400);
}
function updateGoals() {
  var d=day(), count=sum(d.c);
  $('goals').textContent = count + '/3 missions';
  $('rank').textContent = rankOf(levelOf(S.xp)) + ' · ' + S.xp + ' XP';
  $('dailyTrack').style.width = (100 * count / 3) + '%';
}
function drawLevel() {
  updateGoals();
  var L = levelOf(S.xp), a = levelXP(L);
  $('lvN').textContent = 'Lv ' + L; $('lvBar').style.width = Math.round((S.xp - a) / (levelXP(L + 1) - a) * 100) + '%';
  $('bStats').setAttribute('aria-label', 'Level ' + L + ', ' + rankOf(L) + '. Progress and statistics');
}
function gain(n) {
  var a = levelOf(S.xp); S.xp += n; var b = levelOf(S.xp);
  if (b > a) { toast('Level ' + b + ' \u2014 ' + rankOf(b)); sfx.level(); }
  drawLevel();
}
function bump(k, v, max) { var D = day(); D[k] = max ? Math.max(D[k], v) : D[k] + v; }
// Pays out finished missions and newly earned trophies, each exactly once.
function progress(quiet) {
  var D = day();
  missionsFor(D.id).forEach(function (m, i) {
    var M = MIS[m];
    if (!D.c[i] && D[M[0]] >= M[1]) { D.c[i] = 1; S.mis++; toast('Mission complete \u00b7 +' + M[2] + ' XP'); gain(M[2]); }
  });
  TRO.forEach(function (t) { if (!S.tro[t[0]] && t[3]()) { S.tro[t[0]] = today(); if (!quiet) toast('Trophy unlocked: ' + t[1]); } });
}

// ---------- sound (synthesized, optional) ----------
var AC = null;
function tone(f, d, type, v, when, f2) {
  if (!S.sound) return;
  try {
    AC = AC || new (window.AudioContext || window.webkitAudioContext)();
    if (AC.state === 'suspended') AC.resume();
    var t = AC.currentTime + (when || 0), o = AC.createOscillator(), g = AC.createGain();
    o.type = type; o.frequency.setValueAtTime(f, t);
    if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + d);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(v, t + 0.008); g.gain.exponentialRampToValueAtTime(0.0001, t + d);
    o.connect(g); g.connect(AC.destination); o.start(t); o.stop(t + d + 0.03);
  } catch (e) {}
}
var sfx = {
  tick: function () { tone(520 + 42 * tiles.filter(function(t){return t.slot >= 0;}).length, .085, 'sine', .045); },
  back: function () { tone(420, 0.05, 'triangle', 0.05); },
  bad: function () { tone(325, .16, 'triangle', .05, 0, 220); },
  bolt: function () { tone(190, 0.16, 'triangle', 0.055, 0, 60); tone(880, 0.1, 'sine', 0.06, 0.12); tone(1320, 0.18, 'sine', 0.05, 0.2); },
  hint: function () { tone(990, 0.12, 'sine', 0.05); },
  level: function () { [659, 880, 1175].forEach(function (f, i) { tone(f, 0.2, 'triangle', 0.07, i * 0.09); }); },
  go: function () { tone(523, 0.1, 'triangle', 0.07); tone(1047, 0.25, 'triangle', 0.07, 0.1); },
  end: function () { [784, 659, 523].forEach(function (f, i) { tone(f, 0.25, 'triangle', 0.08, i * 0.14); }); },
  win: function () { for (var i = 0; i < 6; i++) tone(1200 + (i % 2) * 300, 0.03, 'square', 0.03, i * 0.07); tone(110, 0.5, 'sawtooth', 0.07, 0.45, 50); [523, 659, 784, 1047, 1319].forEach(function (f, i) { tone(f, 0.35, 'triangle', 0.08, 0.9 + i * 0.11); }); }
};

// ---------- rendering ----------
function duel() { return mode === 'daily' && S.ch && G && S.ch.d === G.id ? S.ch : null; }
function say(text, cls) {
  clearTimeout(msgT); $msg.textContent = text || ''; $msg.className = 'msg' + (cls ? ' ' + cls : '');
  if (text) msgT = setTimeout(function () { say(); }, 3200);
  else if (mode === 'rush') $msg.textContent = S.run ? 'Chain correct words to build your combo.' : '';
  else if (G && !G.done) {
    var c = duel();
    $msg.textContent = c ? 'Friend challenge: beat ' + fmt(c.t) + ' with ' + (c.h ? c.h + (c.h === 1 ? ' hint' : ' hints') : 'no hints') + '.' : G.cur < 5 ? 'The blue slot\u2019s letter goes to the final lock.' : 'Arrange the five letters you unlocked.';
  }
}
function spin(deg) { ang += deg; $dial.style.transform = 'rotate(' + ang + 'deg)'; }
function buildBolts() {
  var h = '';
  for (var i = 0; i < 5; i++) h += '<button class="bolt" data-b="' + i + '"><span class="eye"></span><span class="track"><span class="rod"></span></span></button>';
  $bolts.innerHTML = h;
}
function drawBolts() {
  var n = 0;
  [].forEach.call($bolts.children, function (b, i) {
    var w = P.words[i], s = !!G.solved[i]; n += s;
    b.className = 'bolt' + (s ? ' open' : '') + (G.cur === i && !G.done ? ' on' : '');
    b.disabled = s;
    b.setAttribute('aria-label', 'Bolt ' + (i + 1) + ', ' + w.w.length + ' letters, ' + (s ? 'released, letter ' + w.w[w.m] : 'locked'));
    b.firstChild.textContent = s ? w.w[w.m] : '?';
    b.lastChild.firstChild.textContent = s ? w.w : w.w.length + ' letters';
  });
  $('dialTxt').textContent = G.done ? '\u2713' : n < 5 ? n + '/5' : '\u2605';
  $('dialwrap').setAttribute('aria-label', 'Combination dial, ' + n + ' of 5 bolts released');
}
function tileHTML(t, i) {
  return '<button class="tile' + (t.lock ? ' lock' : '') + (t.id === last ? ' pop' : '') + '" style="--i:' + i + '" data-id="' + t.id + '"' + (t.lock ? ' disabled' : '') + ' aria-label="Letter ' + t.ch + (t.slot < 0 ? '' : t.lock ? ', fixed' : ', placed') + '">' + t.ch + '</button>';
}
function draw() {
  var h = '', i, t, v = mode !== 'rush';
  for (i = 0; i < A.length; i++) { t = at(i); h += '<div class="slot' + (i === MK ? ' mark' : '') + '" data-slot="' + i + '">' + (t ? tileHTML(t, i) : '') + '</div>'; }
  $slots.innerHTML = h; $slots.className = 'slots' + (v && G.cur === 5 ? ' fin' : '');
  h = ''; order.forEach(function (id, k) { t = tiles[id]; h += '<div class="cell">' + (t.slot < 0 ? tileHTML(t, k) : '') + '</div>'; });
  $rack.innerHTML = h; last = -1;
  $('hintL').textContent = !v ? 'Skip' : G.clues[G.cur] ? 'Hint' : 'Clue';
  $('hintN').textContent = v && sum(G.hints) || '';
}
function deal(r) {
  tiles = scramble(A, r).map(function (ch, i) { return { id: i, ch: ch, slot: -1, lock: false }; });
  order = tiles.map(function (t) { return t.id; }); last = -1; busy = false;
}
function drawClue(label, text, hidden) {
  $clue.innerHTML = '<small>' + label + ' \u00b7 ' + A.length + ' letters</small><span' + (hidden ? ' class="hid"' : '') + '></span>';
  $clue.lastChild.textContent = text;
}
function lockPos(pos) {
  var c = A[pos], t = at(pos), pick = null;
  if (t && t.ch === c) pick = t;
  else {
    if (t) t.slot = -1;
    tiles.forEach(function (x) { if (!pick && !x.lock && x.ch === c && x.slot < 0) pick = x; });
    tiles.forEach(function (x) { if (!pick && !x.lock && x.ch === c) pick = x; });
  }
  pick.slot = pos; pick.lock = true; last = pick.id;
}
function vaultClue() {
  var on = G.clues[G.cur];
  drawClue(G.cur < 5 ? 'Bolt ' + (G.cur + 1) : 'Final lock', on ? (G.cur < 5 ? P.words[G.cur].clue : P.clue) : (G.cur === 5 ? 'Rearrange the five letters you collected.' : mode==='daily' ? 'Solve without clues for a bonus' : 'Need a hand? Tap Clue.'), !on);
}
function setStage() {
  if (G.cur < 5 && G.solved[G.cur] || G.cur === 5 && G.solved.indexOf(0) >= 0) G.cur = G.solved.indexOf(0) < 0 ? 5 : G.solved.indexOf(0);
  A = G.cur < 5 ? P.words[G.cur].w : P.final; MK = G.cur < 5 ? P.words[G.cur].m : -1;
  deal(rng(G.id * 31 + G.cur * 7 + 3));
  for (var k = 0; k < Math.min(G.hints[G.cur], A.length); k++) lockPos(k);
  last = -1; vaultClue(); drawBolts(); draw(); say(!G.started ? 'Tap or type the letters to open your first lock.' : '');
}
function begin() {
  if (mode !== 'rush' && !G.started) { G.started = true; if (mode === 'daily') S.stats.played++; save(); }
}
// XP for a solved word is paid once per run slot, so reloads and replays cannot repeat it.
function reward(i) {
  if (G.rw[i]) return;
  var d = mode === 'daily', n = i < 5 ? (d ? 10 : 4) : (d ? 25 : 10);
  G.rw[i] = 1; G.xp += n; S.words++; bump('w', 1); gain(n);
}

// ---------- moves ----------
function clearGuess() {
  if (locked()) return;
  tiles.forEach(function (x) { if (!x.lock) x.slot = -1; });
  last=-1; draw(); say();
}
function check() {
  var w = '', i, t;
  for (i = 0; i < A.length; i++) { t = at(i); if (!t) return; w += t.ch; }
  if (w !== A) {
    if (POOL[A.length-3].some(function(item){return item.w===w;})) {
      clearGuess();
      say(w + ' is a word! ' + (mode==='rush' || G.clues[G.cur] ? 'Try another answer for this clue.' : 'Try a different order or tap Clue.'), 'good');
      return;
    }
    sfx.bad(); $slots.classList.add('bad');
    say(mode === 'rush' ? 'Not that word \u2014 rearrange or skip.' : 'Not the word this lock wants \u2014 ' + (G.clues[G.cur] ? 'check the clue.' : 'try the clue.'), 'bad');
    later(function () { $slots.classList.remove('bad'); }, 420);
    return;
  }
  busy = true; tiles.forEach(function (x) { x.lock = true; }); draw(); $slots.classList.add('ok');
  if (mode === 'rush') return rushSolved();
  if (G.cur === 5) return win();
  var wd = P.words[G.cur], g = G;
  G.solved[G.cur] = 1; reward(G.cur); sfx.bolt(); spin(G.cur % 2 ? -260 : 300);
  G.cur = G.solved.indexOf(0) < 0 ? 5 : G.solved.indexOf(0);
  progress(); save(); drawBolts();
  say('Bolt released \u2014 you unlocked the letter ' + wd.w[wd.m] + '.', 'good');
  later(function () { if (G !== g || mode === 'rush') return; setStage(); if (G.cur === 5) say('All bolts released! Spell the secret word.', 'good'); }, 1050);
}
function tap(t) {
  if (locked() || t.lock) return;
  begin();
  if (t.slot >= 0) { t.slot = -1; sfx.back(); spin(-14); }
  else {
    var i = 0; while (i < A.length && at(i)) i++;
    if (i >= A.length) return;
    t.slot = i; last = t.id; sfx.tick(); spin(14);
  }
  draw(); check();
}
function dropTo(t, j) {
  var o = at(j); if (o === t || o && o.lock) return draw();
  begin(); if (o) o.slot = t.slot; t.slot = j; last = t.id; sfx.tick(); spin(14); draw(); check();
}
function back() {
  if (locked()) return;
  var b = null; tiles.forEach(function (x) { if (!x.lock && x.slot >= 0 && (!b || x.slot > b.slot)) b = x; });
  if (b) { b.slot = -1; sfx.back(); spin(-14); draw(); }
}
function shuffle() {
  if (locked()) return;
  var before = order.join(), n = 0; do { order = shuf(order, Math.random); } while (order.join() === before && ++n < 9);
  sfx.tick(); spin(40); draw();
}
// First press opens the clue, later presses fix letters in place.
function hint() {
  if (locked()) return;
  begin(); sfx.hint();
  if (!G.clues[G.cur]) { G.clues[G.cur] = 1; save(); vaultClue(); draw(); return say(); }
  var pos = 0; while (pos < A.length && at(pos) && at(pos).lock) pos++;
  if (pos >= A.length) return;
  G.hints[G.cur]++; lockPos(pos); save(); draw();
  say('Hint ' + G.hints[G.cur] + ': letter ' + (pos + 1) + ' is ' + A[pos] + '.');
  check();
}
function pick(i) {
  if (locked() || mode === 'rush' || G.solved[i] || G.cur === 5 || G.cur === i) return;
  G.cur = i; sfx.tick(); save(); setStage();
}
function cycle(d) {
  if (mode === 'rush' || G.cur === 5) return;
  var i = G.cur; do { i = (i + d + 5) % 5; } while (G.solved[i] && i !== G.cur); pick(i);
}

// ---------- vault win ----------
function win() {
  var h = sum(G.hints), blind = !h && !sum(G.clues), d = mode === 'daily', bonus = 10, g = G, c = duel();
  G.t = Math.max(1,G.t); G.done = true; reward(5);
  if (d) {
    var s = S.stats; s.won++; s.streak = s.last === G.id - 1 ? s.streak + 1 : 1; s.last = G.id; s.best = Math.max(s.best, s.streak);
    if (!h) { s.perfect++; bump('pf', 1); }
    s.total += G.t; if (!s.bestTime || G.t < s.bestTime) s.bestTime = G.t;
    S.hist[G.id] = h ? 1 : 2; bump('dw', 1); bonus = 40 + (h ? 0 : 20) + (blind ? 20 : 0);
    if (blind) S.fl.blind = 1;
    if (c && G.t <= c.t) S.fl.duel = 1;
  } else bump('pw', 1);
  G.xp += bonus; gain(bonus); progress(); save(); sfx.win(); spin(1080); drawBolts(); say();
  later(function () { if (G === g && mode !== 'rush') showWin(); }, 900);
}
function streakNow() { return S.stats.last >= today() - 1 ? S.stats.streak : 0; }
function nextIn() { var s = 86400 - Math.floor(Date.now() / 1000) % 86400; return Math.floor(s / 3600) + ':' + ('0' + Math.floor(s / 60) % 60).slice(-2) + ':' + ('0' + s % 60).slice(-2); }
// Double Take: one letter bank, two different answers.
var pairs = [
'EARTH|HEART|Our home planet|It pumps blood',
'ANGEL|ANGLE|A winged messenger|Measured in degrees',
'LISTEN|SILENT|Pay attention with your ears|Making no sound',
'BELOW|ELBOW|Lower down|Bend your arm here',
'STONE|NOTES|A small rock|Marks on sheet music',
'BRAG|GRAB|Boast|Take hold quickly',
'CARE|RACE|Look after someone|A contest of speed',
'NIGHT|THING|After sunset|An object',
'TRAIL|TRIAL|A path through the woods|A day in court',
'LEAST|STEAL|Smallest amount|Take without permission',
'PEAR|REAP|A fruit with a narrow neck|Gather a harvest',
'GARDEN|DANGER|A plot for growing flowers|A threat to safety',
'WOLF|FLOW|A wild relative of the dog|Move like water',
'BREAD|BEARD|A loaf from the bakery|Hair on the chin',
'SAVE|VASE|Keep for later|A container for cut flowers',
'SHOUT|SOUTH|Call out loudly|Opposite of north',
'LATE|TALE|After the expected time|A story',
'TEACH|CHEAT|Give a lesson|Break the rules to win',
'REACT|TRACE|Respond to something|Follow an outline',
'STOP|POST|Come to a halt|A fence support',
'SPOT|POTS|A small dot|Cooking vessels',
'MEAT|TEAM|Food from an animal|Players on the same side',
'PART|TRAP|A piece of a whole|A device for catching a mouse',
'PASTE|TAPES|A thick glue|Old cassette recordings',
'LEMON|MELON|A sour yellow fruit|A large fruit with a rind',
'SHARE|HEARS|Divide with others|Picks up sound',
'FORM|FROM|A document to fill in|The opposite of to',
'RAT|ART|A rodent|What a gallery displays',
'CARES|SCARE|Feels concern|Give someone a fright',
'RENT|TERN|Pay to use a flat|A seabird with a forked tail',
'RING|GRIN|Jewellery worn on a finger|A big smile'
].map(function(x){return x.split('|');});
function pairFor(d){return pairs[((d-EPOCH)%pairs.length+pairs.length)%pairs.length];}
function bonusPanel(){
  if(!G || !G.done || mode!=='daily' || G.id!==today()) return;
  var key='pair'+G.id, stage=S.fl[key]||0, pair=pairFor(G.id);
  var title='<h2 id="dlgT">Double Take</h2>';
  if(stage===2) return openDlg(title+'<div class="lvl"><b>'+pair[0]+' → '+pair[1]+'</b><span>+30 XP</span></div><p>Both clues solved. A new pair arrives with the next vault.</p>');
  var mix=rng(G.id+29), letters; do {letters=scramble(pair[0],mix).join(' ');} while(letters.split(' ').join('')===pair[1]);
  openDlg(title+'<p>Same letters, two words. Solve both for 30 XP. Your streak is safe.</p><h3>Clue '+(stage+1)+' of 2</h3><div class="lvl"><b>'+letters+'</b></div><form id="pairForm"><p><label for="pairAnswer">'+pair[stage+2]+'</label></p><input id="pairAnswer" autocomplete="off" autocapitalize="characters" spellcheck="false" maxlength="'+pair[0].length+'" style="width:100%;padding:12px;border:1px solid var(--blue);border-radius:8px;font-size:18px;text-transform:uppercase;margin:10px 0"><button class="cta pri big" type="submit">Check word</button><p id="pairNote" role="status"></p></form>');
  var input=$('pairAnswer'); input.focus();
  $('pairForm').onsubmit=function(e){
    e.preventDefault();
    if(today()!==G.id){closeDlg();start('daily');return;}
    if((S.fl[key]||0)!==stage)return;
    if(input.value.trim().toUpperCase()!==pair[stage]){
      $('pairNote').textContent='Try again. Use each letter once.';input.select();return;
    }
    S.fl[key]=stage+1;
    if(stage===1){gain(30);sfx.level();}else sfx.bolt();
    save();showWin();bonusPanel();
  };
}

function showWin() {
  $('secret').innerHTML = P.final.split('').map(function (c, i) { return '<span style="--i:' + i + '">' + c + '</span>'; }).join('');
  $safe.classList.add('open'); $play.hidden = true; $win.hidden = false;
  var h = sum(G.hints), d = mode === 'daily', c = duel();
  $win.innerHTML = '<h2>Vault cracked!</h2>' + (h ? '' : '<span class="badge">\u2605 ' + (sum(G.clues) ? 'Perfect \u2014 no hints' : 'Flawless \u2014 no clues, no hints') + '</span>') +
    '<p>The secret word was <b>' + P.final + '</b></p>' +
    '<div class="facts four">' + fact(fmt(G.t), 'Time') + fact(h, 'Hints') + fact(d ? streakNow() : '\u221e', d ? 'Streak' : 'Practice') + fact('+' + G.xp, 'XP') + '</div>' +
    (c ? '<p class="duel">' + (G.t <= c.t ? 'You beat your friend\u2019s time of ' : 'Your friend was faster: ') + '<b>' + fmt(c.t) + '</b></p>' : '') +
    (d ? '<button class="cta big" data-act="pair">Double Take · ' + (S.fl['pair'+G.id]===2 ? 'Solved ✓' : 'Bonus +30 XP') + '</button>' : '') +
    (d ? '<div class="row"><button class="cta pri" data-act="duel">Challenge a friend</button><button class="cta" data-act="share">Share result</button></div>' : '') +
    '<div class="row"><button class="cta' + (d ? '' : ' pri') + '" data-act="rush">\u26A1 60 Second Rush</button><button class="cta" data-act="practice">' + (d ? 'Practice vault' : 'New vault') + '</button></div>' +
    '<p>' + (d ? 'Next daily vault in <b id="next">' + nextIn() + '</b>' : 'Practice does not affect your daily streak.') + '</p><p id="shareMsg" role="status"></p>';
}
function hintWords(h) { return h ? h + (h === 1 ? ' hint' : ' hints') : 'no hints'; }
function shareText() {
  var h = sum(G.hints);
  return 'Word Vault ' + (mode === 'daily' ? '#' + dayNo(G.id) : 'practice') + ' \uD83D\uDD13\n' +
    G.hints.map(function (x) { return x ? '\uD83D\uDFE6' : '\uD83D\uDFE8'; }).join('') + '\n' +
    '\u23F1 ' + fmt(G.t) + ' \u00b7 ' + (h ? '\uD83D\uDCA1 ' + hintWords(h) : '\u2B50 Perfect, no hints') + '\n' + LINK;
}
// The challenge link carries only the vault number, time and hint count: never a word.
function duelText() {
  var h = sum(G.hints);
  return 'Word Vault #' + dayNo(G.id) + ' challenge \uD83D\uDD10\nI cracked today\u2019s vault in ' + fmt(G.t) + ' with ' + hintWords(h) + '. Can you beat me?\n' + LINK + '?vc=' + dayNo(G.id) + '-' + G.t + '-' + h;
}
function share(text, okMsg) {
  var out = $('shareMsg');
  function done(ok) { if (out) out.textContent = ok ? okMsg : 'Could not copy automatically.'; }
  function copy() {
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(function () { done(true); }, legacy); else legacy();
  }
  function legacy() {
    var ta = document.createElement('textarea'), ok = false; ta.value = text; ta.style.cssText = 'position:fixed;opacity:0'; document.body.appendChild(ta); ta.select();
    try { ok = document.execCommand('copy'); } catch (e) {}
    ta.remove(); done(ok);
  }
  if (navigator.share && /Mobi|Android|iPhone|iPad/.test(navigator.userAgent)) navigator.share({ text: text }).catch(function (e) { if (!e || e.name !== 'AbortError') copy(); }); else copy();
}
function readChallenge() {
  var src = [], i, m;
  try { src.push(location.search + location.hash); } catch (e) {}
  try { if (window.parent !== window) src.push(window.parent.location.search + window.parent.location.hash); } catch (e) {}
  try { src.push(document.referrer || ''); } catch (e) {}
  for (i = 0; i < src.length; i++) if ((m = /[?&#]vc=(\d{1,6})-(\d{1,6})-(\d{1,2})\b/.exec(src[i]))) return { d: +m[1], t: +m[2], h: +m[3] };
  return null;
}

// ---------- 60 Second Rush ----------
function drawRush() {
  var R = S.run, rem = R ? Math.max(0, R.end - Date.now()) : RUSH_MS, s = Math.ceil(rem / 1000), c = R ? R.combo : 0;
  $('rScore').textContent = R ? R.score : 0; $('rBest').textContent = S.rush.best;
  $('rCombo').textContent = '\u00d7' + (1 + (Math.min(Math.max(c, 1), 5) - 1) / 2);
  $('rBar').style.width = rem / RUSH_MS * 100 + '%';
  $('dialTxt').textContent = s; $timer.textContent = fmt(s);
  $timer.className = 'timer' + (R && s <= 10 ? ' low' : '');
  $('dialwrap').setAttribute('aria-label', 'Rush clock, ' + s + ' seconds left');
}
function rushScreen(res) {
  $play.hidden = true; $win.hidden = false; drawRush(); say();
  $win.innerHTML = res ? '<h2>Time\u2019s up!</h2>' + (res.best ? '<span class="badge">\u2605 New best score</span>' : '') +
    '<div class="facts four">' + fact(res.score, 'Score') + fact(res.n, 'Words') + fact(res.max, 'Top combo') + fact('+' + res.xp, 'XP') + '</div>' +
    '<p>Your best is <b>' + S.rush.best + '</b></p>' +
    '<div class="row"><button class="cta pri" data-act="rush">Play again</button><button class="cta" data-act="rshare" data-s="' + res.score + '" data-n="' + res.n + '" data-c="' + res.max + '">Share score</button></div><p id="shareMsg" role="status"></p>'
    : '<h2>60 Second Rush</h2><p>Unscramble as many words as you can before the clock runs out. Every correct word in a row raises your combo, up to \u00d73 points. Skipping is free but resets the combo.</p>' +
    '<div class="facts">' + fact(S.rush.best, 'Best score') + fact(S.rush.combo, 'Top combo') + fact(S.rush.plays, 'Rushes') + '</div>' +
    '<button class="cta pri big" data-act="rush">Start Rush</button>';
}
function rushWord() {
  var R = S.run, w = RW[R.i % RW.length];
  A = w.w; MK = -1; deal(rng(R.seed + R.i * 13 + 1));
  drawClue('Word ' + (R.i + 1), w.clue); drawRush(); draw(); say();
}
function rushResume() { RW = rushWords(S.run.seed); $win.hidden = true; $play.hidden = false; rushWord(); }
function rushStart() {
  S.run = { seed: Math.floor(Math.random() * 2e9) + 1, end: Date.now() + RUSH_MS, i: 0, score: 0, combo: 0, max: 0, n: 0, skips: 0, xp: 0 };
  S.rush.plays++; save(); sfx.go(); rushResume();
}
function rushSolved() {
  var R = S.run;
  if (Date.now() >= R.end) return rushEnd();
  R.combo++; R.max = Math.max(R.max, R.combo);
  var pts = rushPoints(A.length, R.combo);
  R.score += pts; R.n++; R.i++; R.xp += 3; S.words++; S.rush.words++; S.rush.combo = Math.max(S.rush.combo, R.max);
  bump('w', 1); bump('rw', 1); bump('cb', R.max, 1); gain(3); progress(); save();
  sfx.bolt(); spin(R.n % 2 ? 150 : -150); drawRush();
  say('+' + pts + (R.combo > 1 ? ' \u00b7 ' + R.combo + ' in a row' : ''), 'good');
  later(function () { if (S.run === R && mode === 'rush') rushWord(); }, 380);
}
function skip() {
  var R = S.run; if (busy || !R) return; if (Date.now() >= R.end) return rushEnd();
  R.combo = 0; R.skips++; R.i++; save(); sfx.back(); rushWord(); say('Skipped \u2014 combo reset.');
}
// Runs once when the deadline passes, even if the tab was closed or another mode was open.
function rushEnd() {
  var R = S.run; if (!R) return;
  S.run = null;
  var res = { score: R.score, n: R.n, max: R.max, best: R.score > S.rush.best, xp: R.xp + Math.floor(R.score / 100) };
  if (res.best) S.rush.best = R.score;
  bump('rs', R.score, 1); gain(res.xp - R.xp); progress(); save();
  if (mode === 'rush') { sfx.end(); rushScreen(res); } else toast('Rush over: ' + R.score + ' points');
}

// ---------- modes ----------
function dayNo(d) { return d - EPOCH + 1; }
function start(m, fresh) {
  updateGoals();
  mode = m; var d = today(), r = m === 'rush';
  $('mDaily').setAttribute('aria-pressed', m === 'daily'); $('mRush').setAttribute('aria-pressed', r); $('mPractice').setAttribute('aria-pressed', m === 'practice');
  $('dnum').textContent = '#' + dayNo(d);
  $safe.classList.remove('open'); $safe.classList.toggle('rush', r); $timer.className = 'timer';
  if (r) {
    if (S.run && Date.now() >= S.run.end) rushEnd(); else if (S.run) rushResume(); else rushScreen(null);
    return;
  }
  if (m === 'daily') {
    if (!S.daily || S.daily.id !== d) S.daily = newRun(d);
    G = S.daily; P = dailyPuzzle(d);
  } else {
    if (!S.practice || fresh) S.practice = newRun(Math.floor(Math.random() * 2e9) + 1);
    G = S.practice; if (!Number.isInteger(G.boardDay)) G.boardDay = d; P = practicePuzzle(G.id, G.boardDay);
  }
  save(); $timer.textContent = fmt(G.t); buildBolts();
  if (G.done) { drawBolts(); showWin(); }
  else { $win.hidden = true; $play.hidden = false; setStage(); }
}

// ---------- dialogs ----------
function openDlg(html) { $('dlgBody').innerHTML = html; if ($dlg.showModal) { if (!$dlg.open) $dlg.showModal(); } else $dlg.setAttribute('open', ''); $dlg.scrollTop = 0; }
function closeDlg() { if ($dlg.close) $dlg.close(); else $dlg.removeAttribute('open'); }
function helpHTML() {
  return '<h2 id="dlgT">How to play</h2><h3>Daily Vault</h3><ol><li>Five bolts guard the vault. Each hides a scrambled word of 3 to 7 letters.</li>' +
    '<li>Tap or drag the ivory tiles into the slots, or just type. Solve the word to release its bolt.</li>' +
    '<li>The letter in the <b>blue slot</b> is saved for the final lock. Arrange all five to spell the secret word.</li>' +
    '<li>Clues are optional: press <b>Clue</b> to read one, then <b>Hint</b> to fix letters in place. No clues and no hints earns the most XP.</li></ol>' +
    '<h3>60 Second Rush</h3><ol><li>Press Start and unscramble as many words as you can in one minute.</li>' +
    '<li>Each word scores 10 points per letter. Correct words in a row multiply it, up to \u00d73. Skip resets the combo.</li></ol>' +
    '<p><kbd>A</kbd>\u2013<kbd>Z</kbd> place a letter \u00b7 <kbd>Backspace</kbd> remove \u00b7 <kbd>Space</kbd> shuffle \u00b7 <kbd>\u2191</kbd><kbd>\u2193</kbd> switch bolt \u00b7 <kbd>\u2192</kbd> skip in Rush</p>' +
    '<p>A new vault opens for everyone at midnight UTC. Every solved word earns XP once. Practice vaults are unlimited and never touch your streak.</p>';
}
function calHTML() {
  var t = today(), end = t + 6 - (new Date(t * 864e5).getUTCDay() + 6) % 7, n = 0, h = '', d, v;
  for (d = end - 34; d <= end; d++) {
    v = S.hist[d]; if (v) n++;
    h += '<i class="' + (d > t ? 'fut' : v === 2 ? 'pf' : v ? 'ok' : '') + (d === t ? ' now' : '') + '">' + new Date(d * 864e5).getUTCDate() + '</i>';
  }
  return '<div class="cal" role="img" aria-label="Last five weeks: ' + n + ' daily vaults cracked">' + 'MTWTFSS'.split('').map(function (c) { return '<em>' + c + '</em>'; }).join('') + h + '</div>' +
    '<p class="key"><i class="ok"></i> Cracked <i class="pf"></i> No hints <i class="now"></i> Today</p>';
}
function statsHTML() {
  var s = S.stats, L = levelOf(S.xp), a = levelXP(L), b = levelXP(L + 1), D = day(), got = 0;
  var tro = TRO.map(function (t) { var on = !!S.tro[t[0]]; got += on; return '<li class="' + (on ? 'on' : '') + '"><b>' + t[1] + '</b><span>' + t[2] + '</span></li>'; }).join('');
  return '<h2 id="dlgT">Progress</h2><div class="lvl"><b>Level ' + L + '</b><span>' + rankOf(L) + '</span><i><u style="width:' + Math.round((S.xp - a) / (b - a) * 100) + '%"></u></i><small>' + (S.xp - a) + ' / ' + (b - a) + ' XP to level ' + (L + 1) + ' \u00b7 ' + S.xp + ' XP in total</small></div>' +
    '<h3>Today\u2019s missions</h3><ul class="mis">' + missionsFor(D.id).map(function (m, i) {
      var M = MIS[m]; return '<li class="' + (D.c[i] ? 'on' : '') + '"><span>' + M[3] + '</span><b>' + (D.c[i] ? '\u2713 Done' : Math.min(D[M[0]], M[1]) + ' / ' + M[1]) + '</b><em>+' + M[2] + ' XP</em></li>';
    }).join('') + '</ul>' +
    '<h3>Daily Vault</h3><div class="facts four">' + fact(s.played, 'Played') + fact(s.won, 'Cracked') + fact(streakNow(), 'Streak') + fact(s.best, 'Best') + '</div>' +
    '<div class="facts">' + fact(s.perfect, 'No hints') + fact(s.bestTime ? fmt(s.bestTime) : '\u2013', 'Fastest') + fact(s.won ? fmt(Math.round(s.total / s.won)) : '\u2013', 'Average') + '</div>' + calHTML() +
    '<h3>60 Second Rush</h3><div class="facts">' + fact(S.rush.best, 'Best score') + fact(S.rush.combo, 'Top combo') + fact(S.rush.plays, 'Rushes') + '</div>' +
    '<h3>Trophies ' + got + ' / ' + TRO.length + '</h3><ul class="tro">' + tro + '</ul>' +
    '<p>' + S.words + ' words solved \u00b7 ' + S.mis + ' missions done \u00b7 next daily vault in ' + nextIn() + '</p>';
}

// ---------- events ----------
function tileOf(e) { var el = e.target.closest && e.target.closest('.tile'); return el ? { el: el, t: tiles[+el.dataset.id] } : null; }
$play.addEventListener('pointerdown', function (e) {
  skipClick = false; var x = tileOf(e); if (!x || !x.t || x.t.lock || locked()) return;
  drag = { t: x.t, el: x.el, x: e.clientX, y: e.clientY, id: e.pointerId, moved: false };
});
window.addEventListener('pointermove', function (e) {
  if (!drag || e.pointerId !== drag.id) return;
  var dx = e.clientX - drag.x, dy = e.clientY - drag.y;
  if (!drag.moved && dx * dx + dy * dy < 64) return;
  drag.moved = true; drag.el.classList.add('drag'); drag.el.style.transform = 'translate(' + dx + 'px,' + (dy - 2) + 'px) scale(1.1)';
});
function endDrag(e) {
  if (!drag || e.pointerId !== drag.id) return;
  var d = drag; drag = null; if (!d.moved) return;
  skipClick = true;
  if (locked()) return draw();
  var el = e.type === 'pointerup' ? document.elementFromPoint(e.clientX, e.clientY) : null, s = el && el.closest('[data-slot]');
  if (s) dropTo(d.t, +s.dataset.slot);
  else { if (el && el.closest('#rack') && d.t.slot >= 0) { d.t.slot = -1; sfx.back(); } draw(); }
}
window.addEventListener('pointerup', endDrag); window.addEventListener('pointercancel', endDrag);
$play.addEventListener('click', function (e) {
  if (skipClick) { skipClick = false; return; }
  var x = tileOf(e); if (x && x.t) tap(x.t);
});
$bolts.addEventListener('click', function (e) { var b = e.target.closest('.bolt'); if (b) pick(+b.dataset.b); });
$('bShuffle').onclick = shuffle; $('bBack').onclick = back;
$('bHint').onclick = function () { if (mode === 'rush') skip(); else hint(); };
['Daily', 'Rush', 'Practice'].forEach(function (n) { $('m' + n).onclick = function () { if (mode !== n.toLowerCase()) start(n.toLowerCase()); }; });
$('bHelp').onclick = function () { openDlg(helpHTML()); };
$('goalsRow').onclick = $('bStats').onclick = function () { openDlg(statsHTML()); };
$('dlgX').onclick = closeDlg;
$dlg.addEventListener('click', function (e) { if (e.target === $dlg) closeDlg(); });
function drawSound() { $('bSound').setAttribute('aria-pressed', S.sound); $('bSound').setAttribute('aria-label', S.sound ? 'Sound on' : 'Sound off'); }
$('bSound').onclick = function () { S.sound = !S.sound; save(); drawSound(); sfx.tick(); };
$win.addEventListener('click', function (e) {
  var b = e.target.closest && e.target.closest('[data-act]'), a = b && b.dataset.act;
  if (a === 'pair') bonusPanel();
  else if (a === 'share') share(shareText(), 'Result copied \u2014 paste it anywhere!');
  else if (a === 'duel') share(duelText(), 'Challenge link copied \u2014 send it to a friend!');
  else if (a === 'rshare') share('Word Vault \u26A1 60 Second Rush\nScore ' + b.dataset.s + ' \u00b7 ' + b.dataset.n + ' words \u00b7 top combo ' + b.dataset.c + '\nCan you beat it?\n' + LINK, 'Score copied \u2014 paste it anywhere!');
  else if (a === 'practice') start('practice', mode === 'practice');
  else if (a === 'rush') { if (mode === 'rush') rushStart(); else start('rush'); }
});
document.addEventListener('keydown', function (e) {
  if (e.ctrlKey || e.metaKey || e.altKey || $dlg.open || locked()) return;
  var k = e.key, onBtn = e.target.closest && e.target.closest('button');
  if (k === 'Escape') { clearGuess(); return; }
  if (/^[a-z]$/i.test(k)) {
    var c = k.toUpperCase(), t = null;
    order.forEach(function (id) { var x = tiles[id]; if (!t && x.slot < 0 && x.ch === c) t = x; });
    if (t) tap(t); else sfx.back();
    e.preventDefault();
  } else if (k === 'Backspace' || k === 'Delete') { back(); e.preventDefault(); }
  else if (k === ' ' && !onBtn) { shuffle(); e.preventDefault(); }
  else if (k === 'ArrowDown' || k === 'ArrowUp') { cycle(k === 'ArrowDown' ? 1 : -1); e.preventDefault(); }
  else if (k === 'ArrowRight' && mode === 'rush') { skip(); e.preventDefault(); }
});
// The Rush clock is always measured against its saved deadline, never counted down.
function rushTick() { if (!S.run) return; if (Date.now() >= S.run.end) rushEnd(); else if (mode === 'rush') drawRush(); }
setInterval(rushTick, 200);
setInterval(function () {
  if (mode === 'rush' || !G) return;
  if (mode === 'daily' && G.id !== today() && !busy) return start('daily');
  if (G.done) { var n = $('next'); if (n) n.textContent = nextIn(); return; }
  if (!G.started || busy || document.hidden || $dlg.open) return;
  G.t++; $timer.textContent = fmt(G.t); if (G.t % 5 === 0) save();
}, 1000);
window.addEventListener('pagehide', save);
document.addEventListener('visibilitychange', function () { if (document.hidden) save(); else rushTick(); });

// ---------- boot ----------
(function () {
  var d = '', n = '', i, a, r, c = readChallenge();
  for (i = 0; i < 100; i++) {
    a = i * 3.6 * Math.PI / 180; r = i % 10 ? (i % 5 ? 79 : 76) : 73;
    d += 'M' + (Math.sin(a) * 84).toFixed(1) + ' ' + (-Math.cos(a) * 84).toFixed(1) + 'L' + (Math.sin(a) * r).toFixed(1) + ' ' + (-Math.cos(a) * r).toFixed(1);
    if (i % 10 === 0) n += '<text transform="rotate(' + i * 3.6 + ') translate(0 -59)">' + i + '</text>';
  }
  $('ticks').setAttribute('d', d); $('nums').innerHTML = n;
  if (c && c.t > 0) { if (c.d === dayNo(today())) S.ch = { d: today(), t: c.t, h: c.h }; else toast('That challenge was for Vault #' + c.d + '. Here is today\u2019s vault.'); }
  if (S.ch && S.ch.d !== today()) S.ch = null;
  drawSound(); drawLevel(); progress(true); start(S.run ? 'rush' : 'daily');
})();
})();

