// What floats over the Wilds: fourteen small islands with a chest on each, and the geysers under them that throw you up there.
import { T, V, U, solid, lerp, view } from './core.js';
import { Limb } from './forge.js';
import * as D from './data.js';
import * as F from './fx.js';
import { later } from './fx.js';
import { sfx } from './audio.js';
import { cur, high, land, areaAt, bump, depth, pois, tools, roadAt } from './wild.js';
const { sin, cos, abs, max, min, hypot, atan2, PI, sqrt, floor } = Math, TAU = PI * 2;
const full = (x, z) => { const o = V(x, 0, z), k = [[0, 0], [5, 0], [-5, 0], [0, 5], [0, -5]]; for (const [a, b] of k) { o.set(x + a, 0, z + b); bump(o); if (hypot(o.x - x - a, o.z - z - b) > .05) return true; } return depth(x, z) > .3; };
import * as Hop from './hop.js';
import * as Er from './errands.js';
import * as Pads from './pads.js';
import { G, say, touch, ui, cine } from './game.js';
// name | what it is like | what is in the chest
export const LIST = `The First Step|grass|Somebody left a door mat up here.|g14 T3 s1
Kite Hill|grass|There are a hundred kites stuck in one tree.|w:Kitestring g10
Nobody's Garden|petal|The roses are watered. There is nobody.|g16 k1
The Teacup|stone|It is a very big rock. It is shaped like a teacup. That is all.|r:cloudmap g12
Whistling Rock|stone|If the wind is right it knows two songs.|g20 s2
The Loft|gold|Dry, quiet, and a long way from the ground.|g22 p2
Halfway Up|snow|A flag says HALFWAY. Halfway to what?|r:tailwind g16
Cloud Nine|cloud|It is every bit as good as they say.|g26 s3
The Lost Balcony|ruin|The castle fell down. The view did not.|u1 g20
Swan's Rest|petal|One white feather, as long as a boat.|g30 k2
The Quiet Room|ruin|Four walls, no roof, no sound.|r:quiet s2
Thunder's Chair|snow|He is out. You can sit for a minute.|g36 u1
The Long Look|gold|On a clear day you can see every place you have ever been.|p4 s3
Top of the World|cloud|There is nothing above this. You checked.|w:Cloudsplitter r:topworld s5`.split('\n').map((l, i) => { const [name, look, words, win] = l.split('|'), r = 430 + i * 190, a = i * 2.39996 + .55; return { i, id: 'sky' + i, name, look, words, win, x: sin(a) * r, z: cos(a) * r, r: 21 + i % 3 * 4, up: 118 + (i * 37 % 70) + (i > 11 ? 40 : 0) }; });
const LOOK = { grass: ['#4a8a34', '#7ac04a', '#6a4a34', '#8a7a6a'], petal: ['#5a8a4a', '#ff9ac8', '#6a4448', '#a88a90'], stone: ['#7a8a6a', '#a8b090', '#5a5a64', '#9a9aa8'], gold: ['#c89a34', '#ffd86a', '#7a5430', '#c8a070'], snow: ['#dce8f4', '#ffffff', '#5a6a80', '#a8c0d8'], cloud: ['#f0e8ff', '#ffffff', '#b8a8e0', '#e8e0ff'], ruin: ['#6a8a4a', '#8aa860', '#5a5058', '#a89c98'] };
for (const k in LOOK) LOOK[k] = LOOK[k].map(c => '#' + new T.Color(c).multiplyScalar({ cloud: .5, snow: .52, stone: .6 }[k] || .5).getHexString());
const st = () => { const n = G.S.air ||= {}; n.box ||= {}; n.sky ||= 0; n.gey ||= 0; return n; };
export const found = () => Object.keys(G.S?.air?.box || {}).length;
let built = 0, group, vents = [], tick = 0, puff = 0, chests = [], last = null;
const box = (L, x, y0, y1, z, hx, hz, c, o) => L.tube([[x, y0, z], [x, y1, z]], [[hx * 1.4142, hz * 1.4142]], c, { n: 4, tw: PI / 4, flat: true, ...o });
const tree = (L, x, z, h, c, k) => { const s = h / 10; L.tube([[x, -.4, z], [x + .5 * s, h * .4, z + .3 * s], [x - .2 * s, h * .75, z]], [1 * s, .62 * s, .3 * s], ['#4a3020', '#7a5434'], { n: 7, s: 8, flat: true }); if (k === 'snow') { for (let i = 0; i < 4; i++) L.tube([[x, h * (.3 + i * .18), z], [x, h * (.58 + i * .18), z]], [3.4 * s * (1 - i * .2), .1], ['#2c5a4a', '#e8f4ff'], { n: 8, flat: true }); return; } for (let i = 0; i < 5; i++) { const a = i * 2.4; L.ball([x + cos(a) * 1.9 * s, h * (.72 + i % 3 * .1), z + sin(a) * 1.9 * s], [2.5 * s, 2 * s, 2.5 * s], c, { n: 15, m: 11, f: q => 1 + .1 * sin(q[0] * 9 + i) * cos(q[1] * 8 + q[2] * 7) + .05 * sin(q[0] * 23 + q[2] * 19) }); } };
const model = I => L => {
  const [g0, g1, d0, d1] = LOOK[I.look], R = I.r, n = 34, rim = a => R * (1 + .06 * sin(a * 3 + I.i) + .04 * sin(a * 7 + I.i * 2)), dn = (a, v) => (1 - v) ** .55 * (1 + .16 * sin(a * 5 + v * 6 + I.i) + .1 * sin(a * 11 + v * 9));
  L.surf((u, v) => { const a = u * TAU, r = rim(a) * v; return [cos(a) * r, .02 + .12 * sin(r * .7 + a * 2), sin(a) * r]; }, n, 6, [g1, g0, g1, g0, g1, g0], { ink: 0 });
  L.surf((u, v) => { const a = u * TAU, r = rim(a) * (v < .12 ? 1 + v * .4 : dn(a, (v - .12) / .88) * 1.05); return [cos(a) * r, v < .12 ? -v * 14 : -1.7 - ((v - .12) / .88) ** 1.15 * R * 1.35, sin(a) * r]; }, n, 11, [g0, d0, d1, d0, d1, d0, d0, d1, d0, d0, d0], { ink: .16 });
  for (let i = 0; i < 9; i++) { const a = i * .7 + I.i, r = R * (.95 + i % 2 * .05); L.lock([cos(a) * r, -1, sin(a) * r], [cos(a) * .25, -1, sin(a) * .25], 5 + i % 3 * 4, .5, ['#3a6a2c', g1], { bend: [0, 0, 0] }); }
  const K = I.look, q = (a, r) => [cos(a) * R * r, sin(a) * R * r];
  if (K === 'grass' || K === 'gold' || K === 'petal') { const c = K === 'grass' ? ['#1c4a20', '#3a7a2c', '#7aa83c'] : K === 'gold' ? ['#7a4410', '#c88420', '#e8b850'] : ['#8a3060', '#d0709c', '#f0b8d0']; for (let i = 0; i < 4; i++) tree(L, ...q(i * 1.45 + 2.2, .62 + i % 2 * .16), 9 + i % 3 * 4, c, K); for (let i = 0; i < 16; i++) { const [x, z] = q(i * 2.4, .3 + (i * 7 % 16) / 16 * .6); L.lock([x, 0, z], [sin(i) * .2, 1, cos(i) * .2], 1.6, .12, g0, { ink: .02 }); L.ball([x + sin(i) * .3, 1.7, z + cos(i) * .3], .32, ['#ff5a7a', '#ffd83a', '#ffffff', '#8ab8ff'][i % 4], { n: 6, m: 5, g: .2, ink: 0 }); } if (I.name === 'Kite Hill') for (let i = 0; i < 9; i++) { const a = i * .7, [x, z] = q(2.2 + i * .12, .66), y = 9 + i * 1.6; L.blade([[0, 2], [1.3, .3], [0, -2.4], [-1.3, .3]], [x + cos(a) * (3 + i * .7), y, z + sin(a) * (3 + i * .7)], [cos(a), 0, sin(a)], [.2, 1, .2], .1, ['#ff5a3a', '#3a9aff', '#ffd83a', '#5ad87a'][i % 4]); } }
  if (K === 'snow') { for (let i = 0; i < 6; i++) tree(L, ...q(i * 1.02 + 2, .6 + i % 2 * .18), 10 + i % 3 * 4, [], 'snow'); }
  if (K === 'ruin') { for (let i = 0; i < 7; i++) { const [x, z] = q(i * .52 + 1.9, .74), h = [12, 9, 14, 5, 13, 7, 11][i]; L.tube([[x, -.5, z], [x, 1, z], [x, 1.2, z], [x, h, z]], [1.7, 1.7, 1.15, 1.05], ['#8a8078', '#d8d0c0'], { n: 10, flat: true }); if (h > 10) box(L, x, h, h + 1, z, 1.6, 1.6, '#c8bca8'); } box(L, 0, 0, .5, -R * .55, 6, 3, '#a89c8c'); L.tube([[-5, 11.6, R * .5], [0, 13.6, R * .62], [5, 11.6, R * .5]], [1], '#c8bca8', { n: 5, flat: true }); }
  if (K === 'stone') { if (I.name === 'The Teacup') { const [x, z] = q(3.6, .5); L.surf((u, v) => { const a = u * TAU, r = 3.4 + 2.2 * sin(v * 1.5); return [x + cos(a) * r, v * 7, z + sin(a) * r]; }, 20, 6, ['#8a9ab0', '#e8f0f8'], { cin: '#6a4a30' }); L.tube(Array.from({ length: 11 }, (_, i) => { const a = -1.5 + i * .3; return [x + 5 + cos(a) * 2.4, 3.6 + sin(a) * 2.2, z]; }), [.55], '#e8f0f8', { n: 7 }); } for (let i = 0; i < 7; i++) { const [x, z] = q(i * .95 + 1.4, .7 + i % 2 * .1); L.ball([x, .8, z], [2.2 + i % 3, 1.8 + i % 2 * 2.6, 2], ['#5a5a66', '#a8a8b4'], { n: 7, m: 5, flat: true }); } }
  if (K === 'cloud') { for (let i = 0; i < 22; i++) { const a = i / 22 * TAU, r = R * (.98 + i % 2 * .1), s = 3.6 + i % 3 * 1.6; L.ball([cos(a) * r, -1.6 - i % 3, sin(a) * r], [s, s * .62, s], ['#c8b8f0', '#ffffff'], { n: 10, m: 7, ink: .02 }); } for (let i = 0; i < 5; i++) { const [x, z] = q(i * 1.26 + 2, .72); L.tube([[x, 0, z], [x, 9 + i % 3 * 3, z]], [.5, .1], ['#ffd86a', '#fff4c0'], { n: 5, g: .4, flat: true }); L.blade([[0, 1.6], [.4, .4], [1.6, 0], [.4, -.4], [0, -1.6], [-.4, -.4], [-1.6, 0], [-.4, .4]], [x, 11 + i % 3 * 3, z], [1, 0, 0], [0, 1, 0], .4, '#ffe08a', { g: 1 }); } }
};
const VENT = L => { for (let i = 0; i < 13; i++) { const a = i / 13 * TAU, s = 1.7 + sin(i * 5) * .5; L.ball([cos(a) * 4.6, .3, sin(a) * 4.6], [s, s * .8, s], ['#6a5a58', '#c8b8a8'], { n: 7, m: 5, flat: true }); } L.surf((u, v) => { const a = u * TAU; return [cos(a) * 4 * v, .35, sin(a) * 4 * v]; }, 20, 2, ['#d8fbff', '#5ad0f0'], { g: .7, ink: 0 }); L.tube(Array.from({ length: 21 }, (_, i) => [cos(i / 20 * TAU) * 6.4, .15, sin(i / 20 * TAU) * 6.4]), [[.5, .1]], '#e8dcc0', { n: 4, s: 40, ink: 0, up: [0, 1, 0] }); };
const LID = L => { const w = ['#7a4426', '#a86434'], g = '#ffd36b'; L.tube([[-2, 0, 0], [2, 0, 0]], [[1.2, 1]], w, { n: 8, flat: true }); for (const x of [-1.6, 0, 1.6]) L.tube([[x - .16, 0, 0], [x + .16, 0, 0]], [[1.28, 1.08]], g, { n: 8, flat: true }); }, BOX = L => { box(L, 0, 0, 1.9, 0, 2, 1.2, ['#5a3018', '#8a5030']); for (const x of [-1.6, 0, 1.6]) box(L, x, 0, 1.94, 0, .2, 1.26, '#ffd36b', { ink: 0 }); L.ball([0, 1.6, -1.3], [.36, .42, .16], '#ffe9a3', { g: 1, n: 8, m: 5, ink: 0 }); };
const falls = () => new T.ShaderMaterial({ transparent: true, depthWrite: false, side: T.DoubleSide, uniforms: { time: U.time }, vertexShader: 'varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'varying vec2 u;uniform float time;void main(){float a=sin(u.x*30.+sin(u.y*9.+time*2.)*1.6)*.5+.5,b=fract(u.y*3.+time*.9+a*.2);gl_FragColor=vec4(mix(vec3(.45,.78,1.),vec3(1.),a*b),(.4+.4*a*b)*smoothstep(0.,.4,u.y)*smoothstep(0.,.1,u.x)*smoothstep(1.,.9,u.x));}' });
// a flat, empty place for a geyser, on the side of the island that faces the city
const ventAt = I => { const a0 = atan2(-I.x, -I.z); let best = null, m = 1e9; for (let r = 58; r < 210 || !best && r < 420; r += 13) for (let k = 0; k < 31; k++) { const a = a0 + (k % 2 ? -1 : 1) * k * .2, x = I.x + sin(a) * r, z = I.z + cos(a) * r; if (hypot(x, z) < 230 || !areaAt(x, z) || full(x, z) || roadAt(x, z) > 60) continue; const h = high(x, z), s = abs(high(x + 7, z) - h) + abs(high(x - 7, z) - h) + abs(high(x, z + 7) - h) + abs(high(x, z - 7) - h); if (h < 1 || pois.some(p => !p.w && hypot(p.x - x, p.z - z) < (p.r || 10) + 16)) continue; const c = s * 5 + abs(r - 78) * .3 + k; if (c < m) { m = c; best = { x, z }; } } return best; };
export function build() {
  if (built) return; built = 1; group = new T.Group(); land.add(group); const mat = solid(), im = solid({ instm: true }), fm = falls(), mk = f => tools.shape(f), bg = mk(BOX), lg = mk(LID), G4 = {};
  for (const I of LIST) {
    const v = ventAt(I); if (v) { const d = hypot(v.x - I.x, v.z - I.z); if (d > 125) { const u = [(I.x - v.x) / d, (I.z - v.z) / d]; I.x = v.x + u[0] * 84; I.z = v.z + u[1] * 84; } }
    let top = 0; for (let k = 0; k < 9; k++) top = max(top, high(I.x + (k % 3 - 1) * 24, I.z + (floor(k / 3) - 1) * 24)); I.y = top + I.up; const m = new T.Mesh(mk(model(I)), mat); m.position.set(I.x, I.y, I.z); group.add(m); I.m = m;
    for (let k = 0; k < 3; k++) Hop.put('wild', { x: I.x, z: I.z, yaw: k * PI / 3, hw: I.r * .9, hd: I.r * .5, b: I.y - 4, t: I.y, roof: 1 });
    const c = { I, m: new T.Group() }, a = atan2(-I.x, -I.z); c.m.position.set(I.x, I.y, I.z); c.m.rotation.y = a + PI; const b = new T.Mesh(bg, mat), l = new T.Mesh(lg, mat); l.position.set(0, 1.95, 0); const hinge = new T.Group(); hinge.position.set(0, 1.9, 1.15); l.position.set(0, .1, -1.15); hinge.add(l); c.h = hinge; c.m.add(b, hinge); group.add(c.m); chests.push(c); if (G.S.air?.box?.[I.id]) hinge.rotation.x = 1.9;
    const wf = new T.Mesh(new T.PlaneGeometry(6, I.up * .75), fm); const wa = I.i * 1.7 + 4; wf.position.set(I.x + cos(wa) * I.r * 1.02, I.y - I.up * .375 - .4, I.z + sin(wa) * I.r * 1.02); wf.rotation.y = PI / 2 - wa; wf.renderOrder = 2; group.add(wf);
    if (v) { v.I = I; v.y = high(v.x, v.z); v.v = sqrt(2 * 64 * (I.y - v.y + 46)); vents.push(v); I.vent = v; }
  }
  const vm = new T.InstancedMesh(mk(VENT), im, vents.length), m4 = new T.Matrix4(); vents.forEach((v, i) => vm.setMatrixAt(i, m4.makeTranslation(v.x, v.y, v.z))); vm.computeBoundingSphere(); vm.frustumCulled = false; group.add(vm);
}
export const islands = () => LIST, geysers = () => vents;
export function step(dt) {
  if (!G.run?.wild || cur.w || cur.c || !G.S) { last = null; return; } if (!built) build(); const P = G.pos;
  if ((puff -= dt) < 0) { puff = .22; for (const v of vents) { const d = hypot(v.x - P.x, v.z - P.z); if (d > 240) continue; const q = V(v.x, v.y - (Hop.air.base || 0) + 1, v.z); F.puff(q, '#e8f8ff', { K: 1, v: V(sin(v.x + G.t) * 1.5, 11, cos(v.z + G.t) * 1.5), s0: 1.6, s1: 7, l: 1.8, g: 0, dr: .4 }); if (sin(G.t * .9 + v.x) > .86) for (let i = 0; i < 3; i++) F.puff(q.clone(), '#ffffff', { K: 1, v: V(0, 30 + i * 9, 0), s0: 1.4, s1: 6, l: 1.3, g: -6, dr: .5 }); } }
  if (Hop.air.on && !G.fly && !G.dead && !G.cine) for (const v of vents) { const d = hypot(v.x - P.x, v.z - P.z); if (d > 8) { if (last === v) last = null; } else if (d < 4.6 && last !== v && abs(Hop.air.h - v.y) < 4) { last = v; const n = st(); n.gey++; Pads.launch(v, v.v, '#8ae8ff', 'geyser'); const p = V(v.x, .5, v.z); for (let i = 0; i < 30; i++) later(i * .03, () => F.puff(p.clone(), i % 3 ? '#d8f8ff' : '#8ae0ff', { K: i % 2 ? 1 : 3, v: V((Math.random() - .5) * 14, 46 + Math.random() * 60, (Math.random() - .5) * 14), s0: 2, s1: 8, l: 1.4, g: -30, dr: .5 })); if (!G.S.met.gey) { G.S.met.gey = 1; later(1, () => say('A geyser!', 'Open the glider at the top and land on the island above.', 'gold')); } touch(); break; } }
  if ((tick -= dt) > 0) return; tick = .3; const n = st(); for (const I of LIST) if (!n['s' + I.i] && Hop.air.on && hypot(I.x - P.x, I.z - P.z) < I.r && abs(Hop.air.h + Hop.air.y - I.y) < 3) { n['s' + I.i] = 1; n.sky++; cine.title?.(I.name, I.words, '#8ae0ff', 3.2); sfx('open', .7); touch(); }
}
// the chest up there
export function reach() { if (!built || cur.w || cur.c || !G.run?.wild) return null; for (const c of chests) { const I = c.I; if (G.S.air?.box?.[I.id] || hypot(I.x - G.pos.x, I.z - G.pos.z) > 7 || abs(Hop.air.h + Hop.air.y - I.y) > 4) continue; return { t: 'Open the chest', go: () => open(c) }; } return null; }
function open(c) { const I = c.I, n = st(); if (n.box[I.id]) return; n.box[I.id] = 1; sfx('open', .8); let k = 0; const f = () => { k += .05; c.h.rotation.x = 1.9 * (1 - (1 - min(1, k)) ** 3); if (k < 1) requestAnimationFrame(f); }; f(); const p = V(G.pos.x + (I.x - G.pos.x), 2.4, I.z); F.column(V(I.x, 0, I.z), 2.4, 50, '#ffe08a', .9, 2); F.emit(p, 'star', 34, '#ffe08a', 1.8); later(.55, () => { sfx('win'); const L = Er.award(I.win), k2 = found(); say(I.name, `${L.join(', ')}. ${k2} of ${LIST.length} sky chests.`, 'gold'); if (k2 === LIST.length) later(3, () => say('Every sky chest found', 'The Star Cape is yours. Look at your gliders on the Travel page.', 'gold')); }); touch(); }
export const marks = pct => LIST.map(I => `<b class="skym ${G.S.air?.box?.[I.id] ? 'ok' : ''}" style="left:${pct(I.x)}%;top:${pct(I.z)}%"></b>`).join('');
