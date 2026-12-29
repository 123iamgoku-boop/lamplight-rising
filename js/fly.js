// The dragon you ride, and going anywhere in one tap.
import { T, V, clamp, lerp, rnd } from './core.js';
import * as D from './data.js';
import * as F from './fx.js';
import { later } from './fx.js';
import { sfx } from './audio.js';
import { Body } from './body.js';
import * as Glory from './glory.js';
import * as Rm from './roam.js';
import * as Hop from './hop.js';
import * as Sail from './sail.js';
import * as Sc from './secrets.js';
import * as Sea from './isles.js';
import * as Wild from './wild.js';
import { START } from './realms.js';
import * as Skies from './skies.js';
import * as Soar from './soar.js';
import { CAVES } from './data3.js';
import { G, say, ui, cine, hero, save, touch, leave, refreshKin } from './game.js';
const { sin, cos, max, min, hypot, atan2, PI, abs } = Math, TAU = PI * 2;
// ================================================================ in the air
let b = null, up = 0, land = false, bank = 0, last = 0, scale = .3; export const SIT = 5.6;
export const on = () => !!b, high = () => G.fly && Hop.air.y > 5, dragon = () => b, sit = () => G.soar ? Soar.sit() : b ? SIT : 0;
export const can = () => G.run?.wild && !Wild.cur.w && !G.dead && !G.cine && !cine.on;
export const speed = () => (G.run?.hot && Hop.air.y < 9 ? 3 : 6.4) * clamp(Hop.air.y / 12, .55, 1);
export function toggle() { if (G.soar) { if (Soar.air()) { Soar.stop(); start(); } return; } if (b) { land = !land; sfx(land ? 'whoosh' : 'howl', land ? .8 : 1.4); if (land) say('Going down', 'The dragon will set you down. Tap jump to leap off and glide.', 'info'); return; } if (!can()) return; start(); }
export const grow = k => { scale = k; if (b) { b.k = k; b.in.scale.setScalar(k); } };
export function start(o = {}) {
  if (G.ride) Rm.dismount(); scale = o.bus ? .42 : .3; b = new Body('Morgrath', { spirit: true, scale, tint: '#ffb03a', pop: false }); Glory.dress(b, '#ffb03a', { spirit: true, chest: false }); Glory.coat(b, '#ffb03a', { pw: 1.1 }); b.sh.visible = false; b.dragon = true; for (const n of ['wingL', 'wingR']) if (b.L[n]) b.L[n].scale.set(1.32, 1.32, 1.32); land = false; up = 0; last = G.yaw; b.pos.copy(G.pos); b.g.position.copy(G.pos); G.fly = true; G.flyT = G.t + .5; while (G.kin.length) G.kin.pop().body.free(); G.resting.length = 0; Rm.calmDown(); if (o.bus) { b.pos.y = 400; b.g.position.y = 400; return; }
  hero.riding = true; F.column(V(G.pos.x, 0, G.pos.z), 3, 70, '#ffb04a', .8, 3); F.wave(G.pos, 22, '#ffb04a', .6, 1.4); F.boom(G.pos, 7, '#ffb04a', { n: 12, burn: 0, smoke: 0 }); sfx('roar', 1.5); sfx('flap', .9); sfx('whoosh', .6); if (!G.S.met.fly) { G.S.met.fly = 1; later(1, () => say('You can fly', 'Fly over anything, even the sea. Tap Fly again to land, or tap jump to leap off and glide.', 'gold')); touch(); } }
export const release = () => { const m = b; b = null; return m; };
export function end(quiet) { if (G.soar) Soar.stop(); if (!b) { return; } const m = b; b = null; G.fly = false; hero.riding = false; m.set('dead'); later(.8, () => m.free()); if (!quiet) { F.emit(V(G.pos.x, 3, G.pos.z), 'ember', 22, '#ffb04a', 1.4); F.wave(G.pos, 14, '#ffb04a', .4, 1); sfx('impact', .8, .6); } if (G.run?.check) G.run.check.set(G.pos.x, 0, G.pos.z); if (!quiet) { Rm.again(); refreshKin(); } }
export const drop = () => { if (b && !G.soar) land = true; };
// how high to be: over the hills in front, never lower than the sea
const floor = (x, z) => max(Wild.high(x, z), Sea.WL + 1.5), ahead = () => { let h = floor(G.pos.x, G.pos.z); const v = G.vel || V(), m = hypot(v.x, v.z); if (m > 8) for (let k = 1; k < 6; k++) h = max(h, floor(G.pos.x + v.x / m * k * 16, G.pos.z + v.z / m * k * 16) - k * 1.5); return h; };
// what the jumping code asks for: the height to be at now, or nothing
export function wish(dt) { if (G.soar) return Soar.wish(dt); if (!b) { G.fly = false; return null; } if (!can() && !cine.on || G.dead) { end(true); return null; } const h0 = Wild.high(G.pos.x, G.pos.z), t = land ? h0 : ahead() + 27, F0 = Hop.air.h === undefined ? h0 : Hop.air.h + Hop.air.y; const d = t - F0, v = clamp(d * (d > 0 ? 2.6 : 1.7), land ? -46 : -34, 62); let F1 = F0 + v * dt; if (land) F1 = min(F1, F0 - 6 * dt); F1 = max(F1, h0 + (land ? 0 : .3)); up = lerp(up, v, min(1, dt * 4)); if (land && F1 - h0 < .9) { end(); return null; } return F1; }
// one beat of the wings. up: how fast it climbs, v: how fast it flies, down: 1 when it is setting its feet on the ground
export function wings(b, dt, up, v, bank, down = 0) {
  const fast = v > 70 && up < 6 ? 1 : 0; b.gl = lerp(b.gl || 0, fast, min(1, dt * 2)); b.fl0 = (b.fl0 || 0) + dt * lerp(up > 6 || down ? 10.5 : 7.2, 3.1, b.gl); const L = b.L, f = b.fl0, w = sin(f) + .18 * sin(f * 2), amp = lerp(up > 6 || down ? .86 : .62, .13, b.gl), tip = cos(f) * amp;
  for (const [n, s] of [['wingL', 1], ['wingR', -1]]) if (L[n]) L[n].rotation.set(lerp(tip * .22, -.06, b.gl), s * lerp(-.05, -.24, b.gl), s * (w * amp + .12 - b.gl * .05) + bank * .12); const k = 1 - down; for (const [n, a, o] of [['legFL', -1.15, 0], ['legFR', -1.15, .4], ['legBL', 1.05, .8], ['legBR', 1.05, 1.2]]) if (L[n]) L[n].rotation.set(a * k + sin(f * .5 + o) * .06, 0, 0); for (let i = 1; i < 6; i++) if (L['tail' + i]) L['tail' + i].rotation.set(sin(f * .5 - i * .75) * (.1 + .04 * i) * (1 - b.gl * .4) + down * .1, -bank * .26 + sin(b.t * .9 - i * .6) * .05, 0); if (L.head) L.head.rotation.set(-.08 - clamp(up / 150, -.25, .22) - w * .05 * k, bank * .55 + sin(b.t * .5) * .1, 0);
  const g = b.in; g.rotation.set(clamp(up / 95, -.46, .44) * k + down * .24, 0, bank); g.position.y = -w * amp * .75 * k; if (w > .97 && (b.beat || 0) < b.t) { b.beat = b.t + .24; if (b.g.position.distanceTo(hero.g.position) < 60) sfx('flap', 1 + (1 - amp) * .3, .24 + amp * .3); }
}
// where the rider sits: between the wings, wherever the back is right now
const Y1 = V(0, 1, 0); export const seat = v => v.set(0, SIT / .3, -7.4).multiplyScalar(scale).applyEuler(b.in.rotation).add(b.in.position).applyAxisAngle(Y1, b.yaw).add(b.pos), tilt = () => b.in.rotation;
const q9 = V(); export function step(dt) {
  if (!b) return; b.snap = !!G.soar; b.spd = 0; const q = G.soar && Soar.guide(b, dt); if (q) { b.pos.set(q.x, q.y - Wild.ground.base, q.z); b.yaw = q.yaw; b.g.rotation.y = q.yaw; wings(b, dt, q.up, 40, 0, q.land); return; }
  const v = G.vel || V(), m = hypot(v.x, v.z), d = atan2(sin(G.yaw - last), cos(G.yaw - last)); last = G.yaw; if (G.soar) { bank = lerp(bank, G.soar.s * .62, min(1, dt * 4)); up = G.soar.vy; } else bank = lerp(bank, clamp(d / max(dt, .001) * .16, -.75, .75), min(1, dt * 5)); b.pos.set(G.pos.x, hero.pos.y - SIT * scale / .3, G.pos.z); if (G.soar) b.pos.y = 0; b.yaw = G.soar ? G.soar.yaw : G.yaw; wings(b, dt, up, m, bank, land && Hop.air.y < 12 || G.soar?.ph === 'down' && G.soar.F - G.soar.fl < 16 ? .7 : 0); if (!G.soar && G.sit > 3) { seat(q9); hero.pos.x = q9.x; hero.pos.z = q9.z; } if (m > 30 && Math.random() < dt * 26) F.emit(V(G.pos.x + rnd(-6, 6), hero.pos.y - 4 + rnd(-2, 2), G.pos.z + rnd(-4, 4)), 'ember', 1, '#ffb04a', .8); }
// ================================================================ anywhere, in one tap
const near2 = (x, z, r0, a0 = 0) => { let best = null, m = 1e9; for (let r = r0; r < r0 + 60; r += 12) for (let k = 0; k < 16; k++) { const a = a0 + (k % 2 ? -1 : 1) * Math.ceil(k / 2) * TAU / 16, X = x + sin(a) * r, Z = z + cos(a) * r, h = Wild.high(X, Z); if (h < .6) continue; const s = max(abs(Wild.high(X + 5, Z) - h), abs(Wild.high(X, Z + 5) - h), abs(Wild.high(X - 5, Z) - h), abs(Wild.high(X, Z - 5) - h)), q = { x: X, z: Z }; Wild.bump(q); const c = s * 4 + hypot(q.x - X, q.z - Z) * 6 + k * .7 + (r - r0) * .1; if (c < m) { m = c; best = { x: X, z: Z }; } } return best || { x: x + 7, z: z + 7 }; };
export function spot(p) { const I = p.isle; if (p.w) return { x: p.x + 7, z: p.z + 7 }; const R = { stone: 9, village: (p.r || 66) + (p.city ? 4 : -8), boss: 74, camp: 74, hunt: 50, cave: p.cave === 'well' ? 34 : 19, post: 14, gate: 26, hdoor: 26, chest: 8, let: (I?.r || 40) * .5 }[p.kind] || 12; const a = p.kind === 'cave' && p.yaw !== undefined ? p.yaw + PI : I?.big ? I.face : I ? 0 : atan2(-p.x, -p.z); return near2(p.x, p.z, R, a); }
export const label = p => p.name || (p.kind === 'let' ? p.isle.name : { stone: `${D.AREAS[p.area]?.name} waystone${p.n ? ' ' + (p.n + 1) : ''}`, boss: p.who ? D.FOES[p.who].title : D.FOES[D.AREAS[p.area]?.boss]?.title, camp: 'A camp in ' + D.AREAS[p.area]?.name, hunt: D.HUNTS[p.n]?.name, village: p.city ? D.AREAS[p.area].name : 'A village in ' + D.AREAS[p.area]?.name, chest: 'A chest in ' + D.AREAS[p.area]?.name, post: 'The people of ' + D.AREAS[p.area]?.name, gate: p.to ? D.AREAS[D.AW(p.to)].name : 'The way back', hdoor: D.DOORS.find(d => d.id === p.door)?.name }[p.kind]) || 'This place';
let going = 0;
export async function go(what) {
  if (going || cine.on && G.cine || G.dead) return false; const [k, id] = String(what).split('~'), r = G.run; if (r && !r.wild) { if (!r.back) { ui.toggle(false); ui.closeMap(); say('Not here', 'Finish or leave this place first.', 'red'); return false; } ui.toggle(false); ui.closeMap(); going = 1; leave(); await new Promise(q => setTimeout(q, 900)); going = 0; if (G.run && !G.run.wild) return false; }
  ui.toggle(false); ui.closeMap(); G.cine = false; if (k === 'world') { if (!G.run) Rm.goWild(); Rm.hop(+id); return true; } const ride = async (t, s) => { if (Wild.cur.w) { await Rm.hop(0, { x: s.x, z: s.z, n: t.name, sky: 1 }); if (!Wild.cur.w && G.run?.wild) Soar.sky(t); return true; } return Soar.begin(t); }; if (k === 'at') { const [, x, z] = String(what).split('~').map(Number), w0 = Wild.cur.w; Wild.cur.w = null; const s = near2(x, z, 9); Wild.cur.w = w0; return ride({ ...s, name: 'The place you marked', color: '#ffd86a' }, s); } if (k === 'home') { if (!G.run) return true; return ride({ x: 8, z: 92, name: 'The city', color: '#ffb04a', kind: 'home' }, { x: 8, z: 240 }); }
  if (k === 'sky') { if (!G.run) Rm.goWild(); Skies.build(); const I = Skies.LIST[+id]; return ride({ x: I.x, z: I.z, y: I.y, name: I.name, color: '#8ae0ff', id: 'sky' + id, kind: 'sky' }, { x: I.x, z: I.z }); } const p = Wild.pois.find(q => q.id === what); if (!p) return false; if (p.kind === 'gate' && p.to) { if (!G.run) Rm.goWild(); Rm.hop(p.to); return true; } if (p.w) { if (!G.run) Rm.goWild(); const s = { x: p.x + 7, z: p.z + 7 }; if (p.w === Wild.cur.w?.k) return Soar.begin({ ...s, name: label(p), color: D.AREAS[D.AW(p.w)]?.color, id: p.id, kind: p.kind }); Rm.hop(p.w, s); return true; } const s = spotOut(p); return ride({ x: s.x, z: s.z, name: label(p), color: D.AREAS[p.area]?.color, id: p.id, kind: p.kind }, s); }
// from another world the land is not underfoot yet, so ask the ground itself
const spotOut = p => { const w = Wild.cur.w; Wild.cur.w = null; const s = spot(p); Wild.cur.w = w; return { x: s.x, z: s.z, yaw: atan2(s.x - p.x, s.z - p.z) }; };
// ---- the Travel page
const open = {}; export const fold = id => { open[id] = !open[id]; };
export function rows(B) {
  const w = G.S.wild, st = (a, n = 0) => 'stone' + a + n, lv = A => `Level ${A.level}+`, row = (name, sub, id, c, done) => `<div class="r go ${done ? 'in' : ''}"><div><b style="color:${c || '#fff'}">${name}</b><span>${sub}</span></div>${B('Go', 'go:' + id)}</div>`, sec = (id, t, L, all) => { const o = open[id] ?? all; return `<button class="fold" data-a="fold:${id}"><b>${t}</b><i>${o ? 'Hide' : 'Show ' + L.length}</i></button>` + (o ? L.join('') : ''); };
  const here = Wild.cur.w ? D.AW(Wild.cur.w.k) : G.run?.wild ? Wild.areaAt(G.pos.x, G.pos.z) - 1 : -1, A = D.AREAS, isl = Sea.ISLES.filter(i => i.big), pc = i => w.seen[A[i].id] ? `, ${Math.round(Rm.done(i) * 100)}% done` : ', new', lands = [0, 1, 2, 3, 4, 5, ...Array.from({ length: 14 }, (_, k) => 18 + k)];
  return `<div class="top"><p>Tap Go and the dragon takes you. Jump off anywhere on the way and glide down.</p></div>` + (G.run?.wild ? row('The city', 'Errands, forge, shops and the great doors', 'home~0', '#ffb04a') : '') + sec('glide', `Gliders, ${Soar.owned()} of ${Soar.total}`, Soar.rows(B)) +
    sec('isl', 'Islands of the Great Sea', isl.map(I => row(A[I.area].name, `${lv(A[I.area])}${pc(I.area)}. ${A[I.area].line}`, st(I.area), A[I.area].color, here === I.area)), true) +
    sec('land', 'Lands of the Wilds', lands.map(i => row(A[i].name, `${lv(A[i])}${pc(i)}. ${A[i].line}`, st(i), A[i].color, here === i)), true) +
    sec('city', 'Cities', Wild.pois.filter(p => p.city).map(p => row(A[p.area].name, 'A walled city with a palace', p.id, A[p.area].color))) +
    sec('cave', 'Deep caves', CAVES.map(c => { const p = Wild.pois.find(q => q.cave === c.id); return p ? row(c.name, `${c.floors} floors. Deepest so far: ${G.S.deep?.best?.[c.id] || 0}`, p.id, '#c8a8ff') : ''; }).filter(Boolean)) +
    sec('world', 'Other worlds', D.WORLDLIST.map((n, i) => row(A[n].name, `As strong as you are${pc(n)}. ${A[n].line}`, 'world~' + (i + 1), A[n].color, here === n)), true) +
    sec('boss', 'World bosses', [...lands, ...isl.map(I => I.area), 44].map(i => { const p = Wild.pois.find(q => q.kind === 'boss' && q.area === i && !q.w); return p ? row(D.FOES[A[i].boss].title, `${A[i].name}. ${lv(A[i])}`, p.id, A[i].color, w.boss[A[i].id]) : ''; }).filter(Boolean)) +
    sec('vil', 'Villages', Wild.pois.filter(p => p.kind === 'village' && !p.city).map(p => row(G.S.hide?.vil?.[p.id] && p.name || 'Village in ' + A[p.area].name, lv(A[p.area]), p.id, A[p.area].color))) +
    sec('sky', `Sky islands, ${Skies.found()} of ${Skies.LIST.length} chests`, Skies.LIST.map(I => row(I.name, G.S.air?.box?.[I.id] ? 'Chest opened' : 'A chest, high above ' + (A[Wild.areaAt(I.x, I.z) - 1]?.name || 'the Wilds'), 'sky~' + I.i, '#8ae0ff', G.S.air?.box?.[I.id]))) +
    sec('let', 'Little islands', Sea.LET.map(I => row(I.name, G.S.sea?.got?.[I.id] ? 'Treasure found' : G.S.sea?.let?.[I.id] ? 'Visited' : 'New', 'let_' + I.id, '#8affc8', G.S.sea?.got?.[I.id]))); }
export const reset = () => { if (b) end(true); };
