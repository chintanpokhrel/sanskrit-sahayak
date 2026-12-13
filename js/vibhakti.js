// विभक्ति widgets for lesson A6 «सूत्र कसरी पढ्ने»: the seven names, the four that sūtras use, and a decoder that
// opens a sūtra pada by pada (guess the vibhakti → everyday meaning → meaning in a sūtra → full sentence).
// Facts come from rupa.js (VIBHAKTI, VIB_INFO, राम), sutras.js (ROLES, padaccheda, artha) and content/decode.js.

import { T } from './i18n.js';
import { toDevDigits } from './varna.js';
import { SUTRAS, ROLES } from './content/sutras.js';
import { VIBHAKTI, VIB_INFO, SHABDA, withPost } from './content/rupa.js';
import { DECODE, SUTRA_ENDINGS } from './content/decode.js';
import { ROLE, vibRole } from './content/karaka.js';
import { esc, table, sutraChip, rewriteSig, roleChip } from './ui.js';

const SUTRA_ROLES = ['sthani', 'adesha', 'para', 'purva'];
const roleOfVib = (v) => SUTRA_ROLES.find((r) => ROLES[r].vib === v);
const pill = (v) => { const r = roleOfVib(v); return r ? `<span class="pill r-${r}">${VIBHAKTI[v]}</span>` : VIBHAKTI[v]; };

const firstPrep = (v) => VIB_INFO[v].prep.split(',')[0].trim();

/** The seven vibhaktis of राम, with the meaning of each name, its Nepali postposition and its English case. */
export function vibhaktiNamesHtml() {
  const rows = VIB_INFO.map((x, v) => [
    toDevDigits(v + 1),
    `${pill(v)} <small class="muted">${x.ord} · ${ROLE[vibRole(v)].name}</small>`,
    `<span class="skt">${SHABDA.rama.forms[v][0]}</span>`,
    x.ne.slice(0, 2).map((p) => withPost('राम', p)).join(' / '),
    `<span lang="en">${x.prep ? `${x.prep} Rāma` : T.vib.egEn[v]}</span><br><small class="muted" lang="en">${x.case}</small>`,
  ]);
  return table(T.vib.namesHead, rows) + `<p class="small muted">${T.vib.namesFoot}</p>`;
}

/** Quick reference: each vibhakti, the role it mainly carries, the question that finds it, राम and Nepali.
 *  The order of the roles is the order of the vibhaktis, so the footnote's mnemonic is built from the same data. */
export function vibKarakaHtml() {
  const rama = (v) => SHABDA.rama.forms[v][0];
  const ne = (v) => (v < VIB_INFO.length ? VIB_INFO[v].ne.slice(0, 2).map((p) => withPost('राम', p)).join(' / ') : rama(v));
  const rows = VIBHAKTI.map((name, v) => {
    const r = vibRole(v);
    return [`${v < VIB_INFO.length ? `${toDevDigits(v + 1)} ` : ''}<b>${name}</b>`, roleChip(r), ROLE[r].q,
      `<span class="skt">${rama(v)}</span><br><small class="muted">${ne(v)}</small>`];
  });
  const order = VIB_INFO.map((_, v) => ROLE[vibRole(v)].name).join(', ');
  return table(T.vib.refHead, rows) + `<p class="small muted">${T.vib.refFoot(order)}</p>`;
}

/** How the four sūtra vibhaktis look on अ-stems and consonant stems. */
export const sutraEndingsHtml = () => table(T.vib.endHead, SUTRA_ENDINGS.map(([v, a, c]) => [pill(v), a, c]));

/** The four vibhaktis a vidhi sūtra uses: everyday meaning → the meaning a paribhāṣā fixes for sūtras. */
export function rolesHtml() {
  return table(T.vib.rolesHead, SUTRA_ROLES.map((r) => {
    const v = ROLES[r].vib, x = VIB_INFO[v];
    return [pill(v),
      `${x.ne[0] === '०' ? T.vib.bare : x.ne.join(', ')}${x.prep ? ` <small class="muted" lang="en">(${x.prep})</small>` : ''}`,
      `<b>${ROLES[r].label}</b><br><small>${ROLES[r].q}</small>`,
      ROLES[r].def ? sutraChip(ROLES[r].def, 'mini') : '—'];
  }));
}

// ---- सूत्र खोल्ने अभ्यास -------------------------------------------------------------------------
const padasOf = (D) => SUTRAS[D.id].pc.map(([w, r]) => ({ ...D.padas.find((p) => p.w === w), r }));

function openPada(p) {
  const v = ROLES[p.r].vib, word = p.ne || p.stem;
  const everyEn = VIB_INFO[v].prep ? `${firstPrep(v)} ${p.x}` : p.x;
  return `<div class="sd-open r-${p.r}">
    <div><b class="skt">${p.w}</b> = <span class="skt">${p.stem} + ${p.end}</span> ${pill(v)}</div>
    <div class="sd-read">${T.vib.everyday}: <b>${withPost(word, VIB_INFO[v].ne[0])}</b> → ${T.vib.inSutra}: <b>${ROLES[p.r].read(word)}</b> <small>(${ROLES[p.r].label})</small></div>
    <div class="sd-read muted" lang="en">${everyEn} → <b>${ROLES[p.r].en(p.x)}</b></div></div>`;
}

/** i = sūtra index in DECODE · done = opened pada indices · sel = pada being guessed · miss = wrong vibhakti picked. */
export function sutraDecodeHtml(i = 0, done = [], sel = -1, miss = -1) {
  const idx = (i + DECODE.length) % DECODE.length, D = DECODE[idx], s = SUTRAS[D.id], padas = padasOf(D);
  const chips = DECODE.map((d, k) => `<button class="chip skt ${k === idx ? 'on' : ''}" data-act="sd-go" data-to="${k}">${SUTRAS[d.id].t}</button>`).join('');
  const words = padas.map((p, k) => (done.includes(k) ? openPada(p)
    : `<button class="sd-w ${k === sel ? 'sel' : ''}" data-act="sd-pada" data-k="${k}"><span class="skt">${p.w}</span><small>?</small></button>`)).join('');
  const g = sel >= 0 && !done.includes(sel) ? padas[sel] : null;
  const guess = g ? `<div class="sd-guess"><p>${T.vib.which(g.w)}</p>
    <div class="chips">${[5, 0, 6, 4].map((v) => `<button class="chip" data-act="sd-vib" data-k="${sel}" data-v="${v}">${VIBHAKTI[v]}</button>`).join('')}</div>
    ${miss >= 0 ? `<p class="small bad">${T.vib.miss(VIBHAKTI[miss], g.end)}</p>` : ''}</div>` : '';
  const sig = rewriteSig(s);
  const out = done.length === padas.length ? `<div class="sd-out">
      ${s.av ? `<p class="small"><b>${T.anuvritti}:</b> ${s.av}</p>` : ''}
      ${sig ? `<div class="sig"><span>${T.code.sig}</span><code class="skt">${esc(sig)}</code></div>` : ''}
      <p><b>${T.vib.sentence}:</b> ${s.a}</p>
      <p lang="en"><b>${T.inEnglish}:</b> ${D.en}</p>
      <button class="btn small" data-act="sd-go" data-to="${idx + 1}">${T.vib.next}</button></div>`
    : `<p class="small muted">${sel < 0 ? T.vib.tap : ''}</p><button class="btn small ghost" data-act="sd-all">${T.vib.showAll}</button>`;
  return `<div class="sd card" data-i="${idx}" data-done="${done.join(',')}">
    <div class="chips">${chips}</div>
    <div class="sd-words">${words}</div>${guess}${out}</div>`;
}

/** Handles the decoder's clicks; false when the click is not for it. */
export function onVibhaktiClick(a) {
  const act = a.dataset.act;
  if (!act?.startsWith('sd-')) return false;
  const root = a.closest('.sd');
  const i = +root.dataset.i, done = root.dataset.done ? root.dataset.done.split(',').map(Number) : [];
  const n = padasOf(DECODE[i]).length;
  const redraw = (...args) => { root.outerHTML = sutraDecodeHtml(...args); };
  if (act === 'sd-go') redraw(+a.dataset.to);
  else if (act === 'sd-pada') redraw(i, done, +a.dataset.k);
  else if (act === 'sd-all') redraw(i, [...Array(n).keys()]);
  else if (act === 'sd-vib') {
    const k = +a.dataset.k, v = +a.dataset.v;
    if (ROLES[padasOf(DECODE[i])[k].r].vib !== v) { redraw(i, done, k, v); return true; }
    const now = [...done, k];
    redraw(i, now, [...Array(n).keys()].find((j) => !now.includes(j)) ?? -1);
  }
  return true;
}
