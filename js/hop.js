// Jumping, landing, and standing on things: crates, walls, roofs. Knows nothing about the game, only about heights.
import { clamp } from './core.js';
const { abs, floor, cos, sin, max, min, hypot, exp } = Math, GR = 64, CELL = 24;
// what this world does to a jump: how heavy you are, and whether the ground throws you back
export const law = { g: 1, bounce: 0 };
export const throwUp = (v, F) => { air.v = v; air.on = false; air.coy = 0; air.jumps = 1; air.thrown = true; air.slam = false; air.since = 0; air.flip = 1; if (F !== undefined) air.from = F; };
export const air = { y: 0, v: 0, on: true, off: 0, res: 0, fl: 0, jumps: 0, buf: -9, t: 0, since: 9, flip: 0, slam: false, zone: 'hub', top: 0 };
// boxes to bump into or stand on, one set per place. x z yaw, half sizes, bottom and top height; f(lx, lz) gives a sloped top; roof: you only land on it
const sets = {}, hk = (i, j) => (i + 2000) * 5000 + j + 2000; const cellsOf = b => { const r = hypot(b.hw, b.hd) + 2, L = []; for (let i = floor((b.x - r) / CELL); i <= floor((b.x + r) / CELL); i++) for (let j = floor((b.z - r) / CELL); j <= floor((b.z + r) / CELL); j++) L.push(hk(i, j)); return L; };
export function put(zone, b) { b.c = cos(b.yaw || 0); b.s = sin(b.yaw || 0); const S = sets[zone] ||= new Map(); for (const k of cellsOf(b)) S.has(k) ? S.get(k).push(b) : S.set(k, [b]); return b; }
export function drop(zone, b) { const S = sets[zone]; if (S) for (const k of cellsOf(b)) { const L = S.get(k), i = L ? L.indexOf(b) : -1; if (i >= 0) L.splice(i, 1); } }
export const wipe = zone => { delete sets[zone]; };
const none = [], at = (x, z) => sets[air.zone]?.get(hk(floor(x / CELL), floor(z / CELL))) || none, loc = (b, x, z) => { const dx = x - b.x, dz = z - b.z; return [dx * b.c - dz * b.s, dx * b.s + dz * b.c]; }, topOf = (b, l) => b.f ? b.f(l[0], l[1]) : b.t;
// keep a body of radius r, with its feet at height y, out of every wall
export function push(p, y, r = 1.6) { for (const b of at(p.x, p.z)) { if (b.roof || b.off || y > b.t - .95 || y + 4.6 < b.b) continue; const [lx, lz] = loc(b, p.x, p.z), X = b.hw + r, Z = b.hd + r; if (abs(lx) >= X || abs(lz) >= Z) continue; let nx = lx, nz = lz; if (X - abs(lx) < Z - abs(lz)) nx = X * (lx < 0 ? -1 : 1); else nz = Z * (lz < 0 ? -1 : 1); p.x = b.x + nx * b.c + nz * b.s; p.z = b.z - nx * b.s + nz * b.c; } return p; }
export const under = (x, z, y, step = 1) => { let m = -1e9; for (const b of at(x, z)) { if (b.off || b.cap) continue; const l = loc(b, x, z); if (abs(l[0]) > b.hw + .7 || abs(l[1]) > b.hd + .7) continue; const t = topOf(b, l); if (t <= y + (b.f && b.roof && step > .5 ? 2.7 : step) && t > m) m = t; } return m; };
export const blocked = (x, z, y = 1) => { for (const b of at(x, z)) { if (b.roof || b.off || y > b.t || y < b.b) continue; const [lx, lz] = loc(b, x, z); if (abs(lx) < b.hw && abs(lz) < b.hd) return true; } return false; };
// how far the camera can go back before a wall is in the way
export function clear(x0, z0, x1, z1, y0, y1) { if (!sets[air.zone]) return 1; const n = 14; for (let k = 2; k <= n; k++) { const t = k / n; if (blocked(x0 + (x1 - x0) * t, z0 + (z1 - z0) * t, y0 + (y1 - y0) * t)) return max(.2, (k - 1.4) / n); } return 1; }
export const reset = () => { Object.assign(air, { y: 0, v: 0, on: true, off: 0, res: 0, fl: 0, jumps: 0, slam: false, flip: 0, h: undefined }); };
export const want = () => { air.buf = 0; };
export const low = () => air.on || air.y - air.fl < 2.1;
// h: height of the bare ground here. Returns 'jump', 'double', 'land', 'slam' or nothing
export function step(dt, x, z, h, moved, o) {
  let ev = ''; air.t += dt; air.buf += dt; air.since += dt; if (moved > 40 || air.h === undefined) { reset(); air.h = h; air.base = h; } const F0 = air.h + air.y; let F = air.on && air.y < .02 ? h : F0; air.h = h; air.y = F - h; if (air.y < 0) { air.y = 0; F = h; }
  if (o.fly !== null && o.fly !== undefined) { F = max(h, o.fly); air.y = F - h; air.on = false; air.v = -8; air.jumps = 2; air.slam = false; air.buf = 9; air.fl = air.y; air.top = F; air.res = 0; air.base = F; air.off = 0; air.since = 9; air.flip = 0; return ''; }
  let S = max(h, under(x, z, F)); if (air.on) { if (F - S > 1.25) { air.on = false; air.v = 0; air.coy = .12; air.jumps = 0; } else { F = S; } }
  if (!air.on) air.coy = (air.coy || 0) - dt; if (air.buf < .16 && o.can) { const first = air.on || air.coy > 0; if (first || air.jumps < (o.two ? 2 : 1) && !air.slam) { ev = first ? 'jump' : 'double'; if (first) air.from = F; air.jumps = first ? 1 : 2; air.v = first ? 27.5 : 25; air.on = false; air.coy = 0; air.buf = 9; air.since = 0; if (!first) air.flip = 1; } }
  if (!air.on) { const g = (air.slam ? 0 : air.v > 0 && !o.held && !air.thrown ? GR * (law.g < 1 ? 1.15 : 1.5) : GR) * law.g; air.v = air.slam ? -88 : max(-70, air.v - g * dt); F += air.v * dt; S = max(h, under(x, z, F - air.v * dt, .2)); if (air.v < 24 && !air.slam) { const g2 = under(x, z, F, 1); if (g2 > F + .3 && g2 > S) { S = g2; air.v = min(air.v, 0); } } if (air.v <= 0 && F <= S) { ev = air.slam ? 'slam' : 'land'; air.fall = -air.v; F = S; air.on = true; air.thrown = false; air.v = 0; air.jumps = 0; air.since = 0; air.res = F - air.base; air.slam = false; air.flip = 0; } }
  if (air.flip > 0) air.flip = max(0, air.flip - dt * 2.3); air.y = F - h; air.fl = S - h; air.top = S; if (air.on) { air.res *= exp(-13 * dt); if (abs(air.res) < .02) air.res = 0; air.base = F - air.res; } else air.base += clamp(S - air.base, -46 * dt, 46 * dt); air.off = F - air.base; return ev; }
