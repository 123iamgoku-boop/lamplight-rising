// The Mods screen: groups on one side, switches on the other. The same list lives on the title screen and in the Almanac.
import * as Mods from './mods.js';
import * as Pics from './pics.js';
import { G, act, ui } from './game.js';
import { sfx } from './audio.js';
let cat = 'Weapons', find = '';
const esc = s => s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const count = c => Mods.MODS.filter(m => m.cat === c && Mods.on.has(m.id)).length;
const row = m => { const v = Mods.on.has(m.id), c = m.c || (m.weapon ? '' : ''); return `<div class="md ${v ? 'on' : ''}" data-mod="${esc(m.id)}"${c ? ` style="--g:${c}"` : ''}>${m.pic ? `<i class="pic" data-pic="${m.pic}"></i>` : `<i class="sw"${m.c2 ? ` style="background:linear-gradient(${m.c2},${m.c})"` : ''}>${c ? '' : esc(m.name[0])}</i>`}<div><b>${esc(m.name)}</b><span>${esc(m.desc)}</span></div>${m.boss && G.S && document.body.classList.contains('play') ? '<button class="fg" data-fight="1">Fight</button>' : ''}<button class="tg" role="switch" aria-checked="${v}" aria-label="${esc(m.name)}"><i></i></button></div>`; };
const list = () => { const q = find.trim().toLowerCase(), L = q ? Mods.MODS.filter(m => (m.name + ' ' + m.desc + ' ' + m.cat).toLowerCase().includes(q)) : cat === 'On now' ? Mods.MODS.filter(m => Mods.on.has(m.id)) : Mods.MODS.filter(m => m.cat === cat); return (q ? `<p>${L.length} found</p>` : `<p>${cat === 'On now' ? 'Everything you have turned on.' : Mods.CATS.find(c => c[0] === cat)[1]}</p>`) + (L.map(row).join('') || '<p>Nothing here yet. Turn some mods on.</p>'); };
export const html = () => `<div class="mods"><div class="mt"><input type="search" placeholder="Search ${Mods.MODS.length} mods" value="${esc(find)}" aria-label="Search mods"><button data-do="surprise">Surprise me</button><button data-do="clear">All off</button></div><div class="mc">${['On now', ...Mods.CATS.map(c => c[0])].map(c => `<button data-cat="${c}" class="${c === cat && !find ? 'on' : ''}">${c}<em>${c === 'On now' ? Mods.on.size : count(c) || ''}</em></button>`).join('')}</div><div class="ml">${list()}</div></div>`;
// only pictures close to the screen are drawn
let io = null; const lazy = root => { io?.disconnect(); const box = root.querySelector('.ml'); io = new IntersectionObserver(es => { const L = es.filter(e => e.isIntersecting).map(e => e.target); for (const e of L) io.unobserve(e); if (L.length) Pics.fill(L); }, { root: null, rootMargin: '260px' }); for (const e of box.querySelectorAll('[data-pic]')) io.observe(e); };
const refresh = (root, all = true) => { const M = root.querySelector('.mods'); if (!M) return; if (all) { M.querySelector('.ml').innerHTML = list(); M.querySelector('.ml').scrollTop = 0; lazy(root); } for (const b of M.querySelectorAll('[data-cat]')) { const c = b.dataset.cat; b.className = c === cat && !find ? 'on' : ''; b.querySelector('em').textContent = c === 'On now' ? Mods.on.size : count(c) || ''; } };
const marks = root => { for (const e of root.querySelectorAll('.md')) { const v = Mods.on.has(e.dataset.mod); e.classList.toggle('on', v); e.querySelector('.tg').setAttribute('aria-checked', v); } refresh(root, false); };
let wait = 0; const apply = () => { clearTimeout(wait); wait = setTimeout(() => { if (document.body.classList.contains('play')) act.modded(); else ui.modded?.(); }, 60); };
export function mount(root) { lazy(root); }
export function wire(root) {
  root.addEventListener('input', e => { if (e.target.matches('.mt input')) { find = e.target.value; refresh(root); } });
  root.addEventListener('click', e => { const t = e.target, c = t.closest('[data-cat]'), d = t.closest('[data-do]'), m = t.closest('[data-mod]'); if (!t.closest('.mods')) return; if (c) { cat = c.dataset.cat; find = ''; root.querySelector('.mt input').value = ''; sfx('tab'); refresh(root); return; }
    if (d) { if (d.dataset.do === 'clear') Mods.clear(); else { Mods.surprise(); cat = 'On now'; find = ''; root.querySelector('.mt input').value = ''; } sfx(d.dataset.do === 'clear' ? 'close' : 'rankup'); refresh(root); apply(); return; }
    if (t.closest('[data-fight]')) { Mods.toggle(m.dataset.mod, true); act.modded(); act.fight(Mods.BY[m.dataset.mod].boss); return; }
    if (m) { Mods.toggle(m.dataset.mod); sfx(Mods.on.has(m.dataset.mod) ? 'kindle' : 'tab'); marks(root); apply(); } });
}
