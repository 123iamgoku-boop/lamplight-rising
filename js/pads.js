// Things that throw you into the air: launch pads in the new worlds, and bouncy ground. From up there the glider opens.
import { V } from './core.js';
import { G, say } from './game.js';
import * as Hop from './hop.js';
import * as F from './fx.js';
import * as D from './data.js';
import { sfx } from './audio.js';
import { cur } from './wild.js';
const { hypot, min } = Math;
let cool = 0, last = null;
export function launch(p, v, c, how = 'pad') {
  const h = Hop.air.h ?? 0; cool = .9; Hop.throwUp(v, h + Hop.air.y); G.jumpT = 0; const P = V(G.pos.x, .4, G.pos.z);
  sfx('jump', .6); sfx(how === 'geyser' ? 'splash' : 'whoosh', 1.25); if (how === 'pad') sfx('chime', 1.3); F.kick(.35); F.wave(P, 20, c, .5, 2); F.column(P, 3, 70, c, .7, 2); F.emit(V(P.x, 2, P.z), 'star', 16, c, 1.5);
  G.S.air ||= {}; G.S.air.pads = (G.S.air.pads || 0) + 1; if (!G.S.met.pads) { G.S.met.pads = 1; say('Up you go', 'Tap jump again near the top and the glider opens.', 'gold'); }
}
export function step(dt) {
  cool -= dt; const w = cur.w, L = Hop.law; L.g = G.run?.wild && w?.grav || 1; L.bounce = G.run?.wild && w?.bounce || 0;
  if (!w?.pads || cool > 0 || G.fly || G.dead || G.cine || !Hop.air.on) return; for (const p of w.pads) { const d = hypot(p.x - G.pos.x, p.z - G.pos.z); if (d > 6) { if (last === p) last = null; } else if (d < 4.6 && (last !== p || G.hold?.())) { last = p; return launch(p, w.grav ? 62 : 78, D.AREAS[D.AW(w.k)].color); } }
}
// the ground of Gloopwater gives it all back, and more while you hold the button
export function boing() { const v = Hop.air.fall; if (!Hop.law.bounce || v < 15 || G.fly) return false; Hop.throwUp(min(G.hold?.() ? 58 : 30, v * (G.hold?.() ? 1.1 : .66))); sfx('jump', .75); sfx('splash', 1.5, .6); const P = V(G.pos.x, .4, G.pos.z); F.wave(P, 11, '#a8ff8a', .35, 1.4); F.emit(V(P.x, 1, P.z), 'star', 7, '#c8ffb0', .9); return true; }
