/* Poskusi (▶) – majhne lokalne ponazoritve. Ne pošiljajo podatkov in ne shranjujejo vnosov. */
(function () {
  'use strict';
  const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const st = (n, d = 2) => Number(n).toLocaleString('sl-SI', { minimumFractionDigits: d, maximumFractionDigits: d });
  let stevec = 0;
  const uid = p => `${p}-${++stevec}`;
  const P = {};

  /* 1 · Kontrast besedila (WCAG 1.4.3 in 1.4.6) */
  function hex(v) { let s = String(v).trim(); if (/^#?[0-9a-f]{3}$/i.test(s)) s = '#' + s.replace('#', '').split('').map(x => x + x).join(''); if (!s.startsWith('#')) s = '#' + s; return /^#[0-9a-f]{6}$/i.test(s) ? s.toUpperCase() : null; }
  function lum(h) { const v = [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255).map(c => c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4); return 0.2126 * v[0] + 0.7152 * v[1] + 0.0722 * v[2]; }
  function razmerje(a, b) { const x = lum(a), y = lum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); }
  P.kontrast = {
    naslov: 'izračun kontrastnega razmerja',
    izrisi(el) {
      const id = uid('k');
      el.innerHTML = `<div class="poskus">
        <p>Vnesite barvo besedila in podlage. Razmerje je izračunano po formuli WCAG za relativno svetlost; pri primerjavi s pragom ne zaokrožujemo.</p>
        <div class="polja">
          <label>Barva besedila<span class="barva"><input type="color" id="${id}-cb" value="#999999" aria-label="Izbirnik barve besedila"><input type="text" id="${id}-b" value="#999999" maxlength="7" spellcheck="false"></span></label>
          <label>Barva podlage<span class="barva"><input type="color" id="${id}-cp" value="#ffffff" aria-label="Izbirnik barve podlage"><input type="text" id="${id}-p" value="#FFFFFF" maxlength="7" spellcheck="false"></span></label>
          <label>Velikost pisave (px)<input type="number" id="${id}-v" min="10" max="72" step="1" value="18"></label>
          <label>Debelina<select id="${id}-d"><option value="400">običajna</option><option value="700">krepka</option></select></label>
        </div>
        <div class="vrsta-gumbov" role="group" aria-label="Sive iz predavanja P06"><span>Sive iz predavanja:</span>
          <button type="button" class="gumb drugotni" data-siva="#999999">#999999</button><button type="button" class="gumb drugotni" data-siva="#767676">#767676</button><button type="button" class="gumb drugotni" data-siva="#58595B">#58595B</button></div>
        <p style="margin:0">Vzorec z izbranima barvama (namenoma je lahko premalo kontrasten):</p><div class="vzorec" id="${id}-vz"><p style="margin:0">Izberi simbol. Nato oddaj odgovor.</p></div>
        <div id="${id}-iz" class="izid"></div>
        <p id="${id}-st" class="sr-only" role="status"></p>
      </div>`;
      const q = s => el.querySelector('#' + id + s);
      const posodobi = (napovej) => {
        const b = hex(q('-b').value), p = hex(q('-p').value);
        q('-b').setAttribute('aria-invalid', String(!b)); q('-p').setAttribute('aria-invalid', String(!p));
        if (!b || !p) { q('-iz').innerHTML = '<p class="ne">Vnesite barvo v obliki #RRGGBB, na primer #58595B.</p>'; return; }
        q('-cb').value = b.toLowerCase(); q('-cp').value = p.toLowerCase();
        const px = Math.max(10, Math.min(72, Number(q('-v').value) || 18)), w = Number(q('-d').value);
        const r = razmerje(b, p);
        const veliko = px >= 24 || (px >= 56 / 3 && w >= 700);
        const aa = veliko ? 3 : 4.5, aaa = veliko ? 4.5 : 7;
        const vz = q('-vz'); vz.style.color = b; vz.style.background = p; vz.style.fontSize = px + 'px'; vz.style.fontWeight = w;
        const prikaz = (r < aa && Number(r.toFixed(2)) >= aa) ? r.toFixed(4).replace('.', ',') : st(r);
        q('-iz').innerHTML = `<p class="izid-velik">${prikaz} : 1</p>
          <p>${veliko ? 'Veliko besedilo po WCAG (vsaj 24 px oziroma 18,67 px krepko).' : 'Običajno besedilo po WCAG.'}</p>
          <div class="tabela-ovoj"><table><thead><tr><th scope="col">Merilo</th><th scope="col">Prag</th><th scope="col">Izid</th></tr></thead><tbody>
          <tr><th scope="row">1.4.3 Kontrast (najmanjši), AA</th><td>${st(aa, 1)} : 1</td><td class="${r >= aa ? 'ok' : 'ne'}">${r >= aa ? '✓ dosega' : '× ne dosega'}</td></tr>
          <tr><th scope="row">1.4.6 Kontrast (izboljšani), AAA</th><td>${st(aa === 3 ? 4.5 : 7, 1)} : 1</td><td class="${r >= aaa ? 'ok' : 'ne'}">${r >= aaa ? '✓ dosega' : '× ne dosega'}</td></tr>
          </tbody></table></div>`;
        if (napovej) q('-st').textContent = `Razmerje ${prikaz} proti 1. AA ${r >= aa ? 'dosega' : 'ne dosega'}, AAA ${r >= aaa ? 'dosega' : 'ne dosega'}.`;
      };
      q('-cb').addEventListener('input', () => { q('-b').value = q('-cb').value.toUpperCase(); posodobi(false); });
      q('-cp').addEventListener('input', () => { q('-p').value = q('-cp').value.toUpperCase(); posodobi(false); });
      ['-b', '-p', '-v', '-d'].forEach(s => { q(s).addEventListener('input', () => posodobi(false)); q(s).addEventListener('change', () => posodobi(true)); });
      ['-cb', '-cp'].forEach(s => q(s).addEventListener('change', () => posodobi(true)));
      el.querySelectorAll('[data-siva]').forEach(g => g.addEventListener('click', () => { q('-b').value = g.dataset.siva; q('-p').value = '#FFFFFF'; posodobi(true); }));
      posodobi(false);
    }
  };

  /* 2 · Bit in bajt (P02, A1) */
  P.biti = {
    naslov: 'osem bitov, več pomenov',
    izrisi(el) {
      const id = uid('b'), utezi = [128, 64, 32, 16, 8, 4, 2, 1];
      el.innerHTML = `<div class="poskus"><p>Vklopite ali izklopite posamezne bite. Isto zaporedje ničel in enic lahko program razume kot število ali kot znak; pomen določa dogovor o zapisu.</p>
        <div class="biti" role="group" aria-label="Osem bitov enega bajta">${utezi.map((u, i) => `<div class="bit"><button type="button" aria-pressed="${i === 1 || i === 7 ? 'true' : 'false'}" data-i="${i}"><span class="vr">${i === 1 || i === 7 ? 1 : 0}</span><span class="sr-only">, bit z utežjo ${u}</span></button><small>${u}</small></div>`).join('')}</div>
        <div id="${id}-iz" class="izid" role="status" aria-live="polite"></div></div>`;
      const gumbi = [...el.querySelectorAll('.bit button')];
      const posodobi = () => {
        const biti = gumbi.map(g => g.getAttribute('aria-pressed') === 'true' ? 1 : 0);
        const n = biti.reduce((s, b, i) => s + b * utezi[i], 0);
        const znak = n >= 32 && n <= 126 ? `»${esc(String.fromCharCode(n))}«` : 'ni natisljiv znak ASCII';
        el.querySelector('#' + id + '-iz').innerHTML = `<p class="izid-velik">${biti.join('')}</p><p>Kot nepredznačeno število: <strong>${n}</strong>${n ? ` (${utezi.filter((u, i) => biti[i]).join(' + ')})` : ''}. Kot znak po kodni tabeli ASCII: <strong>${znak}</strong>. Zadnji štirje biti sami (${biti.slice(4).join('')}) pomenijo ${biti.slice(4).reduce((s, b, i) => s + b * [8, 4, 2, 1][i], 0)}.</p>`;
      };
      gumbi.forEach(g => g.addEventListener('click', () => { const v = g.getAttribute('aria-pressed') !== 'true'; g.setAttribute('aria-pressed', String(v)); g.querySelector('.vr').textContent = v ? '1' : '0'; posodobi(); }));
      posodobi();
    }
  };

  /* 3 · Stikalo: prezri ponovitev in trajanje pritiska (P02, P09) */
  P.ponovitev = {
    naslov: 'kdaj pritisk šteje',
    izrisi(el) {
      const id = uid('s');
      el.innerHTML = `<div class="poskus"><p>Vsak pritisk ima dva dogodka: pritisk in spust. Program po nastavitvah odloči, ali pritisk šteje. Stikalo upravljate z miško, dotikom ali s preslednico, ko je gumb v fokusu.</p>
        <div class="polja">
          <label for="${id}-pp">Prezri ponovitev: <span id="${id}-ppv">0 ms</span><input type="range" id="${id}-pp" min="0" max="1500" step="50" value="0"></label>
          <label for="${id}-tp">Trajanje pritiska: <span id="${id}-tpv">0 ms</span><input type="range" id="${id}-tp" min="0" max="1000" step="50" value="0"></label>
        </div>
        <button type="button" class="stikalo-gumb" id="${id}-g">STIKALO</button>
        <p id="${id}-sk" role="status">Pritiski: 0 · šteje: 0 · prezrto: 0</p>
        <ul class="dnevnik" id="${id}-dn" aria-label="Dnevnik zadnjih pritiskov"></ul>
        <div class="vrsta-gumbov"><button type="button" class="gumb drugotni" id="${id}-x">Počisti dnevnik</button></div>
        <p>Predlog: najprej dvakrat hitro pritisnite pri 0 ms, nato nastavite prezri ponovitev na 500 ms in ponovite. Nazadnje nastavite trajanje pritiska na 300 ms in stikalo le na kratko pritisnite.</p></div>`;
      const q = s => el.querySelector('#' + id + s);
      let zacetek = null, zadnji = null, drzi = false, vsi = 0, ok = 0, ne = 0;
      const t0 = performance.now();
      const pp = q('-pp'), tp = q('-tp'), g = q('-g');
      pp.addEventListener('input', () => { q('-ppv').textContent = pp.value + ' ms'; });
      tp.addEventListener('input', () => { q('-tpv').textContent = tp.value + ' ms'; });
      const dol = () => { if (drzi) return; drzi = true; g.classList.add('pritisnjeno'); zacetek = performance.now(); };
      const gor = () => {
        if (!drzi) return; drzi = false; g.classList.remove('pritisnjeno');
        const konec = performance.now(), traj = Math.round(konec - zacetek), od = zadnji === null ? null : Math.round(zacetek - zadnji);
        vsi++; let izid;
        if (traj < +tp.value) { izid = 'prezrto: prekratek pritisk'; ne++; }
        else if (od !== null && od < +pp.value) { izid = 'prezrto: ponovitev'; ne++; }
        else { izid = 'šteje'; ok++; zadnji = zacetek; }
        const li = document.createElement('li');
        li.innerHTML = `#${vsi} pri ${Math.round(zacetek - t0)} ms · trajanje ${traj} ms · od zadnjega sprejetega ${od === null ? '–' : od + ' ms'} · <strong class="${izid === 'šteje' ? 'ok' : 'ne'}">${izid}</strong>`;
        q('-dn').prepend(li);
        q('-sk').textContent = `Pritiski: ${vsi} · šteje: ${ok} · prezrto: ${ne}`;
      };
      g.addEventListener('pointerdown', e => { e.preventDefault(); g.setPointerCapture?.(e.pointerId); dol(); });
      g.addEventListener('pointerup', gor); g.addEventListener('pointercancel', gor);
      g.addEventListener('keydown', e => { if (e.code === 'Space' || e.key === ' ' || e.key === 'Enter') { e.preventDefault(); if (!e.repeat) dol(); } });
      g.addEventListener('keyup', e => { if (e.code === 'Space' || e.key === ' ' || e.key === 'Enter') { e.preventDefault(); gor(); } });
      g.addEventListener('click', e => e.preventDefault());
      q('-x').addEventListener('click', () => { q('-dn').innerHTML = ''; vsi = ok = ne = 0; zadnji = null; q('-sk').textContent = 'Pritiski: 0 · šteje: 0 · prezrto: 0'; });
    }
  };

  /* 4 · Pregledovanje: linearno in vrstično-stolpčno (P09) */
  const ZNAKI = [['A', 'B', 'C', 'Č', 'D', 'E'], ['F', 'G', 'H', 'I', 'J', 'K'], ['L', 'M', 'N', 'O', 'P', 'R'], ['S', 'Š', 'T', 'U', 'V', 'Z'], ['Ž', '␣', '⌫', '?', '!', '.']];
  P.pregledovanje = {
    naslov: 'koliko označitev do cilja',
    izrisi(el) {
      const id = uid('m');
      el.innerHTML = `<div class="poskus"><p>Mreža ima 5 vrstic in 6 stolpcev, kot na prosojnici predavanja P09. Izberite ciljni znak. Predpostavka: začetek na začetku mreže, enak tempo in pravočasna izbira v prvem krogu.</p>
        <label for="${id}-c" style="max-width:14rem">Ciljni znak<select id="${id}-c">${ZNAKI.flat().map(z => `<option value="${z}" ${z === 'T' ? 'selected' : ''}>${z === '␣' ? 'presledek' : z === '⌫' ? 'brisanje' : z}</option>`).join('')}</select></label>
        <div id="${id}-iz"></div><p id="${id}-st" class="sr-only" role="status"></p></div>`;
      const izris = (napovej) => {
        const cilj = el.querySelector('#' + id + '-c').value, vsi = ZNAKI.flat(), idx = vsi.indexOf(cilj), r = Math.floor(idx / 6), s = idx % 6;
        const lin = idx + 1, vs = (r + 1) + (s + 1);
        const mreza = (nacin) => `<div class="mreza" aria-hidden="true">${vsi.map((z, i) => {
          const ri = Math.floor(i / 6), si = i % 6; let cls = '', n = '';
          if (nacin === 'lin' && i <= idx) { cls = i === idx ? 'cilj' : 'pot'; n = i + 1; }
          if (nacin === 'vs') { if (si === 0 && ri <= r) { cls = 'pot'; n = ri + 1; } if (ri === r && si <= s) { cls = si === s ? 'cilj' : 'pot'; n = (r + 1) + si + 1; } }
          return `<span class="${cls}">${z}${n ? `<small>${n}</small>` : ''}</span>`;
        }).join('')}</div>`;
        el.querySelector('#' + id + '-iz').innerHTML = `<div class="dve-mrezi">
          <figure><figcaption>Linearno: ${lin} označitev, 1 potrditev</figcaption>${mreza('lin')}</figure>
          <figure><figcaption>Vrstično-stolpčno: ${r + 1} + ${s + 1} = ${vs} označitev, 2 potrditvi</figcaption>${mreza('vs')}</figure></div>
          <p>Znak ${cilj === '␣' ? 'presledek' : cilj} je v ${r + 1}. vrstici in ${s + 1}. stolpcu. Pri vrstično-stolpčnem pregledovanju označitev najprej potuje po vrsticah (označena je cela vrstica), po prvi potrditvi pa po znakih v izbrani vrstici. Obe potrditvi izvedemo z istim stikalom.</p>
          <p>Povprečje za 30 enako verjetnih ciljev: linearno (30 + 1) / 2 = 15,5; vrstično-stolpčno (5 + 1) / 2 + (6 + 1) / 2 = 6,5 označitve. To je teoretična primerjava; ne pove, ali učenec dve potrditvi zanesljivo izvede in kateri način mu ustreza.</p>`;
        if (napovej) el.querySelector('#' + id + '-st').textContent = `Linearno ${lin} označitev, vrstično-stolpčno ${vs}.`;
      };
      el.querySelector('#' + id + '-c').addEventListener('change', () => izris(true));
      izris(false);
    }
  };

  /* 5 · Licence Creative Commons 4.0 (P04) */
  P.licence = {
    naslov: 'sestavite licenco CC 4.0',
    izrisi(el) {
      const id = uid('cc');
      el.innerHTML = `<div class="poskus"><p>Vse licence CC zahtevajo priznanje avtorstva (BY). Izberite še omejitve in preberite, kaj licenca dovoljuje ob izpolnjenih pogojih.</p>
        <div class="polja"><fieldset><legend>Komercialna raba</legend>
          <label class="kljukica"><input type="radio" name="${id}-nc" value="" checked> dovoljena</label><label class="kljukica"><input type="radio" name="${id}-nc" value="NC"> ni dovoljena (NC)</label></fieldset>
          <fieldset><legend>Predelave</legend>
          <label class="kljukica"><input type="radio" name="${id}-pr" value="" checked> deljenje dovoljeno</label><label class="kljukica"><input type="radio" name="${id}-pr" value="SA"> dovoljeno pod isto licenco (SA)</label><label class="kljukica"><input type="radio" name="${id}-pr" value="ND"> deljenje predelav ni dovoljeno (ND)</label></fieldset></div>
        <div id="${id}-iz" class="licenca-izid" role="status" aria-live="polite"></div></div>`;
      const izris = () => {
        const nc = el.querySelector(`input[name="${id}-nc"]:checked`).value, pr = el.querySelector(`input[name="${id}-pr"]:checked`).value;
        const ime = ['BY', nc, pr].filter(Boolean).join('-'), pot = ime.toLowerCase();
        const vrstice = [
          ['Kopiranje in deljenje nespremenjenega dela', 'da, z navedbo avtorja, vira, licence in sprememb'],
          ['Deljenje predelave', pr === 'ND' ? 'ne' : (pr === 'SA' ? 'da, predelavo delite pod isto ali združljivo licenco' : 'da, z označenimi spremembami')],
          ['Komercialna raba', nc ? 'ne; presojamo namen konkretne uporabe' : 'da']
        ];
        el.querySelector('#' + id + '-iz').innerHTML = `<p class="ime">CC ${ime} 4.0</p><ul>${vrstice.map(v => `<li><strong>${v[0]}:</strong> ${v[1]}</li>`).join('')}</ul>
          <p>Licenca velja le v obsegu pravic dajalca licence in ne ureja pravic upodobljenih oseb ali drugih del v kadru. Besedilo licence: <a href="https://creativecommons.org/licenses/${pot}/4.0/deed.sl" rel="noopener noreferrer">creativecommons.org/licenses/${pot}/4.0</a></p>`;
      };
      el.querySelectorAll('input').forEach(i => i.addEventListener('change', izris)); izris();
    }
  };

  /* 6 · Navedba TASL (P04) */
  P.tasl = {
    naslov: 'sestavite navedbo TASL',
    izrisi(el) {
      const id = uid('t');
      el.innerHTML = `<div class="poskus"><p>Vpišite podatke, ki ste jih preverili na izvorni strani. Manjkajočih podatkov ne dopolnjujte po občutku; navedba ni dovoljenje.</p>
        <div class="polja">
          <label>T – naslov dela<input type="text" id="${id}-t" value="Glasnost"></label>
          <label>A – avtor<input type="text" id="${id}-a" value="Sergio Palao"></label>
          <label>S – vir (spletni naslov)<input type="url" id="${id}-s" value="https://arasaac.org/"></label>
          <label>L – licenca z različico<input type="text" id="${id}-l" value="CC BY-NC-SA 4.0"></label>
          <label>Povezava do licence<input type="url" id="${id}-lu" value="https://creativecommons.org/licenses/by-nc-sa/4.0/"></label>
          <label>Opis sprememb<input type="text" id="${id}-sp" value="obrezano in pobarvano"></label>
        </div>
        <div id="${id}-iz"></div></div>`;
      const q = s => el.querySelector('#' + id + s).value.trim();
      const izris = () => {
        const t = q('-t'), a = q('-a'), s = q('-s'), l = q('-l'), lu = q('-lu'), sp = q('-sp');
        const manjka = [!t && 'naslov', !a && 'avtor', !s && 'povezava do vira', !l && 'licenca', l && !/\d/.test(l) && 'različica licence', !lu && 'povezava do licence'].filter(Boolean);
        const varno = u => /^https?:\/\//i.test(u) ? esc(u) : '';
        el.querySelector('#' + id + '-iz').innerHTML = `<p class="navedba">»${t ? (varno(s) ? `<a href="${varno(s)}" rel="noopener noreferrer">${esc(t)}</a>` : esc(t)) : '[naslov manjka]'}«, ${a ? esc(a) : '[avtor manjka]'}, ${l ? (varno(lu) ? `<a href="${varno(lu)}" rel="noopener noreferrer">${esc(l)}</a>` : esc(l)) : '[licenca manjka]'}${sp ? `; spremembe: ${esc(sp)}` : ''}.</p>
          ${manjka.length ? `<p class="opozorila">Manjka: ${manjka.join(', ')}. Najprej poiščite izvor ali izberite drug vir.</p>` : '<p>Navedba vsebuje vse štiri sestavine. Preverite še, ali licenca dovoljuje načrtovano dejanje (npr. predelavo, javno objavo, komercialno rabo).</p>'}`;
      };
      el.querySelectorAll('input').forEach(i => i.addEventListener('input', izris)); izris();
    }
  };

  /* 7 · Naslednji žeton in temperatura (P10–P11) */
  P.zeton = {
    naslov: 'verjetnosti nadaljevanja in temperatura',
    izrisi(el) {
      const id = uid('z');
      const osnova = [['preprogi', 0.45], ['stolu', 0.20], ['drevesu', 0.12], ['drugo', 0.23]];
      el.innerHTML = `<div class="poskus"><p>Vrednosti so izmišljene, kot v zgledu iz predavanja. Temperatura spremeni, kako izrazite so razlike med verjetnostmi, preden model izbere nadaljevanje. Uteži modela pri tem ostanejo enake.</p>
        <p class="izid-velik">Mačka sedi na <span id="${id}-n">…</span></p>
        <label for="${id}-t" style="max-width:24rem">Temperatura: <span id="${id}-tv">1,0</span><input type="range" id="${id}-t" min="0.2" max="2" step="0.1" value="1"></label>
        <div class="stolpci" id="${id}-s"></div>
        <div class="vrsta-gumbov"><button type="button" class="gumb" id="${id}-v">Vzorči nadaljevanje</button><button type="button" class="gumb drugotni" id="${id}-x">Počisti</button></div>
        <p id="${id}-h" role="status">Vzorčenja še ni bilo.</p></div>`;
      const q = s => el.querySelector('#' + id + s);
      let zgod = [];
      const verj = () => { const T = Number(q('-t').value); const w = osnova.map(([, p]) => Math.pow(p, 1 / T)); const s = w.reduce((a, b) => a + b, 0); return w.map(x => x / s); };
      const izris = () => {
        const v = verj(); q('-tv').textContent = st(q('-t').value, 1);
        q('-s').innerHTML = osnova.map(([b], i) => `<div class="stolpec"><span>${b}</span><span class="trak" aria-hidden="true"><span style="width:${(v[i] * 100).toFixed(1)}%"></span></span><b>${st(v[i] * 100, 0)} %</b></div>`).join('');
      };
      q('-t').addEventListener('input', izris);
      q('-v').addEventListener('click', () => {
        const v = verj(); let r = Math.random(), i = 0; while (i < v.length - 1 && r > v[i]) { r -= v[i]; i++; }
        const b = osnova[i][0]; q('-n').textContent = b === 'drugo' ? '(drugo nadaljevanje)' : b; zgod.push(b);
        const c = osnova.map(([x]) => `${x} ${zgod.filter(y => y === x).length}`).join(', ');
        q('-h').textContent = `Izbrano: ${b}. Po ${zgod.length} vzorčenjih: ${c}.`;
      });
      q('-x').addEventListener('click', () => { zgod = []; q('-n').textContent = '…'; q('-h').textContent = 'Vzorčenja še ni bilo.'; });
      izris();
    }
  };

  /* 8 · Digitalni zvok (P08) */
  P.zvok = {
    naslov: 'vzorčna frekvenca, bitna globina in količina podatkov',
    izrisi(el) {
      const id = uid('a');
      el.innerHTML = `<div class="poskus"><p>Izračun velja za nestisnjen zvok (PCM). Višja nastavitev ne odstrani odmeva in ne popravi nerazumljivega govora.</p>
        <div class="polja">
          <label>Vzorčna frekvenca<select id="${id}-f"><option value="8000">8 kHz</option><option value="16000">16 kHz</option><option value="22050">22,05 kHz</option><option value="44100" selected>44,1 kHz (CD)</option><option value="48000">48 kHz</option></select></label>
          <label>Bitna globina<select id="${id}-b"><option value="8">8 bitov</option><option value="16" selected>16 bitov</option><option value="24">24 bitov</option></select></label>
          <label>Kanali<select id="${id}-k"><option value="1">1 (mono)</option><option value="2" selected>2 (stereo)</option></select></label>
          <label>Trajanje (s)<input type="number" id="${id}-t" min="1" max="3600" value="60"></label>
        </div><div id="${id}-iz" role="status" aria-live="polite"></div></div>`;
      const q = s => el.querySelector('#' + id + s);
      const izris = () => {
        const f = +q('-f').value, b = +q('-b').value, k = +q('-k').value, t = Math.max(1, Math.min(3600, +q('-t').value || 60));
        const bps = f * b * k, mb = bps * t / 8 / 1e6;
        q('-iz').innerHTML = `<p class="izid-velik">${bps.toLocaleString('sl-SI')} bit/s</p>
          <ul><li>Ravni na vzorec: 2<sup>${b}</sup> = ${(2 ** b).toLocaleString('sl-SI')}</li>
          <li>Najvišja frekvenca, ki jo vzorčenje lahko ohrani: manj kot ${(f / 2).toLocaleString('sl-SI')} Hz (polovica vzorčne frekvence)</li>
          <li>Velikost ${t} s posnetka brez stiskanja: približno ${st(mb, 1)} MB</li></ul>
          <p>Računamo ${f.toLocaleString('sl-SI')} × ${b} × ${k} = ${bps.toLocaleString('sl-SI')} bitov na sekundo.</p>`;
      };
      el.querySelectorAll('select, input').forEach(i => i.addEventListener('change', izris)); izris();
    }
  };

  /* 9 · Razmiki besedila (WCAG 1.4.12) */
  P.razmiki = {
    naslov: 'preizkus razmikov besedila',
    izrisi(el) {
      const id = uid('r');
      el.innerHTML = `<div class="poskus"><p>Preizkus nastavi višino vrstice na 1,5, razmik za odstavkom na 2-kratnik, med črkami na 0,12 in med besedami na 0,16 velikosti pisave. Opazujte, ali vsebina ostane vidna in uporabna.</p>
        <div class="vrsta-gumbov"><button type="button" class="gumb" id="${id}-g" aria-pressed="false">Vključi preizkus razmikov</button>
        <label class="kljukica"><input type="checkbox" id="${id}-o"> Navodilo ima omejeno višino polja</label></div>
        <div class="vzorec razmiki-vzorec" id="${id}-v"><div id="${id}-p"><p><strong>Tvoja naloga:</strong> izberi simbol, ki pomeni utišan zvok. Nato pritisni gumb Oddaj.</p><p>Če nisi prepričan, primerjaj oba simbola zvočnika.</p></div></div>
        <p id="${id}-st" role="status"></p></div>`;
      const q = s => el.querySelector('#' + id + s);
      const izris = () => {
        const vk = q('-g').getAttribute('aria-pressed') === 'true', om = q('-o').checked;
        q('-v').classList.toggle('vkljuceno', vk); q('-p').classList.toggle('omejeno', om);
        q('-g').textContent = vk ? 'Izključi preizkus razmikov' : 'Vključi preizkus razmikov';
        const p = q('-p'); const odrezano = om && p.scrollHeight > p.clientHeight + 2;
        q('-st').textContent = odrezano ? 'Del navodila je odrezan: polje z omejeno višino ne prenese večjih razmikov. To bi bila ovira po merilu 1.4.12.' : (vk ? 'Razmiki so povečani; vsebina je v celoti vidna.' : 'Prikazan je izvirni videz.');
      };
      q('-g').addEventListener('click', () => { q('-g').setAttribute('aria-pressed', String(q('-g').getAttribute('aria-pressed') !== 'true')); izris(); });
      q('-o').addEventListener('change', izris); izris();
    }
  };

  /* 10 · Delež napačnih besed (P09, postaje) */
  function besede(t) { return t.toLowerCase().replace(/[.,;:!?»«"()–-]/g, ' ').split(/\s+/).filter(Boolean); }
  function poravnaj(r, h) {
    const d = Array.from({ length: r.length + 1 }, (_, i) => [i, ...Array(h.length).fill(0)]);
    for (let j = 1; j <= h.length; j++) d[0][j] = j;
    for (let i = 1; i <= r.length; i++) for (let j = 1; j <= h.length; j++) d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (r[i - 1] === h[j - 1] ? 0 : 1));
    const ops = []; let i = r.length, j = h.length;
    while (i > 0 || j > 0) {
      if (i > 0 && j > 0 && d[i][j] === d[i - 1][j - 1] + (r[i - 1] === h[j - 1] ? 0 : 1)) { ops.unshift(r[i - 1] === h[j - 1] ? ['=', h[j - 1]] : ['z', h[j - 1], r[i - 1]]); i--; j--; }
      else if (i > 0 && d[i][j] === d[i - 1][j] + 1) { ops.unshift(['i', r[i - 1]]); i--; }
      else { ops.unshift(['d', h[j - 1]]); j--; }
    }
    return { napake: d[r.length][h.length], n: r.length, ops };
  }
  P.wer = {
    naslov: 'primerjajte prepoznano besedilo z izvirnikom',
    izrisi(el) {
      const id = uid('w');
      el.innerHTML = `<div class="poskus"><p>Delež napačnih besed (WER) šteje zamenjane, izpuščene in dodane besede glede na izvirnik. Ločila in velike začetnice se ne štejejo.</p>
        <div class="polja"><label>Izvirnik<textarea id="${id}-r">Pesek se ni raztopil.</textarea></label><label>Prepoznano besedilo<textarea id="${id}-h">Pesek se je raztopil.</textarea></label></div>
        <div class="vrsta-gumbov"><button type="button" class="gumb" id="${id}-g">Primerjaj</button></div><div id="${id}-iz" role="status" aria-live="polite"></div></div>`;
      const q = s => el.querySelector('#' + id + s);
      const izris = () => {
        const r = besede(q('-r').value), h = besede(q('-h').value);
        if (!r.length || !h.length) { q('-iz').innerHTML = '<p class="ne">Vpišite obe besedili.</p>'; return; }
        const w = poravnaj(r, h), p = Math.round(100 * w.napake / w.n);
        q('-iz').innerHTML = `<p class="izid-velik">WER ${p} %</p><p>Napak: ${w.napake} od ${w.n} besed izvirnika.</p>
          <p class="wer-razlika">${w.ops.map(o => o[0] === '=' ? esc(o[1]) : o[0] === 'z' ? `<span class="z" title="zamenjava za ${esc(o[2])}">${esc(o[1])}<span class="sr-only"> (zamenjava za ${esc(o[2])})</span></span>` : o[0] === 'i' ? `<span class="i">${esc(o[1])}<span class="sr-only"> (izpuščeno)</span></span>` : `<span class="d">${esc(o[1])}<span class="sr-only"> (dodano)</span></span>`).join(' ')}</p>
          <p>Ena zamenjana beseda lahko obrne pomen opažanja, zato poleg deleža vedno preverimo, ali je pomen ohranjen.</p>`;
      };
      q('-g').addEventListener('click', izris); izris();
    }
  };

  /* 11 · Dogodek, stanje, pravilo, odziv (P07) */
  const IKONE = {
    glasnost: '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M8 19h8l10-8v26l-10-8H8z"/><path d="M32 18a8 8 0 0 1 0 12M36 13a14 14 0 0 1 0 22"/></svg>',
    zvocnik: '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M8 19h8l10-8v26l-10-8H8z"/></svg>',
    utisano: '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M8 19h8l10-8v26l-10-8H8z"/><path d="m32 18 10 12M42 18 32 30"/></svg>'
  };
  P.enaloga = {
    naslov: 'isti pritisk, drugačen odziv',
    izrisi(el) {
      const id = uid('e');
      el.innerHTML = `<div class="poskus"><p><strong>Naloga:</strong> izberi simbol, ki pomeni izklopljen zvok, nato pritisni Preveri. Preizkusite štiri poti: Preveri brez izbire, dvakrat napačno, dvojni pritisk med obdelavo in pravilno izbiro. Opazujte stanje in dnevnik.</p>
        <div class="simboli" role="group" aria-label="Simboli">${[['glasnost', 'glasnost'], ['zvocnik', 'zvočnik'], ['utisano', 'prečrtan zvočnik']].map(([k, n]) => `<button type="button" class="simbol" aria-pressed="false" data-s="${k}">${IKONE[k]}<span>${n}</span></button>`).join('')}</div>
        <div class="vrsta-gumbov"><button type="button" class="gumb" id="${id}-p">Preveri</button><button type="button" class="gumb drugotni" id="${id}-x">Začni znova</button></div>
        <div class="okvir primer" style="margin:0"><p id="${id}-o" role="status">Izberi simbol.</p></div>
        <p><strong>Stanje:</strong> <span id="${id}-s"></span></p>
        <ul class="dnevnik" id="${id}-d" aria-label="Dnevnik dogodkov in pravil"></ul></div>`;
      const q = s => el.querySelector('#' + id + s);
      let st0 = { izbira: null, poskusi: 0, namig: 0, obdelava: false, resena: false };
      let s = { ...st0 };
      const imena = { glasnost: 'glasnost', zvocnik: 'zvočnik', utisano: 'prečrtan zvočnik' };
      const stanje = () => { q('-s').textContent = `izbira: ${s.izbira ? imena[s.izbira] : 'ni'}; veljavni poskusi: ${s.poskusi}; stopnja namiga: ${s.namig}; obdelava: ${s.obdelava ? 'poteka' : 'ne'}; rešeno: ${s.resena ? 'da' : 'ne'}`; };
      const log = (dogodek, pravilo) => { const li = document.createElement('li'); li.innerHTML = `<strong>${esc(dogodek)}</strong> → ${esc(pravilo)}`; q('-d').prepend(li); };
      el.querySelectorAll('.simbol').forEach(b => b.addEventListener('click', () => {
        if (s.resena) return;
        el.querySelectorAll('.simbol').forEach(x => x.setAttribute('aria-pressed', 'false')); b.setAttribute('aria-pressed', 'true');
        s.izbira = b.dataset.s; log('Sprememba izbire', `stanje: izbira = ${imena[s.izbira]}; poskus se ne šteje`); stanje();
      }));
      q('-p').addEventListener('click', () => {
        if (s.obdelava) { log('Pritisk Preveri med obdelavo', 'podvojena oddaja; ne štejemo poskusa in ne preskočimo odziva'); return; }
        if (s.resena) { log('Pritisk Preveri po rešitvi', 'naloga je rešena; odziv ostane'); return; }
        if (!s.izbira) { q('-o').textContent = 'Najprej izberi simbol.'; log('Pritisk Preveri brez izbire', 'prazna oddaja; število poskusov ostane ' + s.poskusi); stanje(); return; }
        s.obdelava = true; q('-o').textContent = 'Obdelujem odgovor …'; stanje(); log('Pritisk Preveri', 'sprejem vnosa potrjen; obdelava');
        setTimeout(() => {
          s.obdelava = false; s.poskusi++;
          if (s.izbira === 'utisano') { s.resena = true; q('-o').textContent = 'Pravilno. Zvok je izklopljen, ko je zvočnik prečrtan. Za dokaz razumevanja bi zdaj sledil nov primer, npr. ikona v opravilni vrstici računalnika.'; log('Veljavna oddaja: pravilno', 'potrditev z razlogom; ponudi nov primer'); }
          else if (s.namig === 0) { s.namig = 1; q('-o').textContent = `To je ${imena[s.izbira]}. Izklopljen zvok označuje prečrtan zvočnik. Poišči ga.`; log('Veljavna oddaja: napačno (1)', 'pravilnost in razlog; usmeri pozornost na prečrtanje'); }
          else { s.namig = 2; q('-o').textContent = 'Primerjaj: pri zvočniku brez črt zvok deluje, pri prečrtanem zvočniku je izklopljen. Izberi znova.'; log(`Veljavna oddaja: napačno (${s.poskusi})`, 'višja stopnja namiga: primerjava dveh simbolov'); }
          stanje();
        }, 600);
      });
      q('-x').addEventListener('click', () => { s = { ...st0 }; el.querySelectorAll('.simbol').forEach(x => x.setAttribute('aria-pressed', 'false')); q('-o').textContent = 'Izberi simbol.'; q('-d').innerHTML = ''; stanje(); });
      stanje();
    }
  };

  /* 12 · Umetni nevron: utežena vsota (P10–P11, 3. poglavje) */
  P.nevron = {
    naslov: 'kako ena utež spremeni vsoto',
    izrisi(el) {
      const id = uid('n');
      el.innerHTML = `<div class="poskus">
        <p>Prvi vhod ima vrednost 1 in utež 0,8. Spreminjajte le drugi vhod ali njegovo utež. Pred spremembo napovejte, ali bo vsota manjša, enaka ali večja.</p>
        <div class="polja">
          <label>Vrednost drugega vhoda<select id="${id}-x"><option value="1" selected>1</option><option value="0">0</option></select></label>
          <label>Utež drugega vhoda<select id="${id}-w"><option value="-0.3" selected>−0,3</option><option value="0">0</option><option value="0.3">0,3</option></select></label>
        </div>
        <div class="nevron-shema" aria-hidden="true">
          <span class="nv">x₁ = 1</span><span class="nu">× 0,8</span>
          <span class="nv" id="${id}-xv">x₂ = 1</span><span class="nu" id="${id}-wv">× (−0,3)</span>
          <span class="ns">Σ</span>
        </div>
        <p class="izid" id="${id}-iz" role="status" aria-live="polite"></p>
        <p class="opomba">To je utežena vsota pred morebitnim odmikom in aktivacijsko funkcijo. Vrednost ni verjetnost. Ročno spreminjanje ponazori učinek uteži; učenje bi uteži prilagajalo glede na napake napovedi.</p></div>`;
      const q = s => el.querySelector('#' + id + s);
      const f = n => Number(n).toLocaleString('sl-SI', { maximumFractionDigits: 2 }).replace('-', '−');
      const izr = () => {
        const x = Number(q('-x').value), w = Number(q('-w').value), v = 0.8 + x * w;
        q('-xv').textContent = 'x₂ = ' + x; q('-wv').textContent = '× ' + (w < 0 ? '(' + f(w) + ')' : f(w));
        const op = x === 0 ? 'Drugi vhod je 0, zato njegov prispevek ostane 0 ne glede na utež.' : w < 0 ? 'Negativna utež vsoto zmanjša za 0,3.' : w > 0 ? 'Pozitivna utež vsoto poveča za 0,3.' : 'Utež 0 ne spremeni vsote.';
        q('-iz').innerHTML = `<strong>1 × 0,8 + ${x} × ${w < 0 ? '(' + f(w) + ')' : f(w)} = ${f(v)}</strong>. ${op}`;
      };
      q('-x').addEventListener('change', izr); q('-w').addEventListener('change', izr); izr();
    }
  };

  /* 13 · Ali osnutek ohrani dogovor? (P10–P11, 8. poglavje) */
  P.dogovor = {
    naslov: 'preverite vse štiri kombinacije',
    izrisi(el) {
      const id = uid('d');
      el.innerHTML = `<div class="poskus">
        <p>Izvirni dogovor: »Ob dnevih, ko ne dežuje, imamo šport na igrišču, ob dežju pa v telovadnici. Ne glede na vreme smemo iz učilnice oditi šele, ko učiteljica da znak.« Izberite okoliščine in najprej sami napovejte prostor in dovoljenje za odhod.</p>
        <div class="polja">
          <label>Vreme<select id="${id}-v"><option value="oblacno" selected>oblačno, ne dežuje</option><option value="soncno">sončno</option><option value="dez">dežuje</option></select></label>
          <label>Učiteljičin znak<select id="${id}-z"><option value="ne" selected>še ni dala znaka</option><option value="da">dala je znak</option></select></label>
        </div>
        <div class="tabela-ovoj"><table class="primerjava-dogovor">
          <caption>Kaj iz posamezne različice sledi za izbrane okoliščine</caption>
          <thead><tr><th scope="col">Različica</th><th scope="col">Prostor za šport</th><th scope="col">Smemo oditi?</th></tr></thead>
          <tbody id="${id}-t"></tbody></table></div>
        <p class="izid" id="${id}-iz" role="status" aria-live="polite"></p></div>`;
      const q = s => el.querySelector('#' + id + s);
      const izr = () => {
        const v = q('-v').value, znak = q('-z').value === 'da';
        const izv = { p: v === 'dez' ? 'telovadnica' : 'igrišče', o: znak ? 'da' : 'ne, počakamo na znak' };
        const osn = { p: v === 'dez' ? 'telovadnica' : v === 'soncno' ? 'igrišče' : 'navodila ni', o: 'nejasno: »pojdi« zveni kot takojšen odhod' };
        const pop = { p: v === 'dez' ? 'telovadnica' : 'igrišče', o: znak ? 'da' : 'ne, počakamo na znak' };
        const vr = (ime, r, ref) => `<tr><th scope="row">${ime}</th><td class="${r.p === ref.p ? 'ok' : 'ne'}">${r.p}</td><td class="${r.o === ref.o ? 'ok' : 'ne'}">${r.o}</td></tr>`;
        q('-t').innerHTML = vr('Izvirni dogovor', izv, izv) + vr('Osnutek z napako', osn, izv) + vr('Popravljena različica', pop, izv);
        const raz = [osn.p !== izv.p ? 'prostor' : '', osn.o !== izv.o ? 'odhod' : ''].filter(Boolean);
        q('-iz').textContent = raz.length ? `Osnutek se od izvirnika razlikuje pri: ${raz.join(' in ')}. Popravljena različica se ujema v obeh odločitvah.` : 'Vse tri različice se ujemajo.';
      };
      q('-v').addEventListener('change', izr); q('-z').addEventListener('change', izr); izr();
    }
  };

  window.POSKUSI = P;
})();
