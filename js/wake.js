// How a creature lets you know that it has seen you, how a boss steps on stage, and how a creature falls apart. Each land in its own way.
import { V, rnd } from './core.js';
import * as D from './data.js';
import * as F from './fx.js';
import { later } from './fx.js';
import { sfx } from './audio.js';
import { G } from './game.js';
import { ringPt } from './atk.js';
import './atk7.js';
import { E } from './atk6.js';
const ID = { candy: 'sweet', grass: 'thorn', toy: 'toy', pixel: 'pixel', dream: 'sand', slime: 'goo', rust: 'steam', eve: 'gourd', petal: 'petal', cog: 'gear', clock: 'gear', gothic: 'blood', bloom: 'petal', harbor: 'water', wreck: 'water', thal: 'water', ocean: 'water', ruin: 'dark', hell: 'fire' }, ST = { fire: 'fire', ice: 'ice', tide: 'water', thorn: 'thorn', star: 'star', glass: 'gear', dust: 'dust' };
const how = a => { const A = D.AREAS[a.area ?? a.world?.area]; return A ? [ID[A.id] || ST[A.st] || 'dust', A.color] : null; }, feet = a => V(a.pos.x, .3, a.pos.z);
// a puff of earth, for the lands that have nothing better
E.dust ||= (p, r, c) => { F.debris(p, r, 6, '#8a7a68', .8, 11); F.wave(V(p.x, p.y + .4, p.z), r * 2, c, .4, 1.6); for (let i = 0; i < 5; i++) F.puff(V(p.x + rnd(-r, r) * .5, p.y + .6, p.z + rnd(-r, r) * .5), '#c8b8a0', { K: 1, v: V(rnd(-4, 4), 4, rnd(-4, 4)), s0: r * .2, s1: r * .6, l: .7 }); };
let n = 0, t0 = 0;
G.wake = a => { const h = how(a); if (!h || a.boss || G.t < t0) return; if (G.t > (a.zz || 0)) { a.busy = G.t + .55; a.cool = Math.max(a.cool || 0, G.t + .75); a.body.set('roar'); a.body.gaze = 0; } t0 = G.t + .18; if (E[h[0]]) E[h[0]](feet(a), 3.4, h[1]); };
G.enter = a => { const h = how(a); if (!h || !E[h[0]]) return; const p = feet(a); for (let k = 0; k < 3; k++) later(.35 + k * .42, () => { for (let i = 0; i < 6 + k * 2; i++) E[h[0]](ringPt(p, i / (6 + k * 2) * 6.283 + k, 9 + k * 7), 5.5, h[1]); F.kick(.4 + k * .2); sfx('boom', .8 - k * .12, .6); }); };
G.fell = a => { const h = how(a); if (!h || a.boss || !E[h[0]] || (n = (n + 1) % 2)) return; E[h[0]](feet(a), 3.6, h[1]); };
