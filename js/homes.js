// What is behind every door: floor plans, how each kind of room is furnished, and where its secret is.
import { SKIN } from './hamlet.js';
import { N, cx } from './rooms.js';
const { floor, abs, min, max, PI, atan2, hypot } = Math, DIR = [[0, -1], [1, 0], [0, 1], [-1, 0]];
// # wall, D the way in, + a doorway, = a hidden door. Letters are rooms: l living, k kitchen, b bedroom, y study, t tavern, f forge, s shop, c chapel, m mill, a tower, n barn, g store, v stone hall, h hidden
const map = t => t.trim().split('\n').map(r => r.trim()), PLAN = {
  cottage: [map(`##########
#kkk#bb###
#lll+bb=h#
#lll######
##D#######`), map(`#########
#bb#lll##
#bb+lll##
##=#lkk##
#hh##D###
#########`), map(`########
#kll=h##
#kll#h##
#lll####
##D#####`), map(`#########
##yy#ll##
#h=y+ll##
####+kk##
##bbb#D##
##bbb+k##
#########`).slice(0, 0)].filter(m => m.length),
  tavern: [map(`############
#ttttt#kkk##
#ttttt+kkg##
#ttttt#=####
#ttttt#hhh##
###D########`)], smithy: [map(`########
#fff#gg#
#fff+gg#
#fff#=##
##D##h##
########`)], shop: [map(`#########
#ssss#gg#
#ssss+gg#
#ssss##=#
##D###hh#
#########`)], chapel: [map(`#########
###ccc###
#h=ccc###
###ccc###
###ccc###
###ccc###
####D####`)], mill: [map(`########
#mmm####
#mmm=hh#
#mmm####
##D#####`)], tower: [map(`########
#aaa#yy#
#aaa+yy#
#aaa#=##
##D##h##
########`)], barn: [map(`#########
#nnnn####
#nnnn=h##
#nnnn####
##D######`)], manor: [map(`#############
#yyy#lll#bbb#
#yyy+lll+bbb#
#=###lll###=#
#h##lllll##h#
#hh#lllll#hh#
######D######`)],
  cellar: [map(`#########
#ggg#####
#ggg=hh##
#ggg#hh##
##D######`), map(`#########
###hh####
###=#####
##gggg###
##gggg###
####D####`)],
  barrow: [map(`#########
##hhhhh##
##hhhhh##
####=####
##vvvvv##
#v+vvv+v#
##vvvvv##
####D####`)], cave: [map(`##########
#vvv##vvv#
#vvvvvvvv#
##vvvvvv##
#vvvv#vv=h
####D#####`)].map(m => m.map(r => (r + '##').slice(0, 12))), vault: [map(`###########
#vvvvv#####
#vvvvv=hhh#
#vvvvv#hhh#
###D#######`)], den: [map(`##########
#gggg#hh##
#gggg=hh##
#ggg######
##D#######`)], shrine: [map(`#########
###vvv###
#hh=vvv##
#hh#vvv##
###vvv###
####D####`)] };
// ---- the look inside. w f c = patterns; cols = wall, wall 2, trim, floor, floor 2, ceiling
const I = (w, f, c, cols, lamp, amb, fog, day, air = 'CA') => ({ w, f, c, cols, lamp, amb, fog, day, air });
export const INSIDE = {
  warm: I(11, 11, 5, ['#ecd9b4', '#8a5a34', '#4e2c1a', '#8a5630', '#b07a48', '#8a5c38'], ['#ffd9a0', 1.06], '#4e3a2c', ['#4a3020', .0022], '#cfe8ff'), fen: I(13, 11, 5, ['#2c3a30', '#7a8a6a', '#22301f', '#4a4a34', '#6a6a4a', '#4a5240'], ['#c8ffd8', .98], '#2c443c', ['#16302a', .003], '#8affd0'),
  sand: I(12, 12, 5, ['#c88a54', '#e8b880', '#8a4a24', '#b07a4a', '#d8a870', '#9a6438'], ['#ffd498', 1.06], '#5a3c28', ['#5a3418', .0022], '#ffe8b8'), cold: I(13, 11, 5, ['#5a3a24', '#a8784c', '#4a2c1a', '#6a4428', '#94643c', '#6a4428'], ['#ffcc90', 1.08], '#3a3a4c', ['#2c3448', .0022], '#dff2ff'),
  ash: I(12, 12, 3, ['#3a2e34', '#5a4a50', '#1c1418', '#2c2428', '#463a3e', '#3a3036'], ['#ffa868', 1.12], '#40282a', ['#2a1614', .003], '#ff8a4a'), arcane: I(18, 8, 3, ['#3a2c7a', '#6a54b8', '#b8a0ff', '#2c2258', '#4a3a8a', '#3a2c6a'], ['#d8c8ff', 1.02], '#3a2c66', ['#1c1440', .0026], '#c8e8ff'),
  paper: I(16, 15, 5, ['#fff2d8', '#8a5a38', '#3a1c14', '#d8c48a', '#3a5a3a', '#6a4430'], ['#ffe2b0', 1.0], '#5a4636', ['#4a3424', .002], '#fff0d0'), sea: I(17, 11, 5, ['#e8f6f8', '#8ac0d0', '#2c8ab0', '#a8c0c4', '#d0e0e0', '#c8dce0'], ['#fff4dc', 1.0], '#44606a', ['#3a6a78', .002], '#bfefff'),
  glow: I(4, 14, 5, ['#8a4aa8', '#f0a8f0', '#4a2a68', '#6a4488', '#8a5cac', '#5a3a78'], ['#ffd0f4', 1.0], '#4a305e', ['#30184a', .0026], '#ffb8f8'), castle: I(12, 12, 5, ['#6a6872', '#9a98a4', '#3a3844', '#5a5862', '#7c7a86', '#5a4030'], ['#ffd8a0', 1.08], '#3a3a48', ['#24242e', .0026], '#cfe0ff'),
  brass: I(12, 12, 5, ['#7a5a34', '#b8904c', '#ffd88a', '#4a3828', '#6e5438', '#5a4028'], ['#ffd8a0', 1.02], '#4a3828', ['#2a1c10', .0028], '#5ae0ff'),
  hide: I(19, 13, 5, ['#8a6a44', '#d0aa78', '#f0e0c0', '#6a5238', '#8a7050', '#7a5c3c'], ['#ffd8a0', 1.04], '#4a3a28', ['#302414', .0026], '#b8ffc8'), haunt: I(4, 14, 5, ['#2c2048', '#6a4a9a', '#1c1228', '#2c2038', '#443256', '#2a2038'], ['#d8b0ff', .82], '#2c2044', ['#140c24', .0042], '#a888ff', 'CB'),
  marble: I(17, 8, 1, ['#f4ead8', '#c8b490', '#e0b040', '#f0e6d4', '#c8a868', '#f8f0e0'], ['#fff0d0', 1.02], '#6a5e4c', ['#8a7a5c', .0018], '#fff8e0'),
  cellar: I(12, 12, 5, ['#5a525c', '#7e7682', '#3a323c', '#4a444c', '#625a66', '#4a3426'], ['#ffc888', .92], '#28222e', ['#120e16', .005], '#fff', 'CC'), tomb: I(12, 12, 3, ['#46505a', '#6a7884', '#2a3038', '#3a444c', '#54606a', '#3a4450'], ['#a8d8ff', .8], '#22303a', ['#0a1218', .006], '#fff', 'CC'),
  cave: I(14, 13, 3, ['#3a3444', '#5c5468', '#3ad8c0', '#34303c', '#4c4656', '#2c2834'], ['#b0fff0', .82], '#223038', ['#0a1218', .006], '#fff', 'CC'), gold: I(12, 8, 3, ['#6a5430', '#9a7e48', '#e8b84a', '#5a4828', '#8a7040', '#5a4a30'], ['#ffd880', 1.0], '#3c301c', ['#1c1408', .004], '#fff', 'CC') };
export const outside = { barrow: 'tomb', cave: 'cave', vault: 'gold', den: 'cellar', shrine: 'cave', cellar: 'cellar' };
// name | half width, half depth, middle z, top (what you bump into and can stand on)
export const SIZE = { hearth: [4.7, 1.7, 1.5, 7.8], range: [2.8, 1.6, 1.5, 3.7], counter: [4.7, 1.4, 1.4, 3.5], table4: [3.3, 2, 0, 3.05], bed: [2.2, 4, 4, 2.6], bed2: [3.6, 4.2, 4.2, 3.2], wardrobe: [2.7, 1.4, 1.3, 9.5], dresser: [2.4, 1.2, 1.2, 4.3], bigshelf: [5.9, 1.1, 1, 13], desk: [3.2, 1.7, 1.6, 3], armchair: [1.9, 1.6, 0, 2.4], clock: [1.4, 1, .9, 10], jars: [3.4, .8, .8, 9], barrelS: [2.5, 1.4, 1.4, 5.6], crateS: [2.9, 1.5, 1.5, 2.8], sacks: [2.4, 1.3, 1.3, 1.8], rack: [3.6, .5, .4, 9], forgeF: [3.8, 2.2, 2, 6], anvil: [1.4, .9, 0, 3.2], bar: [8, 1.5, .1, 4], kegs: [5.4, 1.8, 1.7, 3], tavt: [2.3, 2.3, 0, 2.95], altar: [6, 2.4, 2, .7], pew: [4.4, 1, 0, 2], spinw: [1, 1.8, 0, 2], cradle: [1.7, 1.1, 0, 2], hay: [3.5, 1.5, 1.6, 2.4], stoneM: [4, 4, 0, 1.7], orrB: [1, 1, 0, 4], cauld: [1.7, 1.7, 0, 3], coffin: [2, 3.8, 0, 1.6], knight: [1.6, 1.6, 0, 8], scope: [1.2, 1.4, 0, 4], hoard: [2, 2, 0, 1.2], chestB: [1.9, 1.3, 0, 2.6], plinth: [1.7, 1.7, 0, 3], vase: [.9, .9, 1, 4], cooler: [1, 1, 1, 5], bench: [2.6, .9, 0, 1.85], globe: [1.2, 1.2, 1.5, 3], plantp: [1, 1, 1.2, 3], potB: [1.1, 1.1, 0, 2.2] };
// what goes along the walls (first ones first, * = a window fits above it), in the middle, and what hangs. Every room is a little different
const FIT = {
  l: { wall: ['hearth', 'bigshelf', 'clock', 'paintA', 'desk*', 'paintB', 'spin', 'plantp*', 'vase'], mid: ['rug+table4', 'rug+chairs', 'chairs'], hang: 'chand' }, k: { wall: ['range', 'counter', 'jars', 'barrelS*', 'sacks*', 'crateS*'], mid: [''], hang: 'lampH', herb: 1 }, b: { wall: ['bed', 'wardrobe', 'dresser', 'paintB', 'cradle*', 'plantp*', 'bigshelf'], mid: ['rug'], hang: 'lampH' },
  y: { wall: ['bigshelf', 'desk*', 'bigshelf', 'paintA', 'globe*', 'clock', 'bigshelf', 'paintB'], mid: ['rug+chairs', 'rug'], hang: 'chand' }, t: { wall: ['hearth', 'kegs', 'paintB', 'barrelS*', 'rack', 'paintA', 'clock', 'crateS*', 'barrelS*'], mid: ['tavern'], hang: 'chand' }, f: { wall: ['forgeF', 'rack', 'barrelS*', 'crateS*', 'rack', 'sacks*'], mid: ['anvil'], hang: 'lampH' },
  s: { wall: ['jars', 'bigshelf', 'jars', 'crateS*', 'barrelS*', 'rack', 'sacks*', 'paintB'], mid: ['shop'], hang: 'lampH' }, c: { wall: ['altar', 'stainw', 'stainw', 'stainw', 'stainw', 'stainw', 'stainw', 'stainw', 'vase'], mid: ['pews'], hang: 'chand' }, m: { wall: ['sacks*', 'crateS*', 'sacks*', 'barrelS*', 'counter', 'sacks*', 'jars'], mid: ['millst'], hang: 'lampH' },
  a: { wall: ['bigshelf', 'jars', 'desk*', 'bigshelf', 'scopew*', 'paintA', 'jars'], mid: ['orrery', 'cauld'], hang: '' }, n: { wall: ['hay', 'hay', 'sacks*', 'barrelS*', 'hay', 'crateS*', 'hay', 'rack'], mid: ['cart', ''], hang: 'lampH' }, g: { wall: ['barrelS', 'crateS', 'sacks', 'jars', 'kegs', 'crateS', 'barrelS'], mid: [''], hang: 'lampH' },
  v: { wall: ['sconceS', 'knightw', 'sconceS', 'vase', 'sconceS', 'knightw', 'sconceS'], mid: ['coffins', 'plinths'], hang: '' }, h: { wall: ['bigshelf', 'crateS', 'barrelS'], mid: ['treasure'], hang: 'lampH' } };
export const PEOPLE = { l: ['read', 'chat', 'think'], k: ['wave', 'chat'], t: ['cheer', 'chat', 'laugh', 'lute', 'chat'], f: ['hammer'], s: ['wave'], c: ['think', 'bow'], a: ['read'], m: ['stretch'], n: ['sweep'], y: ['read'] };
// ---- one inside, always the same for the same house
export function make(type, seed, look, o = {}) {
  let sd = (seed * 7919 + 101) % 2147483646 + 1; const R = () => { sd = sd * 16807 % 2147483647; return sd / 2147483647; }, ri = (a, b) => a + floor(R() * (b - a + 1)), pick = L => L[floor(R() * L.length)]; for (let i = 0; i < 5; i++) R();
  const P = PLAN[type] || PLAN.cottage, rows = P[seed % P.length], flip = o.flip ?? (R() < .5), w = max(...rows.map(r => r.length)), h = rows.length, X = floor((N - w) / 2), Y = floor((N - h) / 2), K = {}, g = new Uint8Array(N * N), at = (i, j) => j * N + i, ch = (i, j) => K[at(i, j)] || '#', S = INSIDE[look] || INSIDE.warm;
  rows.forEach((r, j) => [...r].forEach((c, i) => { const x = X + (flip ? w - 1 - i : i), y = Y + j; if (c === '#') return; K[at(x, y)] = c; g[at(x, y)] = c === '=' ? 6 : 1; }));
  const cells = Object.keys(K).map(Number).map(k => [k % N, k / N | 0]), D = cells.find(c => ch(...c) === 'D'), rooms = [], seen = new Set(); K[at(...D)] = ch(D[0], D[1] - 1);
  for (const c of cells) { const L = ch(...c); if (L === '+' || L === '=' || seen.has(at(...c))) continue; const Q = [c]; seen.add(at(...c)); for (let q = 0; q < Q.length; q++) for (const [a, b] of DIR) { const n = [Q[q][0] + a, Q[q][1] + b]; if (ch(...n) === L && !seen.has(at(...n))) { seen.add(at(...n)); Q.push(n); } } rooms.push({ k: L, c: Q }); }
  const put = [], lamps = [], solids = [], items = [], folks = [], pots = [], wins = [], used = new Set([at(...D) + '/2']), Hh = 13, big = type === 'tavern' || type === 'manor' || type === 'chapel';
  const solid = (n, x, z, yaw, s = 1) => { const q = SIZE[n]; if (!q) return; const c = Math.cos(yaw), k = Math.sin(yaw); solids.push({ x: x + k * q[2] * s, z: z + c * q[2] * s, hw: q[0] * s, hd: q[1] * s, yaw, b: 0, t: q[3] * s }); }, add = (n, x, z, yaw = 0, y = 0, s = 1) => { put.push([n, x, y, z, yaw, s]); solid(n, x, z, yaw, s); };
  const slots = r => { const L = []; for (const [i, j] of r.c) DIR.forEach(([a, b], d) => { if (ch(i + a, j + b) === '#' && !used.has(at(i, j) + '/' + d)) L.push({ i, j, d, x: cx(i) + a * 5.9, z: cx(j) + b * 5.9, yaw: atan2(-a, -b), key: at(i, j) + '/' + d }); }); return L; }, nearGap = s => DIR.some(([a, b], d) => { const t = ch(s.i + a, s.j + b); return (t === '+' || t === '=') && (d + 2) % 4 !== s.d; });
  const gaps = cells.filter(c => ch(...c) === '=').map(([i, j]) => { const d = DIR.findIndex(([a, b]) => ch(i + a, j + b) === 'h'), e = (d + 2) % 4, [a, b] = DIR[e], from = ch(i + a, j + b); return { i, j, from, x: cx(i) + a * 6, z: cx(j) + b * 6, yaw: atan2(a, b), cell: [i, j] }; });
  // the hidden doors and what opens them
  for (const q of gaps) { const f = q.from; q.look = o.gate || { l: pick(['bigshelf', 'bigpaint']), y: 'bigshelf', b: pick(['bigpaint', 'bigshelf']), k: 'bigkeg', t: 'bigkeg', c: 'slab', f: pick(['slab', 'crackw']), g: pick(['bigkeg', 'crackw', 'bigshelf']), s: 'bigshelf', m: pick(['slab', 'crackw']), a: 'bigshelf', n: 'bighay', v: pick(['slab', 'gatebar']) }[f] || 'slab'; q.by = o.by || { bigshelf: pick(['book', 'book', 'lever', 'candle']), bigpaint: pick(['candle', 'eyes', 'rope']), bigkeg: pick(['tap', 'lever']), slab: pick(['lever', 'rope', 'plates']), gatebar: pick(['lever', 'plates', 'rope']), crackw: 'smash', bighay: 'smash' }[q.look]; }
  for (const r of rooms) { const T = FIT[r.k] || FIT.g, L = slots(r), take = (s, n) => { used.add(s.key); s.n = n; return s; }, inRoom = [min(...r.c.map(c => c[0])), max(...r.c.map(c => c[0])), min(...r.c.map(c => c[1])), max(...r.c.map(c => c[1]))], mx = (cx(inRoom[0]) + cx(inRoom[1])) / 2, mz = (cx(inRoom[2]) + cx(inRoom[3])) / 2, small = r.c.length < 5; r.mx = mx; r.mz = mz; r.L = L; r.box = inRoom;
    const order = L.slice().sort((a, b) => (b.d === 0) - (a.d === 0) || a.j - b.j || (a.i - b.i) * (flip ? -1 : 1)), rest = T.wall.slice(); if (r.k !== 'c') for (let k = 2; k < rest.length - 1; k++) if (R() < .5) [rest[k], rest[k + 1]] = [rest[k + 1], rest[k]]; const mine = gaps.filter(q => q.from === r.k && q.by === 'book'), free = [];
    for (const n0 of rest) { const n = n0.replace('*', ''), wide = ['hearth', 'altar', 'bigshelf', 'counter', 'kegs', 'forgeF'].includes(n); let s = null; if (n === 'hearth' || n === 'altar' || n === 'forgeF') s = order.find(s => !s.n && s.d === 0 && (r.c.length < 4 || abs(s.x - mx) < 7)) || order.find(s => !s.n && !nearGap(s)); else if (n === 'stainw') s = order.find(s => !s.n && s.d !== 0 && s.d !== 2); else { const C = order.filter(s => !s.n && (!wide || !nearGap(s) || small)); s = C[floor(R() * min(C.length, 4))]; } if (!s) continue; if (r.k === 'h' && R() < .4) continue; take(s, n);
      if (n === 'spin') { add('spinw', s.x + (mx - s.x) * .3, s.z + (mz - s.z) * .3, s.yaw + .5); items.push({ k: 'wheel', x: s.x + (mx - s.x) * .3, z: s.z + (mz - s.z) * .3, yaw: s.yaw + .5 }); continue; } if (n === 'knightw') { add('knight', s.x + Math.sin(s.yaw) * 1.8, s.z + Math.cos(s.yaw) * 1.8, s.yaw + PI); continue; } if (n === 'sconceS') { put.push(['sconce', s.x, 0, s.z, s.yaw, 1]); lamps.push({ i: s.i, j: s.j, p: .55, r: 3.4, fl: 1 }); continue; } if (n === 'scopew') { add('scope', s.x + Math.sin(s.yaw) * 3, s.z + Math.cos(s.yaw) * 3, s.yaw); wins.push(s); put.push(['winI', s.x, 0, s.z, s.yaw, 1]); continue; } if (n === 'cradle') { add('cradle', s.x + Math.sin(s.yaw) * 2.2, s.z + Math.cos(s.yaw) * 2.2, s.yaw); continue; } if (n === 'clock') items.push({ k: 'clock', x: s.x, z: s.z, yaw: s.yaw }); if (n === 'bed') items.push({ k: 'bed', x: s.x + Math.sin(s.yaw) * 4, z: s.z + Math.cos(s.yaw) * 4, r: 6 }); if (n === 'hearth' || n === 'forgeF') { items.push({ k: 'fire', x: s.x + Math.sin(s.yaw) * 1.5, z: s.z + Math.cos(s.yaw) * 1.5, y: n === 'hearth' ? 1.1 : 3.7, big: n === 'hearth' ? 1 : 1.3, yaw: s.yaw }); lamps.push({ i: s.i, j: s.j, p: .9, r: 4, fl: 1 }); } if (n === 'bigshelf') items.push({ k: 'shelf', x: s.x, z: s.z, yaw: s.yaw, n: s }); if (n === 'range') items.push({ k: 'steam', x: s.x + Math.sin(s.yaw) * 1.7 - Math.cos(s.yaw), z: s.z + Math.cos(s.yaw) * 1.7 + Math.sin(s.yaw), y: 5 });
      add(n, s.x, s.z, s.yaw); if (n0.endsWith('*') && r.k !== 'g' && r.k !== 'h' && s.d !== 2) { put.push(['winI', s.x, 0, s.z, s.yaw, 1]); wins.push(s); } }
    for (const s of order) if (!s.n && !'ghvc'.includes(r.k) && s.d !== 2 && R() < .8 && !nearGap(s)) { take(s, 'winI'); put.push(['winI', s.x, 0, s.z, s.yaw, 1]); wins.push(s); if (R() < .4) add('plantp', s.x, s.z, s.yaw); }
    r.free = order.filter(s => !s.n);
    // the middle of the room
    const mid = pick(T.mid), cl = []; if (mid.startsWith('rug')) items.push({ k: 'rug', x: mx, z: mz, w: min(9, (inRoom[1] - inRoom[0] + 1) * 6 - 4), d: min(7, (inRoom[3] - inRoom[2] + 1) * 6 - 5), c: ri(0, 4) }); if (mid.endsWith('table4')) add('table4', mx, mz, R() < .5 ? 0 : PI / 2); if (mid.endsWith('chairs')) { const fi = items.find(q => q.k === 'fire' && hypot(q.x - mx, q.z - mz) < 26), a = fi ? atan2(fi.x - mx, fi.z - mz) : 0; for (const k of [-1, 1]) add('armchair', mx + Math.cos(a) * 3.6 * k + Math.sin(a) * 1, mz - Math.sin(a) * 3.6 * k + Math.cos(a) * 1, a - k * .4); }
    if (mid === 'tavern') { const bx = mx + (flip ? -1 : 1) * 9, bar = [mx, cx(inRoom[2]) + 8]; add('bar', bar[0] + (flip ? 12 : -12) * .6, cx(inRoom[2]) + 6.5, 0); folks.push({ k: 'bar', x: bar[0] + (flip ? 12 : -12) * .6, z: cx(inRoom[2]) + 1.6, yaw: 0, act: 'wave', build: 'worker' }); const rowsN = inRoom[3] - inRoom[2]; for (let j = 1; j <= rowsN; j++) for (let i = inRoom[0]; i <= inRoom[1]; i += 2) { const x = cx(i) + (j % 2 ? 6 : 0), z = cx(inRoom[2] + j) + 3; if (x > cx(inRoom[1]) + 1 || hypot(x - cx(D[0]), z - cx(D[1])) < 12) continue; add('tavt', x, z, R() * 6); if (folks.length < 5 && R() < .62) folks.push({ k: 't', x: x + (R() < .5 ? -4.6 : 4.6), z, at: [x, z], act: PEOPLE.t[(folks.length + seed) % 5] }); } }
    if (mid === 'anvil') { add('anvil', mx, mz + 1, .4); items.push({ k: 'bellows', x: mx + 5.4, z: cx(inRoom[2]) + 1, yaw: PI }); folks.push({ k: 'f', x: mx - 2.6, z: mz + 2.4, at: [mx, mz + 1], act: 'hammer', build: 'worker' }); } if (mid === 'shop') { add('counter', mx, mz - 3, 0); folks.push({ k: 's', x: mx, z: mz - 5.4, yaw: 0, act: 'wave' }); items.push({ k: 'buy', x: mx, z: mz - 1, r: 8 }); } if (mid === 'pews') { for (let j = inRoom[2] + 2; j <= inRoom[3]; j++) for (const z of [-2.6, 3]) if (hypot(mx - cx(D[0]), cx(j) + z - cx(D[1])) > 13) add('pew', mx, cx(j) + z, PI); items.push({ k: 'glow', x: mx, z: cx(inRoom[2]) - 4.6, y: 7.2 }); folks.push({ k: 'c', x: mx + 7, z: cx(inRoom[2]) + 4, yaw: 0, act: 'bow', build: 'robe' }); if (j9(R)) folks.push({ k: 'c', x: mx - 4, z: cx(inRoom[3]) - 7, yaw: PI, act: 'think' }); }
    if (mid === 'millst') { add('stoneM', mx, mz, 0); items.push({ k: 'mill', x: mx, z: mz }); } if (mid === 'orrery') { add('orrB', mx, mz, 0); items.push({ k: 'orrery', x: mx, z: mz }); } if (mid === 'cauld') { add('cauld', mx, mz, 0); items.push({ k: 'cauldron', x: mx, z: mz, r: 6 }); } if (mid === 'coffins' && r.c.length > 5) { for (const k of [-1, 1]) add('coffin', mx + k * 9, mz, k * .1); } if (mid === 'plinths' && r.c.length > 5) { for (const k of [-1, 1]) add('plinth', mx + k * 11, mz - 2, 0); } if (mid === 'cart') add('crateS', mx, mz, .5);
    if (r.k === 'h') { const end = r.c.slice().sort((a, b) => { const q = gaps.map(z => [z.i, z.j]); const f = c => min(...q.map(z => abs(z[0] - c[0]) + abs(z[1] - c[1]))); return f(b) - f(a); })[0], q = gaps.slice().sort((a, b) => hypot(a.x - mx, a.z - mz) - hypot(b.x - mx, b.z - mz))[0], x = cx(end[0]), z = cx(end[1]), y = r.c.length > 1 ? atan2(q.x - x, q.z - z) : q.yaw, yy = Math.round(y / (PI / 2)) * PI / 2; items.push({ k: 'chest', x: x - Math.sin(yy) * 2, z: z - Math.cos(yy) * 2, yaw: yy, n: gaps.indexOf(q) }); solid('chestB', x - Math.sin(yy) * 2, z - Math.cos(yy) * 2, yy); if (r.c.length > 1) put.push(['hoard', x + Math.cos(yy) * 3.6, 0, z - Math.sin(yy) * 3.6, 0, .8]); lamps.push({ i: end[0], j: end[1], p: .8, r: 3 }); }
    if (T.hang) { const big3 = r.c.length > 7, P0 = big3 && r.k !== 'l' ? [[mx - 9, mz], [mx + 9, mz]] : [[mx, mz]]; if (r.k !== 'h') for (const [x, z] of P0) { items.push({ k: 'hang', n: T.hang, x, z, y: T.hang === 'chand' ? 9 : 9.4 }); const i = Math.round(x / 12 + (N - 1) / 2), j = Math.round(z / 12 + (N - 1) / 2), c = ch(i, j) === '#' ? r.c[0] : [i, j]; lamps.push({ i: c[0], j: c[1], p: 1, r: r.c.length > 7 ? 4.6 : 3.6 }); } } if (T.herb) put.push(['herbs', mx, 11.2, mz, R() < .5 ? 0 : PI / 2, 1]);
    if (r.k !== 'h' && !['t', 'c', 'f', 's'].includes(r.k) && PEOPLE[r.k] && !o.empty && folks.length < 3 && R() < (r.k === 'l' ? .85 : .45)) { const c = r.c.slice().sort((a, b) => hypot(cx(b[0]) - mx, cx(b[1]) - mz) - hypot(cx(a[0]) - mx, cx(a[1]) - mz)).find(c => hypot(cx(c[0]) - cx(D[0]), cx(c[1]) - cx(D[1])) > 13); if (c) folks.push({ k: r.k, x: cx(c[0]) + (mx > cx(c[0]) ? 2.4 : -2.4), z: cx(c[1]) + (mz > cx(c[1]) ? 2.4 : -2.4), at: [mx, mz], act: pick(PEOPLE[r.k]) }); }
    if ('kgvhnm'.includes(r.k)) for (let k = 0; k < (r.k === 'h' ? 1 : 2); k++) { const c = pick(r.c); if (c[0] === D[0] && c[1] === D[1]) continue; const a = R() < .5 ? -1 : 1, b = R() < .5 ? -1 : 1; pots.push({ x: cx(c[0]) + a * 4.3, z: cx(c[1]) + b * 4.3 }); } }
  // where the way to open each hidden door is
  const open = rooms.filter(r => r.k !== 'h'), any = n => { const L = open.flatMap(r => r.free.map(s => ({ s, r }))).filter(q => !q.s.n && !(q.s.i === D[0] && q.s.j === D[1])); const c = L.length ? L[floor(R() * L.length)] : null; if (c) c.s.n = n; return c?.s; };
  const clr = ([x, z]) => min(4, ...solids.map(s => { const c = Math.cos(s.yaw), k = Math.sin(s.yaw), dx = x - s.x, dz = z - s.z; return hypot(max(0, abs(dx * c - dz * k) - s.hw), max(0, abs(dx * k + dz * c) - s.hd)); }));
  gaps.forEach((q, i) => { const T0 = { gap: i }; const near = open.filter(r => r.c.some(c => abs(c[0] - q.i) + abs(c[1] - q.j) === 1))[0] || open[0]; if (q.by === 'book') { const s = items.filter(t => t.k === 'shelf' && open.some(r => r.L.includes(t.n))); const t = s[floor(R() * s.length)]; if (t) { const u = (ri(0, 1) ? 1 : -1) * (1.6 + R() * 2.6); items.push({ k: 'book', ...T0, x: t.x + Math.cos(t.yaw) * u + Math.sin(t.yaw) * 1.35, z: t.z - Math.sin(t.yaw) * u + Math.cos(t.yaw) * 1.35, y: 5, yaw: t.yaw, r: 7 }); return; } q.by = 'lever'; } if (q.by === 'tap' || q.by === 'eyes' || q.by === 'smash') { items.push({ k: q.by, ...T0, x: q.x, z: q.z, yaw: q.yaw, r: 8 }); return; }
    if (q.by === 'plates') { const C = near.c.filter(c => !(c[0] === D[0] && c[1] === D[1])), n = min(3, C.length); for (let k = 0; k < n; k++) { const c = C.splice(floor(R() * C.length), 1)[0]; const o1 = R() < .5 ? -1 : 1, o2 = R() < .5 ? -1 : 1, spot = [[o1, o2], [-o1, o2], [o1, -o2], [-o1, -o2], [0, 0]].map(([a, b]) => [cx(c[0]) + a * 3, cx(c[1]) + b * 3]).sort((a, b) => clr(b) - clr(a)).find((v, i, L) => i === 0); items.push({ k: 'plate', ...T0, x: spot[0], z: spot[1] }); } return; } if (q.by === 'rope') { const c = near.c.find(c => abs(c[0] - q.i) + abs(c[1] - q.j) > 1 && !(c[0] === D[0] && c[1] === D[1])) || near.c[0]; items.push({ k: 'rope', ...T0, x: cx(c[0]) + 3.6, z: cx(c[1]) - 3.6, y: 13, r: 4.6 }); return; }
    const s = any(q.by) || { x: cx(D[0]) + (flip ? -5.9 : 5.9), z: cx(D[1]), yaw: flip ? PI / 2 : -PI / 2 }; items.push({ k: q.by, ...T0, x: s.x, z: s.z, yaw: s.yaw, r: 7.5 }); });
  // doorways inside, a hatch in the floor for some, a cat for a few
  for (const c of cells) if (ch(...c) === '+') { const ns = ch(c[0] - 1, c[1]) === '#' && ch(c[0] + 1, c[1]) === '#'; items.push({ k: 'arch', x: cx(c[0]), z: cx(c[1]), yaw: ns ? 0 : PI / 2 }); lamps.push({ i: c[0], j: c[1], p: .35, r: 2.4 }); for (const k of [-1, 1]) solids.push({ x: cx(c[0]) + (ns ? k * 4.6 : 0), z: cx(c[1]) + (ns ? 0 : k * 4.6), hw: ns ? 1.4 : 1, hd: ns ? 1 : 1.4, yaw: 0, b: 0, t: 13 }); }
  if (o.hatch) { const r = open.find(r => 'klgn'.includes(r.k)) || open[0], c = r.c.filter(c => !(c[0] === D[0] && c[1] === D[1])).sort((a, b) => hypot(cx(b[0]) - r.mx, cx(b[1]) - r.mz) - hypot(cx(a[0]) - r.mx, cx(a[1]) - r.mz))[0]; items.push({ k: 'hatch', x: cx(c[0]) + (cx(c[0]) > r.mx ? -1.4 : 1.4), z: cx(c[1]) + (cx(c[1]) > r.mz ? -1.4 : 1.4), r: 6 }); } if (!o.empty && R() < .35) { const r = open[0]; items.push({ k: 'cat', x: r.mx + 4, z: r.mz + 5, r: 5 }); }
  { const q = items.find(i => i.k === 'hatch'); if (q) for (let i = folks.length - 1; i >= 0; i--) if (hypot(folks[i].x - q.x, folks[i].z - q.z) < 6.5 && !['bar', 'f', 's', 'c'].includes(folks[i].k)) folks.splice(i, 1); }
  for (const p of pots) solid('potB', p.x, p.z, 0, .9); wins.forEach(s => lamps.push({ i: s.i, j: s.j, p: .34, r: 2.6 }));
  return { house: 1, name: o.name || 'A house', line: '', h: Hh, w: S.w, f: S.f, c: S.c, cols: S.f === 11 ? S.cols.map((c, i) => i === 3 || i === 4 ? mixc(c, '#2a1c1c', .24) : c) : S.cols, lamp: [S.air !== 'CA' ? S.lamp[0] : mixc(S.lamp[0], '#fff6f0', .62), S.lamp[1], 3], bad: 0, fog: S.fog, amb: S.amb, air: S.air, day: S.day, refl: [8, 14].includes(S.f) ? .5 : .16, props: [], foes: [], it: null, links: [], map: { g, start: [D[0], D[1]], doors: [{ to: 'home', cell: D, x: cx(D[0]), z: cx(D[1]) + 5.6, d: [0, 1] }], lamps, put }, solids, items, folks, pots, wins, gaps, look, seed, type };
}
const j9 = R => R() < .6;
const mixc = (a, b, k) => '#' + [1, 3, 5].map(i => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - k) + parseInt(b.slice(i, i + 2), 16) * k).toString(16).padStart(2, '0')).join('');
PLAN.castle = PLAN.manor; PLAN.row = PLAN.cottage;
export const PLANS = (t, seed) => { const P = PLAN[t] || PLAN.cottage; return P[seed % P.length]; };
