// Adventure packs at work: the way in, what waits inside, tokens, quests, prizes, and the hunts out in the Wilds.
import { V, rnd, clamp } from './core.js';
import * as D from './data.js';
import * as F from './fx.js';
import { later } from './fx.js';
import { sfx, music } from './audio.js';
import { PACKS, PBY, BY, on, toggle, give, takeBack } from './mods.js';
import * as Rm from './roam.js';
import { cur, high } from './wild.js';
import { G, foe, say, glint, xp, touch, save, ui, cine, enter, note, act, crownIt } from './game.js';
const pick = a => a[Math.random() * a.length | 0], T = p => D.FOES[p.boss].title;
export const isOn = p => on.has(p.mod), active = () => PACKS.filter(isOn);
export const state = (S, id) => ((S.packs ||= {})[id] ||= { tok: 0, n: { enter: 0, kill: 0, mid: 0, tok: 0, boss: 0, hard: 0 }, got: [], beat: {} });
export const PRICE = [20, 35], SWAP = 40;
export const sparks = n => { G.S.sparks = (G.S.sparks || 0) + n; };
// ---- six quests a pack
export const quests = p => { const m = p.mids.map(k => D.FOES[k].title), A = D.ARMOR[p.sets[0]]; return [
  { k: 'enter', m: 1, t: `Walk into ${p.place}`, win: '1 spark' }, { k: 'kill', m: 25, t: 'Defeat 25 of its creatures', win: p.arms[0], w: p.arms[0] },
  { k: 'mid', m: p.mids.length, t: `Defeat ${m.join(' and ')}`, win: p.arms[1], w: p.arms[1] }, { k: 'tok', m: 40, t: `Collect 40 of: ${p.token.toLowerCase()}`, win: `${A.name} ${D.SLOTS.helm}`, a: p.sets[0] + '.helm' },
  { k: 'boss', m: 1, t: `Defeat ${T(p)}`, win: p.arms[2], w: p.arms[2] }, { k: 'hard', m: 1, t: `Defeat ${T(p)} on Hard`, win: `${p.arms[3]} and the ${D.RELICS[p.relic].name}`, w: p.arms[3], r: p.relic }]; };
export const done = (S, p) => S?.packs?.[p.id]?.got.filter(Boolean).length || 0;
function bump(p, k, n = 1, set) { const S = G.S, s = state(S, p.id); s.n[k] = set ? Math.max(s.n[k] || 0, n) : (s.n[k] || 0) + n; quests(p).forEach((q, i) => { if (s.got[i] || (s.n[q.k] || 0) < q.m) return; s.got[i] = 1; prize(p, q, i); }); touch(); }
function prize(p, q, i) { const S = G.S; sparks(1); const x = D.need(S.level) * (.18 + i * .07), g = D.foeGlint(S.level) * (14 + i * 9); if (q.w && give.weapon(S, q.w)) G.q.push(['Weapon', q.w]); if (q.a) give.piece(S, q.a); if (q.r) { S.relics[q.r] = 1; if (S.worn.length < 3) S.worn.push(q.r); } glint(g); xp(x); note('pack'); later(1, () => { say(`${p.name}: quest ${i + 1} of 6 done`, `You earned ${q.win}${q.k === 'enter' ? '' : ' and 1 spark'}. +${D.comma(x)} XP`, 'gold'); sfx('rankup'); if (i === 5 || done(S, p) === 6) save(true); }); }
export function tokens(p, n, at) { const s = state(G.S, p.id); s.tok += n; bump(p, 'tok', n); if (at) ui.number(V(at.x, (at.y || 0) + 7, at.z), `+${n} ${p.token}`, false, true); }
// ---- going in
const def = (p, hard) => ({ id: 'Story', pack: p.id, kind: 'Pack', name: p.name, place: p.place, desc: `${p.name}${hard ? ', Hard' : ''}`, rank: 1, level: clamp(G.S.level + (hard ? 9 : 0), 1, 250), foes: p.foes, boss: p.boss, hall: 'P' + p.id, color: p.color, sky: p.sky, st: p.st, kit: p.kit, stone: p.stone, drop: '', hard });
export function go(id, hard) {
  const p = PBY[id]; if (!p || G.cine || cine.on || G.dead || Rm.busy()) return; if (G.run && !G.run.wild) { ui.toggle(false); return say('Not here', 'Leave this place first, then start the adventure.', 'red'); }
  if (!isOn(p)) { toggle(p.mod, true); act.modded(); } const from = G.run ? { w: cur.w?.k || 0, x: G.pos.x, z: G.pos.z } : null; ui.toggle(false); ui.closeMap(); if (from) Rm.leaveWild(); enter('Story', def(p, hard)); if (!G.run) return; G.run.from = from; G.run.lives = hard ? 1 : 2; bump(p, 'enter', 1, true);
}
// what a pack adds to each room, on top of its creatures
export function room(n, r) { const p = PBY[r.def.pack], a = (z, k = 0) => V(rnd(-14, 14) + k, 0, z), friend = k => { const f = foe(k, a(r.zone[0] - 50, 12), r.level, D.FOES[k].style === 'boss' ? .3 : 1.4); f.friend = true; f.name = D.pretty(k); if (f.boss) { f.mid = true; f.body.k *= .5; f.body.h *= .5; } };
  if (r.def.hard && n < 3) G.foes.slice().forEach((f, i) => { if (i % 3 === 0 && !f.elite) { crownIt(f, 'Dread ' + D.pretty(f.kind)); f.hp = f.max *= .62; } });
  const mid = p.mids[n - 1]; if (n > 0 && n < 3 && mid) { const b = foe(mid, V(0, 0, r.zone[1] + 22), r.level, .42); b.mid = true; } if (n === 0) friend(p.army[0]); if (n === (p.mids.length > 1 ? 2 : 2) && p.army[1]) friend(p.army[1]); }
// every kill, anywhere
export function slain(a) {
  const f = D.FOES[a.kind], p = PBY[f.pack]; if (f.hunt !== undefined && a.huntAt) hunted(a, f.hunt); if (!p || G.run?.kind === 'Arena') return; const r = G.run, inside = r?.def.pack === p.id; if (!a.boss || a.friend) { bump(p, 'kill'); tokens(p, a.friend ? 3 : a.elite ? 4 : 1, a.pos); return; }
  const s = state(G.S, p.id); s.beat[a.kind] = (s.beat[a.kind] || 0) + 1; tokens(p, a.mid ? 8 : 20, a.pos); if (a.mid) { bump(p, 'mid', p.mids.filter(k => s.beat[k]).length, true); later(5, () => { if (G.run === r && !r.over && !G.foes.some(f => f.boss && f.met)) music('fight'); }); } else if (inside) { bump(p, 'boss'); if (r.def.hard) bump(p, 'hard'); }
}
// the dungeon is won
export function cleared(r, a, reward) {
  const S = G.S, p = PBY[r.def.pack], s = state(S, p.id), hard = r.def.hard; r.over = true; G.foes.slice().forEach(f => { f.dead = true; f.body.set('dead'); later(1.2, () => f.body.free()); }); G.foes = []; s.wins = (s.wins || 0) + 1; sparks(hard ? 2 : 1); const e = [`+${hard ? 2 : 1} spark${hard ? 's' : ''}.`], no = p.sets.flatMap(q => Object.keys(D.SLOTS).map(k => q + '.' + k)).filter(id => S.armor[id] === undefined);
  if (no.length && Math.random() < (hard ? .9 : .5)) { const id = no[0], [q, k] = id.split('.'); give.piece(S, id); e.push(`New armor: ${D.ARMOR[q].name} ${D.SLOTS[k]}.`); } r.goal = 'Kindle the light, or leave'; note('clear', 1); reward(p.place + (hard ? ' cleared on Hard' : ' cleared'), D.foeXp(r.level) * (hard ? 26 : 16), D.foeGlint(r.level) * (hard ? 44 : 27), e.join(' ')); touch(); save(true);
}
// ---- the token counter
export function trade(what) { const [id, kind, x] = what.split('/'), p = PBY[id], S = G.S; if (!S || !p) return; const s = state(S, id); if (kind === 'a') { const cost = PRICE[p.sets.indexOf(x.split('.')[0])]; if (s.tok < cost || !give.piece(S, x)) return sfx('no'); s.tok -= cost; sfx('coin'); const [q, k] = x.split('.'); if (!S.wear[k]) S.wear[k] = q; ui.page('New armor', `${D.ARMOR[q].name} ${D.SLOTS[k]}. Put it on in the Armor tab.`, 'gold'); D.fresh(); } else if (kind === 's') { if (s.tok < SWAP) return sfx('no'); s.tok -= SWAP; sparks(1); sfx('coin'); } touch(); save(); }
export const rematch = k => { const p = PBY[D.FOES[k]?.pack]; if (!p || !G.S.packs?.[p.id]?.beat[k]) return sfx('no'); act.fight(k); };
// a pack that is on spills out into the Wilds
export const roamer = () => { const L = active(); return L.length && Math.random() < .4 ? pick(pick(L).foes) : null; };
// ---- hunts: one named monster at a time, always in the same place
export const huntDone = (S, i) => S.hunts?.[D.HUNTS[i]?.id] || 0;
function hunted(a, i) { const S = G.S, h = D.HUNTS[i], first = !huntDone(S, i); (S.hunts ||= {})[h.id] = huntDone(S, i) + 1; a.huntAt.back = G.t + 900; const x = D.need(S.level) * (first ? .4 : .12), g = D.foeGlint(a.level) * (first ? 70 : 24); let e = ''; if (first) { if (D.RELICS[h.reward]) { S.relics[h.reward] = 1; if (S.worn.length < 3) S.worn.push(h.reward); sparks(1); e = `${D.RELICS[h.reward].name}: ${D.RELICS[h.reward].desc} +1 spark.`; } else { const n = parseInt(h.reward); sparks(n); e = `+${n} sparks.`; } } glint(g); xp(x); note('hunt'); later(1.6, () => { ui.result({ t: h.name + ' is beaten', x: Math.floor(x), g: Math.floor(g), e: e || 'It will be back.' }); sfx('win'); }); touch(); save(true); }
export function begin(S) { if (S.modv) return 0; const n = takeBack(S); S.modv = 2; return n; }
