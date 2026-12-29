// What is hidden in the worlds of the third ring: trails of tokens in the air above the launch pads, and one golden creature in each that does not want to be caught.
import { T, V, solid, rnd } from './core.js';
import { Limb } from './forge.js';
import * as D from './data.js';
import * as F from './fx.js';
import { later } from './fx.js';
import { sfx } from './audio.js';
import { cur, pois, tools } from './wild.js';
import * as Hop from './hop.js';
import * as Er from './errands.js';
import { G, say, touch, foe, ui, cine } from './game.js';
import { gy } from './wild.js';
const { sin, cos, hypot, atan2, min, max, PI } = Math, TAU = PI * 2;
// world: what floats there, its color, and the name of the golden one
const W = { 13: ['gumdrops', '#ff7ac8', 'GumBear', 'The Golden Gummy'], 14: ['dew drops', '#8ae8ff', 'Dotback', 'The Golden Beetle'], 15: ['buttons', '#ffc82a', 'WindBot', 'The Golden Robot'], 16: ['coins', '#ffd83a', 'BitSlime', 'The Golden Pixel'], 17: ['stars', '#ffe8a0', 'PillowGhost', 'The Golden Pillow'], 18: ['pearls', '#b8ffd0', 'ToxFrog', 'The Golden Frog'], 19: ['bolts', '#ffb05a', 'ScrapWalker', 'The Golden Walker'], 20: ['candy corn', '#ff9a2a', 'PumpkinImp', 'The Golden Pumpkin'] };
const N = 6, st = () => { const n = G.S.won ||= {}; n.t ||= {}; n.g ||= {}; return n; }, SHAPE = {
  13: L => { L.tube([[0, -.9, 0], [0, .2, 0], [0, .9, 0]], [1.1, 1, .35], ['#ff5ab0', '#ffb0e0'], { n: 12, g: .5 }); }, 14: L => L.tube([[0, -.6, 0], [0, .2, 0], [0, 1.4, 0]], [1, .7, .02], ['#5ad0ff', '#e0fbff'], { n: 12, s: 8, g: .6 }), 15: L => { L.tube([[0, 0, -.25], [0, 0, .25]], [1.15], ['#ffb81c', '#ffe08a'], { n: 16, up: [0, 1, 0], g: .4 }); for (const [x, y] of [[.35, .35], [-.35, .35], [.35, -.35], [-.35, -.35]]) L.tube([[x, y, -.32], [x, y, .32]], [.17], '#7a4414', { n: 7, up: [0, 1, 0], ink: 0 }); },
  16: L => { for (let y = -2; y < 3; y++) for (let x = -1; x < 2; x++) if (Math.abs(y) < 2 || !x) L.tube([[x * .5, y * .5 - .25, 0], [x * .5, y * .5 + .25, 0]], [[.354, .28]], x ? '#ffb81c' : '#fff0a0', { n: 4, tw: PI / 4, flat: true, g: .5, ink: .02 }); }, 17: L => L.blade([[0, 1.3], [.32, .4], [1.25, .4], [.52, -.2], [.8, -1.1], [0, -.55], [-.8, -1.1], [-.52, -.2], [-1.25, .4], [-.32, .4]], [0, 0, 0], [1, 0, 0], [0, 1, 0], .4, '#ffe08a', { g: 1 }), 18: L => L.ball([0, 0, 0], 1, ['#8affc8', '#f0fff8'], { n: 14, m: 10, g: .5 }),
  19: L => { L.tube([[0, .4, 0], [0, 1, 0]], [1], ['#a8622c', '#ffb05a'], { n: 6, flat: true, g: .3 }); L.tube([[0, -1.1, 0], [0, .5, 0]], [.46], ['#8a5a34', '#ffd0a0'], { n: 8, g: .3 }); }, 20: L => { L.tube([[0, -1, 0], [0, -.4, 0]], [1, .85], '#ffe8b0', { n: 10, g: .4 }); L.tube([[0, -.42, 0], [0, .4, 0]], [.86, .5], '#ff8a1c', { n: 10, g: .5 }); L.tube([[0, .38, 0], [0, 1.1, 0]], [.52, .06], '#fff4d8', { n: 10, g: .4 }); } };
let on = null, toks = [], gold = null, wait = 6, geo = {}, mat;
const clear = () => { for (const q of toks) q.m.parent?.remove(q.m); toks = []; on = null; gold = null; };
// the tokens follow the curve that a jump off the pad makes, so running straight ahead collects them all
function lay(w) {
  on = w; const n = st(); mat ||= solid(); geo[w.k] ||= tools.shape(SHAPE[w.k]); if (!w.pads) return;
  [0, 3].forEach((pi, t) => { const p = w.pads[pi], id = w.k + (t ? 'b' : 'a'); if (!p || n.t[id]) return; const g = 64 * (w.grav || 1), v = w.grav ? 62 : 78, T1 = 2 * v / g, sp = 21; let best = 0, m = 1e9; for (let i = 0; i < 16; i++) { const a = i / 16 * TAU; let c = 0; for (let k = 1; k < 6; k++) { const x = p.x + sin(a) * k * sp * T1 / 5, z = p.z + cos(a) * k * sp * T1 / 5; if (w.block(x, z)) c += 50; c += Math.abs(w.high(x, z) - w.high(p.x, p.z)); } c += hypot(p.x + sin(a) * 40, p.z + cos(a) * 40) * .02; if (c < m) { m = c; best = a; } }
    for (let i = 0; i < N; i++) { const s = T1 * (.12 + .15 * i), x = p.x + sin(best) * sp * s, z = p.z + cos(best) * sp * s, y = max(w.high(p.x, p.z) + v * s - g / 2 * s * s + 3, w.high(x, z) + 3.4); const o = new T.Mesh(geo[w.k], mat); o.position.set(x, y, z); o.scale.setScalar(1.7); w.group.add(o); toks.push({ m: o, x, y, z, id, i }); } });
}
export function step(dt) {
  const w = G.run?.wild ? cur.w : null; if (w !== on) { clear(); if (w && W[w.k]) lay(w); else if (w) on = w; wait = 7; } if (!w || !W[w.k] || G.cine || cine.on) return;
  const P = G.pos, t = G.t, y0 = Hop.air.h + Hop.air.y + 3; for (const q of toks) { q.m.rotation.y = t * 2.4 + q.i; q.m.position.y = q.y + sin(t * 2 + q.i) * .5; }
  for (const q of toks) { if (hypot(q.x - P.x, q.z - P.z) > 11 || Math.abs(q.y - y0) > 10) continue; toks.splice(toks.indexOf(q), 1); q.m.parent?.remove(q.m); const left = toks.filter(z => z.id === q.id).length, c = W[w.k][1]; sfx('coin', 1 + (N - left) * .09); F.emit(V(P.x, Hop.air.off + 5, P.z), 'star', 12, c, 1.4); ui.number(V(P.x, Hop.air.off + 8, P.z), `${N - left} of ${N}`, false, true); if (!left) won(q.id, w); break; }
  if (gold) { if (gold.dead || !G.foes.includes(gold)) gold = null; else if (hypot(gold.pos.x - P.x, gold.pos.z - P.z) > 260) { gold.body.free(); G.foes = G.foes.filter(f => f !== gold); gold = null; wait = 9; } else if (Math.random() < dt * 5) F.emit(V(gold.pos.x, 4, gold.pos.z), 'star', 2, '#ffe08a', .9); return; }
  if (st().g[w.k] || G.fly || (wait -= dt) > 0) return; wait = 4; if (G.foes.some(f => f.boss && f.met)) return;
  for (let i = 0; i < 20; i++) { const a = rnd(0, TAU), r = rnd(62, 95), x = P.x + sin(a) * r, z = P.z + cos(a) * r; if (w.block(x, z) || w.burn?.(x, z) || pois.some(p => p.w === w.k && (p.kind === 'boss' || p.kind === 'camp') && hypot(p.x - x, p.z - z) < p.r + 16)) continue; const f = foe('Gold' + w.k, V(x, 0, z), G.S.level, 1, true); f.area = D.AW(w.k); f.thief = Infinity; f.gold = w.k; f.pos.y = gy(x, z); f.body.pos.copy(f.pos); f.body.g.position.copy(f.pos); f.hp = f.max = max(f.max * .6, D.damage(G.S) * 7); gold = f; F.column(V(x, 0, z), 2.4, 90, '#ffd36b', 1.4, 3); sfx('chime', 1.4); say(W[w.k][3] + '!', 'It runs. Catch it.', 'gold'); break; }
}
const pay = (win, a, b) => { sfx('win'); const L = Er.award(win); say(a, `${b} ${L.join(', ')}. ${count()} of ${TOTAL} world wonders.`, 'gold'); if (count() === TOTAL) later(4, () => { Er.award('r:wonder s8'); say('Every world wonder', 'The Pocket World is yours, and 8 sparks.', 'gold'); }); touch(); };
const won = (id, w) => { st().t[id] = 1; F.column(V(G.pos.x, 0, G.pos.z), 4, 80, W[w.k][1], 1, 3); pay(id.endsWith('a') ? 'g20 s1' : 'g30 s2 x.05', 'All six ' + W[w.k][0], 'You got'); };
export const caught = a => { st().g[a.gold] = 1; gold = null; F.boom(V(a.pos.x, 2, a.pos.z), 9, '#ffd36b', { n: 16 }); pay('g50 s2 p2', W[a.gold][3], 'Caught.'); };
export const TOTAL = 24, count = () => { const n = G.S?.won; return n ? Object.keys(n.t || {}).length + Object.keys(n.g || {}).length : 0; };
export const rows = B => { const n = st(); return `<p class="hot">World wonders, ${count()} of ${TOTAL}</p><p>In the eight newest worlds: two trails of six tokens in the air above the launch pads, and one golden creature that runs away.</p>` + Object.keys(W).map(k => { const c = (n.t[k + 'a'] ? 1 : 0) + (n.t[k + 'b'] ? 1 : 0), A = D.AREAS[D.AW(+k)]; return `<div class="r go ${c + (n.g[k] ? 1 : 0) === 3 ? 'in' : ''}"><div><b style="color:${A.color}">${A.name}</b><span>${c} of 2 trails. ${W[k][3]}: ${n.g[k] ? 'caught' : 'still free'}.</span></div>${B('Go', 'go:world~' + k)}</div>`; }).join(''); };
export const dbg = () => toks, dbg2 = () => ({ gold: gold?.kind, wait, on: on?.id });
