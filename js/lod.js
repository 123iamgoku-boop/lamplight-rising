// Far things need less: no outlines from the middle distance on, fewer corners far away, and nothing at all is worked out for what cannot be seen.
import { T, V, U, view, rays, scene } from './core.js';
const MID = new WeakMap(), FAR = new WeakMap(), { hypot, max, min, round } = Math;
const twin = (g, idx) => { const q = new T.BufferGeometry(); for (const k in g.attributes) q.setAttribute(k, g.attributes[k]); const n = g.attributes.position.count; q.setIndex(new T.BufferAttribute(n > 65535 ? new Uint32Array(idx) : new Uint16Array(idx), 1)); q.boundingSphere = g.boundingSphere; q.boundingBox = g.boundingBox; return q; };
const corners = g => g.index ? g.index.array : null;
// the same shape without its black outline
export function mid(g) {
  let q = MID.get(g); if (q) return q; const C = g.attributes.color?.array, I = corners(g), n = I ? I.length : g.attributes.position.count, out = []; if (!C || g.drawRange.count !== Infinity) { MID.set(g, g); return g; }
  const f = C instanceof Float32Array ? 1 : 1 / 255, sz = g.attributes.color.itemSize, dark = i => { const r = C[i * sz] * f, e = C[i * sz + 1] * f, b = C[i * sz + 2] * f; return r * r + e * e + b * b < .0022; }; for (let t = 0; t < n; t += 3) { const a = I ? I[t] : t, b = I ? I[t + 1] : t + 1, c = I ? I[t + 2] : t + 2; if (dark(a) && dark(b) && dark(c)) continue; out.push(a, b, c); }
  q = !out.length || out.length > n * .97 ? g : twin(g, out); MID.set(g, q); return q;
}
// and with neighbouring corners pulled together
export function far(g) {
  let q = FAR.get(g); if (q) return q; const m = mid(g), P = g.attributes.position.array, C = g.attributes.color?.array, cs = g.attributes.color?.itemSize || 3, cf = C instanceof Float32Array ? 3.7 : 3.7 / 255, tint = i => C ? (C[i * cs] * cf | 0) * 64 + (C[i * cs + 1] * cf | 0) * 8 + (C[i * cs + 2] * cf | 0) : 0, I = corners(m), n = I ? I.length : P.length / 3; if (n < 900) { FAR.set(g, m); return m; } if (!g.boundingSphere) g.computeBoundingSphere();
  for (const parts of [11, 18]) { const s = max(parts / g.boundingSphere.radius, parts / 20), H = new Map(), rep = i => { const k = ((round(P[i * 3] * s) & 4095) * 4096 + (round(P[i * 3 + 1] * s) & 4095)) * 4096 * 512 + (round(P[i * 3 + 2] * s) & 4095) * 512 + tint(i); let r = H.get(k); if (r === undefined) H.set(k, r = i); return r; }, out = []; for (let t = 0; t < n; t += 3) { const a = rep(I ? I[t] : t), b = rep(I ? I[t + 1] : t + 1), c = rep(I ? I[t + 2] : t + 2); if (a !== b && b !== c && c !== a) out.push(a, b, c); } if (out.length > n * .16 || parts === 18) { q = out.length > n * .8 || out.length < 30 ? m : twin(g, out); break; } }
  FAR.set(g, q); return q;
}
export const pick = (m, l) => { if (m.lod === l) return; m.g0 ||= m.geometry; m.lod = l; m.geometry = l === 0 ? m.g0 : l === 1 ? mid(m.g0) : far(m.g0); };
// near things may thin out in front of the camera; far ones never do, and telling the phone so lets it skip everything that is hidden behind something else
const calms = new Map(), calm = M => { if (M.defines?.FLOOR || !M.defines || M.defines.BURST || M.transparent) return M; let q = calms.get(M); if (q) return q; q = M.clone(); q.uniforms = M.uniforms; q.defines = { ...M.defines, FLOOR: 1 }; delete q.defines.NEARF; q.userData = { still: true }; calms.set(M, q); return q; };
const skin = (m, away) => { if (m.away === away || !m.material?.isShaderMaterial) return; m.mat0 ||= m.material; m.away = away; m.material = away ? calm(m.mat0) : m.mat0; };
export const drop = m => { const g = m.g0 || m.geometry; MID.get(g)?.dispose(); FAR.get(g)?.dispose(); g?.dispose(); };
// the sun's own copy of the crowd: only the trees and stones whose shadow can fall near you
let now = null, since = 0; const sunAt = V(1e9, 0, 0), sun = new Map(), sg = new T.Group(); sg.visible = false; scene.add(sg);
function shade(ry) {
  sg.visible = !!now && since < 26; if (!sg.visible || !now.length) return; const H = ry.half, X = ry.at.x + ry.fwd.x * H * .5, Z = ry.at.z + ry.fwd.z * H * .5; if (hypot(X - sunAt.x, Z - sunAt.z) < 13 && sunAt.y === now.length) return; sunAt.set(X, now.length, Z);
  const s = U.sun.value, lean = min(2.2, hypot(s.x, s.z) / max(.2, s.y)), wide = H * 1.42 + 15; for (const q of sun.values()) q.n = 0;
  for (const [m, c, r] of now) { if (!(m.layers.mask & 128) || hypot(c.x - X, c.z - Z) > wide + r * 1.6) continue; const g = m.g0 || m.geometry, A = m.instanceMatrix.array; if (!g.boundingSphere) g.computeBoundingSphere(); const gr = g.boundingSphere.radius + g.boundingSphere.center.length() * .5, M = m.mat0 || m.material, id = g.uuid + M.uuid; let q = sun.get(id); if (!q) sun.set(id, q = { g, mat: M, n: 0, cap: 0, idle: 0, m: null, a: null }); q.up = m.parent ? m.parent.position.y : 0;
    for (let i = 0; i < m.count; i++) { const o = i * 16, sc = hypot(A[o], A[o + 1], A[o + 2]) * gr, d = max(Math.abs(A[o + 12] - X), Math.abs(A[o + 14] - Z)); if (d > H + 15 + sc * (1 + lean)) continue; if (q.n >= q.cap) { q.cap = max(16, q.cap * 2); const a = new Float32Array(q.cap * 16); if (q.a) a.set(q.a); q.a = a; q.m?.removeFromParent(); q.m?.dispose(); q.m = new T.InstancedMesh(q.g, q.mat, 1); q.m.instanceMatrix = new T.InstancedBufferAttribute(a, 16); q.m.frustumCulled = false; q.m.layers.set(6); sg.add(q.m); } for (let j = 0; j < 16; j++) q.a[q.n * 16 + j] = A[o + j]; q.n++; } }
  for (const [id, q] of sun) { if (!q.m) continue; if (!q.n && ++q.idle > 40) { q.m.removeFromParent(); q.m.dispose(); sun.delete(id); continue; } if (q.n) q.idle = 0; q.m.count = q.n; q.m.visible = q.n > 0; q.m.position.y = q.up || 0; q.m.instanceMatrix.needsUpdate = true; } sg.updateMatrixWorld(true);
}
rays.pre = shade;
// crowds of trees and stones: [mesh, middle, radius, how far it is drawn]
export function crowd(L, p, k) { if (now !== L) { now = L; sunAt.x = 1e9; } since = 0; for (const [m, c, r, f] of L) { if (m.layers.mask === 1) m.layers.set(7); const d = hypot(c.x - p.x, c.z - p.z) - r; if (m.visible = d < f * k) { pick(m, d < 62 * k ? 0 : d < 210 * k ? 1 : 2); skin(m, d > 58); } } }
// single things that stand still: small ones far away are left out
const c0 = V();
export function settle(group) {
  const L = [], q = V(); group.updateMatrixWorld(true); const one = (m, root) => { for (const c of m.children) one(c, root); if (!m.isMesh || m.isInstancedMesh || !m.geometry || m.material?.transparent || !m.frustumCulled || m.onBeforeRender !== T.Object3D.prototype.onBeforeRender) return; if (!m.geometry.boundingSphere) m.geometry.computeBoundingSphere(); const s = m.geometry.boundingSphere, r = s.radius * m.matrixWorld.getMaxScaleOnAxis(); if (!r || m.material?.defines?.FLOOR && !m.userData.at) return; q.copy(s.center).applyMatrix4(m.matrixWorld); const still = m.userData.at || (root.position.lengthSq() < 1 ? q.clone() : null); L.push([m, r, r < 3 ? 130 : r < 6 ? 230 : r < 12 ? 420 : r < 34 ? 760 : 1e9, m.layers.mask, still || root.position, still ? r : hypot(q.x - root.position.x, q.z - root.position.z) + r, r < 20 ? 70 : 100, root]); };
  const had = new WeakSet(), scan = () => { for (const m of group.children) if (!had.has(m)) { had.add(m); if (m.isMesh || m.isGroup) { m.updateWorldMatrix(false, true); one(m, m); } } }; scan(); let kids = group.children.length, tick = 0;
  let at = 0; const was = V(1e9, 0, 0); group.userData.settled = L;
  // a few at a time; what is out of reach is skipped by the camera and by the sums below
  group.userData.look = (p, k, all) => { if (++tick % 40 === 0 && group.children.length !== kids) { kids = group.children.length; scan(); } const n = all || was.distanceTo(p) > 40 ? L.length : min(L.length, 90); was.copy(p); for (let i = 0; i < n; i++) { at = (at + 1) % L.length; const e = L[at], m = e[0]; if (!m.parent) continue; const d = hypot(e[4].x - p.x, e[4].z - p.z) - e[5]; if (e[4] !== e[7].position && !m.userData.at && e[7].position.lengthSq() > 1) { e[4] = e[7].position; e[5] += 60; continue; } if (d < e[2] * k) { m.layers.mask = e[3]; pick(m, d < e[6] * k ? 0 : d < 330 * k ? 1 : 2); skin(m, d > 58); } else m.layers.mask = 0; } };
  lean(group);
}
// where everything is, but only for what is there to be seen
export function lean(o) { o.updateMatrixWorld = function (force) { if (this.matrixAutoUpdate) this.updateMatrix(); if (this.matrixWorldNeedsUpdate || force) { if (this.parent) this.matrixWorld.multiplyMatrices(this.parent.matrixWorld, this.matrix); else this.matrixWorld.copy(this.matrix); this.matrixWorldNeedsUpdate = false; force = true; } const C = this.children; for (let i = 0; i < C.length; i++) { const c = C[i]; if (c.visible && (c.layers.mask || c.children.length)) c.updateMatrixWorld(force); } }; }
// how far a creature reaches from its middle, arms and wings spread
const wide = b => { const q = V(), h = b.h || 6; let r = h * .8; for (const n in b.L) { const m = b.L[n], g = m.geometry; if (!m.isMesh || !g) continue; if (!g.boundingSphere) g.computeBoundingSphere(); q.copy(g.boundingSphere.center); for (let o = m; o && o !== b.in; o = o.parent) q.add(o.position); r = max(r, (q.length() + g.boundingSphere.radius) * (b.k || 1)); } return r * 1.3 + 6; };
// creatures and people: what is out of the picture is not drawn, what is far has no outlines
const fr = new T.Frustum(), pm = new T.Matrix4(), sp = new T.Sphere(); let turn = 0;
export function bodies(ALL, cam) {
  pm.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse); fr.setFromProjectionMatrix(pm); since++; const swap = ++turn % 9 === 0, k = view.detail, c = cam.position;
  for (const b of ALL) { const p = b.g.position, h = b.h || 6; sp.center.set(p.x, p.y + b.in.position.y + h * .5, p.z); sp.radius = (b.reach ||= wide(b)); b.in.visible = fr.intersectsSphere(sp); if (!swap || !b.in.visible || b.keep) continue; const d = c.distanceTo(p) - h, l = d < 58 * k ? 0 : d < 125 * k ? 1 : 2; if (b.lod === l) continue; b.lod = l; for (const n in b.L) { const m = b.L[n]; if (m.isMesh) pick(m, l); } }
}
