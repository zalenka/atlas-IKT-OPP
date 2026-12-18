/* atlasIKT za OPP – povečljiv zemljevid, povzetki, pojmi, iskanje, kviz in nastavitve.
   Brez zunanjih knjižnic in omrežnih zahtev. Podatki so v mapi data/. */
(function () {
  'use strict';

  const A = window.ATLAS || { poglavja: [], pojmi: [], poti: [], primeri: [] };
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const NOV_ZAVIHEK = '<span class="sr-only"> (odpre se v novem zavihku)</span><span class="zunanja" aria-hidden="true">↗</span>';
  // Omejeno oblikovanje v podatkih: **krepko**, *ležeče*, [besedilo](#/pojem/id) ali zunanja povezava.
  function fmt(s) {
    let t = esc(s);
    t = t.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>').replace(/(^|[^*])\*(?!\s)(.+?)\*(?!\*)/g, '$1<em>$2</em>');
    t = t.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (m, txt, url) => {
      if (/^https?:/i.test(url)) return `<a href="${url}" target="_blank" rel="noopener noreferrer">${txt}${NOV_ZAVIHEK}</a>`;
      return /^#\//.test(url) ? `<a href="${url}">${txt}</a>` : txt;
    });
    return t;
  }
  const norm = s => String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  const collator = new Intl.Collator('sl', { sensitivity: 'base' });
  const skrajsaj = (s, n) => { s = String(s || ''); if (s.length <= n) return s; const x = s.slice(0, n); return x.slice(0, x.lastIndexOf(' ')) + ' …'; };

  /* ---------- Priprava podatkov ---------- */
  // Barve poglavij: sekundarna paleta CGP UL (hladna in topla lestvica) z antracitno sivo in UL rdečo.
  const PALETA = ['#58595B', '#21409A', '#3D77AC', '#40AEAD', '#006552', '#FFD054', '#F15D22', '#E03127', '#B42E34', '#E26CA9'];
  const poglavja = A.poglavja, pojmi = A.pojmi;
  const poPoglavju = new Map(poglavja.map(p => [p.id, p]));
  const poId = new Map();
  poglavja.forEach((p, i) => { p.i = i; p.barva = p.barva || PALETA[i % PALETA.length]; p.pojmi = []; for (const s of p.skupine) { s.pojmi = []; s.pogl = p; } });
  for (const c of pojmi) {
    if (poId.has(c.id)) console.warn('Podvojen id pojma:', c.id);
    poId.set(c.id, c);
    const p = poPoglavju.get(c.p); const s = p && p.skupine.find(x => x.id === c.s);
    if (!s) { console.warn('Neznano poglavje ali skupina', c.id); continue; }
    s.pojmi.push(c);
  }
  const zaporedje = [];
  for (const p of poglavja) { p.skupine = p.skupine.filter(s => s.pojmi.length); for (const s of p.skupine) s.pojmi.forEach((c, i) => { c.koda = `${p.oznaka}-${s.id}${i + 1}`; c.pogl = p; c.skup = s; p.pojmi.push(c); zaporedje.push(c); }); }
  for (const c of pojmi) c.nazaj = [];
  for (const c of pojmi) for (const r of (c.rel || [])) { const t = poId.get(r); if (!t) console.warn('Neznana povezava', c.id, '→', r); else if (!(t.rel || []).includes(c.id) && !t.nazaj.includes(c.id)) t.nazaj.push(c.id); }
  const najdiSkupino = (pid, sid) => { const p = poPoglavju.get(pid); return p && p.skupine.find(s => s.id === sid); };

  /* ---------- Shramba ---------- */
  const KLJUC = 'atlas-ikt-opp.v1';
  let shramba = { ogledani: [], nastavitve: {} }, shrambaDeluje = true;
  try { const s = JSON.parse(localStorage.getItem(KLJUC) || 'null'); if (s && typeof s === 'object') shramba = { ogledani: Array.isArray(s.ogledani) ? s.ogledani : [], nastavitve: s.nastavitve || {} }; } catch { shrambaDeluje = false; }
  const ogledani = new Set(shramba.ogledani.filter(id => poId.has(id)));
  function shrani() { try { localStorage.setItem(KLJUC, JSON.stringify({ ogledani: [...ogledani], nastavitve: shramba.nastavitve })); shrambaDeluje = true; } catch { shrambaDeluje = false; } }
  const stej = seznam => seznam.filter(c => ogledani.has(c.id)).length;

  /* ---------- Nastavitve prikaza ---------- */
  const privzeto = { velikost: '100', tema: 'svetla', razmiki: false, gibanje: false };
  const brezGibanja = () => document.documentElement.dataset.gibanje === 'ne' || matchMedia('(prefers-reduced-motion: reduce)').matches;
  function uporabiNastavitve() {
    const n = { ...privzeto, ...shramba.nastavitve }, h = document.documentElement;
    h.style.fontSize = (['100', '125', '150', '200'].includes(String(n.velikost)) ? n.velikost : '100') + '%';
    h.dataset.tema = ['svetla', 'temna', 'kontrast-svetel', 'kontrast-temen'].includes(n.tema) ? n.tema : 'svetla';
    h.dataset.razmiki = n.razmiki ? 'da' : 'ne';
    h.dataset.gibanje = n.gibanje ? 'ne' : 'da';
    const f = $('#prikaz form');
    if (f) { $$('input[name="velikost"]', f).forEach(i => { i.checked = i.value === String(n.velikost); }); $$('input[name="tema"]', f).forEach(i => { i.checked = i.value === h.dataset.tema; }); f.razmiki.checked = !!n.razmiki; f.gibanje.checked = !!n.gibanje; }
    posodobiPostavitev();
    izracunajBarve();
    if (K) { pobarvajKarto(); prilagodiKamero(true); }
  }
  const prikaz = $('#prikaz');
  $('#prikaz-gumb').addEventListener('click', () => { uporabiNastavitve(); prikaz.showModal(); });
  prikaz.addEventListener('change', e => { const t = e.target, n = shramba.nastavitve; if (t.type === 'radio') n[t.name] = t.value; else n[t.name] = t.checked; shrani(); uporabiNastavitve(); napovej('Nastavitev prikaza je uporabljena.'); });
  $('#prikaz-privzeto').addEventListener('click', () => { shramba.nastavitve = {}; shrani(); uporabiNastavitve(); napovej('Uporabljene so privzete nastavitve prikaza.'); });

  /* ---------- Barve in kontrast ---------- */
  const rgb = h => { h = h.replace('#', ''); if (h.length === 3) h = h.split('').map(x => x + x).join(''); return [0, 2, 4].map(i => parseInt(h.slice(i, i + 2), 16)); };
  const hexOf = a => '#' + a.map(v => Math.round(Math.max(0, Math.min(255, v))).toString(16).padStart(2, '0')).join('');
  const lum = h => { const v = rgb(h).map(c => c / 255).map(c => c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4); return 0.2126 * v[0] + 0.7152 * v[1] + 0.0722 * v[2]; };
  const kontrast = (a, b) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };
  function crnilo(barva, ozadje, cilj) { // potemni ali posvetli barvo, dokler ne doseže kontrasta z ozadjem
    const tja = lum(ozadje) > 0.4 ? [0, 0, 0] : [255, 255, 255], a = rgb(barva);
    for (let t = 0; t <= 1.001; t += 0.02) { const m = hexOf(a.map((v, i) => v + (tja[i] - v) * t)); if (kontrast(m, ozadje) >= cilj) return m; }
    return hexOf(tja);
  }
  let TEMA = { papir: '#ffffff', besedilo: '#58595B', visok: false };
  function izracunajBarve() {
    const cs = getComputedStyle(document.documentElement);
    TEMA = { papir: (cs.getPropertyValue('--papir').trim() || '#ffffff'), besedilo: (cs.getPropertyValue('--besedilo').trim() || '#58595B'), visok: (document.documentElement.dataset.tema || '').startsWith('kontrast') };
    for (const p of poglavja) {
      p.crnilo = TEMA.visok ? TEMA.besedilo : crnilo(p.barva, TEMA.papir, 4.5);
      p.naBarvi = kontrast(p.barva, '#ffffff') >= 4.5 ? '#ffffff' : '#1d1d1f';
    }
    const pike = $('#znak-pike');
    if (pike) pike.innerHTML = poglavja.map((p, i) => { const a = -Math.PI / 2 + i * 2 * Math.PI / poglavja.length; return `<circle cx="${(20 + 13 * Math.cos(a)).toFixed(2)}" cy="${(20 + 13 * Math.sin(a)).toFixed(2)}" r="3.6" fill="${p.barva}" stroke="${p.crnilo}" stroke-width=".8"/>`; }).join('');
  }

  /* ---------- Splošno ---------- */
  function napovej(sporocilo) { const el = $('#napoved'); el.textContent = ''; setTimeout(() => { el.textContent = sporocilo; }, 60); }
  const meniGumb = $('#meni-gumb'), meni = $('#glavni-meni');
  meniGumb.addEventListener('click', () => { const odprt = meni.classList.toggle('odprt'); meniGumb.setAttribute('aria-expanded', String(odprt)); });
  $('#preseneti').addEventListener('click', () => { const ne = zaporedje.filter(c => !ogledani.has(c.id)), nabor = ne.length ? ne : zaporedje; location.hash = '#/pojem/' + nabor[Math.floor(Math.random() * nabor.length)].id; });
  $('#ponastavi-napredek').addEventListener('click', () => { if (!confirm('Ponastavim seznam raziskanih pojmov v tem brskalniku? Nastavitve prikaza ostanejo.')) return; ogledani.clear(); shrani(); if (K) pobarvajKarto(); izrisi({ osvezi: true }); napovej('Napredek je ponastavljen.'); });
  function osveziStevec() { $('#stevec').innerHTML = `Raziskano <b>${ogledani.size}</b> / ${zaporedje.length}`; }

  const povPojem = c => `#/pojem/${c.id}`, povPoglavje = p => `#/poglavje/${p.id}`, povSkupina = s => `#/poglavje/${s.pogl.id}/${s.id}`;
  const gradivo = g => `<a href="${esc(g.datoteka)}" target="_blank" rel="noopener">${esc(g.naslov)}${NOV_ZAVIHEK}</a>`;
  function zeton(c, s = {}) {
    const og = ogledani.has(c.id), dodatki = [c.poskus ? 's poskusom' : '', c.globlje ? 'poglobitev' : '', og ? 'raziskano' : ''].filter(Boolean).join(', ');
    return `<a class="zeton${c.globlje ? ' globlje' : ''}${og ? ' ogledan' : ''}" href="${povPojem(c)}" style="--b:${c.pogl.barva};--c:${c.pogl.crnilo}">${esc(c.t)}${c.poskus ? '<span class="znak-poskus" aria-hidden="true">▶</span>' : ''}${og ? '<span class="kljuka" aria-hidden="true">✓</span>' : ''}${s.pogl ? ` <span class="drugo-poglavje">${esc(c.pogl.oznaka)}</span>` : ''}${dodatki ? `<span class="sr-only"> (${dodatki})</span>` : ''}</a>`;
  }
  function drobtine(deli) { return `<nav class="drobtine" aria-label="Drobtine"><ol>${deli.map((d, i) => i === deli.length - 1 ? `<li aria-current="page">${esc(d[0])}</li>` : `<li><a href="${d[1]}">${esc(d[0])}</a></li>`).join('')}</ol></nav>`; }
  function merilo(og, vsi, opis) { return `<p class="meta">${opis}</p><progress class="napredek" max="${vsi}" value="${og}" aria-label="Raziskano ${og} od ${vsi} pojmov"></progress>`; }

  /* =========================================================
     ZEMLJEVID: postavitev predavanj, skupin in pojmov
     ========================================================= */
  const hash = s => { let h = 2166136261; for (const ch of s) { h ^= ch.charCodeAt(0); h = Math.imul(h, 16777619); } return h >>> 0; };
  const rng = seed => () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  function blob(cx, cy, r, seed, n = 7, j = 0.1) {
    const nak = rng(seed), t = [];
    for (let i = 0; i < n; i++) { const a = (i / n) * Math.PI * 2 + (nak() - 0.5) * 0.35, rr = r * (1 + (nak() * 2 - 1) * j); t.push([cx + rr * Math.cos(a), cy + rr * Math.sin(a)]); }
    const P = i => t[(i + n) % n], f = v => v.toFixed(2);
    let d = `M${f(t[0][0])} ${f(t[0][1])}`;
    for (let i = 0; i < n; i++) { const p0 = P(i - 1), p1 = P(i), p2 = P(i + 1), p3 = P(i + 2); d += `C${f(p1[0] + (p2[0] - p0[0]) / 6)} ${f(p1[1] + (p2[1] - p0[1]) / 6)} ${f(p2[0] - (p3[0] - p1[0]) / 6)} ${f(p2[1] - (p3[1] - p1[1]) / 6)} ${f(p2[0])} ${f(p2[1])}`; }
    return d + 'Z';
  }
  const RK = 8; // polmer pojma v svetovnih enotah
  const N = poglavja.length;
  (function postavi() {
    for (const p of poglavja) {
      for (const s of p.skupine) { const k = s.pojmi.length; s.rg = 18 + 3.2 * Math.sqrt(k); s.r2 = s.rg + 22 + 2.4 * k; s.R = s.r2 + RK; }
      const maxR = Math.max(...p.skupine.map(s => s.R));
      p.rc = 58 + 3.4 * Math.sqrt(p.pojmi.length);
      const obseg = p.skupine.reduce((a, s) => a + 2 * s.R + 24, 0);
      const m = p.skupine.length;
      let tetiva = 0; for (let j = 0; j < m; j++) tetiva = Math.max(tetiva, p.skupine[j].R + p.skupine[(j + 1) % m].R + 18);
      p.r1 = Math.max(p.rc + maxR + 34, obseg / (2 * Math.PI), m > 1 ? tetiva / (2 * Math.sin(Math.PI / m)) : 0);
      p.R = p.r1 + maxR;
    }
    let R0 = 0;
    for (let i = 0; i < N; i++) { const a = poglavja[i], b = poglavja[(i + 1) % N]; R0 = Math.max(R0, (a.R + b.R + 70) / (2 * Math.sin(Math.PI / N))); }
    A.R0 = R0; A.Rmax = Math.max(...poglavja.map(p => p.R));
    poglavja.forEach((p, i) => {
      p.kot = -Math.PI / 2 + i * 2 * Math.PI / N; p.x = R0 * Math.cos(p.kot); p.y = R0 * Math.sin(p.kot);
      const m = p.skupine.length;
      p.skupine.forEach((s, j) => {
        s.kot = -Math.PI / 2 + j * 2 * Math.PI / m; s.x = p.x + p.r1 * Math.cos(s.kot); s.y = p.y + p.r1 * Math.sin(s.kot);
        const k = s.pojmi.length;
        s.pojmi.forEach((c, l) => { c.kot = -Math.PI / 2 + l * 2 * Math.PI / k; c.x = s.x + s.r2 * Math.cos(c.kot); c.y = s.y + s.r2 * Math.sin(c.kot); });
      });
    });
  })();

  let K = null; // stanje zemljevida
  function zgradiKarto() {
    const main = $('#vsebina');
    const R0 = A.R0, pot = poglavja.map(p => [p.x, p.y]);
    // Krožna pot P01 → P10 z oznakami smeri na sredini med zaporednimi predavanji
    let lok = '';
    for (let i = 0; i < N - 1; i++) {
      const a1 = poglavja[i].kot + (poglavja[i].R + 18) / R0, a2 = poglavja[i + 1].kot - (poglavja[i + 1].R + 18) / R0;
      if (a2 > a1) { const am = (a1 + a2) / 2; lok += `<path class="orbita velika" d="M${(R0 * Math.cos(a1)).toFixed(1)} ${(R0 * Math.sin(a1)).toFixed(1)}A${R0} ${R0} 0 0 1 ${(R0 * Math.cos(a2)).toFixed(1)} ${(R0 * Math.sin(a2)).toFixed(1)}"/><path class="smer" transform="translate(${(R0 * Math.cos(am)).toFixed(1)} ${(R0 * Math.sin(am)).toFixed(1)}) rotate(${(am * 180 / Math.PI + 90).toFixed(1)})" d="M-9 -7L3 0L-9 7"/>`; }
    }
    void pot;
    const sredisce = (() => { // obroč napredka po predavanjih
      const ri = R0 * 0.2, ro = R0 * 0.27, rp = R0 * 0.255, rr = R0 * 0.215;
      const arc = (r1, r2, a1, a2) => { const v = a2 - a1 > Math.PI ? 1 : 0, P = (r, a) => `${(r * Math.cos(a)).toFixed(1)} ${(r * Math.sin(a)).toFixed(1)}`; return `M${P(r2, a1)}A${r2} ${r2} 0 ${v} 1 ${P(r2, a2)}L${P(r1, a2)}A${r1} ${r1} 0 ${v} 0 ${P(r1, a1)}Z`; };
      return poglavja.map(p => { const a1 = p.kot - Math.PI / N + 0.025, a2 = p.kot + Math.PI / N - 0.025; return `<path class="obroc-del" data-obroc="${p.id}" d="${arc(ri, ro, a1, a2)}"/><path class="obroc-napredek" data-obroc-n="${p.id}" data-a1="${a1}" data-a2="${a2}" data-r1="${rr}" data-r2="${rp}" d=""/>`; }).join('');
    })();
    const svg = `<svg class="karta-svg" aria-hidden="true" focusable="false"><g class="svet">
      <g class="sredisce">${sredisce}<text class="sredisce-st" x="0" y="${(R0 * 0.01).toFixed(1)}" text-anchor="middle" font-size="${(R0 * 0.068).toFixed(1)}"></text><text class="sredisce-opis" x="0" y="${(R0 * 0.065).toFixed(1)}" text-anchor="middle" font-size="${(R0 * 0.03).toFixed(1)}">raziskanih pojmov</text></g>
      ${lok}
      ${poglavja.map(p => `<g class="pogl" data-p="${p.id}">
        <circle class="zadetek" data-h="p:${p.id}" cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="${p.R.toFixed(1)}"/>
        <circle class="orbita" cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="${p.r1.toFixed(1)}"/>
        ${p.skupine.map(s => `<line class="vez" x1="${p.x.toFixed(1)}" y1="${p.y.toFixed(1)}" x2="${s.x.toFixed(1)}" y2="${s.y.toFixed(1)}"/>`).join('')}
        ${p.skupine.map(s => `<g class="skup" data-s="${p.id}/${s.id}">
          <circle class="zadetek" data-h="s:${p.id}/${s.id}" cx="${s.x.toFixed(1)}" cy="${s.y.toFixed(1)}" r="${s.R.toFixed(1)}"/>
          <circle class="orbita mala" cx="${s.x.toFixed(1)}" cy="${s.y.toFixed(1)}" r="${s.r2.toFixed(1)}"/>
          <path class="skup-blob" data-h="s:${p.id}/${s.id}" d="${blob(s.x, s.y, s.rg, hash(p.id + s.id), 6, 0.1)}"/>
          ${s.pojmi.map(c => `<circle class="poj${c.globlje ? ' globlje' : ''}" data-h="c:${c.id}" data-c="${c.id}" cx="${c.x.toFixed(1)}" cy="${c.y.toFixed(1)}" r="${RK}"/>`).join('')}
        </g>`).join('')}
        <path class="pogl-blob" data-h="p:${p.id}" d="${blob(p.x, p.y, p.rc, hash(p.id), 7, 0.11)}"/>
      </g>`).join('')}
    </g></svg>`;
    main.innerHTML = `<div class="atlas">
      <section class="plosca" id="plosca" aria-labelledby="plosca-naslov"></section>
      <div class="karta" id="karta">${svg}<div class="oznake" aria-hidden="true"></div><p class="namig" aria-hidden="true"></p></div>
    </div>`;
    K = { karta: $('#karta'), svg: $('.karta-svg'), svet: $('.svet'), oznake: $('.oznake'), plosca: $('#plosca'), namig: $('.namig'), nivo: null, p: null, s: null, c: null, kam: null, oznakeSez: [], anim: 0 };
    pobarvajKarto();
    poveziKarto();
  }

  function pobarvajKarto() {
    if (!K) return;
    for (const p of poglavja) { const g = $(`.pogl[data-p="${p.id}"]`, K.svg); g.style.setProperty('--b', p.barva); g.style.setProperty('--c', p.crnilo); g.style.setProperty('--t', p.naBarvi); const o = $(`[data-obroc="${p.id}"]`, K.svg); o.style.setProperty('--b', p.barva); const on = $(`[data-obroc-n="${p.id}"]`, K.svg); on.style.setProperty('--b', p.barva); on.style.setProperty('--c', p.crnilo); }
    $$('.poj', K.svg).forEach(el => el.classList.toggle('ogledan', ogledani.has(el.dataset.c)));
    // napredek v središčnem obroču
    for (const p of poglavja) {
      const el = $(`[data-obroc-n="${p.id}"]`, K.svg), a1 = +el.dataset.a1, a2 = +el.dataset.a2, r1 = +el.dataset.r1, r2 = +el.dataset.r2;
      const del = p.pojmi.length ? stej(p.pojmi) / p.pojmi.length : 0;
      if (!del) { el.setAttribute('d', ''); continue; }
      const b = a1 + (a2 - a1) * del, v = b - a1 > Math.PI ? 1 : 0, P = (r, a) => `${(r * Math.cos(a)).toFixed(1)} ${(r * Math.sin(a)).toFixed(1)}`;
      el.setAttribute('d', `M${P(r2, a1)}A${r2} ${r2} 0 ${v} 1 ${P(r2, b)}L${P(r1, b)}A${r1} ${r1} 0 ${v} 0 ${P(r1, a1)}Z`);
    }
    $('.sredisce-st', K.svg).textContent = `${ogledani.size} / ${zaporedje.length}`;
  }

  /* ---------- Kamera ---------- */
  const sirokPrikaz = () => !document.documentElement.classList.contains('ozek');
  function posodobiPostavitev() { const fs = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16; document.documentElement.classList.toggle('ozek', window.innerWidth / fs < 56); }
  function obmocje() {
    const r = K.karta.getBoundingClientRect();
    let l = 0, w = r.width;
    if (sirokPrikaz()) { const pr = K.plosca.getBoundingClientRect(); const d = Math.max(0, pr.right - r.left + 12); l = d; w = Math.max(220, r.width - d); }
    return { l, t: 0, w, h: r.height, W: r.width, H: r.height };
  }
  function ciljKamere() {
    const o = obmocje(), m = Math.min(o.w, o.h);
    const fs = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16, ozek = !sirokPrikaz();
    if (K.nivo === 'skupina') { const s = K.s, robX = Math.min(o.w * 0.34, (ozek ? 7.6 : 12.6) * fs), robY = 4.2 * fs; const sc = Math.max(0.9, Math.min(3.4, (o.w / 2 - robX) / (s.r2 + RK), (o.h / 2 - robY) / (s.r2 + RK))); return { x: s.x, y: s.y, s: sc }; }
    if (K.nivo === 'poglavje') { const p = K.p, robX = Math.min(o.w * 0.32, (ozek ? 7.6 : 13.4) * fs), robY = 3.9 * fs; const sc = Math.max(0.25, Math.min(2.2, (o.w / 2 - robX) / p.R, (o.h / 2 - robY) / p.R)); return { x: p.x, y: p.y, s: sc }; }
    return { x: 0, y: 0, s: Math.max(0.08, (m / 2 - 18) / (A.R0 + A.Rmax + 30)) };
  }
  function uporabiKamero() {
    const o = obmocje(), k = K.kam, cx = o.l + o.w / 2, cy = o.t + o.h / 2;
    K.svet.setAttribute('transform', `translate(${(cx - k.x * k.s).toFixed(2)} ${(cy - k.y * k.s).toFixed(2)}) scale(${k.s.toFixed(5)})`);
    K.svg.style.setProperty('--crt', `${(4 / k.s).toFixed(2)} ${(3 / k.s).toFixed(2)}`);
    const rMin = Math.max(RK, 3.2 / k.s);
    if (K.zadnjiR !== rMin) { $$('.poj', K.svg).forEach(el => el.setAttribute('r', rMin.toFixed(2))); K.zadnjiR = rMin; }
    const vZaslon = (x, y) => [cx + (x - k.x) * k.s, cy + (y - k.y) * k.s];
    for (const z of K.oznakeSez) {
      let [X, Y] = vZaslon(z.x, z.y);
      const r = z.r * k.s;
      if (z.pol === 'pod') { Y += r + 6; z.el.style.transform = `translate(${X.toFixed(1)}px, ${Y.toFixed(1)}px) translate(-50%, 0)`; }
      else if (z.pol === 'sred') z.el.style.transform = `translate(${X.toFixed(1)}px, ${Y.toFixed(1)}px) translate(-50%, -50%)`;
      else {
        const c = Math.cos(z.kot), s = Math.sin(z.kot); X += c * (r + 10); Y += s * (r + 10);
        const tr = c > 0.3 ? 'translate(0, -50%)' : c < -0.3 ? 'translate(-100%, -50%)' : s < 0 ? 'translate(-50%, -100%)' : 'translate(-50%, 0)';
        z.el.style.transform = `translate(${X.toFixed(1)}px, ${Y.toFixed(1)}px) ${tr}`;
      }
    }
  }
  function premakniKamero(cilj, takoj) {
    cancelAnimationFrame(K.anim);
    if (takoj || !K.kam || brezGibanja()) { K.kam = { ...cilj }; uporabiKamero(); return; }
    const z = { ...K.kam }, t0 = performance.now(), T = 700, ease = t => t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
    const korak = now => {
      const t = Math.min(1, (now - t0) / T), e = ease(t);
      K.kam = { x: z.x + (cilj.x - z.x) * e, y: z.y + (cilj.y - z.y) * e, s: Math.exp(Math.log(z.s) + (Math.log(cilj.s) - Math.log(z.s)) * e) };
      uporabiKamero();
      if (t < 1) K.anim = requestAnimationFrame(korak);
    };
    K.anim = requestAnimationFrame(korak);
  }
  function prilagodiKamero(takoj) { if (K && K.nivo) premakniKamero(ciljKamere(), takoj); }
  let zakasnjenaVelikost = 0;
  window.addEventListener('resize', () => { posodobiPostavitev(); clearTimeout(zakasnjenaVelikost); zakasnjenaVelikost = setTimeout(() => prilagodiKamero(true), 120); });

  /* ---------- Oznake na zemljevidu ---------- */
  function postaviOznake() {
    const o = [];
    const dodaj = (html, x, y, r, pol, kot, href, cls, h, slog = '') => o.push({ html, x, y, r, pol, kot, href, cls, h, slog });
    if (K.nivo === 'pregled') {
      for (const p of poglavja) {
        dodaj(`${stej(p.pojmi)}/${p.pojmi.length}`, p.x, p.y, 0, 'sred', 0, povPoglavje(p), 'oz-stevec', 'p:' + p.id, `color:${p.naBarvi}`);
        dodaj(`<b>${esc(p.oznaka)}</b> ${esc(p.naslov)}`, p.x, p.y, p.rc, 'pod', 0, povPoglavje(p), 'oz-pogl', 'p:' + p.id);
      }
    } else if (K.nivo === 'poglavje') {
      const p = K.p;
      dodaj('← Zemljevid', p.x, p.y, 0, 'sred', 0, '#/', 'oz-nazaj', 'p:' + p.id, `color:${p.naBarvi};background:${p.barva}`);
      for (const s of p.skupine) dodaj(`${esc(s.naslov)} <small>${stej(s.pojmi)}/${s.pojmi.length}</small>`, s.x, s.y, s.R, 'smer', s.kot, povSkupina(s), 'oz-skup', `s:${p.id}/${s.id}`);
    } else if (K.nivo === 'skupina') {
      const s = K.s;
      dodaj(`← ${esc(s.pogl.oznaka)}`, s.x, s.y, 0, 'sred', 0, povPoglavje(s.pogl), 'oz-nazaj', `s:${s.pogl.id}/${s.id}`, `color:${s.pogl.naBarvi};background:${s.pogl.barva}`);
      for (const c of s.pojmi) dodaj(`${esc(c.t)}${c.poskus ? '<span class="znak-poskus">▶</span>' : ''}${ogledani.has(c.id) ? '<span class="kljuka">✓</span>' : ''}`, c.x, c.y, RK, 'smer', c.kot, povPojem(c), 'oz-poj' + (K.c === c ? ' izbran' : ''), 'c:' + c.id);
    }
    for (const z of o) if (z.pol === 'smer') { const c = Math.cos(z.kot); z.cls += c > 0.3 ? ' levo' : c < -0.3 ? ' desno' : ' sredina'; }
    K.oznake.innerHTML = o.map((z, i) => `<a class="oznaka ${z.cls}" href="${z.href}" tabindex="-1" data-h="${z.h}" data-i="${i}"${z.slog ? ` style="${z.slog}"` : ''}>${z.html}</a>`).join('');
    const els = $$('.oznaka', K.oznake);
    K.oznakeSez = o.map((z, i) => ({ ...z, el: els[i] }));
    K.namig.textContent = K.nivo === 'pregled' ? 'Kliknite predavanje ali ga približajte s kolescem miške.' : K.nivo === 'poglavje' ? 'Kliknite skupino ali zavrtite kolesce. Tipka Esc vas vrne korak nazaj.' : 'Kliknite pojem. Oznaka ▶ pomeni, da vas čaka poskus.';
  }

  /* ---------- Interakcija z zemljevidom ---------- */
  function ciljZaH(h) { // kam vodi klik na element zemljevida glede na trenutno raven
    if (!h) return null;
    const [tip, ref] = [h.slice(0, 1), h.slice(2)];
    const pid = tip === 'c' ? poId.get(ref).p : ref.split('/')[0];
    if (K.nivo === 'pregled' || pid !== (K.p && K.p.id)) return '#/poglavje/' + pid;
    if (K.nivo === 'poglavje') { if (tip === 'p') return '#/'; const s = tip === 'c' ? poId.get(ref).skup : najdiSkupino(...ref.split('/')); return povSkupina(s); }
    // skupina
    if (tip === 'p') return povPoglavje(K.p);
    if (tip === 's') { const s = najdiSkupino(...ref.split('/')); return s === K.s ? povPoglavje(K.p) : povSkupina(s); }
    const c = poId.get(ref); return c.skup === K.s ? povPojem(c) : povSkupina(c.skup);
  }
  function poudari(h, da) {
    if (!K) return;
    $$('.poudarek', K.karta).forEach(e => e.classList.remove('poudarek'));
    $$('.plosca .poudarek').forEach(e => e.classList.remove('poudarek'));
    if (!da || !h) { predogled(null); return; }
    const [tip, ref] = [h.slice(0, 1), h.slice(2)];
    let sel = tip === 'c' ? `.poj[data-c="${ref}"]` : tip === 's' ? `.skup[data-s="${ref}"] .skup-blob` : `.pogl[data-p="${ref}"] .pogl-blob`;
    $$(sel, K.svg).forEach(e => e.classList.add('poudarek'));
    $$(`.oznaka[data-h="${h}"]`, K.oznake).forEach(e => e.classList.add('poudarek'));
    $$(`.plosca [data-cilj="${h}"]`).forEach(e => e.classList.add('poudarek'));
    predogled(tip === 'c' && K.nivo === 'skupina' ? poId.get(ref) : null);
  }
  function predogled(c) {
    const el = $('.predogled', K.plosca); if (!el) return;
    if (!c) { el.hidden = true; return; }
    el.hidden = false;
    el.innerHTML = `<p class="koda">${esc(c.koda)}${c.poskus ? ' · ▶ poskus' : ''}${ogledani.has(c.id) ? ' · ✓ raziskano' : ''}</p><p class="naslov">${esc(c.t)}</p><p>${fmt(c.d)}</p>`;
  }
  function poveziKarto() {
    const k = K.karta;
    k.addEventListener('click', e => {
      const el = e.target.closest('[data-h]'); if (!el) return;
      if (el.tagName === 'A') return; // oznake so povezave
      const cilj = ciljZaH(el.dataset.h); if (cilj) { e.preventDefault(); location.hash = cilj; }
    });
    k.addEventListener('pointerover', e => { const el = e.target.closest('[data-h]'); poudari(el && el.dataset.h, !!el); });
    k.addEventListener('pointerleave', () => poudari(null, false));
    let kolo = 0, zaklep = 0;
    k.addEventListener('wheel', e => {
      e.preventDefault();
      const zdaj = performance.now(); if (zdaj < zaklep) return;
      kolo += e.deltaY * (e.deltaMode === 1 ? 30 : 1);
      if (Math.abs(kolo) < 45) return;
      const noter = kolo < 0; kolo = 0; zaklep = zdaj + 650;
      if (!noter) { pojdiGor(); return; }
      const o = obmocje(), r = k.getBoundingClientRect(), kk = K.kam;
      const wx = kk.x + (e.clientX - r.left - (o.l + o.w / 2)) / kk.s, wy = kk.y + (e.clientY - r.top - (o.t + o.h / 2)) / kk.s;
      const d = (a) => Math.hypot(a.x - wx, a.y - wy);
      if (K.nivo === 'pregled') { const p = poglavja.reduce((a, b) => d(a) < d(b) ? a : b); if (d(p) < p.R * 1.35) location.hash = povPoglavje(p); }
      else if (K.nivo === 'poglavje') {
        const s = K.p.skupine.reduce((a, b) => d(a) < d(b) ? a : b);
        if (d(s) < s.R * 1.5) location.hash = povSkupina(s);
        else { const p = poglavja.find(q => q !== K.p && d(q) < q.R); if (p) location.hash = povPoglavje(p); }
      } else if (K.nivo === 'skupina') {
        const c = K.s.pojmi.reduce((a, b) => d(a) < d(b) ? a : b);
        if (d(c) < RK * 2.2) location.hash = povPojem(c);
        else { const s = K.p.skupine.find(q => q !== K.s && d(q) < q.R); if (s) location.hash = povSkupina(s); }
      }
    }, { passive: false });
  }
  function pojdiGor() {
    if (!K) return;
    if (K.nivo === 'skupina') location.hash = povPoglavje(K.p);
    else if (K.nivo === 'poglavje') location.hash = '#/';
  }
  document.addEventListener('keydown', e => {
    if (e.key !== 'Escape' || !K || document.querySelector('dialog[open]')) return;
    if (e.target.closest('input, select, textarea')) return;
    if (K.nivo !== 'pregled') { e.preventDefault(); pojdiGor(); }
  });

  /* ---------- Povzetki ob strani ---------- */
  function naslednjiGumb(seznam, besedilo) {
    const c = seznam.find(x => !ogledani.has(x.id));
    if (!c) return `<p class="vse-raziskano">Vse pojme ste že raziskali.</p>`;
    const prvi = !seznam.some(x => ogledani.has(x.id));
    return `<a class="gumb polni" href="${povPojem(c)}">${besedilo || (prvi ? 'Odpri prvi pojem' : 'Odpri naslednji neraziskani pojem')}</a>`;
  }
  function ploscaPregled() {
    const vsi = zaporedje.length, og = stej(zaporedje);
    return `<h1 id="plosca-naslov" tabindex="-1">atlas<span>IKT</span> za OPP</h1>
      <p class="uvod">Pregled učne snovi predmeta IKT v izobraževanju oseb s posebnimi potrebami. Izberite predavanje in se poglobite do skupine in pojma.</p>
      ${merilo(og, vsi, `${vsi} pojmov · ${N} predavanj · raziskanih ${og}`)}
      <h2 class="sr-only">Predavanja</h2>
      <ul class="seznam seznam-pogl">${poglavja.map(p => `<li><a href="${povPoglavje(p)}" data-cilj="p:${p.id}" style="--b:${p.barva};--c:${p.crnilo}"><span class="pika" aria-hidden="true"></span><span class="ime"><span class="ozn">${esc(p.oznaka)}</span> ${esc(p.naslov)}</span><span class="st">${stej(p.pojmi)}/${p.pojmi.length}<span class="sr-only"> raziskanih</span></span></a></li>`).join('')}</ul>
      <p class="legenda"><span><span class="znak-poskus" aria-hidden="true">▶</span> poskus</span><span><span class="kljuka" aria-hidden="true">✓</span> raziskano</span><span><span class="krozec-crt" aria-hidden="true"></span> poglobitev</span></p>
      ${naslednjiGumb(zaporedje)}`;
  }
  function ploscaPoglavje(p) {
    const og = stej(p.pojmi), posk = p.pojmi.filter(c => c.poskus).length;
    const i = p.i, prej = poglavja[i - 1], nasl = poglavja[i + 1];
    return `<a class="nazaj" href="#/">← Celoten zemljevid</a>
      <p class="nadnaslov"><span class="kvadrat" style="--b:${p.barva};--c:${p.crnilo}" aria-hidden="true"></span>Predavanje ${esc(p.oznaka)}</p>
      <h1 id="plosca-naslov" tabindex="-1">${esc(p.naslov)}</h1>
      <p class="uvod">${fmt(p.opis)}</p>
      ${merilo(og, p.pojmi.length, `${p.pojmi.length} pojmov${posk ? ` · ${posk} s poskusom` : ''} · raziskanih ${og}`)}
      ${naslednjiGumb(p.pojmi)}
      <h2 class="podnaslov">Skupine pojmov</h2>
      <ul class="seznam seznam-skup">${p.skupine.map(s => `<li><a href="${povSkupina(s)}" data-cilj="s:${p.id}/${s.id}" style="--b:${p.barva};--c:${p.crnilo}"><span class="pika" aria-hidden="true"></span><span class="ime">${esc(s.naslov)}</span><span class="st">${stej(s.pojmi)}/${s.pojmi.length}<span class="sr-only"> raziskanih</span></span></a></li>`).join('')}</ul>
      ${p.cilji && p.cilji.length ? `<details class="cilji"><summary>Cilji predavanja</summary><ul>${p.cilji.map(c => `<li>${fmt(c)}</li>`).join('')}</ul></details>` : ''}
      <h2 class="podnaslov">Gradiva</h2>
      <ul class="gradiva">${(p.gradiva || (p.vodic ? [p.vodic] : [])).map(g => `<li>${gradivo(g)}</li>`).join('')}<li><a href="#/pregled/${p.id}">Pregled vseh pojmov predavanja na eni strani</a></li><li><a href="#/kviz/${p.id}">Kviz iz predavanja ${esc(p.oznaka)}</a></li></ul>
      <nav class="sosedi" aria-label="Sosednji predavanji">${prej ? `<a href="${povPoglavje(prej)}">← ${esc(prej.oznaka)}</a>` : '<span></span>'}${nasl ? `<a href="${povPoglavje(nasl)}">${esc(nasl.oznaka)} →</a>` : ''}</nav>`;
  }
  function ploscaSkupina(s) {
    const p = s.pogl, og = stej(s.pojmi), posk = s.pojmi.filter(c => c.poskus).length;
    const j = p.skupine.indexOf(s), prej = p.skupine[j - 1], nasl = p.skupine[j + 1];
    return `<a class="nazaj" href="${povPoglavje(p)}">← ${esc(p.oznaka)} ${esc(p.naslov)}</a>
      <p class="nadnaslov"><span class="kvadrat" style="--b:${p.barva};--c:${p.crnilo}" aria-hidden="true"></span>${esc(p.oznaka)} · skupina ${esc(s.id)}</p>
      <h1 id="plosca-naslov" tabindex="-1">${esc(s.naslov)}</h1>
      ${s.opis ? `<p class="uvod">${fmt(s.opis)}</p>` : ''}
      ${merilo(og, s.pojmi.length, `${s.pojmi.length} ${s.pojmi.length === 1 ? 'pojem' : s.pojmi.length === 2 ? 'pojma' : s.pojmi.length < 5 ? 'pojmi' : 'pojmov'}${posk ? ` · ${posk} s poskusom` : ''} · raziskanih ${og}`)}
      ${naslednjiGumb(s.pojmi)}
      <h2 class="podnaslov">Pojmi</h2>
      <ul class="seznam seznam-poj">${s.pojmi.map(c => { const o = ogledani.has(c.id); const dod = [c.poskus ? 's poskusom' : '', c.globlje ? 'poglobitev' : '', o ? 'raziskano' : ''].filter(Boolean).join(', '); return `<li><a href="${povPojem(c)}" data-cilj="c:${c.id}" style="--b:${p.barva};--c:${p.crnilo}"><span class="krozec${o ? ' poln' : ''}${c.globlje ? ' crt' : ''}" aria-hidden="true"></span><span class="ime">${esc(c.t)}${c.poskus ? '<span class="znak-poskus" aria-hidden="true">▶</span>' : ''}${o ? '<span class="kljuka" aria-hidden="true">✓</span>' : ''}</span><span class="koda">${esc(c.koda)}</span>${dod ? `<span class="sr-only"> (${dod})</span>` : ''}</a></li>`; }).join('')}</ul>
      <div class="predogled" aria-hidden="true" hidden></div>
      <nav class="sosedi" aria-label="Sosednji skupini">${prej ? `<a href="${povSkupina(prej)}">← ${esc(prej.naslov)}</a>` : '<span></span>'}${nasl ? `<a href="${povSkupina(nasl)}">${esc(nasl.naslov)} →</a>` : ''}</nav>`;
  }

  /* ---------- Pojem v pogovornem oknu ---------- */
  const dlg = $('#pojem-dialog');
  dlg.addEventListener('cancel', e => { e.preventDefault(); const c = K && K.c; location.hash = c ? povSkupina(c.skup) : '#/'; });
  dlg.addEventListener('click', e => { if (e.target === dlg) { const c = K && K.c; location.hash = c ? povSkupina(c.skup) : '#/'; } });

  function slika(c) {
    const sl = (A.slike || {})[c.id]; if (!sl) return '';
    const id = 'sl-' + c.id;
    return `<figure class="slika"><svg viewBox="${esc(sl.vb || '0 0 480 270')}" role="img" aria-labelledby="${id}"><title id="${id}">${esc(sl.opis)}</title>${sl.svg}</svg>${sl.napis ? `<figcaption>${fmt(sl.napis)}</figcaption>` : ''}</figure>`;
  }
  function graf(c) {
    const vsi = [...(c.rel || []).map(id => ({ x: poId.get(id), t: 'rel' })), ...c.nazaj.map(id => ({ x: poId.get(id), t: 'naz' }))].filter(v => v.x).slice(0, 12);
    if (!vsi.length) return '';
    const n = vsi.length, pos = vsi.map((v, i) => { const a = -Math.PI / 2 + i * 2 * Math.PI / n; return { ...v, X: 50 + 37 * Math.cos(a), Y: 50 + 38 * Math.sin(a) }; });
    return `<section class="povezave" aria-labelledby="pov-naslov"><h3 class="oznaka-razdelka" id="pov-naslov">Povezave</h3>
      <div class="graf"><svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true" focusable="false">${pos.map(v => `<line x1="50" y1="50" x2="${v.X.toFixed(1)}" y2="${v.Y.toFixed(1)}" class="${v.t}" style="--c:${v.x.pogl.crnilo}"/>`).join('')}</svg>
      <span class="graf-sredina" style="--b:${c.pogl.barva};--t:${c.pogl.naBarvi}" aria-hidden="true">${esc(c.t)}</span>
      <ul>${pos.map(v => `<li style="left:${v.X.toFixed(1)}%;top:${v.Y.toFixed(1)}%"><a class="graf-vozel ${v.t}" href="${povPojem(v.x)}" style="--c:${v.x.pogl.crnilo}">${esc(v.x.t)}${v.x.p !== c.p ? ` <small>${esc(v.x.pogl.oznaka)}</small>` : ''}<span class="sr-only">, ${v.t === 'rel' ? 'povezan pojem' : 'pojem, ki se sklicuje na tega'}${v.x.p !== c.p ? '' : ', isto predavanje'}</span></a></li>`).join('')}</ul></div>
      <p class="opomba">Polna črta: pojem, ki ga ta pojem neposredno dopolnjuje. Črtkana: pojem, ki se sklicuje na tega. Barva pove predavanje.</p></section>`;
  }
  function vsebinaPojma(c) {
    const i = zaporedje.indexOf(c), prej = zaporedje[i - 1], nasl = zaporedje[i + 1], p = c.pogl;
    const vPoteh = (A.poti || []).filter(pt => pt.koraki.includes(c.id));
    const poskus = c.poskus && window.POSKUSI && window.POSKUSI[c.poskus];
    return `<div class="pd-glava">
        <p class="pd-lega"><span class="kvadrat" style="--b:${p.barva};--c:${p.crnilo}" aria-hidden="true"></span><a href="${povPoglavje(p)}">${esc(p.oznaka)} ${esc(p.naslov)}</a> <span aria-hidden="true">›</span> <a href="${povSkupina(c.skup)}">${esc(c.skup.naslov)}</a></p>
        <div class="pd-orodja">${prej ? `<a class="krog" href="${povPojem(prej)}" aria-label="Prejšnji pojem: ${esc(prej.t)}">‹</a>` : ''}${nasl ? `<a class="krog" href="${povPojem(nasl)}" aria-label="Naslednji pojem: ${esc(nasl.t)}">›</a>` : ''}<a class="krog zapri" href="${povSkupina(c.skup)}" aria-label="Zapri pojem in se vrni na zemljevid">×</a></div>
      </div>
      <article class="pd-telo">
        <header>
          <p class="koda-vrsta"><span class="koda">${esc(c.koda)}</span>${poskus ? '<span class="znacka poskus">▶ poskus</span>' : ''}${c.globlje ? '<span class="znacka globlje">poglobitev</span>' : ''}${ogledani.has(c.id) ? '<span class="znacka ogledan">✓ raziskano</span>' : ''}</p>
          <h2 id="pojem-naslov" tabindex="-1">${esc(c.t)}</h2>
          ${c.aka && c.aka.length ? `<p class="sopomenke">Tudi: ${c.aka.map(esc).join(', ')}</p>` : ''}
        </header>
        <section aria-labelledby="def-naslov"><h3 class="oznaka-razdelka" id="def-naslov">Opredelitev</h3><p class="definicija">${fmt(c.d)}</p></section>
        ${c.r && c.r.length ? `<section aria-labelledby="raz-naslov"><h3 class="oznaka-razdelka" id="raz-naslov">Razlaga</h3>${c.r.map(x => `<p>${fmt(x)}</p>`).join('')}</section>` : ''}
        ${slika(c)}
        ${poskus ? `<section class="poskus-okvir" aria-labelledby="poskus-naslov"><h3 id="poskus-naslov">Poskusite sami: ${esc(poskus.naslov)}</h3><div data-poskus="${esc(c.poskus)}"></div></section>` : ''}
        ${c.pr ? `<section class="okvir primer" aria-labelledby="primer-naslov"><h3 id="primer-naslov">Primer</h3>${[].concat(c.pr).map(x => `<p>${fmt(x)}</p>`).join('')}</section>` : ''}
        ${c.past ? `<section class="okvir past" aria-labelledby="past-naslov"><h3 id="past-naslov">Pogosta past</h3><p>${fmt(c.past)}</p></section>` : ''}
        ${graf(c)}
        <section class="viri" aria-labelledby="vir-naslov"><h3 class="oznaka-razdelka" id="vir-naslov">Vir in gradiva</h3>
          <p>${fmt(c.vir || p.oznaka)}</p>
          <ul>${p.vodic ? `<li>${gradivo(p.vodic)}</li>` : ''}${(c.lit || []).map(l => `<li>${l.u ? `<a href="${esc(l.u)}" target="_blank" rel="noopener noreferrer">${esc(l.t)}${NOV_ZAVIHEK}</a>` : esc(l.t)}</li>`).join('')}</ul>
          ${vPoteh.length ? `<p>V učnih poteh: ${vPoteh.map(pt => `<a href="#/pot/${pt.id}">${esc(pt.naslov)}</a>`).join(', ')}</p>` : ''}
        </section>
        <nav class="pd-noga" aria-label="Sosednja pojma">${prej ? `<a class="gumb drugotni" href="${povPojem(prej)}">← ${esc(prej.t)}</a>` : '<span></span>'}${nasl ? `<a class="gumb drugotni" href="${povPojem(nasl)}">${esc(nasl.t)} →</a>` : ''}</nav>
      </article>`;
  }

  /* ---------- Prikazi strani ---------- */
  function pregled(id) { // vsi pojmi predavanja na eni strani (za branje in tiskanje)
    const p = poPoglavju.get(id); if (!p) return ni();
    return {
      naslov: `${p.oznaka} ${p.naslov}: pregled pojmov`, nav: '',
      html: `${drobtine([['Zemljevid', '#/'], [`${p.oznaka} ${p.naslov}`, povPoglavje(p)], ['Pregled pojmov']])}
      <div class="uvod"><p class="nadnaslov"><span class="kvadrat" style="--b:${p.barva};--c:${p.crnilo}" aria-hidden="true"></span>Predavanje ${esc(p.oznaka)}</p><h1 tabindex="-1">${esc(p.naslov)}</h1><p>${fmt(p.opis)}</p><p>${p.vodic ? `Celotna razlaga z vajami: ${gradivo(p.vodic)}` : ''}</p></div>
      ${p.skupine.map(s => `<section aria-labelledby="sk-${p.id}-${s.id}"><div class="skupina-naslov"><h2 id="sk-${p.id}-${s.id}">${esc(s.naslov)}</h2><span>${esc(p.oznaka)}-${esc(s.id)}</span></div>${s.opis ? `<p class="skupina-opis">${fmt(s.opis)}</p>` : ''}
        <ul class="kartice">${s.pojmi.map(c => `<li><div class="kartica${c.globlje ? ' globlje' : ''}" style="--b:${p.barva};--c:${p.crnilo}"><p class="koda">${esc(c.koda)}${c.poskus ? ' · ▶ poskus' : ''}${c.globlje ? ' · poglobitev' : ''}${ogledani.has(c.id) ? ' · ✓ raziskano' : ''}</p><h3><a href="${povPojem(c)}">${esc(c.t)}</a></h3><p>${fmt(c.d)}</p></div></li>`).join('')}</ul></section>`).join('')}`
    };
  }
  function poti() {
    const P = A.poti || [];
    return {
      naslov: 'Učne poti', nav: 'poti',
      html: `<div class="uvod"><h1 tabindex="-1">Učne poti</h1><p>Pot poveže pojme iz več predavanj v smiselno zaporedje. Na koncu poti preverite razumevanje s kratkim kvizom.</p></div>
      <ul class="poti">${P.map(pt => { const cs = pt.koraki.map(k => poId.get(k)).filter(Boolean), og = stej(cs); return `<li><div class="pot-kartica"><h2><a href="#/pot/${pt.id}">${esc(pt.naslov)}</a></h2><p>${fmt(pt.opis)}</p><p class="pot-pike" aria-hidden="true">${cs.map(c => `<span style="--b:${c.pogl.barva};--c:${c.pogl.crnilo}" class="${ogledani.has(c.id) ? 'poln' : ''}"></span>`).join('')}</p><p class="meta">${cs.length} korakov · raziskanih ${og} · predavanja ${[...new Set(cs.map(c => c.pogl.oznaka))].join(', ')}</p></div></li>`; }).join('')}</ul>`
    };
  }
  function pot(id) {
    const pt = (A.poti || []).find(x => x.id === id); if (!pt) return ni();
    const cs = pt.koraki.map(k => poId.get(k)).filter(Boolean);
    return {
      naslov: pt.naslov, nav: 'poti',
      html: `${drobtine([['Učne poti', '#/poti'], [pt.naslov]])}
      <div class="uvod"><h1 tabindex="-1">${esc(pt.naslov)}</h1><p>${fmt(pt.opis)}</p>${pt.vprasanje ? `<p><strong>Vodilno vprašanje:</strong> ${fmt(pt.vprasanje)}</p>` : ''}</div>
      <ol class="koraki">${cs.map(c => `<li class="${ogledani.has(c.id) ? 'ogledan' : ''}" style="--b:${c.pogl.barva};--c:${c.pogl.crnilo};--t:${c.pogl.naBarvi}"><a href="${povPojem(c)}">${esc(c.t)}</a> <span class="drugo-poglavje">${esc(c.pogl.oznaka)}</span>${ogledani.has(c.id) ? '<span class="sr-only"> (raziskano)</span>' : ''}<p>${fmt(c.d)}</p></li>`).join('')}</ol>
      <div class="vrsta-gumbov"><a class="gumb" href="#/kviz/pot-${pt.id}">Preverite pot s kvizom</a><span class="meta">Raziskano ${stej(cs)} od ${cs.length} korakov.</span></div>`
    };
  }

  /* ---------- Kviz ---------- */
  let kviz = null;
  function zakrij(besedilo, c) { let t = besedilo; for (const b of [c.t, ...(c.aka || [])].filter(x => x && x.length > 2).sort((a, b) => b.length - a.length)) t = t.replace(new RegExp(b.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'gi'), '…'); return t; }
  function premesaj(a) { const x = [...a]; for (let i = x.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [x[i], x[j]] = [x[j], x[i]]; } return x; }
  function novKviz(obseg) {
    let nabor;
    if (obseg.startsWith('pot-')) { const pt = (A.poti || []).find(x => 'pot-' + x.id === obseg); nabor = pt ? pt.koraki.map(k => poId.get(k)).filter(Boolean) : zaporedje; }
    else if (obseg !== 'vse' && poPoglavju.has(obseg)) nabor = poPoglavju.get(obseg).pojmi;
    else { obseg = 'vse'; nabor = zaporedje; }
    const n = Math.min(obseg.startsWith('pot-') ? 6 : 10, nabor.length);
    const vprasanja = premesaj(nabor).slice(0, n).map(c => {
      const isto = c.pogl.pojmi.filter(x => x !== c), drugi = zaporedje.filter(x => x !== c && x.p !== c.p), motilci = premesaj(isto).slice(0, 3);
      while (motilci.length < 3) { const x = drugi[Math.floor(Math.random() * drugi.length)]; if (!motilci.includes(x)) motilci.push(x); }
      return { c, moznosti: premesaj([c, ...motilci]), izbira: null };
    });
    kviz = { obseg, vprasanja, i: 0, tocke: 0, koncan: false };
  }
  function obsegIme(o) { if (o === 'vse') return 'vsa predavanja'; if (o.startsWith('pot-')) { const pt = (A.poti || []).find(x => 'pot-' + x.id === o); return pt ? 'učna pot ' + pt.naslov : o; } const p = poPoglavju.get(o); return p ? `${p.oznaka} ${p.naslov}` : o; }
  function kvizPrikaz(obseg) {
    if (!kviz || (obseg && kviz.obseg !== obseg)) novKviz(obseg || 'vse');
    const izbira = `<form class="kviz-izbira" data-kviz-obseg><div><label for="kviz-obseg">Obseg kviza</label><select id="kviz-obseg" name="obseg"><option value="vse">Vsa predavanja</option>${poglavja.map(p => `<option value="${p.id}">${esc(p.oznaka)} ${esc(p.naslov)}</option>`).join('')}${(A.poti || []).map(pt => `<option value="pot-${pt.id}">Učna pot: ${esc(pt.naslov)}</option>`).join('')}</select></div><button class="gumb drugotni" type="submit">Začni nov kviz</button></form>`;
    let telo;
    if (kviz.koncan) {
      telo = `<div class="vprasanje"><h2>Rezultat: ${kviz.tocke} od ${kviz.vprasanja.length}</h2><p>Rezultat je namenjen samopreverjanju in se ne shrani. Pri pojmih, ki ste jih zamenjali, preberite razlago in primer, nato poskusite znova.</p>
      <ul>${kviz.vprasanja.map(v => `<li>${v.izbira === v.c ? '✓' : '×'} <a href="${povPojem(v.c)}">${esc(v.c.t)}</a>${v.izbira !== v.c ? ` (izbrali ste: ${esc(v.izbira ? v.izbira.t : '—')})` : ''}</li>`).join('')}</ul>
      <div class="vrsta-gumbov"><button type="button" class="gumb" data-kviz-znova>Nov kviz z istim obsegom</button></div></div>`;
    } else {
      const v = kviz.vprasanja[kviz.i], odg = !!v.izbira;
      telo = `<div class="vprasanje"><p class="meta">Vprašanje ${kviz.i + 1} od ${kviz.vprasanja.length} · obseg: ${esc(obsegIme(kviz.obseg))}</p>
      <p class="vprasanje-opis">${fmt(zakrij(v.c.d, v.c))}</p>
      <form data-kviz-odgovor><fieldset><legend>Kateri pojem opisuje besedilo?</legend>
      ${v.moznosti.map((m, j) => `<label class="moznost${odg ? (m === v.c ? ' pravilna' : (m === v.izbira ? ' napacna' : '')) : ''}"><input type="radio" name="m" value="${j}" ${odg ? 'disabled' : ''} ${v.izbira === m ? 'checked' : ''}><span>${esc(m.t)}${odg && m === v.c ? ' (pravilno)' : ''}${odg && m === v.izbira && m !== v.c ? ' (vaša izbira)' : ''}</span></label>`).join('')}
      </fieldset>
      ${odg ? `<div class="odziv${v.izbira === v.c ? '' : ' napacno'}" id="kviz-odziv"><p><strong>${v.izbira === v.c ? 'Pravilno.' : `Opis velja za pojem »${esc(v.c.t)}«.`}</strong> ${v.izbira !== v.c ? `Izbrali ste »${esc(v.izbira.t)}«: ${fmt(v.izbira.d)}` : ''}</p>${v.c.past ? `<p>Pazite na past: ${fmt(v.c.past)}</p>` : ''}<p><a href="${povPojem(v.c)}">Preberite pojem ${esc(v.c.t)}</a></p></div>
      <div class="vrsta-gumbov"><button type="button" class="gumb" data-kviz-naprej>${kviz.i + 1 < kviz.vprasanja.length ? 'Naslednje vprašanje' : 'Pokaži rezultat'}</button></div>`
      : `<div class="vrsta-gumbov"><button type="submit" class="gumb">Preveri odgovor</button></div>`}
      </form></div>`;
    }
    return {
      naslov: 'Kviz', nav: 'kviz',
      html: `<div class="kviz"><div class="uvod"><h1 tabindex="-1">Kviz pojmov</h1><p>Preberite opis in izberite pojem, ki mu ustreza. Ime pojma je v opisu zakrito. Časovne omejitve ni; odgovor lahko premislite pred preverjanjem.</p></div>${izbira}${telo}</div>`,
      po: () => {
        const sel = $('#kviz-obseg'); if (sel) sel.value = kviz.obseg;
        $('[data-kviz-obseg]')?.addEventListener('submit', e => { e.preventDefault(); novKviz(sel.value); izrisi({ fokus: '.vprasanje-opis, .vprasanje h2' }); });
        $('[data-kviz-odgovor]')?.addEventListener('submit', e => {
          e.preventDefault(); const izb = e.target.querySelector('input[name="m"]:checked');
          if (!izb) { napovej('Najprej izberite enega od pojmov.'); e.target.querySelector('input[name="m"]').focus(); return; }
          const v = kviz.vprasanja[kviz.i]; v.izbira = v.moznosti[Number(izb.value)]; if (v.izbira === v.c) kviz.tocke++;
          izrisi({ fokus: '#kviz-odziv', brezNaslova: true });
        });
        $('[data-kviz-naprej]')?.addEventListener('click', () => { kviz.i++; if (kviz.i >= kviz.vprasanja.length) kviz.koncan = true; izrisi({ fokus: '.vprasanje-opis, .vprasanje h2', brezNaslova: true }); });
        $('[data-kviz-znova]')?.addEventListener('click', () => { novKviz(kviz.obseg); izrisi({ fokus: '.vprasanje-opis', brezNaslova: true }); });
      }
    };
  }

  /* ---------- Kazalo ---------- */
  function kazalo() {
    const vnosi = [];
    for (const c of zaporedje) { vnosi.push({ ime: c.t, c }); for (const a of (c.aka || [])) vnosi.push({ ime: a, c, glej: true }); }
    vnosi.sort((a, b) => collator.compare(a.ime, b.ime));
    const crka = s => { const z = s.trim().charAt(0).toUpperCase(); return /[A-ZČŠŽ]/.test(z) ? z : (/[0-9]/.test(z) ? '0–9' : z); };
    const skupine = new Map();
    for (const v of vnosi) { const k = crka(v.ime); if (!skupine.has(k)) skupine.set(k, []); skupine.get(k).push(v); }
    const kljuci = [...skupine.keys()];
    return {
      naslov: 'Kazalo pojmov', nav: 'kazalo',
      html: `<div class="uvod"><h1 tabindex="-1">Kazalo pojmov</h1><p>Vsi pojmi po abecedi, skupaj s kraticami in sopomenkami. Kratica vodi na pojem, pri katerem je razložena.</p></div>
      <nav aria-label="Črke kazala"><ul class="crke">${kljuci.map(k => `<li><a href="#kazalo-${encodeURIComponent(k)}" data-sidro>${esc(k)}</a></li>`).join('')}</ul></nav>
      ${kljuci.map(k => `<section class="kazalo-crka" aria-labelledby="kazalo-${esc(k)}"><h2 id="kazalo-${esc(k)}" tabindex="-1">${esc(k)}</h2><ul>${skupine.get(k).map(v => `<li>${v.glej ? `${esc(v.ime)} <small>glej</small> <a href="${povPojem(v.c)}">${esc(v.c.t)}</a>` : `<a href="${povPojem(v.c)}">${esc(v.ime)}</a>`} <small>${esc(v.c.pogl.oznaka)}</small></li>`).join('')}</ul></section>`).join('')}`,
      po: () => { $$('[data-sidro]').forEach(a => a.addEventListener('click', e => { e.preventDefault(); const t = document.getElementById(decodeURIComponent(a.getAttribute('href').slice(1))); if (t) { t.scrollIntoView(); t.focus(); } })); }
    };
  }

  /* ---------- Iskanje ---------- */
  function isci(q) {
    const z = norm(q).trim(); if (!z) return [];
    const deli = z.split(/\s+/).filter(Boolean), rez = [];
    for (const c of zaporedje) {
      const naslov = norm(c.t), akaS = (c.aka || []).map(norm), aka = akaS.join(' '), def = norm(c.d), tekst = norm([...(c.r || []), ...[].concat(c.pr || []), c.past || ''].join(' '));
      let tocke = 0, vsi = true;
      for (const d of deli) { let t = 0; if (naslov === d) t += 50; if (naslov.startsWith(d)) t += 20; if (naslov.includes(d)) t += 12; if (akaS.includes(d)) t += 40; if (aka.includes(d)) t += 10; if (def.includes(d)) t += 5; if (tekst.includes(d)) t += 2; if (!t) vsi = false; tocke += t; }
      if (vsi && tocke) rez.push({ c, tocke });
    }
    return rez.sort((a, b) => b.tocke - a.tocke || collator.compare(a.c.t, b.c.t));
  }
  function oznaci(besedilo, q) {
    const deli = norm(q).split(/\s+/).filter(x => x.length > 1); if (!deli.length) return esc(besedilo);
    const iz = String(besedilo), n = norm(iz), oz = new Array(iz.length).fill(false);
    for (const d of deli) { let i = n.indexOf(d); while (i > -1) { for (let k = i; k < i + d.length; k++) oz[k] = true; i = n.indexOf(d, i + d.length); } }
    let out = '', v = false;
    for (let i = 0; i < iz.length; i++) { if (oz[i] && !v) { out += '<mark>'; v = true; } if (!oz[i] && v) { out += '</mark>'; v = false; } out += esc(iz[i]); }
    return out + (v ? '</mark>' : '');
  }
  function iskanje(q) {
    const rez = isci(q);
    return {
      naslov: q ? `Iskanje: ${q}` : 'Iskanje', nav: '',
      html: `<div class="uvod"><h1 tabindex="-1">Iskanje po atlasu</h1></div>
      <form class="iskalnik" role="search" data-iskalnik aria-label="Iskanje po atlasu"><label for="iskanje-polje">Iskalni izraz</label><div class="iskalnik-vrsta"><input type="search" id="iskanje-polje" name="q" value="${esc(q)}" autocomplete="off"><button class="gumb" type="submit">Išči</button></div><p class="meta">Iskanje upošteva imena, kratice, opise in razlage. Šumniki niso obvezni.</p></form>
      <p id="iskanje-stanje" role="status">${q ? (rez.length ? `Najdenih pojmov: ${rez.length}.` : `Za »${esc(q)}« ni zadetkov. Poskusite s krajšim izrazom ali kratico, npr. WCAG, TTS ali CC.`) : 'Vpišite izraz in izberite Išči.'}</p>
      <ul class="zadetki">${rez.slice(0, 60).map(r => `<li style="--b:${r.c.pogl.barva};--c:${r.c.pogl.crnilo}"><a href="${povPojem(r.c)}">${oznaci(r.c.t, q)}</a> <span class="drugo-poglavje">${esc(r.c.pogl.oznaka)} · ${esc(r.c.skup.naslov)}</span><p>${oznaci(r.c.d, q)}</p></li>`).join('')}</ul>`,
      po: () => { const p = $('#iskanje-polje'); if (p && !q) setTimeout(() => p.focus(), 0); }
    };
  }
  // Predlogi v glavi
  const iskG = $('#isci-glava'), predlogi = $('#predlogi');
  function pokaziPredloge() {
    const q = iskG.value.trim(); if (q.length < 2) { predlogi.hidden = true; $('#predlogi-stanje').textContent = ''; return; }
    const rez = isci(q).slice(0, 7);
    predlogi.hidden = false;
    $('ul', predlogi).innerHTML = rez.length ? rez.map(r => `<li><a href="${povPojem(r.c)}" style="--b:${r.c.pogl.barva};--c:${r.c.pogl.crnilo}"><span class="pika" aria-hidden="true"></span><span>${oznaci(r.c.t, q)}</span><small>${esc(r.c.pogl.oznaka)}</small></a></li>`).join('') + `<li><a href="#/iskanje?q=${encodeURIComponent(q)}" class="vsi">Vsi zadetki za »${esc(q)}«</a></li>` : `<li><span class="ni">Ni zadetkov za »${esc(q)}«.</span></li>`;
    $('#predlogi-stanje').textContent = rez.length ? `${rez.length} predlogov. Do njih pridete s tipko Tab.` : 'Ni zadetkov.';
  }
  iskG.addEventListener('input', pokaziPredloge);
  iskG.addEventListener('keydown', e => { if (e.key === 'Escape') { predlogi.hidden = true; } if (e.key === 'ArrowDown' && !predlogi.hidden) { e.preventDefault(); $('a', predlogi)?.focus(); } });
  predlogi.addEventListener('keydown', e => { const a = $$('a', predlogi), i = a.indexOf(document.activeElement); if (e.key === 'ArrowDown' && i > -1) { e.preventDefault(); (a[i + 1] || a[i]).focus(); } if (e.key === 'ArrowUp' && i > -1) { e.preventDefault(); (i ? a[i - 1] : iskG).focus(); } if (e.key === 'Escape') { predlogi.hidden = true; iskG.focus(); } });
  $('#iskalnik-glava').addEventListener('submit', e => { e.preventDefault(); const q = iskG.value.trim(); predlogi.hidden = true; location.hash = '#/iskanje?q=' + encodeURIComponent(q); });
  document.addEventListener('click', e => { if (!e.target.closest('#iskalnik-glava')) predlogi.hidden = true; });

  /* ---------- Učni primeri in o atlasu ---------- */
  function liki() {
    const P = A.primeri || [], skupine = [...new Set(P.map(x => x.skupina))];
    return {
      naslov: 'Učni primeri', nav: 'liki',
      html: `<div class="uvod"><h1 tabindex="-1">Izmišljeni učni primeri</h1><p>Predavanja in vaje uporabljajo izmišljene učence, ob katerih isti problem pogledamo z več strani. Isto ime se lahko v različnih gradivih nanaša na drugačen opis; zato je pri vsakem primeru navedeno, kje nastopa. Opisi niso pravila za skupine učencev z enako oviranostjo.</p></div>
      ${skupine.map(sk => `<section><h2>${esc(sk)}</h2><ul class="liki">${P.filter(x => x.skupina === sk).map(x => `<li><div class="lik"><h3>${esc(x.ime)}</h3><p class="kje">${esc(x.kje)}</p><p>${fmt(x.opis)}</p>${x.pojmi && x.pojmi.length ? `<ul class="zetoni" aria-label="Povezani pojmi">${x.pojmi.map(id => poId.get(id)).filter(Boolean).map(c => `<li>${zeton(c, { pogl: true })}</li>`).join('')}</ul>` : ''}</div></li>`).join('')}</ul></section>`).join('')}`
    };
  }
  function oAtlasu() {
    return {
      naslov: 'O atlasu', nav: 'o-atlasu',
      html: `<div class="besedilo">${(A.oAtlasu || '<h1 tabindex="-1">O atlasu</h1>')}
      <h2>Predavanja in razširjena gradiva</h2>
      <div class="tabela-ovoj"><table><caption>Predavanja, zajeta v atlasu (gradiva se odprejo v novem zavihku)</caption><thead><tr><th scope="col">Oznaka</th><th scope="col">Predavanje</th><th scope="col">Pojmi</th><th scope="col">Gradiva</th></tr></thead><tbody>
      ${poglavja.map(p => `<tr><th scope="row"><span class="kvadrat" style="--b:${p.barva};--c:${p.crnilo}" aria-hidden="true"></span> ${esc(p.oznaka)}</th><td><a href="${povPoglavje(p)}">${esc(p.naslov)}</a></td><td>${p.pojmi.length}</td><td>${(p.gradiva || (p.vodic ? [p.vodic] : [])).map(gradivo).join('<br>')}</td></tr>`).join('')}
      </tbody></table></div>
      <h2>Vaš napredek</h2><p>Raziskanih pojmov: ${ogledani.size} od ${zaporedje.length}. ${shrambaDeluje ? 'Seznam je shranjen samo v tem brskalniku.' : 'Brskalnik ne dovoljuje lokalnega shranjevanja, zato napredek velja do zaprtja strani.'}</p>
      <div class="vrsta-gumbov"><button type="button" class="gumb drugotni" data-ponastavi>Ponastavi napredek</button></div></div>`,
      po: () => { $('[data-ponastavi]')?.addEventListener('click', () => $('#ponastavi-napredek').click()); }
    };
  }
  function ni() { return { naslov: 'Strani ni', nav: '', html: `<div class="uvod"><h1 tabindex="-1">Strani ni mogoče najti</h1><p>Povezava je morda zastarela. Pojem poiščite na <a href="#/">zemljevidu</a>, v <a href="#/kazalo">kazalu</a> ali z <a href="#/iskanje">iskanjem</a>.</p></div>` }; }

  /* ---------- Usmerjanje ---------- */
  let prejsnji = null, prejsnjiPojem = null;
  function razcleni() {
    const h = decodeURIComponent(location.hash.replace(/^#\/?/, '')), [pot, poizvedba] = h.split('?');
    return { deli: pot.split('/').filter(Boolean), q: new URLSearchParams(poizvedba || '').get('q') || '', kljuc: h };
  }
  function oznaciZunanje(root) { $$('a[href^="http"], a[href^="gradiva/"]', root).forEach(a => { a.target = '_blank'; if (!a.rel) a.rel = 'noopener noreferrer'; if (!a.querySelector('.zunanja')) a.insertAdjacentHTML('beforeend', NOV_ZAVIHEK); }); }
  function izrisi(moz = {}) {
    const { deli, q, kljuc } = razcleni();
    const spremenjeno = prejsnji !== null && prejsnji !== kljuc;
    meni.classList.remove('odprt'); meniGumb.setAttribute('aria-expanded', 'false');
    osveziStevec();
    let nivo = null, p = null, s = null, c = null;
    if (!deli.length) nivo = 'pregled';
    else if (deli[0] === 'poglavje' && poPoglavju.has(deli[1])) { p = poPoglavju.get(deli[1]); if (deli[2]) { s = najdiSkupino(p.id, deli[2]); nivo = s ? 'skupina' : 'poglavje'; } else nivo = 'poglavje'; }
    else if (deli[0] === 'pojem' && poId.has(deli[1])) { c = poId.get(deli[1]); s = c.skup; p = c.pogl; nivo = 'skupina'; }

    if (nivo) {
      document.body.classList.add('na-karti');
      if (!K) zgradiKarto();
      const prejNivo = K.nivo, prejS = K.s;
      K.nivo = nivo; K.p = p; K.s = s; K.c = c;
      if (c && !ogledani.has(c.id)) { ogledani.add(c.id); shrani(); pobarvajKarto(); osveziStevec(); }
      K.svg.dataset.nivo = nivo;
      $$('.pogl', K.svg).forEach(g => g.classList.toggle('fokus', !!p && g.dataset.p === p.id));
      $$('.skup', K.svg).forEach(g => g.classList.toggle('fokus', !!s && g.dataset.s === `${p.id}/${s.id}`));
      $$('.poj', K.svg).forEach(g => g.classList.toggle('izbran', !!c && g.dataset.c === c.id));
      const ploscaSpremenjena = moz.osvezi || prejNivo !== nivo || K.panelKljuc !== `${nivo}:${p && p.id}:${s && s.id}` || (c && c !== prejsnjiPojem);
      if (ploscaSpremenjena || !c) { K.plosca.innerHTML = nivo === 'pregled' ? ploscaPregled() : nivo === 'poglavje' ? ploscaPoglavje(p) : ploscaSkupina(s); K.panelKljuc = `${nivo}:${p && p.id}:${s && s.id}`; oznaciZunanje(K.plosca); poveziPlosco(); }
      postaviOznake();
      if (!K.kam) premakniKamero(ciljKamere(), true); else if (prejNivo !== nivo || prejS !== s || K.p !== p || moz.osvezi) premakniKamero(ciljKamere()); else uporabiKamero();
      const naslov = c ? c.t : nivo === 'pregled' ? 'Zemljevid učne snovi' : nivo === 'poglavje' ? `${p.oznaka} ${p.naslov}` : `${s.naslov} (${p.oznaka})`;
      document.title = `${naslov} – atlasIKT za OPP`;
      $$('[data-nav]').forEach(a => a.removeAttribute('aria-current'));
      if (c) {
        dlg.innerHTML = vsebinaPojma(c); oznaciZunanje(dlg);
        $$('[data-poskus]', dlg).forEach(el => { try { window.POSKUSI[el.dataset.poskus].izrisi(el); } catch (e) { el.innerHTML = '<p>Poskusa ni bilo mogoče prikazati v tem brskalniku.</p>'; console.error(e); } });
        if (!dlg.open) dlg.showModal();
        dlg.scrollTop = 0; $('.pd-telo', dlg)?.scrollTo?.(0, 0);
        $('#pojem-naslov', dlg).focus({ preventScroll: true });
        if (spremenjeno) napovej(c.t);
      } else {
        if (dlg.open) dlg.close();
        if (spremenjeno || moz.osvezi) {
          const nazajNa = prejsnjiPojem && nivo === 'skupina' && prejsnjiPojem.skup === s ? $(`.plosca [data-cilj="c:${prejsnjiPojem.id}"]`) : null;
          if (nazajNa) nazajNa.focus(); else { K.plosca.scrollTop = 0; $('#plosca-naslov').focus({ preventScroll: true }); window.scrollTo(0, 0); }
          if (!moz.osvezi) napovej(naslov);
        }
      }
      prejsnjiPojem = c; prejsnji = kljuc;
      return;
    }

    // Prikazi strani
    if (dlg.open) dlg.close();
    document.body.classList.remove('na-karti');
    if (K) { cancelAnimationFrame(K.anim); K = null; }
    let v;
    switch (deli[0] || '') {
      case 'pregled': v = pregled(deli[1]); break;
      case 'poti': v = poti(); break;
      case 'pot': v = pot(deli[1]); break;
      case 'kviz': v = kvizPrikaz(deli[1]); break;
      case 'kazalo': v = kazalo(); break;
      case 'iskanje': v = iskanje(q); break;
      case 'liki': v = liki(); break;
      case 'o-atlasu': v = oAtlasu(); break;
      default: v = ni();
    }
    const main = $('#vsebina');
    main.innerHTML = `<div class="stran">${v.html}</div>`;
    oznaciZunanje(main);
    document.title = `${v.naslov} – atlasIKT za OPP`;
    $$('[data-nav]').forEach(a => { if (a.dataset.nav === v.nav) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
    $$('[data-iskalnik]').forEach(f => f.addEventListener('submit', e => { e.preventDefault(); const val = f.q.value.trim(), cilj = '#/iskanje?q=' + encodeURIComponent(val); if (location.hash === cilj) izrisi(); else location.hash = cilj; }));
    if (v.po) v.po();
    if (moz.fokus) { const f = $(moz.fokus); if (f) { f.setAttribute('tabindex', '-1'); f.focus(); } }
    else if (spremenjeno) { window.scrollTo(0, 0); $('h1', main)?.focus(); }
    if (!moz.brezNaslova && spremenjeno) napovej(v.naslov);
    prejsnjiPojem = null; prejsnji = kljuc;
  }
  function poveziPlosco() {
    $$('[data-cilj]', K.plosca).forEach(a => {
      a.addEventListener('pointerenter', () => poudari(a.dataset.cilj, true));
      a.addEventListener('pointerleave', () => poudari(null, false));
      a.addEventListener('focus', () => poudari(a.dataset.cilj, true));
      a.addEventListener('blur', () => poudari(null, false));
    });
  }

  uporabiNastavitve();
  window.addEventListener('hashchange', () => izrisi());
  izrisi();
  window.ATLAS_API = { poId, zaporedje, poglavja, isci };
})();
