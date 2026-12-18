# atlasIKT za OPP

Atlas učne snovi predmeta **IKT v izobraževanju oseb s posebnimi potrebami** (UL PEF, 2. letnik specialne in rehabilitacijske pedagogike). Snov predavanj P01–P11 je prikazana kot povečljiv zemljevid: predavanje › skupina › pojem.

- **Zemljevid s tremi ravnmi.** Deset predavanj v krogu (P01–P10, smer urinega kazalca), okoli izbranega predavanja njegove skupine, okoli skupine pojmi. Raven približate s klikom ali kolescem miške, kolesce nazaj ali Esc vrne korak nazaj.
- **Povzetek ob strani** za vsako raven: opis, napredek, seznam predavanj, skupin ali pojmov (dostopen s tipkovnico in bralnikom zaslona), gumb »Odpri naslednji neraziskani pojem« in povezave na gradiva.
- **266 pojmov** z opredelitvijo, razlago, primerom, pogosto pastjo, grafom povezav in virom; **56 slikovnih ponazoritev** (SVG z besedilnim opisom) pri 72 pojmih.
- **17 pojmov s poskusom (▶)**, na primer kontrast, pot pregledovanja, utežena vsota nevrona, temperatura pri izbiri žetona, preverjanje razrednega dogovora.
- 8 učnih poti s kvizom, kviz pojmov, kazalo s kraticami, iskanje s predlogi, izmišljeni učni primeri.
- Razširjeni vodiči in druga gradiva v mapi `gradiva/` se vedno odprejo v novem zavihku.

Oblikovanje sledi CGP Univerze v Ljubljani: antracitno siva (#58595B) za besedilo, UL rdeča (#E03127) za poudarke, sekundarna paleta CGP za barve predavanj, pisava Univerza Sans (če je nameščena) oziroma nadomestna Arial.

Atlas je statična stran brez zunanjih knjižnic, pisav, piškotkov in analitike. Napredek in nastavitve prikaza ostanejo v brskalniku uporabnika.

## Objava na GitHub Pages

1. Na GitHubu ustvarite nov repozitorij, npr. `atlas-ikt-opp` (javen, če naj ga študenti odprejo brez prijave).
2. Naložite celotno vsebino te mape (gumb *Add file › Upload files* ali `git push`). Datoteka `.nojekyll` naj ostane v korenu.
3. V repozitoriju odprite *Settings › Pages*. Pod *Build and deployment* izberite *Deploy from a branch*, veja `main`, mapa `/ (root)`, in shranite.
4. Po minuti ali dveh je atlas dostopen na `https://<uporabniško-ime>.github.io/atlas-ikt-opp/`.

Povezave na posamezne pojme lahko delite naprej, npr. `…/atlas-ikt-opp/#/pojem/kontrast-besedila` ali `…/#/poglavje/p06`.

## Ena datoteka za Moodle

`atlasIKT-za-OPP.html` vsebuje celoten atlas v eni datoteki in deluje tudi brez strežnika. V Moodle jo dodajte kot datoteko (ne lepite kode v urejevalnik, ker lahko odstrani skripte). Povezave na razširjene vodiče delujejo, kadar je datoteka v isti mapi kot mapa `gradiva/`.

Po vsaki spremembi podatkov datoteko ponovno ustvarite:

```
python3 orodja/zdruzi.py
```

## Zgradba

```
index.html            ogrodje strani
assets/atlas.css      oblikovanje po CGP UL, teme (svetla, temna, visok kontrast)
assets/atlas.js       povečljiv zemljevid, povzetki, pojem v oknu, poti, kviz, kazalo, iskanje
assets/poskusi.js     poskusi (▶)
data/poglavja.js      predavanja, skupine, cilji, povezave na gradiva
data/p01.js … p10.js  pojmi posameznega predavanja
data/poti.js          učne poti, učni primeri in besedilo strani O atlasu
data/slike.js         slikovne ponazoritve pojmov (SVG)
gradiva/              razširjeni vodiči, vaje in aplikacije predavanj
orodja/preveri.js     preverjanje podatkov
orodja/zdruzi.py      izdelava ene datoteke
```

## Urejanje vsebine

Vsak pojem je zapis v datoteki `data/pNN.js`:

```js
{
  id: 'kontrast-besedila',        // enolična oznaka, uporabljena v povezavah
  p: 'p06', s: 'E',               // predavanje in skupina iz data/poglavja.js
  t: 'Kontrast besedila',         // ime pojma
  aka: ['1.4.3', '1.4.6'],        // kratice in sopomenke (iskanje, kazalo)
  d: 'Kratka opredelitev …',      // uporabi se tudi v kvizu
  r: ['Razlaga, 1. odstavek', '2. odstavek'],
  pr: 'Primer iz predavanja',
  past: 'Pogosta napačna predstava',
  rel: ['netekstovni-kontrast'],  // povezani pojmi (povratne povezave nastanejo same)
  vir: 'P06, poglavje 5',
  lit: [{ t: 'Naslov vira', u: 'https://…' }],
  poskus: 'kontrast',             // neobvezno: poskus iz assets/poskusi.js
  globlje: true                   // neobvezno: oznaka poglobitev
}
```

V besedilu lahko uporabite `**krepko**`, `*ležeče*` in povezavo na drug pojem `[besedilo](#/pojem/id)`. Koda pojma (npr. P06-E1) se določi samodejno po vrstnem redu v skupini.

### Opis skupine in slikovna ponazoritev

Skupine so v `data/poglavja.js` (`{ id: 'E', naslov: '…', opis: '…' }`); opis se izpiše v povzetku ob strani. Slikovno ponazoritev dodate v `data/slike.js` pod id pojma:

```js
S['kontrast-besedila'] = {
  vb: '0 0 480 190',          // viewBox
  opis: 'Besedilni opis slike za bralnike zaslona.',
  napis: 'Pojasnilo pod sliko.',
  svg: '…'                    // vsebina SVG; barve z razredi b0–b8, o1/o3/o7, siva, ploskev, poud
};
```

Barve predavanj so določene v `assets/atlas.js` (seznam `PALETA`) ali s poljem `barva` pri predavanju.

Pred objavo preverite podatke (potrebujete Node.js):

```
node orodja/preveri.js
```

Skripta javi podvojene oznake, manjkajoča polja ter povezave na neobstoječe pojme.

## Dostopnost

Atlas sledi WCAG 2.2 AA. Zemljevid je vizualni pregled; vse njegove cilje dosežete tudi s seznami v povzetku ob strani. Atlas vključuje upravljanje s tipkovnico, viden fokus, pomenski naslovi in orientacijske točke, premik fokusa ob menjavi strani, besedilne oznake poleg barv, preoblikovanje do 320 CSS px, podpora sistemskemu zmanjšanju gibanja in vsiljenim barvam. Uporabnik lahko v *Prilagodi prikaz* poveča besedilo do 200 % (postavitev se pri tem samodejno prilagodi), izbere temne ali visokokontrastne barve, večje razmike in izklopi animacije. Samodejni pregled z axe-core ne javi kršitev; edina izjema je vzorec v poskusu kontrasta, ki namenoma prikazuje premalo kontrastno kombinacijo. Samodejni pregled ni nadomestilo za preizkus z bralnikom zaslona in uporabniki.

## Licenca

Vsebina atlasa: CC BY-NC-SA 4.0. Programska koda (`assets/`, `orodja/`): MIT. Za gradiva v mapi `gradiva/` veljajo licence, navedene v njih. Podrobnosti v [LICENSE.md](LICENSE.md).

Predavanja in razširjeni vodiči: doc. dr. Alenka Žerovnik, UL PEF.
