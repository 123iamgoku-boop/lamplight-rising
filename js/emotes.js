// Emotes: eight you know from the start, eight you win from the bosses of the third ring. People nearby join in.
import { V, rnd } from './core.js';
import * as D from './data.js';
import * as F from './fx.js';
import { sfx, jig } from './audio.js';
import * as Folk from './folk.js';
import * as Hop from './hop.js';
import * as Sail from './sail.js';
import { G, hero, ui, cine, say, touch } from './game.js';
export const LIST = [['wave', 'Wave', 'Hello!', 0, 'wave'], ['cheer', 'Cheer', 'Up and down and up', 0, 'cheer'], ['bow', 'Bow', 'Very polite', 0, 'wave'], ['clap', 'Clap', 'Well done, everybody', 0, 'cheer'], ['sit', 'Sit down', 'Take a break', 0, 'sit'], ['flex', 'Show Off', 'Both sides', 0, 'laugh'], ['shuffle', 'Lantern Shuffle', 'Everybody knows this one', 0, 'dance'], ['windmill', 'The Windmill', 'Do not try this at home', 0, 'cheer'],
  ['twirl', 'Sugar Twirl', '', 'candy', 'dance'], ['hands', 'Handstand', '', 'grass', 'cheer'], ['robot', 'The Tin Man', '', 'toy', 'dance'], ['coin', 'Coin Jump', '', 'pixel', 'cheer'], ['nap', 'Power Nap', '', 'dream', 'sleep'], ['wobble', 'The Wobble', '', 'slime', 'dance'], ['march', 'Forward March', '', 'rust', 'wave'], ['mash', 'Monster Step', '', 'eve', 'dance']].map(([id, name, sub, from, act]) => ({ id, name, sub, from, act }));
const by = Object.fromEntries(LIST.map(e => [e.id, e])), DANCE = { shuffle: 1, twirl: 1, robot: 1, wobble: 1, mash: 1, windmill: 1 };
export const have = e => !e.from || !!G.S.wild.boss[e.from], count = () => LIST.filter(have).length;
let now = null, tick = 0, song = 0, crowd = 0;
export const on = () => !!now;
export function stop() { if (now) { now = null; hero.emote = null; } }
export function play(id) {
  const e = by[id]; if (!e || !have(e) || G.dead) return; ui.toggle(false); if (cine.on || G.cine || G.fly || G.ride || Sail.on() || !Hop.air.on) return say('Not right now', 'Stand still on the ground first.', 'red');
  now = e; hero.mv = null; hero.emote = { k: id, t: 0 }; tick = 0; song = 0; crowd = 0; G.S.emo = id; G.calm = G.t; sfx('tab', 1.3); touch();
}
export function step(dt) {
  if (!now) return; const v = G.vel ? Math.hypot(G.vel.x, G.vel.z) : 0; if (!hero.emote || v > 3 || G.dead || G.cine || cine.on || G.fly || G.ride || !Hop.air.on || G.foes.some(f => f.awake && !f.dead && Math.hypot(f.pos.x - G.pos.x, f.pos.z - G.pos.z) < 30)) return stop();
  const t = hero.emote.t, p = V(G.pos.x, 0, G.pos.z), k = now.id;
  if (DANCE[k] && (song -= dt) < 0) { song = 3.1; jig(); }
  if ((crowd -= dt) < 0) { crowd = 1.4; const n = Folk.party(G.pos, now.act, 2.4); if (n > 2 && !G.S.met.crowd) { G.S.met.crowd = 1; say('They joined in!', 'People nearby copy your emotes.', 'gold'); touch(); } }
  if ((tick -= dt) > 0) return; tick = .28; const at = (y, r = 1.5) => V(p.x + rnd(-r, r), y, p.z + rnd(-r, r));
  if (k === 'twirl') F.emit(at(4), 'star', 3, Math.random() > .5 ? '#ff8ac8' : '#8ae8ff', 1.1); if (k === 'coin' && t % .95 < .3) { sfx('coin', 1.2); F.emit(V(p.x, 8, p.z), 'star', 6, '#ffd83a', 1.2); tick = .7; } if (k === 'nap') F.emit(V(p.x, 3, p.z), 'star', 1, '#c8a8ff', .5); if (k === 'wobble') F.puff(at(1), '#8aff8a', { K: 3, v: V(rnd(-5, 5), 9, rnd(-5, 5)), g: -22, dr: .6, s0: .3, s1: .6, l: .7 }); if (k === 'march') { F.puff(at(.4, .8), '#d8b89a', { K: 1, v: V(0, 2, 0), s0: .5, s1: 1.8, l: .6 }); sfx('step', 1.1, .7); } if (k === 'mash') F.emit(at(1.5), 'ember', 3, '#ff9a2a', 1); if (k === 'robot') { sfx('tick', 1.4, .5); F.emit(V(p.x, 6, p.z), 'spark', 2, '#ffc82a', .7); tick = .62; } if (k === 'windmill') F.wave(V(p.x, .3, p.z), 8, '#ffb04a', .35, .7); if (k === 'cheer') F.emit(at(7), 'star', 2, '#ffe08a', .9);
}
export const rows = B => `<p class="hot">${count()} of ${LIST.length} emotes</p><p>Tap one. People nearby join in. Walk to stop.</p>` + LIST.map(e => { const h = have(e), A = e.from && D.AREAS[D.landOf(e.from)]; return `<div class="r go ${h ? '' : 'lk'}"><div><b style="color:${A?.color || '#ffd86a'}">${e.name}</b><span>${h ? e.sub || 'From ' + A.name : `Beat ${D.FOES[A.boss].title} in ${A.name}`}</span></div>${h ? B('Do it', 'emote:' + e.id) : '<button disabled>Locked</button>'}</div>`; }).join('');
