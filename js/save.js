// Saves: one auto save, three slots, and the game before this one. They live in the page's database under this player's own
// private path, with a copy in the browser for when the database can't be reached.
const OLD = 'lamplight-rising-v1', KEY = 'lamplight-rising-saves', IDS = ['auto', 'slot1', 'slot2', 'slot3', 'backup'];
export const saves = { status: 'wait', list: {}, ready: false, changed: null, ok: 0 };
let col = null, sure = false, last = 0, timer = 0; const busy = {}, again = {}, tries = {};
const tell = () => saves.changed?.();
const keepLocal = () => { try { localStorage.setItem(KEY, JSON.stringify(saves.list)); } catch { } };
const pack = S => ({ v: 1, at: Date.now(), gid: S.gid || '', level: S.level, rank: S.rank, play: Math.floor(S.play || 0), kin: S.kinTotal || 0, s: JSON.stringify(S) });
const good = d => d && typeof d.s === 'string' && d.s.length > 20 && Number.isFinite(d.at);
export const open = k => { try { const d = saves.list[k]; return good(d) ? JSON.parse(d.s) : null; } catch { return null; } };
function readLocal() { try { const L = JSON.parse(localStorage.getItem(KEY)); for (const k of IDS) if (good(L?.[k])) saves.list[k] = L[k]; } catch { } if (!saves.list.auto) try { const S = JSON.parse(localStorage.getItem(OLD)); if (S?.stats) saves.list.auto = { ...pack(S), at: 1 }; } catch { } }
// Bring what the database holds together with what is here. The newer one wins; a different game that loses is kept as "backup".
function merge(docs) {
  const L = saves.list, got = {}; for (const d of docs) if (IDS.includes(d.id) && good(d.data())) got[d.id] = { ...d.data() };
  const a = L.auto, b = got.auto; if (a && b && a.gid !== b.gid) { const lose = a.at >= b.at ? b : a, old = [L.backup, got.backup].filter(Boolean).sort((x, y) => y.at - x.at)[0]; if ((lose.level > 1 || lose.play > 60) && (!old || old.at < lose.at)) { L.backup = lose; delete got.backup; } }
  const send = []; for (const k of IDS) { const x = L[k], y = got[k]; if (y && (!x || y.at > x.at)) L[k] = y; else if (x && (!y || x.at > y.at)) send.push(k); }
  sure = true; saves.status = 'on'; keepLocal(); send.forEach(push); tell();
}
async function push(k) {
  if (!col || !sure || !saves.list[k]) return; if (busy[k]) { again[k] = 1; return; } busy[k] = 1; const d = saves.list[k];
  try { await col.doc(k).set({ ...d }); tries[k] = 0; saves.status = 'on'; saves.ok = Date.now(); } catch (e) { if (['quota_exceeded', 'invalid_argument', 'revoked', 'not_granted', 'capability_disabled', 'capability_removed'].includes(e?.code)) saves.status = 'err'; else { tries[k] = (tries[k] || 0) + 1; saves.status = tries[k] > 1 ? 'err' : 'trying'; setTimeout(push, Math.min(60000, 2500 * 2 ** tries[k]) + Math.random() * 1500, k); } }
  busy[k] = 0; tell(); if (again[k] || saves.list[k] !== d) { again[k] = 0; setTimeout(push, 1500, k); }
}
export function put(k, S, now) { saves.list[k] = pack(S); keepLocal(); if (k !== 'auto' || now) { clearTimeout(timer); timer = 0; last = Date.now(); push(k); } else if (!timer) timer = setTimeout(() => { timer = 0; last = Date.now(); push('auto'); }, Math.max(0, 6000 - (Date.now() - last))); tell(); }
export const copy = (a, b) => { if (saves.list[a]) { saves.list[b] = { ...saves.list[a] }; keepLocal(); push(b); tell(); } };
export async function connect(hot) {
  readLocal(); if (hot?.S?.stats && hot.at > (saves.list.auto?.at || 0)) saves.list.auto = { ...pack(hot.S), at: hot.at };
  const use = n => self.claude?.use ? self.claude.use(n) : Promise.resolve(null);
  if (globalThis.SOLO) { saves.status = 'on'; saves.ready = true; navigator.storage?.persist?.().catch(() => { }); tell(); return; }
  const go = (async () => { const [db, user] = await Promise.all([use('db'), use('user')]), id = user && await user.id(); if (!db || !id) { saves.status = 'off'; tell(); return; } col = db.collection('data/users/' + id); await new Promise((y, n) => { const stop = col.onSnapshot(s => { if (s.metadata.fromCache) return; setTimeout(() => stop?.()); merge(s.docs); y(); }, n); }); })().catch(() => { saves.status = 'off'; tell(); });
  await Promise.race([go, new Promise(r => setTimeout(r, 10000))]); saves.ready = true; if (saves.status === 'wait') saves.status = 'late'; tell();
}
export const when = t => { const s = (Date.now() - t) / 1000; if (t < 1e6) return 'earlier'; if (s < 90) return 'just now'; if (s < 5400) return Math.round(s / 60) + ' minutes ago'; if (s < 129600) return Math.round(s / 3600) + ' hours ago'; return Math.round(s / 86400) + ' days ago'; };
export const long = s => s < 60 ? 'under a minute played' : s < 3600 ? Math.round(s / 60) + ' minutes played' : (s / 3600).toFixed(1) + ' hours played';
export const statusText = () => ({ wait: 'Looking for your saves...', on: globalThis.SOLO ? 'Saved on this phone. It will be here next time.' : 'Saved to your Claude account. It will be here next time.', off: 'Saving on this phone only right now. The app may clear it.', late: "Can't reach your saves yet. Still trying.", trying: 'Having trouble saving. Trying again.', err: "Couldn't save to your account. Trying again. A copy is on this phone." })[saves.status];

// A save as text, to carry a game from one copy of Lamplight Rising to another.
const pipe = async (b, how) => new Uint8Array(await new Response(new Blob([b]).stream().pipeThrough(how)).arrayBuffer());
export async function code(S) { const b = await pipe(new TextEncoder().encode(JSON.stringify(pack(S))), new CompressionStream('gzip')); let t = ''; for (let i = 0; i < b.length; i += 4096) t += String.fromCharCode(...b.subarray(i, i + 4096)); return 'LR1.' + btoa(t) + '.end'; }
export async function take(text) {
  const m = /LR1\.([A-Za-z0-9+/=\s]+)\.end/.exec(text || ''); if (!m) return null;
  try { const b = Uint8Array.from(atob(m[1].replace(/\s/g, '')), c => c.charCodeAt(0)), d = JSON.parse(new TextDecoder().decode(await pipe(b, new DecompressionStream('gzip')))), S = good(d) && JSON.parse(d.s); if (!S?.stats || !Number.isFinite(S.level)) return null; const L = saves.list; if (L.auto && (L.auto.level > 1 || L.auto.play > 60)) { L.backup = L.auto; push('backup'); } L.auto = { ...pack(S), at: Date.now() }; keepLocal(); push('auto'); tell(); return S; } catch { return null; }
}
