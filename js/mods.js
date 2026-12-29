// Mods: builds the adventure packs and every tweak from the tables, remembers which are on, and turns them into numbers the game reads (K).
import * as L from './modlist.js';
import * as X from './data2.js';
import { WEAPONS3 } from './tasks.js';
import { WEAPONS4 } from './nooks.js';
import { WEAPONS5 } from './nooks2.js';
import { WEAPONS6, PLATE3 } from './data3.js';
import { WEAPONS7, PLATE4 } from './data4.js';
import './forge6.js';
import './forge7.js';
import './forge8.js';
import './forge9.js';
import * as D from './data.js';
import { ART } from './traits.js';
import { VAR, SETS, GLOW } from './forge.js';
import { SUIT } from './glory.js';
export const CATS = [['Adventures', 'Each one adds a new place with its own monsters, bosses, quests and gear. You have to earn everything.'], ['Powers', 'Upgrades and new colors for your powers. Buy them with sparks.'], ['Looks', 'Wings, crowns, auras and trails. Buy them with sparks.'], ['Ranks', 'New names for every rank, and the look of any rank you have reached.'], ['Hero', 'Boosts for you and your army. Buy them with sparks.'], ['World', 'Skies, weather and screen styles. Free.'], ['Creatures', 'Change every monster and boss. Free.'], ['Challenges', 'Harder ways to play, mostly for bigger rewards. Free.'], ['Cheats', 'Break the rules. Free, if you want the easy way.']];
export const MODS = [], BY = {}, K = {};
const add = (cat, name, desc, eff, o = {}) => { const id = cat[0] + cat[1] + ':' + name; MODS.push(BY[id] = { id, cat, name, desc, eff, ...o }); return id; };
const num = v => /^-?[\d.]+$/.test(v) ? +v : v, eff = t => Object.fromEntries(t.split(' ').filter(Boolean).map(x => { const i = x.indexOf(':'); return [x.slice(0, i), num(x.slice(i + 1))]; }));
const POOL = { spiral: ['Unwinding', 'Eye of It', 'Round and Round'], quake: ['Ground Rules', 'Bedrock', 'Aftershock'], giant: ['The Big One', 'Skyfall', 'Full Stop'], cuts: ['Every Direction', 'Hundred Lines', 'Confetti'], rain: ['Downpour', 'Look Up', 'All at Once'], shades: ['Crowd of One', 'Second Shadow', 'Behind You'], wave: ['Undertow Rising', 'Clean Sweep', 'High Water'], storm: ['Pressure Drop', 'Loud Sky', 'Nine Bolts'], lance: ['Straight Through', 'Long Goodbye', 'Bullseye'], clock: ['Time\'s Up', 'Eleventh Hour', 'Last Bell'] };
const say = { dmg: 'damage', hp: 'health', guard: 'less damage taken', crit: 'critical chance', spd: 'speed', cd: 'faster powers', pow: 'power damage', oil: 'oil', xp: 'XP', glint: 'glint', kin: 'army damage', leech: 'healing on every hit' }, bonus = m => Object.entries(m).map(([k, v]) => k === 'leech' ? say[k] : k === 'guard' ? `${Math.round(v * 100)}% less damage taken` : `+${Math.round(v * 100)}% ${say[k]}`).join(', ');
// ---- registration: everything exists all the time, so a save never breaks; being "on" only decides what you can use
const shade = (h, f) => '#' + [1, 3, 5].map(j => Math.max(0, Math.min(255, Math.round(parseInt(h.slice(j, j + 2), 16) * f))).toString(16).padStart(2, '0')).join('');
const plate = (s, a, b, helm, horn, wing, halo, reg) => { SETS[s] = { r: 4.2 + (+wing ? .5 : 0) + (+horn ? .3 : 0), cl: shade(a, .45), lin: b, hem: shade(b, .6), tr: b, pl: a, ed: shade(b, 1.25), lv: 3, helm: helm === 'none' ? undefined : helm, horn: +horn, wing: +wing, halo: +halo }; SUIT[s] = reg.split(' '); };
const paint = (k, base, c) => { GLOW[k] = c; VAR[k] = { base, a: c, b: '#e8e0f0', body: 1 }; };
const arm = (n, base, a, b, shape, size, trait, style, art) => { const [w, l] = size.split(',').map(Number); VAR['w:' + n] = { base: 'w:' + base, a, b, shape, w, l }; ART[n] = [art, style, trait]; return l; };
// the base game's own new gear and creatures get their looks here too
for (const [n, , , trait, style, art] of [...WEAPONS4, ...WEAPONS5, ...WEAPONS6, ...WEAPONS7]) ART[n] = [art, style, trait];
for (const [n, from, a, b, shape, size, trait, style, art] of [...X.ARMS2, ...WEAPONS3]) arm(n, from, a, b, shape, size, trait, style, art);
for (const [id, , , , , a, b, helm, horn, wing, halo, , reg] of [...X.PLATE2, ...PLATE3, ...PLATE4]) plate(id, a, b, helm, horn, wing, halo, reg);
for (const [k, f] of Object.entries(D.FOES)) if (f.base) paint(k, f.base, f.color);
const Mk = n => 'M' + n.replace(/[^A-Za-z]/g, ''), find = (t, n) => { const i = L[t].findIndex(r => r[0] === n); if (i < 0) throw new Error('no ' + t + ' ' + n); return [L[t][i], i]; };
const mk = (name, base, c, o) => { const k = Mk(name); D.variant(k, name, base, c, o); paint(k, base, c); return k; };
const DRESS = [['spikes', 'horns'], ['scarf', 'crown'], ['spines', ''], ['halo', ''], ['', 'crown'], ['swords', 'horns']], STY = ['glass', 'ice', 'thorn', 'fire', 'dust', 'glass', 'thorn', 'star', 'dust', 'fire'];
export const PACKS = X.PACKS.map(([id, name, place, token, color, stone, sky, kit, foes, bosses, army, arms, sets, relic, bonusT, story], n) => {
  const mod = 'Ad:' + name, tag = f => (f.pack = id, f), K0 = kit.split(',').map(Number);
  const F = foes.split(',').map((t, i) => { const [m, base] = t.split('='), k = mk(m, base, [color, shade(color, .72), shade(color, 1.35)][i], { chest: DRESS[(n + i) % 6][0], head: DRESS[(n + i) % 6][1], hp: 1.15, dmg: 1.1 }); tag(D.FOES[k]); return k; });
  const B = bosses.split(',').map(b => { const [[m, base, c, size, hp, dmg, spd, chest, head, from, line]] = find('BOSS', b), k = mk(m, base, c, { size: +size, hp: +hp, dmg: +dmg, speed: +spd, chest, head, line, from }); tag(D.FOES[k]); return k; });
  const A = army.split(',').map(a => { const [[m, base, c, chest, head, hp, dmg]] = find('KINDLED', a), k = mk(m, base, c, { hp: +hp, dmg: +dmg, chest, head }), f = tag(D.FOES[k]); f.mod = mod; f.friend = 1; f.has = S => !!S.kin[k]; return k; });
  const W = arms.split(',').map(w => { const [[m, base, a, b, shape, size, trait, style, grow, speed, words], i] = find('WEAPON', w), l = arm(m, base, a, b, shape, size, trait, style, POOL[style][i % 3]); D.WEAPONS[m] = { power: 90, grow: +grow, speed: +speed, range: Math.round(D.WEAPONS[base].range * Math.max(1, l)), rank: 1, price: 0, tier: name, glow: a, desc: words, mod, base, has: S => S.weapons[m] !== undefined }; return m; });
  const P = sets.split(',').map(p => { const [[m, a, b, helm, horn, wing, halo, bon, reg]] = find('PLATE', p), s = 'm' + m.toLowerCase(), M = D.eff(bon); plate(s, a, b, helm, horn, wing, halo, reg); D.ARMOR[s] = { name: m, tier: 6, price: 0, rank: 1, color: b, m: M, desc: bonus(M), from: `${name}, in the Mods tab`, mod, has: S => Object.keys(D.SLOTS).some(k => S.armor[s + '.' + k] !== undefined) }; return s; });
  const M = D.eff(bonusT), rid = 'p' + id; D.RELICS[rid] = { area: -1, name: relic, desc: bonus(M) + '.', m: M };
  const p = { id, mod, name, place, token, color, stone: stone.split(','), sky: sky.split(','), kit: K0, st: STY[K0[0]], foes: F, boss: B[0], mids: B.slice(1), army: A, arms: W, sets: P, relic: rid, story }; add('Adventures', name, story, {}, { c: color, pack: p }); return p; });
export const PBY = Object.fromEntries(PACKS.map(p => [p.id, p]));
L.LADDER.forEach(([n, list]) => { const a = list.split(','); add('Ranks', n + ' Ranks', `From ${a[0]} to ${a.at(-1)}.`, { ladder: list }, { x: 'ladder' }); });
D.RANKS.slice(1).forEach((r, i) => add('Ranks', 'Look: ' + r.name, `Dress as the ${r.name} rank, whatever your rank is.`, { form: i + 2 }, { x: 'form', c: r.color, pic: 'f:' + (i + 2) }));
for (const p of D.POWERS) { add('Powers', 'Mega ' + p.name, 'Hits 80% harder and reaches further.', { pmega: p.id }, { c: p.color }); add('Powers', 'Twin ' + p.name, 'Goes off a second time by itself.', { ptwin: p.id }, { c: p.color }); add('Powers', 'Quick ' + p.name, 'Comes back in half the time.', { pquick: p.id }, { c: p.color }); add('Powers', 'Light ' + p.name, 'Costs hardly any oil.', { plight: p.id }, { c: p.color }); }
for (const [n, c] of Object.entries(L.COLORS)) add('Powers', n + ' Powers', `All your powers turn ${n.toLowerCase()}.`, { pcol: c }, { x: 'pcol', c }); add('Powers', 'Rainbow Powers', 'Every power gets a new color.', { pcol: 'rainbow' }, { x: 'pcol', c: '#ff8ae8' });
{ const P = { wings: 'Wings', halo: 'Halo', swords: 'Ring of Swords', spines: 'Spines', scarf: 'War Scarf', spikes: 'Spiked Shoulders', crown: 'Crown', horns: 'Horns', orbit: 'Orbiting Shards' }, C = Object.entries(L.COLORS); let i = 0; for (const [k, t] of Object.entries(P)) for (let j = 0; j < 4; j++) { const [n, c] = C[(i++ * 5) % C.length]; add('Looks', `${n} ${t}`, `Wear ${t.toLowerCase()} over any armor.`, { wear: k + ',' + c }, { x: 'wear' + k, c, pic: 'g:' + k + c }); } for (const [n, c] of C) add('Looks', n + ' Aura', `${n} fire around you.`, { aura: c }, { x: 'aura', c }); for (const [n, c] of C) add('Looks', n + ' Trail', `Your swings leave ${n.toLowerCase()} light.`, { trail: c }, { x: 'trail', c }); add('Looks', 'Rainbow Trail', 'Your swings change color.', { trail: 'rainbow' }, { x: 'trail', c: '#ff8ae8' }); }
for (const [n, a, b, fog, st] of L.SKY) add('World', n, 'A new sky over everything.', { sky: [a, b, +fog, +st] }, { x: 'sky', c: b, c2: a }); for (const [n, k, c, s, r] of L.WEATHER) add('World', n, 'Fills the air, everywhere you go.', { air: [k, c, +s, +r] }, { x: 'air', c }); for (const [n, f, d] of L.FILTER) add('World', n, d, { filter: f }, { x: 'filter', c: '#c8c0d8' });
for (const [T, c] of [['FOE', 'Creatures'], ['HERO', 'Hero'], ['FUN', 'Cheats'], ['TRIAL', 'Challenges']]) for (const [n, e, d, x] of L[T]) add(c, n, d, eff(e), x ? { x } : {});
// what has to be bought with sparks, or earned by rank
for (const m of MODS) { if (m.cat === 'Powers') m.cost = m.eff.pcol ? 1 : m.eff.pmega || m.eff.ptwin ? 4 : 3; else if (m.cat === 'Looks') m.cost = m.eff.wear ? 2 : 1; else if (m.cat === 'Hero') m.cost = 3; else if (m.eff.form) m.rank = m.eff.form; }
export const kinds = { boss: PACKS.flatMap(p => [p.boss, ...p.mids]) };
// ---- what the game reads
const ZERO = { foeScale: 1, foeHp: 1, foeDmg: 1, foeSpeed: 1, foeCool: 1, foeCount: 1, foeFlat: 1, bossScale: 1, head: 1, swing: 1, range: 1, kinScale: 1, dash: 1, time: 1, hero: 1, weapon: 1, heroFlat: 1, cam: 1, fov: 1, fx: 1, kinCap: 0, regen: 0, oilgen: 0, traits: [], wears: [], bosses: [], m: {}, rev: 0 }, MUL = new Set(['foeScale', 'foeHp', 'foeDmg', 'foeSpeed', 'foeCool', 'foeCount', 'swing', 'range', 'time', 'bossScale']);
Object.assign(K, structuredClone(ZERO)); export const on = new Set(); const KEY = 'lamplight-mods', P0 = D.POWERS.map(p => ({ ...p })), R0 = D.RANKS.map(r => r.name); let rev = 0;
export const hue = (h, l = .6) => { const f = n => { const k = (n + h * 12) % 12; return Math.round(255 * (l - Math.min(l, 1 - l) * Math.max(-1, Math.min(k - 3, 9 - k, 1)))).toString(16).padStart(2, '0'); }; return '#' + f(0) + f(8) + f(4); };
export function compute() {
  for (const k in K) delete K[k]; Object.assign(K, structuredClone(ZERO)); K.rev = ++rev; const P = D.POWERS; P.forEach((p, i) => Object.assign(p, P0[i], { twin: 0 })); D.RANKS.forEach((r, i) => { r.name = R0[i]; });
  for (const id of on) { const M = BY[id]; if (!M) continue; for (const [k, v] of Object.entries(M.eff)) { const p = P.find(p => p.id === v);
    if (k === 'pmega') { p.mult *= 1.8; p.range *= 1.25; } else if (k === 'ptwin') p.twin = 1; else if (k === 'pquick') p.cd *= .5; else if (k === 'plight') p.oil = Math.ceil(p.oil * .25); else if (k === 'pcol') P.forEach((p, i) => { p.color = v === 'rainbow' ? hue(i / P.length + .02) : v; });
    else if (k === 'ladder') v.split(',').forEach((n, i) => { if (D.RANKS[i]) D.RANKS[i].name = n; }); else if (k === 'trait') K.traits.push(v); else if (k === 'wear') K.wears.push(v.split(',')); else if (k[0] === 'm' && say[k.slice(1)]) K.m[k.slice(1)] = (K.m[k.slice(1)] || 0) + v; else if (MUL.has(k)) K[k] *= v; else if (k === 'kinCap') K.kinCap += v; else K[k] = v; } }
  D.modk.m = K.m; D.modk.kinCap = K.kinCap; D.modk.on = id => on.has(id); document.getElementById('view').style.filter = K.filter || '';
}
const store = () => { try { localStorage.setItem(KEY, JSON.stringify([...on])); } catch { } };
// ---- what you have paid for or reached, in the save that is open (or the last one that was)
const OWN = 'lamplight-owned'; export let own = {}, rank = 1; try { const o = JSON.parse(localStorage.getItem(OWN)); own = o?.own || {}; rank = o?.rank || 1; } catch { }
const keep = S => { own = S.unl; rank = S.rank; try { localStorage.setItem(OWN, JSON.stringify({ own, rank })); } catch { } };
export const locked = M => M.cost && !own[M.id] ? 'cost' : M.rank && rank < M.rank ? 'rank' : '';
export function buy(id, S) { const M = BY[id]; if (!S || !M?.cost || S.unl[id] || (S.sparks || 0) < M.cost) return false; S.sparks -= M.cost; S.unl[id] = 1; keep(S); toggle(id, true); return true; }
export function toggle(id, v = !on.has(id)) { const M = BY[id]; if (!M) return; if (v) { if (locked(M)) return; if (M.x) for (const o of [...on]) if (BY[o]?.x === M.x) on.delete(o); on.add(id); } else on.delete(id); compute(); store(); }
export const clear = () => { on.clear(); compute(); store(); };
export function surprise() { const pick = a => a[Math.random() * a.length | 0], of = c => MODS.filter(m => m.cat === c && !locked(m)); for (const c of ['Adventures', 'Powers', 'Looks', 'Looks', 'World', 'World', 'Creatures', 'Hero']) { const m = pick(of(c)); if (m) toggle(m.id, true); } }
export function boot(saved) { let L = null; try { L = JSON.parse(localStorage.getItem(KEY)); } catch { } if (!Array.isArray(L)) L = Array.isArray(saved) ? saved : []; on.clear(); for (const id of L) if (BY[id]) on.add(id); compute(); }
// ---- bring one saved game in line with what is on
const fav = o => o === undefined ? 0 : o;
export const give = { weapon: (S, n) => { if (S.weapons[n] !== undefined) return false; S.weapons[n] = fav(S.old?.['w:' + n]); return true; }, piece: (S, id) => { if (S.armor[id] !== undefined) return false; S.armor[id] = fav(S.old?.['a:' + id]); return true; } };
// the first version of mods handed gear out. It goes back in its pack, and keeps every upgrade for when it is earned
export function takeBack(S) { S.old ||= {}; S.unl ||= {}; let n = 0; for (const w in S.weapons) if (!D.WEAPONS[w] || D.WEAPONS[w].mod) { if (S.weapons[w] > 0) S.old['w:' + w] = S.weapons[w]; delete S.weapons[w]; n++; } for (const a in S.armor) { const A = D.ARMOR[a.split('.')[0]]; if (!A || A.mod) { if (S.armor[a] > 0) S.old['a:' + a] = S.armor[a]; delete S.armor[a]; n++; } } for (const k in S.kin) if (D.FOES[k]?.friend) { if (S.kin[k].lvl > 1) S.old['k:' + k] = S.kin[k].lvl; delete S.kin[k]; n++; } for (const id of on) if (BY[id]?.cost) S.unl[id] = 1; return n; }
export function sync(S) {
  if (!S) return; S.unl ||= {}; keep(S); let cut = 0; for (const id of [...on]) if (!BY[id] || locked(BY[id])) { on.delete(id); cut++; } if (cut) { compute(); store(); } S.mods = [...on];
  if (!D.WEAPONS[S.weapon] || S.weapons[S.weapon] === undefined) S.weapon = Object.keys(S.weapons).filter(n => D.WEAPONS[n]).sort((a, b) => D.wPower(b, S.weapons[b]) - D.wPower(a, S.weapons[a]))[0] || 'Lamp Pole'; for (const k in D.SLOTS) if (S.wear[k] && (!D.ARMOR[S.wear[k]] || S.armor[S.wear[k] + '.' + k] === undefined)) S.wear[k] = ''; for (const k in S.kin) if (!D.FOES[k]) delete S.kin[k]; S.worn = S.worn.filter(k => D.RELICS[k]);
  let left = D.kinCap(S); for (const k in S.kin) { const q = S.kin[k]; q.out = Math.max(0, Math.min(q.out, left)); left -= q.out; } D.fresh();
}
