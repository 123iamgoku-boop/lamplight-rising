// Keeps the game smooth: watches how long pictures take and picks the sharpest look your phone can hold. It remembers it for next time.
import { view, rays, resize } from './core.js';
const { min, max } = Math;
// sharpness, simple light, rays, one ray for so many dots, floor mirror, how far small things are drawn
const T = [[.8, 1, 0, 3, 0, .6], [.95, 1, 0, 3, 0, .7], [.95, 0, 0, 3, 0, .8], [1, 0, 2, 3, 0, .85], [1.15, 0, 2, 3, 0, .95], [1.28, 0, 2, 3, 0, 1], [1.42, 0, 2, 3, 1, 1], [1.7, 0, 2, 2, 1, 1]], TOP = T.length - 1, KEY = 'lamplight-look';
const forget = () => { for (const k in fails) delete fails[k]; raised = 0; }, fails = {};
const read = () => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch { return {}; } }, keep = () => { try { localStorage.setItem(KEY, JSON.stringify({ t: tier, c: cap, s: slow, d: Date.now() })); } catch { } };
const old = read(), fresh = Date.now() - (old.d || 0) < 864e5;
let tier = old.t >= 0 ? min(TOP, old.t) : 5, cap = fresh && old.c >= 0 ? max(2, old.c) : TOP, look = 'auto', trace = 'auto', buf = [], bad = 0, good = 0, rest = 90, raised = 0, slow = !!old.s; export let onLimit = null; export const limit = f => { onLimit = f; };
export const state = () => ({ tier, cap, look, trace, slow, ratio: view.ratio });
export function apply(now = true) {
  const i = look === 'best' ? max(6, tier) : look === 'fast' ? min(1, tier) : tier, [, lo, ry, dv, mi, de] = T[i], r = T[look === 'best' ? max(2, tier) : i][0]; const want = trace === 'off' ? 0 : trace === 'ultra' ? 3 : trace === 'on' ? 2 : ry;
  view.ratio = min(globalThis.devicePixelRatio || 1, r); view.low = !!lo && !want; view.mirror = !!mi; view.detail = de; rays.level = want; rays.div = trace === 'ultra' ? 2 : dv; rays.every = i < 5 ? 3 : 2; if (now) { resize(); dispatchEvent(new Event('look')); }
}
export const setLook = q => { look = q; view.pin = ''; if (q === 'best') { tier = max(tier, 6); cap = TOP; forget(); } else if (q === 'fast') tier = min(tier, 1); else { tier = max(tier, 4); cap = TOP; forget(); } rest = 60; apply(); }, setTrace = q => { trace = q; rest = 60; apply(); };
const go = t => { tier = max(0, min(look === 'fast' ? 1 : TOP, t)); bad = good = 0; rest = 40; buf.length = 0; keep(); apply(); };
// once for every picture: how long since the last one
export function tick(ms, playing = true) {
  if (view.pin) return; if (ms > 140) { rest = max(rest, 12); return; } if (rest > 0) { rest--; return; } buf.push(ms); if (buf.length < 54) return;
  const s = buf.sort((a, b) => a - b), n = s.length - 3; let m = 0; for (let i = 0; i < n; i++) m += s[i]; m /= n; const steady = s[4] > 30.5 && s[n - 3] < 36.5; buf = []; raised = max(0, raised - 1);
  // some phones only give half the pictures (Low Power Mode, or when hot). Making things uglier does not help then
  if (!slow && steady && tier <= 2) { slow = true; cap = TOP; forget(); go(4); onLimit?.(); return; } if (slow && m < 25) slow = false;
  const goal = slow ? 33.4 : 16.7; if (m > goal * 1.68) { fell(2); return; } if (m > goal * 1.1) { good = 0; if (++bad >= 2) fell(1); return; } bad = 0;
  if (playing && m < goal * 1.04 && tier < min(cap, slow ? 5 : TOP)) { if (++good >= 13) { raised = 14; go(tier + 1); } } else good = 0;
}
const fell = n => { fails[tier] = (fails[tier] || 0) + 1; if (raised || fails[tier] > 1) cap = max(0, tier - 1); if (tier > 0) go(tier - n); else { bad = 0; } };
apply(false);
