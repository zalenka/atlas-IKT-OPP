/* Slikovne ponazoritve pojmov (SVG). Ključ je id pojma.
   Vsaka slika ima opis (besedilna alternativa), napis (pojasnilo pod sliko) in vsebino SVG.
   Barve so podane z razredi (glej atlas.css, razdelek »Slikovne ponazoritve«), zato delujejo tudi v temni in visokokontrastni temi. */
(function () {
  const S = {};
  const D = '<defs><marker id="pusc" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="pusc-glava" d="M0 0L10 5L0 10z"/></marker></defs>';
  const b = (x, y, w, h, c = 'ploskev', r = 10) => `<rect class="${c}" x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}"/>`;
  const t = (x, y, s, c = '', a = 'middle') => `<text x="${x}" y="${y}" text-anchor="${a}"${c ? ` class="${c}"` : ''}>${s}</text>`;
  const p = (d, c = 'puscica') => `<path class="${c}" d="${d}"/>`;
  const krog = (x, y, r, c = 'ploskev') => `<circle class="${c}" cx="${x}" cy="${y}" r="${r}"/>`;

  /* ---------- P01 ---------- */
  const ipo = {
    vb: '0 0 480 250',
    opis: 'Model vhod, obdelava, izhod: pritisk stikala je vhod, program pri obdelavi izbere simbol, glas izgovori besedo kot izhod. Pod obdelavo je shranjevanje, iz katerega program podatke tudi bere.',
    napis: 'Pot od dejanja do odziva. Shranjevanje ohrani podatek za pozneje; začasno stanje programa med obdelavo ni isto kot shranjena datoteka.',
    svg: D + b(16, 50, 128, 78) + t(80, 80, 'Vhod', 't-v') + t(80, 104, 'pritisk stikala', 't-m') +
      b(176, 50, 128, 78, 'ploskev') + t(240, 80, 'Obdelava', 't-v') + t(240, 104, 'program izbere', 't-m') + t(240, 119, 'simbol »voda«', 't-m') +
      b(336, 50, 128, 78) + t(400, 80, 'Izhod', 't-v') + t(400, 104, 'glas izgovori', 't-m') + t(400, 119, 'besedo', 't-m') +
      p('M146 89H172') + p('M306 89H332') +
      b(176, 172, 128, 58, 'siva') + t(240, 198, 'Shranjevanje', 't-b') + t(240, 218, 'zapis v dnevnik', 't-m') +
      p('M226 132V168') + p('M254 168V132') + t(240, 30, 'eno dejanje, štirje koraki', 't-m')
  };
  S.vhod = S.obdelava = S.izhod = S.shranjevanje = ipo;

  S['funkcija-dostop-dosezek'] = {
    vb: '0 0 480 240',
    opis: 'Tri plasti presoje pri pretvorbi besedila v govor. Funkcija: program pretvori besedilo v govor. Dostop: učenec najde gumb, ustavi in ponovi branje. Učni dosežek: učenec pokaže, kaj je navodilo zahtevalo.',
    napis: 'Vsaka plast zahteva svoj dokaz. Delujoča funkcija še ne dokazuje dostopa, dostop še ne dokazuje učnega dosežka.',
    svg: b(16, 16, 448, 62, 'ploskev') + `<rect class="b2" x="16" y="16" width="10" height="62" rx="4"/>` + t(40, 42, 'Funkcija', 't-b', 'start') + t(40, 64, 'Program pretvori zapisano besedilo v govor.', '', 'start') +
      b(16, 89, 448, 62, 'ploskev') + `<rect class="b3" x="16" y="89" width="10" height="62" rx="4"/>` + t(40, 115, 'Dostop', 't-b', 'start') + t(40, 137, 'Učenec najde gumb, ustavi in ponovi branje.', '', 'start') +
      b(16, 162, 448, 62, 'ploskev') + `<rect class="poud" x="16" y="162" width="10" height="62" rx="4"/>` + t(40, 188, 'Učni dosežek', 't-b', 'start') + t(40, 210, 'Učenec pokaže, kaj je navodilo zahtevalo.', '', 'start')
  };

  /* ---------- P02 ---------- */
  S['podatek-informacija'] = {
    vb: '0 0 480 200',
    opis: 'Podatek »B« iz dnevnika postane informacija šele, ko poznamo vprašanje in pomen možnosti B: učenec je izbral simbol za utišan zvok.',
    napis: 'Isti zapis brez konteksta ne pove, kaj učenec razume.',
    svg: D + b(16, 60, 120, 80) + t(76, 92, 'Podatek', 't-m') + t(76, 122, 'B', 't-v') +
      b(176, 50, 128, 100, 'siva') + t(240, 80, '+ kontekst', 't-b') + t(240, 104, 'vprašanje,', 't-m') + t(240, 120, 'pomen možnosti,', 't-m') + t(240, 136, 'pravila beleženja', 't-m') +
      b(344, 60, 120, 80) + t(404, 92, 'Informacija', 't-m') + t(404, 114, 'izbran simbol', 't-b') + t(404, 130, '»utišano«', 't-b') +
      p('M138 100H172') + p('M306 100H340')
  };

  S['bit-bajt'] = {
    vb: '0 0 480 200',
    opis: 'Bajt iz osmih bitov 0 1 0 0 0 0 0 1 z utežmi 128, 64, 32, 16, 8, 4, 2 in 1. Prižgana sta bita z utežjo 64 in 1, kar da 65; v kodiranju ASCII je to črka A.',
    napis: 'Osem bitov je en bajt. Vrednost dobimo s seštevkom uteži prižganih bitov.',
    svg: [128, 64, 32, 16, 8, 4, 2, 1].map((u, i) => { const x = 24 + i * 56, v = (i === 1 || i === 7) ? 1 : 0; return t(x + 24, 40, u, 't-m') + `<rect class="${v ? 'b0' : 'ploskev'}" x="${x}" y="50" width="48" height="48" rx="8"/>` + t(x + 24, 81, v, v ? 't-bel' : 't-v'); }).join('') +
      t(240, 140, '64 + 1 = 65', 't-v') + t(240, 170, 'v kodiranju ASCII: črka A', 't-m')
  };

  S['rastrsko-vektorsko'] = {
    vb: '0 0 480 230',
    opis: 'Levo je povečan rastrski lok iz kvadratnih slikovnih točk s stopničastim robom. Desno je enak lok kot vektorska krivulja z dvema sidrnima točkama, ki ostane gladka pri vsaki povečavi.',
    napis: 'Pri povečavi rastrske slike vidimo slikovne točke, vektorska oblika se izriše znova.',
    svg: (() => { let s = ''; const cel = [[0,7],[1,6],[1,5],[2,4],[3,3],[4,2],[5,1],[6,1],[7,0]]; for (let x = 0; x < 9; x++) for (let y = 0; y < 9; y++) s += `<rect class="tanka" x="${30 + x * 20}" y="${30 + y * 20}" width="20" height="20"/>`; cel.forEach(([x, y]) => { s += `<rect class="b2" x="${30 + x * 20}" y="${30 + (y + 1) * 20}" width="20" height="20"/>`; }); return s; })() +
      t(120, 222, 'rastrsko: slikovne točke', 't-m') +
      `<path class="o1" d="M290 200Q300 60 440 50" stroke-width="5"/>` + krog(290, 200, 6, 'poud') + krog(440, 50, 6, 'poud') + `<path class="crtkana" d="M290 200L300 60L440 50"/>` + krog(300, 60, 4, 'siva') +
      t(370, 222, 'vektorsko: točke in krivulja', 't-m')
  };

  S['namera-dogodek-odziv'] = {
    vb: '0 0 480 200',
    opis: 'Tri ločene stvari: namera (učenec želi izbrati simbol voda), zaznani dogodek (pritisk ob 0 ms in spust ob 180 ms) in programski odziv (program pritisk sprejme, prezre ali ponovi).',
    napis: 'Dogodek še ni namera, odziv je odvisen od pravil programa.',
    svg: D + b(10, 50, 140, 100) + t(80, 80, 'Namera', 't-v') + t(80, 104, 'izbrati simbol', 't-m') + t(80, 120, '»voda«', 't-m') +
      b(170, 50, 140, 100) + t(240, 80, 'Zaznani dogodek', 't-b') + t(240, 104, 'pritisk 0 ms', 't-m') + t(240, 120, 'spust 180 ms', 't-m') +
      b(330, 50, 140, 100) + t(400, 80, 'Odziv', 't-v') + t(400, 104, 'sprejme, prezre', 't-m') + t(400, 120, 'ali ponovi', 't-m') +
      p('M152 100H166') + p('M312 100H326')
  };

  S['detektiv-poti'] = {
    vb: '0 0 480 210',
    opis: 'Pot podatka pri nareku: govor, mikrofon kot vhod, prepoznavanje govora kot obdelava, po potrebi omrežje, besedilo na zaslonu kot izhod. Prepoznavanje govora je obkroženo kot postaja, ki jo preverimo najprej.',
    napis: 'Narišemo pot podatka, označimo eno postajo in jo preverimo z nadzorovanim preizkusom, pri katerem spremenimo le eno stvar.',
    svg: D + [['govor', ''], ['mikrofon', 'vhod'], ['prepoznava', 'govora'], ['omrežje', 'po potrebi'], ['besedilo', 'izhod']].map(([a, c], i) => { const x = 6 + i * 94; return b(x, 70, 86, 60) + t(x + 43, 98, a, i === 2 ? 't-b' : '') + t(x + 43, 118, c, 't-m') + (i < 4 ? p(`M${x + 88} 100H${x + 92}`) : ''); }).join('') +
      `<ellipse class="poud-c" cx="237" cy="100" rx="58" ry="46"/>` + t(240, 172, 'prva domneva: preverimo to postajo', 't-r') + t(240, 40, 'opažanje: na zaslonu so besede, ki jih ni izgovorila', 't-m')
  };

  S['zmogljivost-zakasnitev'] = {
    vb: '0 0 480 210',
    opis: 'Dve cevi kot prispodoba. Širša cev prenese več podatkov na sekundo, kar je večja zmogljivost. Daljša cev pomeni, da prvi podatek potrebuje več časa do cilja, kar je večja zakasnitev.',
    napis: 'Zmogljivost pove, koliko podatkov na sekundo prenesemo; zakasnitev, koliko časa potrebuje posamezen podatek. To sta različni lastnosti.',
    svg: b(20, 34, 150, 66, 'siva', 8) + [0, 1, 2].map(r => [0, 1, 2, 3].map(k => krog(48 + k * 30, 50 + r * 17, 5, 'b2')).join('')).join('') + t(95, 126, 'široka: veliko hkrati', 't-b') + t(95, 146, 'zmogljivost (Mbit/s)', 't-m') +
      b(200, 56, 260, 22, 'siva', 6) + krog(216, 67, 5, 'b7') + `<path class="crtkana" d="M228 67H448"/>` + t(330, 126, 'dolga: pot traja dlje', 't-b') + t(330, 146, 'zakasnitev (ms)', 't-m') +
      t(240, 190, 'prispodoba: koliko hkrati in kako hitro do cilja', 't-m')
  };

  /* ---------- P03 ---------- */
  S.tpack = {
    vb: '0 0 480 300',
    opis: 'Model TPACK: trije prekrivajoči se krogi tehnološkega (TK), pedagoškega (PK) in vsebinskega znanja (CK). Presečišča so TPK, TCK in PCK, v sredini je TPACK. Vse obdaja črtkani krog konteksta.',
    napis: 'Skupno presečišče je premišljena povezava vseh treh pri določeni nalogi, umeščena v kontekst.',
    svg: `<ellipse class="crtkana" cx="240" cy="160" rx="225" ry="135"/>` + t(240, 290, 'kontekst', 't-m') +
      `<circle class="o1" cx="240" cy="110" r="78" fill-opacity="0"/><circle class="o3" cx="190" cy="190" r="78"/><circle class="o7" cx="290" cy="190" r="78"/>` +
      t(240, 72, 'TK', 't-v') + t(150, 222, 'PK', 't-v') + t(330, 222, 'CK', 't-v') +
      t(200, 152, 'TPK', 't-m') + t(280, 152, 'TCK', 't-m') + t(240, 224, 'PCK', 't-m') + `<text x="240" y="172" text-anchor="middle" class="t-b" font-size="12">TPACK</text>`
  };

  S['nacrtovalna-karta'] = {
    vb: '0 0 480 260',
    opis: 'Načrtovalna karta: v sredini os učni cilj, učenčevo dejanje in dokaz. Nad njo sta tehnologija z vlogo ter opora in dostop, pod njo povezava z okviroma DigComp in TPACK ter kontekst.',
    napis: 'Sedem sestavin načrta. Os cilj, dejanje, dokaz mora ostati skladna, ostale sestavine jo podpirajo.',
    svg: D + b(12, 104, 130, 56, 'b0') + t(77, 137, 'Učni cilj', 't-bel') + b(175, 104, 130, 56, 'b0') + t(240, 129, 'Učenčevo', 't-bel') + t(240, 147, 'dejanje', 't-bel') + b(338, 104, 130, 56, 'b0') + t(403, 137, 'Dokaz', 't-bel') +
      p('M144 132H171') + p('M307 132H334') +
      b(60, 20, 160, 50) + t(140, 50, 'Tehnologija in vloga', 't-m') + b(260, 20, 160, 50) + t(340, 50, 'Opora in dostop', 't-m') +
      b(60, 194, 160, 50) + t(140, 224, 'DigComp in TPACK', 't-m') + b(260, 194, 160, 50) + t(340, 224, 'Kontekst', 't-m') +
      `<path class="tanka" d="M140 72V102M340 72V102M140 192V162M340 192V162"/>`
  };

  S.digcomp = {
    vb: '0 0 480 250',
    opis: 'Pet področij DigComp 3.0: iskanje, vrednotenje in upravljanje informacij; komuniciranje in sodelovanje; ustvarjanje vsebin; varnost, dobrobit in odgovorna raba; prepoznavanje in reševanje problemov.',
    napis: 'Področja opisujejo, kaj uporabnik počne z digitalno tehnologijo. Isto orodje lahko podpira različna področja.',
    svg: [['1', 'iskanje, vrednotenje', 'in upravljanje', 'informacij', 'b1'], ['2', 'komuniciranje', 'in sodelovanje', '', 'b2'], ['3', 'ustvarjanje', 'vsebin', '', 'b3'], ['4', 'varnost, dobrobit', 'in odgovorna', 'raba', 'b4'], ['5', 'prepoznavanje', 'in reševanje', 'problemov', 'b7']].map(([n, a, c, d, k], i) => { const x = i < 3 ? 16 + i * 152 : 92 + (i - 3) * 152, y = i < 3 ? 14 : 128; return b(x, y, 140, 104) + `<circle class="${k}" cx="${x + 24}" cy="${y + 24}" r="14"/>` + t(x + 24, y + 29, n, k === 'b3' ? 't-crn' : 't-bel') + t(x + 70, y + 58, a, 't-m') + t(x + 70, y + 76, c, 't-m') + t(x + 70, y + 94, d, 't-m'); }).join('')
  };

  S['umikanje-pomoci'] = {
    vb: '0 0 480 240',
    opis: 'Stolpci vsebinske pomoči se po korakih nižajo: modeliranje, namig, kratka usmeritev, samostojno. Spodaj ves čas ostane enak pas: dostop s stikalom.',
    napis: 'Vsebinska pomoč se prilagaja opažanjem in se lahko tudi znova poveča; pripomoček za dostop ostane.',
    svg: [['modeliranje', 120], ['namig', 86], ['usmeritev', 52], ['samostojno', 14]].map(([a, h], i) => { const x = 40 + i * 104; return `<rect class="b2" x="${x}" y="${170 - h}" width="76" height="${h}" rx="6"/>` + t(x + 38, 228, a, 't-m'); }).join('') +
      `<rect class="b3" x="30" y="174" width="420" height="30" rx="6"/>` + t(240, 194, 'dostop s stikalom ostane', 't-b') + t(240, 30, 'vsebinska pomoč', 't-m')
  };

  /* ---------- P04 ---------- */
  S['stiri-poti'] = {
    vb: '0 0 480 270',
    opis: 'Odločitveno drevo: najprej opišemo, kaj bomo z delom naredili (prikaz, kopija, predelava, objava). Nato izberemo eno od štirih poti: delo ni varovano, dovoljenje imetnika, zakonska izjema pod pogoji ali licenca pod pogoji.',
    napis: 'Iščemo podlago za tisto, kar dejansko potrebujemo. Izjeme in licence veljajo le ob svojih pogojih.',
    svg: D + b(110, 14, 260, 60, 'b0') + t(240, 40, 'Kaj bom z delom naredil?', 't-bel') + t(240, 60, 'prikaz · kopija · predelava · objava', 't-bel') +
      [['delo ni', 'varovano'], ['dovoljenje', 'imetnika'], ['zakonska', 'izjema'], ['licenca', 'npr. CC']].map(([a, c], i) => { const x = 12 + i * 118; return p(`M240 76L${x + 52} 138`) + b(x, 142, 104, 70) + t(x + 52, 172, a, 't-b') + t(x + 52, 192, c, 't-m'); }).join('') +
      t(299, 236, 'pod pogoji', 't-r') + t(417, 236, 'pod pogoji', 't-r')
  };

  S['licence-cc'] = {
    vb: '0 0 480 270',
    opis: 'Preglednica šestih licenc Creative Commons. Vse zahtevajo priznanje avtorstva. Komercialna raba je dovoljena pri CC BY, CC BY-SA in CC BY-ND. Deljenje predelav je dovoljeno pri vseh razen pri licencah z ND; pri SA pod isto licenco.',
    napis: 'Vse licence zahtevajo BY. NC prepove komercialno rabo, ND deljenje predelav, SA zahteva isto licenco za predelavo.',
    svg: t(100, 30, 'licenca', 't-m') + t(258, 30, 'komercialna raba', 't-m') + t(390, 30, 'deljenje predelav', 't-m') +
      [['CC BY', '✓', '✓'], ['CC BY-SA', '✓', '✓ isto licenco'], ['CC BY-NC', '×', '✓'], ['CC BY-NC-SA', '×', '✓ isto licenco'], ['CC BY-ND', '✓', '×'], ['CC BY-NC-ND', '×', '×']].map(([l, k, d], i) => { const y = 44 + i * 36; return b(20, y, 440, 30, i % 2 ? 'ploskev' : 'siva', 6) + t(100, y + 20, l, 't-b') + t(258, y + 20, k, k === '×' ? 't-r' : 't-b') + t(390, y + 20, d, d === '×' ? 't-r' : 't-b'); }).join('')
  };

  S.tasl = {
    vb: '0 0 480 250',
    opis: 'Vzorec navedbe TASL za izmišljeno sliko: naslov, avtor, vir s povezavo do izvirnika, licenca s povezavo in opis sprememb.',
    napis: 'Izmišljen zgled. Navedba je sledljiva, ne nadomesti pa pravne podlage za uporabo.',
    svg: [['T', 'naslov', '»Kroženje vode«'], ['A', 'avtor', 'M. Novak'], ['S', 'vir', 'povezava do izvirnika'], ['L', 'licenca', 'CC BY 4.0 s povezavo'], ['+', 'spremembe', 'izrezano, dodane oznake']].map(([k, a, c], i) => { const y = 16 + i * 46; return `<rect class="${i < 4 ? 'b0' : 'b2'}" x="20" y="${y}" width="38" height="38" rx="8"/>` + t(39, y + 25, k, 't-bel') + t(74, y + 24, a, 't-m', 'start') + t(170, y + 24, c, 't-b', 'start'); }).join('')
  };

  S['trajanje-varstva'] = {
    vb: '0 0 480 190',
    opis: 'Časovnica: avtorjevo življenje, nato 70 let po smrti avtorska pravica še traja, potem je delo v javni domeni.',
    napis: 'Splošni rok po ZASP. Pri konkretnem delu preverimo posebna pravila, nove prispevke v izdaji in pogoje zbirke, iz katere jemljemo datoteko.',
    svg: `<rect class="b2" x="20" y="70" width="170" height="40" rx="6"/>` + t(105, 95, 'avtorjevo življenje', 't-bel') +
      `<rect class="b3" x="190" y="70" width="190" height="40" rx="6"/>` + t(285, 95, '70 let po smrti', 't-b') +
      `<rect class="siva" x="380" y="70" width="80" height="40" rx="6"/>` + t(420, 87, 'javna', 't-m') + t(420, 103, 'domena', 't-m') +
      `<path class="crta" d="M190 56V124"/>` + t(190, 46, 'smrt', 't-m') + t(285, 150, 'avtorska pravica še traja', 't-m')
  };

  /* ---------- P05 ---------- */
  S.ctml = S['izbiranje-organizacija-integracija'] = {
    vb: '0 0 480 270',
    opis: 'Kognitivna teorija večpredstavnostnega učenja. Besede in slike vstopijo prek ušes in oči v senzorni spomin. V delovnem spominu jih izberemo in organiziramo v besedni in slikovni model, ki ju integriramo s predznanjem iz dolgoročnega spomina. Zapisane besede vstopijo prek oči.',
    napis: 'Dve povezani poti, omejena zmogljivost delovnega spomina in dejavna obdelava. Zapis ni tretji kanal: beremo z očmi.',
    svg: D + t(52, 24, 'predstavitev', 't-m') + t(178, 24, 'senzorni spomin', 't-m') + t(318, 24, 'delovni spomin', 't-m') + t(440, 24, 'dolgoročni', 't-m') +
      b(12, 52, 80, 44) + t(52, 79, 'govor', 't-b') + b(12, 168, 80, 44) + t(52, 195, 'slika', 't-b') + b(12, 112, 80, 40, 'siva') + t(52, 137, 'zapis', 't-m') +
      b(138, 52, 80, 44) + t(178, 79, 'ušesa') + b(138, 168, 80, 44) + t(178, 195, 'oči') +
      b(256, 40, 128, 190, 'siva', 14) + b(270, 56, 100, 40) + t(320, 81, 'besedni', 't-m') + b(270, 172, 100, 40) + t(320, 197, 'slikovni', 't-m') + t(320, 140, 'integracija', 't-b') +
      b(410, 96, 62, 80) + t(441, 132, 'pred-', 't-m') + t(441, 148, 'znanje', 't-m') +
      p('M94 74H134') + p('M94 190H134') + `<path class="crtkana" d="M94 132L134 180"/>` + p('M220 74H266') + p('M220 190H266') + p('M320 98V124') + p('M320 170V150') + `<path class="puscica" d="M408 136H382" />` + t(244, 64, 'izbiranje', 't-m') + t(320, 252, 'organizacija in integracija', 't-m')
  };

  S['prostorska-bliznja'] = {
    vb: '0 0 480 250',
    opis: 'Levo je rastlina s številkami 1, 2 in 3 ter ločeno legendo spodaj. Desno ista rastlina, pri kateri so imena list, steblo in korenine napisana ob ustreznem delu.',
    napis: 'Vsebina je enaka, iskanja je manj. Bližina ne sme prekriti kontrolnikov.',
    svg: (() => { const rast = x => `<path class="o3" d="M${x} 180V80"/><path class="b4" d="M${x} 110q-36 -20 -40 -50q34 6 40 50z"/><path class="b4" d="M${x} 96q30 -24 44 -48q-34 4 -44 48z"/><path class="crta" d="M${x} 180l-20 30M${x} 180l18 32M${x} 180v34"/>`; return rast(110) + t(64, 64, '1', 't-r') + t(130, 150, '2', 't-r') + t(150, 214, '3', 't-r') + b(30, 226, 170, 18, 'siva', 4) + t(115, 240, '1 list · 2 steblo · 3 korenine', 't-m') +
      rast(350) + t(282, 62, 'list', 't-b') + t(380, 150, 'steblo', 't-b', 'start') + t(390, 214, 'korenine', 't-b', 'start') + `<path class="tanka" d="M240 10V245"/>`; })()
  };

  S.redundanca = {
    vb: '0 0 480 230',
    opis: 'Levo: zahtevna shema, govor in dolg enak zapis hkrati, zato mora učenec usklajevati branje, poslušanje in ogled. Desno: shema s kratkimi ključnimi oznakami in govorom, podnapisi so ohranjeni.',
    napis: 'Problem ni vsaka ponovljena beseda, temveč razmerje med zahtevami predstavitve, tempom in potrebami učenca. Podnapise za dostop ohranimo.',
    svg: b(16, 20, 210, 150) + krog(70, 70, 26, 'b3') + `<path class="crta" d="M96 70H160"/>` + krog(180, 70, 18, 'b2') +
      [0, 1, 2, 3, 4].map(i => `<rect class="siva" x="30" y="${110 + i * 11}" width="${180 - (i === 4 ? 70 : 0)}" height="6" rx="3"/>`).join('') + t(121, 200, 'shema + govor + dolg enak zapis', 't-m') +
      b(254, 20, 210, 150) + krog(308, 70, 26, 'b3') + `<path class="crta" d="M334 70H398"/>` + krog(418, 70, 18, 'b2') + t(308, 118, 'izhlapevanje', 't-m') + t(418, 104, 'oblak', 't-m') + `<rect class="b0" x="280" y="140" width="160" height="20" rx="4"/>` + t(360, 155, 'podnapis', 't-bel') + t(359, 200, 'shema + govor + ključne oznake', 't-m')
  };

  S['odvecna-bistvena-generativna'] = S['kognitivna-obremenitev'] = {
    vb: '0 0 480 250',
    opis: 'Dve posodi z enako zmogljivostjo delovnega spomina. Levo odvečna obdelava zasede velik del in za generativno obdelavo ostane malo prostora. Desno je odvečna obdelava zmanjšana, bistvena je enaka, za generativno pa ostane več prostora.',
    napis: 'Zmanjšamo odvečno, obvladujemo bistveno in spodbujamo generativno obdelavo. Zmogljivost je omejena.',
    svg: [[30, 90, 70, 20, 'preveč iskanja'], [190, 20, 70, 90, 'več osmišljanja']].map(([x, o, bi, g, n]) => `<rect class="crta" x="${x}" y="30" width="130" height="180" rx="8"/><rect class="siva" x="${x + 4}" y="${206 - o}" width="122" height="${o}" rx="4"/><rect class="b2" x="${x + 4}" y="${206 - o - bi}" width="122" height="${bi}" rx="4"/><rect class="b4" x="${x + 4}" y="${206 - o - bi - g}" width="122" height="${g}" rx="4"/>` + t(x + 65, 236, n, 't-m')).join('') +
      `<rect class="b4" x="352" y="66" width="16" height="16" rx="3"/>` + t(376, 79, 'generativna', 't-m', 'start') + `<rect class="b2" x="352" y="100" width="16" height="16" rx="3"/>` + t(376, 113, 'bistvena', 't-m', 'start') + `<rect class="siva" x="352" y="134" width="16" height="16" rx="3"/>` + t(376, 147, 'odvečna', 't-m', 'start') + `<path class="tanka" d="M170 20V230"/>`
  };

  S.segmentiranje = {
    vb: '0 0 480 200',
    opis: 'Zgoraj je razlaga kot en neprekinjen trak brez premora. Spodaj je enaka razlaga razdeljena na tri dele, med njimi je gumb Naprej, ki ga sproži učenec.',
    napis: 'Učenec sam določi tempo med smiselnimi deli. Gumbi Naprej, Nazaj in Ponovi morajo biti dosegljivi z učenčevim načinom upravljanja.',
    svg: D + `<rect class="b2" x="20" y="40" width="440" height="34" rx="6"/>` + t(240, 62, 'neprekinjena razlaga', 't-bel') +
      [0, 1, 2].map(i => { const x = 20 + i * 156; return `<rect class="b2" x="${x}" y="120" width="112" height="34" rx="6"/>` + t(x + 56, 142, `${i + 1}. del`, 't-bel') + (i < 2 ? `<rect class="ploskev" x="${x + 116}" y="124" width="36" height="26" rx="13"/>` + t(x + 134, 142, '▶', 't-b') : ''); }).join('') + t(240, 186, 'premor in gumb Naprej med deli', 't-m')
  };

  /* ---------- P06 ---------- */
  S['nacela-wcag'] = {
    vb: '0 0 480 230',
    opis: 'Štirje stebri dostopnosti: zaznavnost (ali učenec navodilo zazna), upravljivost (ali elemente upravlja), razumljivost (ali navodila razume) in robustnost (ali deluje z njegovo podporno tehnologijo).',
    napis: 'Načela WCAG kot vprašanja za celotno učno pot.',
    svg: [['Zaznavno', 'zazna?', 'b1'], ['Upravljivo', 'upravlja?', 'b2'], ['Razumljivo', 'razume?', 'b4'], ['Robustno', 'deluje s PT?', 'b7']].map(([a, c, k], i) => { const x = 16 + i * 116; return `<rect class="${k}" x="${x}" y="40" width="100" height="130" rx="10"/>` + t(x + 50, 100, a, 't-bel') + t(x + 50, 200, c, 't-m'); }).join('') + `<rect class="b0" x="16" y="18" width="448" height="16" rx="4"/>` + `<rect class="b0" x="16" y="176" width="448" height="8" rx="3"/>`
  };

  S['ravni-skladnosti'] = {
    vb: '0 0 480 230',
    opis: 'Vgnezdeni pravokotniki: raven A je najmanjši, AA ga vsebuje, AAA vsebuje obe. Skladnost na ravni AA pomeni izpolnjena vsa merila ravni A in AA.',
    napis: 'Ravni opisujejo merila, ne stopnje učenčeve oviranosti.',
    svg: `<rect class="siva" x="40" y="20" width="400" height="190" rx="14"/>` + t(410, 48, 'AAA', 't-b') + `<rect class="ploskev" x="80" y="58" width="290" height="140" rx="12"/>` + t(340, 86, 'AA', 't-b') + `<rect class="b0" x="120" y="96" width="160" height="90" rx="10"/>` + t(200, 147, 'A', 't-bel')
  };

  S['kontrast-besedila'] = {
    vb: '0 0 480 190',
    opis: 'Lestvica kontrastnega razmerja od 1 do 21 s pragovi 3 za veliko besedilo, 4,5 za običajno besedilo na ravni AA in 7 za raven AAA. Označene so tri sive iz predavanja na beli podlagi: 999999 z 2,85, 767676 s 4,54 in 58595B s 7,0.',
    napis: 'Pri primerjavi s pragom ne zaokrožujemo: 4,49 ne izpolni merila 4,5 : 1.',
    svg: (() => { const X = v => 30 + (v - 1) / 7 * 400; let s = `<rect class="siva" x="30" y="96" width="410" height="14" rx="7"/>` + `<path class="crtkana" d="M440 103H468"/>` + t(468, 136, '… 21', 't-m', 'end') + t(30, 136, '1 : 1', 't-m', 'start');
      [[3, 'veliko, AA'], [4.5, 'AA'], [7, 'AAA']].forEach(([v, n]) => { s += `<path class="crta" d="M${X(v)} 70V94"/>` + t(X(v), 44, `${String(v).replace('.', ',')} : 1`, 't-b') + t(X(v), 62, n, 't-m'); });
      [[2.85, '#999999', '2,85'], [4.54, '#767676', '4,54'], [7.01, '#58595B', '7,0']].forEach(([v, h, n]) => { s += `<circle cx="${X(v)}" cy="103" r="10" fill="${h}" stroke="#000" stroke-width="1"/>` + `<path class="tanka" d="M${X(v)} 114V150"/>` + t(X(v), 168, h, 't-m') + t(X(v), 186, n, 't-b'); }); return s; })()
  };

  S['velikost-cilja'] = {
    vb: '0 0 480 230',
    opis: 'Primerjava velikosti ciljev v merilu: kvadrat 24 krat 24 CSS pik za merilo 2.5.8 na ravni AA in kvadrat 44 krat 44 CSS pik za merilo 2.5.5 na ravni AAA. Desno je manjši cilj s krogom premera 24 pik, ki ne seka sosednjega cilja.',
    napis: 'Merimo celotno dejavno površino gumba, ne le simbola. Izjeme vključujejo zadosten razmik.',
    svg: `<rect class="b2" x="40" y="80" width="72" height="72" rx="6"/>` + t(76, 176, '24 × 24', 't-b') + t(76, 196, '2.5.8 · AA', 't-m') +
      `<rect class="b4" x="150" y="47" width="132" height="132" rx="8"/>` + t(216, 200, '44 × 44', 't-b') + t(216, 220, '2.5.5 · AAA', 't-m') +
      `<rect class="b0" x="338" y="96" width="36" height="36" rx="4"/><circle class="crtkana" cx="356" cy="114" r="36"/><rect class="b0" x="410" y="96" width="36" height="36" rx="4"/><circle class="crtkana" cx="428" cy="114" r="36"/>` + t(392, 176, 'manjši cilj', 't-m') + t(392, 196, 'z dovolj razmika', 't-m') + t(240, 22, 'merilo: 1 CSS pika = 3 enote slike', 't-m')
  };

  S['barva-ni-edina'] = {
    vb: '0 0 480 200',
    opis: 'Levo sta odgovora označena samo z rdečim in zelenim krogom. Desno sta enako obarvana kroga z znakom kljukica in križec ter z besedama pravilno in napačno.',
    napis: 'Barva lahko pomaga, ne sme pa biti edini nosilec informacije.',
    svg: b(16, 20, 210, 160) + `<circle cx="80" cy="80" r="26" fill="#2e8b57"/><circle cx="160" cy="80" r="26" fill="#d1352b"/>` + t(121, 150, 'samo barva', 't-m') +
      b(254, 20, 210, 160) + `<circle cx="318" cy="80" r="26" fill="#2e8b57"/><circle cx="398" cy="80" r="26" fill="#d1352b"/>` + t(318, 89, '✓', 't-bel') + t(398, 89, '×', 't-bel') + t(318, 130, 'pravilno', 't-b') + t(398, 130, 'napačno', 't-b') + t(359, 165, 'barva + znak + beseda', 't-m')
  };

  S['pomenska-struktura'] = {
    vb: '0 0 480 250',
    opis: 'Levo je videz strani: večja odebeljena beseda Potek in seznam korakov. Desno je programska struktura, ki jo bralnik zaslona sporoči: naslov ravni 1 Poskus, naslova ravni 2 Potrebščine in Potek ter oštevilčen seznam.',
    napis: 'Bralnik zaslona dobi strukturo iz kode. Povečana odebeljena beseda je za videčega bralca naslov, v seznamu naslovov pa je morda ni.',
    svg: b(16, 16, 200, 218) + t(36, 50, 'Poskus', 't-v', 'start') + t(36, 82, 'Potrebščine', 't-b', 'start') + `<rect class="siva" x="36" y="92" width="140" height="8" rx="4"/>` + t(36, 128, 'Potek', 't-b', 'start') + [0, 1, 2].map(i => `<rect class="siva" x="36" y="${140 + i * 16}" width="${150 - i * 20}" height="8" rx="4"/>`).join('') + t(116, 222, 'videz', 't-m') +
      b(250, 16, 214, 218, 'siva') + t(266, 50, 'naslov 1: Poskus', 't-b', 'start') + t(284, 82, 'naslov 2: Potrebščine', '', 'start') + t(284, 114, 'naslov 2: Potek', '', 'start') + t(302, 140, 'seznam, 3 elementi', 't-m', 'start') + t(302, 166, 'gumb: Pošlji', 't-m', 'start') + `<path class="tanka" d="M272 58V112M272 88H280M272 112H280M290 120V162M290 136H298M290 162H298"/>` + t(357, 222, 'struktura za bralnik zaslona', 't-m')
  };

  S.udl = {
    vb: '0 0 480 250',
    opis: 'Tri načela UDL vodijo k istemu učnemu cilju: zakaj (vključevanje), kaj (predstavitev) in kako (delovanje in izražanje).',
    napis: 'Različne smiselne poti do istega cilja. Delovni prevodi izrazov CAST UDL 3.0.',
    svg: D + [['Zakaj', 'vključevanje', 'b4'], ['Kaj', 'predstavitev', 'b1'], ['Kako', 'delovanje in', 'b7']].map(([a, c, k], i) => { const x = 16 + i * 156; return `<rect class="${k}" x="${x}" y="20" width="136" height="110" rx="12"/>` + t(x + 68, 66, a, 't-bel') + t(x + 68, 92, c, 't-bel') + (i === 2 ? t(x + 68, 110, 'izražanje', 't-bel') : '') + p(`M${x + 68} 134L240 186`); }).join('') + b(140, 190, 200, 44, 'b0') + t(240, 218, 'isti učni cilj', 't-bel')
  };

  /* ---------- P07 ---------- */
  S.icap = {
    vb: '0 0 480 250',
    opis: 'Stopnice ICAP: pasivno (sprejemanje), aktivno (usmerjeno ravnanje z vsebino), konstruktivno (nov sklep, ki presega ponujeno) in interaktivno (soustvarjanje z odzivanjem na partnerjev prispevek).',
    napis: 'Zaporedje je pogojna napoved pri primerljivih pogojih, ne lestvica učencev. Razvrščamo dejavnost v določenem trenutku.',
    svg: [['P', 'pasivno', 'sprejemam'], ['A', 'aktivno', 'izbiram, označim'], ['C', 'konstruktivno', 'oblikujem sklep'], ['I', 'interaktivno', 'soustvarjava']].map(([k, a, c], i) => { const x = 16 + i * 114, y = 170 - i * 44; return `<rect class="b${[0, 2, 3, 4][i]}" x="${x}" y="${y}" width="104" height="${226 - y}" rx="8"/>` + t(x + 52, y + 28, k, i === 2 ? 't-crn' : 't-bel') + t(x + 52, y - 22, a, 't-b') + t(x + 52, y - 6, c, 't-m'); }).join('')
  };

  S['hattie-timperley'] = {
    vb: '0 0 480 230',
    opis: 'Tri vprašanja povratne informacije: kam grem (cilj in merilo uspeha), kako mi gre (stanje glede na cilj) in kaj naprej (naslednji izvedljivi korak). Spodaj so ravni odziva: naloga, postopek in samouravnavanje; raven osebe pove malo.',
    napis: 'Raven odziva izberemo glede na potrebo učenca.',
    svg: D + [['Kam grem?', 'cilj in merilo'], ['Kako mi gre?', 'stanje do cilja'], ['Kaj naprej?', 'naslednji korak']].map(([a, c], i) => { const x = 16 + i * 156; return b(x, 30, 136, 80, 'b0') + t(x + 68, 64, a, 't-bel') + t(x + 68, 88, c, 't-bel') + (i < 2 ? p(`M${x + 138} 70H${x + 152}`) : ''); }).join('') +
      [['naloga', 'ploskev', 16, 92], ['postopek', 'ploskev', 116, 100], ['samouravnavanje', 'ploskev', 224, 146], ['oseba', 'siva', 378, 86]].map(([a, k, x, w], i) => b(x, 150, w, 40, k) + t(x + w / 2, 175, a, i === 3 ? 't-m' : 't-b')).join('') + t(240, 214, 'ravni odziva · »bravo« (oseba) pove malo', 't-m')
  };

  S['dogodek-stanje-pravilo'] = {
    vb: '0 0 480 220',
    opis: 'Odzivna naloga v štirih korakih: dogodek (pritisk Preveri), stanje (izbira in število poskusov), pravilo (če je izbira pravilna, potrdi z razlogom, sicer daj namig) in odziv (sporočilo in naslednji korak).',
    napis: 'Pravila so pedagoške odločitve: kdaj šteje poskus, kaj sporočimo in kaj sledi.',
    svg: D + [['Dogodek', 'pritisk »Preveri«'], ['Stanje', 'izbira, poskusi'], ['Pravilo', 'če … potem …'], ['Odziv', 'sporočilo, korak']].map(([a, c], i) => { const x = 10 + i * 118; return b(x, 60, 106, 90) + t(x + 53, 96, a, 't-b') + t(x + 53, 120, c, 't-m') + (i < 3 ? p(`M${x + 108} 105H${x + 116}`) : ''); }).join('') + p('M417 152Q417 196 240 196Q63 196 63 154', 'crtkana') + t(240, 188, 'nov dogodek', 't-m')
  };

  S['stopnjevanje-namigov'] = {
    vb: '0 0 480 230',
    opis: 'Stopnice namigov: najprej usmeritev pozornosti, nato jasnejša primerjava, nato model postopka. Po vsaki stopnji ima učenec nov poskus.',
    napis: 'Vsaka stopnja doda novo pomoč, ne daljšega besedila. Uporabljeno pomoč zabeležimo.',
    svg: [['usmeritev', 'pozornosti'], ['jasnejša', 'primerjava'], ['model', 'postopka']].map(([a, c], i) => { const x = 30 + i * 140, y = 150 - i * 50; return `<rect class="b2" x="${x}" y="${y}" width="120" height="${200 - y}" rx="8"/>` + t(x + 60, y + 26, a, 't-bel') + t(x + 60, y + 44, c, 't-bel') + t(x + 60, 222, 'nov poskus', 't-m'); }).join('')
  };

  /* ---------- P08 ---------- */
  S['vzorcenje-zvoka'] = {
    vb: '0 0 480 240',
    opis: 'Zvočni val z enakomerno razporejenimi navpičnimi vzorci. Vodoravne črte prikazujejo osem ravni, kolikor jih omogočajo trije biti. Vzorčna frekvenca pove, kolikokrat na sekundo merimo, bitna globina, koliko ravni ima vzorec.',
    napis: 'Pogostost vzorcev določa vzorčna frekvenca, število ravni bitna globina (n bitov omogoča 2ⁿ ravni).',
    svg: (() => { let s = ''; for (let i = 0; i < 8; i++) s += `<path class="tanka" d="M30 ${40 + i * 22}H450"/>`; let d = 'M30 117'; for (let x = 30; x <= 450; x += 4) d += `L${x} ${(117 - 70 * Math.sin((x - 30) / 420 * Math.PI * 2.5)).toFixed(1)}`; s += `<path class="o1" d="${d}"/>`; for (let x = 30; x <= 450; x += 30) { const y = 117 - 70 * Math.sin((x - 30) / 420 * Math.PI * 2.5), q = 40 + Math.round((y - 40) / 22) * 22; s += `<path class="crta" d="M${x} 117V${q.toFixed(1)}"/><circle class="poud" cx="${x}" cy="${q.toFixed(1)}" r="4"/>`; } return s + t(240, 222, 'vzorci v enakih presledkih · 8 ravni = 3 biti', 't-m'); })()
  };

  S['vsebnik-kodek'] = {
    vb: '0 0 480 220',
    opis: 'Vsebnik MP4 kot škatla s tremi sledmi skozi čas: video sled s kodekom H.264, zvočna sled s kodekom AAC in besedilna sled s podnapisi.',
    napis: 'Končnica pove vsebnik, ne pa vseh kodekov. Predvajalnik mora podpirati dejansko uporabljeno kombinacijo.',
    svg: b(16, 20, 448, 180, 'siva', 14) + t(30, 44, 'vsebnik MP4', 't-b', 'start') +
      [['video sled', 'kodek H.264', 'b1'], ['zvočna sled', 'kodek AAC', 'b3'], ['podnapisi', 'besedilna sled', 'b0']].map(([a, c, k], i) => `<rect class="${k}" x="32" y="${58 + i * 44}" width="416" height="34" rx="6"/>` + t(48, 80 + i * 44, a, k === 'b3' ? 't-crn' : 't-bel', 'start') + t(432, 80 + i * 44, c, k === 'b3' ? 't-crn' : 't-bel', 'end')).join('')
  };

  S.webvtt = {
    vb: '0 0 480 200',
    opis: 'Časovnica od 0 do 8 sekund s tremi napisi iz vaje: prvi napis od 0,5 do 2,5 s, napis pisk od 3,1 do 3,9 s in napis Ne pritisni še od 4,4 do 7,0 s.',
    napis: 'Datoteka .vtt je ločena časovna sled. Obstoj datoteke še ne dokaže, da jo predvajalnik naloži in pravilno prikaže.',
    svg: (() => { const X = v => 30 + v / 8 * 420; let s = `<path class="crta" d="M30 130H450"/>`; for (let i = 0; i <= 8; i++) s += `<path class="crta" d="M${X(i)} 124V136"/>` + t(X(i), 156, `${i} s`, 't-m'); [[0.5, 2.5, '1. napis'], [3.1, 3.9, '[pisk]'], [4.4, 7, 'Ne pritisni še.']].forEach(([a, c, n]) => { s += `<rect class="b0" x="${X(a)}" y="70" width="${X(c) - X(a)}" height="40" rx="6"/>` + `<text x="${(X(a) + X(c)) / 2}" y="95" text-anchor="middle" class="t-bel" font-size="12">${n}</text>`; }); return s + t(240, 40, 'WEBVTT · časovno označeni napisi', 't-m'); })()
  };

  S['dve-poti'] = {
    vb: '0 0 480 220',
    opis: 'Pomembna informacija ima vsaj dve dostopni poti. Pisk iz videa dobi še zapis v podnapisu, bistvena vidna sprememba pa še govorni ali besedilni opis.',
    napis: 'Delovna usmeritev za iskanje manjkajočih alternativ, ne mehansko podvajanje vsake podrobnosti.',
    svg: D + b(130, 20, 220, 54, 'b0') + t(240, 52, 'pomembna informacija', 't-bel') +
      p('M200 76L110 128') + p('M280 76L370 128') + b(20, 132, 180, 70) + t(110, 160, 'slišim: pisk', 't-b') + t(110, 184, '+ podnapis [pisk]', 't-m') + b(280, 132, 180, 70) + t(370, 160, 'vidim: lučka zasveti', 't-b') + t(370, 184, '+ opis: lučka sveti', 't-m')
  };

  /* ---------- P09 ---------- */
  S['pripomocek-sistem-storitev'] = S['podporna-tehnologija'] = {
    vb: '0 0 480 260',
    opis: 'Trije vgnezdeni pravokotniki. Notranji je pripomoček: telefon z glasnim branjem. Srednji je sistem: berljivo besedilo, slovenski glas in dosegljivi gumbi. Zunanji je storitev: izbira, učenje uporabe, pomoč ob težavi in vzdrževanje.',
    napis: 'Da učenec posluša navodilo, mora delovati vse troje. Nakup naprave je le notranji del.',
    svg: b(12, 12, 456, 236, 'siva', 18) + t(240, 38, 'storitev: izbira, učenje uporabe, pomoč, vzdrževanje', 't-b') +
      b(52, 56, 376, 168, 'ploskev', 16) + t(240, 82, 'sistem: berljivo besedilo, slovenski glas, gumbi', 't-b') +
      `<rect class="b0" x="132" y="104" width="216" height="96" rx="14"/>` + t(240, 146, 'pripomoček', 't-bel') + t(240, 170, 'telefon z glasnim branjem', 't-bel')
  };

  S['dostop-do-naloge'] = {
    vb: '0 0 480 200',
    opis: 'Tok od učnega cilja »Razložim razliko med vzorcema« prek dostopa »Predvajam si navodilo in ga po potrebi ponovim« do dokaza »Pokažem opažanji in ju povežem s svojo razlago«. Vsebinski namig je prečrtan kot pomoč, ki bi razkrila rešitev.',
    napis: 'Podpora dostopa ohrani miselni korak pri učencu. Če posnetek pove, kaj bo opazil, je to vsebinski namig, ki ga zabeležimo.',
    svg: D + [['Učni cilj', 'razložim razliko', 'med vzorcema'], ['Dostop', 'predvajam in', 'ponovim navodilo'], ['Dokaz', 'pokažem opažanji', 'in razlago']].map(([a, c, d], i) => { const x = 12 + i * 158; return b(x, 30, 140, 96) + t(x + 70, 60, a, 't-b') + t(x + 70, 86, c, 't-m') + t(x + 70, 104, d, 't-m') + (i < 2 ? p(`M${x + 142} 78H${x + 154}`) : ''); }).join('') +
      t(240, 152, 'vsebinski namig bi razkril rešitev:', 't-r') + b(110, 162, 260, 32, 'siva', 8) + t(240, 183, '»pesek bo ostal na dnu«', 't-m')
  };

  const mreza = (ox, oy, nacin) => { const crke = 'A B C Č D E F G H I J K L M N O P R S Š T U V Z Ž ␣ ⌫ ? ! .'.split(' '); let s = ''; crke.forEach((c, i) => { const r = Math.floor(i / 6), k = i % 6, x = ox + k * 32, y = oy + r * 32; let cls = 'ploskev'; if (nacin === 'lin' && i < 20) cls = 'siva'; if (nacin === 'vs' && ((k === 0 && r < 3) || (r === 3 && k < 2))) cls = 'siva'; if (i === 20) cls = 'b0'; s += `<rect class="${cls}" x="${x}" y="${y}" width="29" height="29" rx="5"/>` + t(x + 14.5, y + 20, c, i === 20 ? 't-bel' : ''); }); if (nacin === 'vs') for (let r = 0; r < 4; r++) s += `<rect class="crtkana" x="${ox - 3}" y="${oy + r * 32 - 2}" width="${6 * 32 - 1}" height="33" rx="6"/>`; return s; };
  S.oznacitev = S['linearno-pregledovanje'] = S['vrsticno-stolpcno'] = {
    vb: '0 0 480 250',
    opis: 'Dve mreži 5 krat 6 s ciljno črko T v četrti vrstici in tretjem stolpcu. Levo je linearno pregledovanje: označenih je 20 polj pred T, skupaj 3 krat 6 plus 3 je 21 označitev. Desno je vrstično-stolpčno: štiri označitve vrstic in tri polja v četrti vrstici, skupaj 7 označitev in dva pritiska.',
    napis: 'Začnemo levo zgoraj, prva označitev šteje, štejemo tudi cilj, izbira v prvem krogu. Povprečje za 30 enako verjetnih ciljev: 15,5 oziroma 6,5.',
    svg: mreza(20, 30, 'lin') + t(116, 210, 'linearno: 3 × 6 + 3 = 21', 't-b') + t(116, 230, 'en pritisk', 't-m') +
      mreza(268, 30, 'vs') + t(364, 210, 'vrstice in polja: 4 + 3 = 7', 't-b') + t(364, 230, 'dva pritiska', 't-m')
  };

  S['nastavitve-stikala'] = {
    vb: '0 0 480 250',
    opis: 'Časovnica pritiskov. Prvi sprejeti pritisk se začne ob 0 ms. Drugi se začne ob 360 ms in traja 180 ms. Okno prezri ponovitev 500 ms pokriva začetek drugega pritiska, zato ga prezre. Pri oknu 250 ms bi začetek ustrezal, a 180 ms je manj od zahtevanega trajanja 300 ms.',
    napis: 'Nastavitvi odgovarjata na različni vprašanji: ali se pritisk začne prezgodaj in ali traja dovolj dolgo.',
    svg: (() => { const X = v => 30 + v / 700 * 420; let s = `<path class="crta" d="M30 200H450"/>`; [0, 100, 200, 300, 400, 500, 600, 700].forEach(v => { s += `<path class="crta" d="M${X(v)} 195V205"/>` + t(X(v), 224, v, 't-m'); }); s += t(450, 244, 'ms', 't-m', 'end');
      s += `<rect class="siva" x="${X(0)}" y="40" width="${X(500) - X(0)}" height="30" rx="4"/>` + t(X(250), 60, 'prezri ponovitev 500 ms', 't-m') + `<rect class="prozorno b2" x="${X(0)}" y="76" width="${X(250) - X(0)}" height="24" rx="4"/>` + t(X(125), 93, '250 ms', 't-m');
      s += `<rect class="b0" x="${X(0)}" y="130" width="${X(200) - X(0)}" height="40" rx="6"/>` + t(X(100), 155, '1. pritisk', 't-bel') + `<rect class="b7" x="${X(360)}" y="130" width="${X(540) - X(360)}" height="40" rx="6"/>` + t(X(450), 155, '180 ms', 't-bel') + `<path class="crtkana" d="M${X(360)} 120H${X(660)}"/>` + t(X(560), 114, 'zahtevano: 300 ms', 't-m'); return s; })()
  };

  S.sett = {
    vb: '0 0 480 270',
    opis: 'Okvir SETT v štirih poljih: učenec (kaj zmore in želi), okolja (kje, s kom, koliko časa), naloge (kateri koraki) in orodja (šele nato orodja in strategije). Puščica kaže na skupno odločitev in preizkus.',
    napis: 'Pri vsaki sestavini ločimo podatek iz opisa, odprto vprašanje in način preverjanja.',
    svg: D + [['S · učenec', 'kaj zmore in želi'], ['E · okolja', 'kje, s kom, koliko časa'], ['T · naloge', 'kateri koraki'], ['T · orodja', 'šele nato orodja']].map(([a, c], i) => { const x = 20 + (i % 2) * 226, y = 16 + Math.floor(i / 2) * 92; return b(x, y, 214, 80, i === 3 ? 'siva' : 'ploskev') + t(x + 107, y + 34, a, 't-b') + t(x + 107, y + 58, c, 't-m'); }).join('') +
      p('M240 202V222') + b(110, 226, 260, 36, 'b0', 8) + t(240, 250, 'skupna odločitev in preizkus', 't-bel')
  };

  S['delez-samostojnih'] = S['omejen-sklep'] = {
    vb: '0 0 480 230',
    opis: 'Stolpca za Lukova načina. Način A: samostojno pravilnih 14 od 32 oziroma 43,75 odstotka, z dvema po namigu 16 od 32 oziroma 50 odstotkov. Način B: 18 od 24 oziroma 75 odstotkov brez namigov. Odpadla seja ni štela kot osem napak.',
    napis: 'V imenovalcu so samo izvedene priložnosti. Razlika pri samostojnih pravilnih izbirah je 31,25 odstotne točke.',
    svg: (() => { const W = v => v / 100 * 300; return t(20, 34, 'samostojno pravilne izbire', 't-m', 'start') +
      t(20, 76, 'A', 't-v', 'start') + `<rect class="siva" x="60" y="56" width="${W(100)}" height="32" rx="6"/><rect class="b2" x="60" y="56" width="${W(43.75)}" height="32" rx="6"/><rect class="prozorno b2" x="${60 + W(43.75)}" y="56" width="${W(6.25)}" height="32"/>` + t(370, 78, '14/32 · 43,75 %', 't-b', 'start') + t(60 + W(50), 104, '+2 po namigu = 50 %', 't-m', 'start') +
      t(20, 146, 'B', 't-v', 'start') + `<rect class="siva" x="60" y="126" width="${W(100)}" height="32" rx="6"/><rect class="b4" x="60" y="126" width="${W(75)}" height="32" rx="6"/>` + t(370, 148, '18/24 · 75 %', 't-b', 'start') +
      t(240, 196, 'odpadla seja (prazna baterija) ni v imenovalcu', 't-m') + t(240, 218, 'A in B: hkrati drugačno število stikal in način pomikanja', 't-m'); })()
  };

  S.ocr = {
    vb: '0 0 480 250',
    opis: 'List z dvema stolpcema. Pravilni vrstni red poteka po levem stolpcu navzdol (1, 2, 3) in nato po desnem (4, 5, 6). Napačna prepoznava bere vrstice čez oba stolpca in dobi vrstni red 1, 4, 2, 5, 3, 6.',
    napis: 'Najprej preberemo prepoznano besedilo brez govora. Če je vrstni red napačen že tam, sprememba glasu ne pomaga.',
    svg: b(16, 16, 210, 200) + [1, 2, 3].map(i => b(30, 20 + i * 48, 86, 34, 'siva', 6) + t(73, 43 + i * 48, i, 't-b')).join('') + [4, 5, 6].map((n, i) => b(126, 68 + i * 48, 86, 34, 'siva', 6) + t(169, 91 + i * 48, n, 't-b')).join('') +
      `<path class="o3" d="M73 90V184M73 184L169 72M169 72V184" stroke-width="3"/>` + t(121, 238, 'pravilno: 1 2 3 4 5 6', 't-b') +
      `<path class="tanka" d="M240 10V245"/>` + b(256, 70, 208, 120, 'ploskev') + t(360, 108, 'prepoznano', 't-m') + t(360, 140, '1 4 2 5 3 6', 't-r') + t(360, 172, 'vrstice čez stolpca', 't-m')
  };

  /* ---------- P10 ---------- */
  S['stirje-pristopi-ui'] = {
    vb: '0 0 480 260',
    opis: 'Mreža dva krat dva po Russellu in Norvigu. Vrstici sta razmišljanje in ravnanje, stolpca sta človek in racionalnost. Polja: človeško razmišljanje, racionalno razmišljanje, človeško ravnanje s Turingovim testom in racionalno ravnanje.',
    napis: 'Isti pogovor lahko presodimo po štirih različnih merilih.',
    svg: t(200, 26, 'merilo: človek', 't-m') + t(380, 26, 'merilo: racionalnost', 't-m') + t(60, 96, 'razmišljanje', 't-m') + t(60, 186, 'ravnanje', 't-m') +
      b(112, 40, 170, 86) + t(197, 80, 'človeško', 't-b') + t(197, 100, 'razmišljanje', 't-b') + b(294, 40, 170, 86) + t(379, 80, 'racionalno', 't-b') + t(379, 100, 'razmišljanje', 't-b') +
      b(112, 138, 170, 86) + t(197, 172, 'človeško ravnanje', 't-b') + t(197, 196, 'Turingov test', 't-m') + b(294, 138, 170, 86, 'siva') + t(379, 172, 'racionalno ravnanje', 't-b') + t(379, 196, 'racionalni agent', 't-m')
  };

  S['globoko-ucenje'] = S.nlp = {
    vb: '0 0 480 260',
    opis: 'Vgnezdene elipse: umetna inteligenca vsebuje strojno učenje, ta globoko učenje, v njem so veliki jezikovni modeli. Obdelava naravnega jezika je področje nalog, ki seka te kroge: velik jezikovni model je v obeh.',
    napis: 'Izraz NLP pove, s čim se ukvarjamo, globoko učenje pa, katero metodo uporabimo.',
    svg: `<ellipse class="siva" cx="210" cy="132" rx="196" ry="118"/>` + t(56, 70, 'UI', 't-b') + `<ellipse class="ploskev" cx="236" cy="146" rx="150" ry="90"/>` + t(140, 104, 'strojno učenje', 't-m') + `<ellipse class="o1" cx="262" cy="160" rx="96" ry="58"/>` + t(222, 146, 'globoko učenje', 't-m') + `<rect class="b0" x="262" y="164" width="70" height="32" rx="8"/>` + t(297, 185, 'LLM', 't-bel') +
      `<ellipse class="crtkana" cx="352" cy="170" rx="92" ry="58"/>` + t(380, 250, 'NLP: področje nalog', 't-r')
  };

  S['strojno-ucenje'] = {
    vb: '0 0 480 230',
    opis: 'Trije načini strojnega učenja. Nadzorovano: fotografije z oznakama dlan in palec. Nenadzorovano: neoznačene točke, združene v dve skupini. Spodbujevano: agent izvede dejanje in prejme nagrado za uspešen niz.',
    napis: 'Načine ločimo po tem, katero informacijo dobi sistem med učenjem: oznake, samo podatke ali nagrado.',
    svg: b(10, 20, 146, 170) + t(83, 44, 'nadzorovano', 't-b') + [0, 1, 2].map(i => b(24, 58 + i * 40, 40, 30, 'siva', 4) + t(110, 78 + i * 40, ['dlan', 'palec', 'dlan'][i], 't-m')).join('') +
      b(166, 20, 146, 170) + t(239, 44, 'nenadzorovano', 't-b') + [[200, 80], [215, 95], [196, 104], [212, 120], [270, 130], [284, 112], [262, 150], [282, 150]].map(([x, y], i) => krog(x, y, 6, i < 4 ? 'b2' : 'b3')).join('') + `<ellipse class="crtkana" cx="206" cy="100" rx="28" ry="32"/><ellipse class="crtkana" cx="274" cy="136" rx="28" ry="30"/>` + t(239, 182, 'skupine brez oznak', 't-m') +
      b(322, 20, 146, 170) + t(395, 44, 'spodbujevano', 't-b') + krog(360, 110, 18, 'b0') + t(360, 115, 'A', 't-bel') + `<path class="crta" d="M380 110H420"/>` + t(440, 114, '★', 't-r') + t(395, 160, 'dejanje → nagrada', 't-m')
  };

  S['umetni-nevron'] = {
    vb: '0 0 480 230',
    opis: 'Umetni nevron z dvema vhodoma. Prvi vhod 1 z utežjo 0,8, drugi vhod 1 z utežjo minus 0,3. Vsota prispevkov je 0,5, nato aktivacijska funkcija da izhod.',
    napis: 'Utež pove, koliko in v katero smer vhod prispeva. Vrednost 0,5 ni verjetnost.',
    svg: D + krog(60, 70, 26) + t(60, 76, 'x₁ = 1', 't-m') + krog(60, 170, 26) + t(60, 176, 'x₂ = 1', 't-m') +
      p('M88 74L208 112') + p('M88 166L208 128') + t(140, 78, '× 0,8', 't-b') + t(140, 172, '× (−0,3)', 't-b') +
      krog(240, 120, 32, 'b0') + t(240, 128, 'Σ', 't-bel') + t(240, 176, '0,8 − 0,3 = 0,5', 't-b') +
      p('M274 120H330') + b(334, 96, 74, 48) + t(371, 125, 'aktivacija', 't-m') + p('M410 120H456') + t(440, 104, 'izhod', 't-m')
  };

  S.zeton = S.vektor = {
    vb: '0 0 480 220',
    opis: 'Poved Mačka sedi na je razdeljena na štiri žetone: Ma, čka, presledek sedi in presledek na. Vsak žeton dobi številčno oznako, s katero model poišče njegov vektor, urejen seznam števil.',
    napis: 'Število besed ni število žetonov. Večja številka oznake ne pomeni pomembnejše besede. Delitev je ponazoritev iz predavanja.',
    svg: D + [['Ma', 0], ['čka', 1], ['␣sedi', 2], ['␣na', 3]].map(([a, i]) => { const x = 30 + i * 108; return b(x, 30, 92, 44, 'b2') + t(x + 46, 58, a, 't-bel') + p(`M${x + 46} 76V98`) + b(x, 102, 92, 34) + t(x + 46, 124, 'oznaka', 't-m') + p(`M${x + 46} 138V160`) + b(x, 164, 92, 34, 'siva') + t(x + 46, 186, '[ … ]', 't-b'); }).join('') + t(470, 124, 'id', 't-m', 'end') + t(470, 186, 'vektor', 't-m', 'end')
  };

  S['verjetnost-naslednjega'] = S.temperatura = {
    vb: '0 0 480 230',
    opis: 'Stolpčni prikaz izmišljenih verjetnosti nadaljevanja povedi Mačka sedi na: preprogi 45 odstotkov, stolu 20, drevesu 12 in druga nadaljevanja 23 odstotkov.',
    napis: 'Verjetnost nadaljevanja besedila ni verjetnost, da je nekaj res. Pri vzorčenju so možni različni izidi; nižja temperatura poudari najverjetnejše.',
    svg: t(240, 28, 'Mačka sedi na …', 't-v') + [['preprogi', 45], ['stolu', 20], ['drevesu', 12], ['drugo', 23]].map(([a, v], i) => { const y = 50 + i * 42; return t(110, y + 22, a, '', 'end') + `<rect class="${i === 3 ? 'siva' : 'b2'}" x="124" y="${y + 4}" width="${v * 6.4}" height="26" rx="5"/>` + t(132 + v * 6.4, y + 23, v + ' %', 't-b', 'start'); }).join('')
  };

  S.llm = S.transformer = S.samopozornost = {
    vb: '0 0 480 260',
    opis: 'Pet korakov velikega jezikovnega modela: besedilo se razdeli na žetone, žetoni dobijo vektorje, plasti transformerja s samopozornostjo povežejo informacije v zaporedju, model izračuna verjetnosti naslednjega žetona in enega izbere. Izbrani žeton se doda besedilu in postopek se ponovi.',
    napis: 'Samopozornost je mehanizem v plasteh transformerja. Z vsakim korakom se spremeni besedilo, iz katerega model napoveduje naprej.',
    svg: D + [['besedilo', 'b0'], ['žetoni', 'b2'], ['vektorji', 'b2'], ['plasti', 'b1'], ['verjetnosti', 'b3']].map(([a, k], i) => { const x = 4 + i * 95; return `<rect class="${k}" x="${x}" y="70" width="90" height="56" rx="10"/>` + t(x + 45, 103, a, k === 'b3' ? 't-crn' : 't-bel') + (i < 4 ? p(`M${x + 91} 98H${x + 94}`) : ''); }).join('') +
      b(290, 140, 100, 52, 'siva') + t(340, 162, 'samopozornost', 't-m') + t(340, 180, '+ preoblikovanje', 't-m') + `<path class="tanka" d="M330 128V140"/>` +
      p('M429 128Q429 214 240 214Q50 214 50 132') + t(240, 248, 'izbrani žeton se doda besedilu', 't-m') + t(334, 60, '× več plasti', 't-m')
  };

  S.rag = {
    vb: '0 0 480 230',
    opis: 'Štirje koraki iskanja pred generiranjem: iz vprašanja nastane poizvedba, iskalnik najde odlomke v izbranih virih, aplikacija jih doda v kontekst, model sestavi odgovor s sklici.',
    napis: 'Napako iščemo po korakih: napačen odlomek je težava poizvedbe ali vira, odgovor, ki odlomku nasprotuje, je težava razlage.',
    svg: D + [['1 poizvedba', 'iz vprašanja', ''], ['2 iskanje', 'v izbranih', 'virih'], ['3 kontekst', 'vprašanje', '+ odlomki'], ['4 odgovor', 's sklici', '']].map(([a, c, d], i) => { const x = 10 + i * 118; return b(x, 60, 106, 90) + t(x + 53, 92, a, 't-b') + t(x + 53, 116, c, 't-m') + t(x + 53, 132, d, 't-m') + (i < 3 ? p(`M${x + 108} 105H${x + 116}`) : ''); }).join('') + t(240, 190, 'preizkus: sami izpišemo trditev iz odlomka in primerjamo', 't-m')
  };

  S['uspeh-ob-pomoci'] = {
    vb: '0 0 480 260',
    opis: 'Dva stolpčna prikaza, povprečje kontrolne skupine pri vsaki meritvi je 100. Med vajo: GPT Base 148, GPT Tutor 227. Na poznejšem preizkusu brez UI: GPT Base 83, pri GPT Tutor razlika ni bila statistično značilna, zato ni narisana kot vrednost.',
    napis: 'Preračun relativnih razlik iz raziskave Bastani idr. (2025). Indeksi niso odstotki pravilnih odgovorov; vsaka meritev ima svoje izhodišče.',
    svg: (() => { const H = v => v * 0.72, s0 = 210; let s = `<path class="crta" d="M20 ${s0}H460"/>` + `<path class="crtkana" d="M20 ${s0 - H(100)}H460"/>` + t(240, 16, 'črtkano: kontrolna skupina = 100', 't-m');
      const st = (x, v, k, n) => `<rect class="${k}" x="${x}" y="${s0 - H(v)}" width="44" height="${H(v)}" rx="4"/>` + t(x + 22, s0 - H(v) - 6, v, 't-b') + t(x + 22, s0 + 18, n, 't-m');
      s += st(40, 100, 'siva', 'kontr.') + st(94, 148, 'b2', 'Base') + st(148, 227, 'b3', 'Tutor') + t(117, 252, 'med vajo', 't-b');
      s += st(270, 100, 'siva', 'kontr.') + st(324, 83, 'b2', 'Base') + `<rect class="crtkana" x="378" y="${s0 - H(100)}" width="44" height="${H(100)}" rx="4"/>` + t(400, s0 - H(100) + 26, 'n. z.', 't-m') + t(400, s0 + 18, 'Tutor', 't-m') + t(347, 252, 'preizkus brez UI', 't-b'); return s; })()
  };

  S['preverjanje-osnutka'] = {
    vb: '0 0 480 250',
    opis: 'Preglednica štirih kombinacij vremena in učiteljičinega znaka za izvirni razredni dogovor. Dežuje in ni znaka: telovadnica, počakamo. Dežuje in je znak: telovadnica, smemo oditi. Ne dežuje in ni znaka: igrišče, počakamo. Ne dežuje in je znak: igrišče, smemo oditi. Osnutek z napako nima navodila za oblačen dan brez dežja.',
    napis: 'Vreme določa prostor, znak določa odhod. Največ razkrije oblačen dan brez dežja.',
    svg: t(210, 28, 'znaka še ni', 't-m') + t(380, 28, 'znak je dan', 't-m') + t(66, 88, 'dežuje', 't-b') + t(66, 168, 'ne dežuje', 't-b') + t(66, 186, '(tudi oblačno)', 't-m') +
      [['telovadnica', 'počakamo'], ['telovadnica', 'odidemo'], ['igrišče', 'počakamo'], ['igrišče', 'odidemo']].map(([a, c], i) => { const x = 130 + (i % 2) * 170, y = 42 + Math.floor(i / 2) * 82; return b(x, y, 160, 72, i === 2 ? 'siva' : 'ploskev') + t(x + 80, y + 32, a, 't-b') + t(x + 80, y + 54, c, 't-m'); }).join('') +
      `<rect class="poud-c" x="128" y="122" width="164" height="76" rx="12"/>` + t(240, 232, 'osnutek »če sije sonce« tu nima navodila', 't-r')
  };

  S['pet-sestavin-poziva'] = {
    vb: '0 0 480 270',
    opis: 'Pet sestavin poziva kot pet zloženih vrstic: vloga, naloga, kontekst, primer ter oblika in meje, ob vsaki kratek zgled iz predavanja o športnem dogovoru.',
    napis: 'Izvirni dogovor priložimo. Vloga usmeri slog, ne zagotovi poznavanja razreda.',
    svg: [['1 vloga', 'pomočnik učiteljice pri gradivu'], ['2 naloga', 'preoblikuj dogovor, dve vprašanji'], ['3 kontekst', 'kratke povedi, ena na vrstico'], ['4 primer', '»Danes dežuje. Kje imamo šport?«'], ['5 oblika in meje', 'obe vremenski možnosti, rešitve ločeno']].map(([a, c], i) => { const y = 14 + i * 50; return `<rect class="${['b1', 'b2', 'b3', 'b4', 'b0'][i]}" x="16" y="${y}" width="148" height="42" rx="8"/>` + t(90, y + 27, a, i === 2 ? 't-crn' : 't-bel') + b(172, y, 292, 42, 'ploskev', 8) + t(184, y + 27, c, '', 'start'); }).join('')
  };

  S['racionalni-agent'] = {
    vb: '0 0 480 260',
    opis: 'Tri poti od učilnice do knjižnice za učenca na vozičku. Pot A traja 3 minute in vodi po stopnicah, zato odpade. Pot B z dvigalom traja 5 minut in danes še 3 minute čakanja, skupaj 8. Pot C po klančini traja 7 minut in je izbrana.',
    napis: 'Najprej izločimo neizvedljive možnosti, nato med preostalimi primerjamo pričakovani izid. Izid je odvisen od podatkov, ki jih vključimo.',
    svg: D + b(16, 104, 96, 52, 'b0') + t(64, 135, 'učilnica', 't-bel') + b(368, 104, 96, 52, 'b0') + t(416, 135, 'knjižnica', 't-bel') +
      `<path class="crtkana" d="M112 116Q240 30 366 116"/>` + t(240, 54, 'A · stopnice · 3 min', 't-r') + `<path class="poud-c" d="M228 62L252 82M252 62L228 82"/>` +
      `<path class="crta" d="M112 130H366"/>` + t(240, 122, 'B · dvigalo · 5 min + 3 min čakanja = 8', 't-m') +
      `<path class="o3" d="M112 146Q240 236 366 146" stroke-width="4"/>` + t(240, 214, 'C · klančina · 7 min ✓', 't-b')
  };

  S.posplosevanje = S['pretirano-prilagajanje'] = S['ucni-podatki'] = {
    vb: '0 0 480 240',
    opis: 'Levo učni podatki: vse slike dlani so pred svetlo steno, vse slike palca pred temno. Desno preizkus: dlan pred temno in palec pred svetlo steno, ob katerih model, ki se je naučil ozadja, napove napačno.',
    napis: 'Če ozadje napove oznako enako dobro kot kretnja, model morda ni prepoznal kretnje. Za preizkus spreminjamo eno okoliščino.',
    svg: t(120, 28, 'učni podatki', 't-b') + t(360, 28, 'novi primeri', 't-b') +
      [0, 1].map(i => b(24 + i * 100, 44, 88, 70, 'siva', 8) + t(68 + i * 100, 86, 'dlan', 't-b')).join('') + [0, 1].map(i => b(24 + i * 100, 128, 88, 70, 'b0', 8) + t(68 + i * 100, 170, 'palec', 't-bel')).join('') +
      `<path class="tanka" d="M240 20V230"/>` + b(262, 44, 88, 70, 'b0', 8) + t(306, 86, 'dlan', 't-bel') + b(370, 44, 88, 70, 'siva', 8) + t(414, 86, 'palec', 't-b') + t(360, 150, 'napoved: ?', 't-r') + t(360, 176, 'ena okoliščina naenkrat', 't-m')
  };

  window.ATLAS.slike = S;
})();
