/* P06 · Dostopna in vključujoča učna gradiva */
window.ATLAS.pojmi.push(
{
  id: 'kaj-meri-rezultat', p: 'p06', s: 'A', t: 'Kaj meri rezultat e-naloge',
  d: 'Rezultat razložimo v okoliščinah, v katerih je nastal: najprej preverimo, ali je učenec navodilo zaznal, odgovor izbral in ga oddal, šele nato ga povežemo z obvladanjem vsebine.',
  r: [
    'Luka v e-nalogi »Preveri zvok« doseže 0 od 3 točk, na listu pa s kazanjem odgovori pravilno trikrat. Razlika je razlog za pregled izvedbe: odločilna je lahko zahteva po vlečenju, čas, nerazumljivo navodilo ali kombinacija.',
    'Zahteve vmesnika niso samodejno del znanja. Če jih zamenjamo z dostopnejšim načinom, ohranimo zahtevnost vsebine in dobimo uporabnejši dokaz. Tudi 3/3 v eni izvedbi ne dokazuje samostojne uporabe na drugi napravi ali prenosa.'
  ],
  pr: 'Cilj: učenec prepozna gumb, ki vklopi zvok. Ali mora natančno vleči? Ali mora brati? Ali mora oddati v tridesetih sekundah?',
  past: 'Iz 0 točk sklepati, da učenec vsebine ne zna.',
  rel: ['ovira-odnos', 'dokaz-ucenja', 'omejen-sklep'],
  vir: 'P06, poglavje 1'
},
{
  id: 'ovira-odnos', p: 'p06', s: 'A', t: 'Ovira kot odnos',
  d: 'Oviro opišemo kot odnos med načinom dostopa in zahtevo naloge, ne kot lastnost učenca.',
  r: [
    '»Luka ne zmore naloge« pove premalo. »Luka s stikalom ne more izvesti zahtevanega vlečenja simbola do gumba« že pokaže povezavo med dostopom in zahtevo ter omogoči načrt popravka.',
    'Ovire so lahko začasne ali situacijske (zlomljena roka, polne roke). Opisi izmišljenih učencev usmerjajo pregled v konkretna dejanja, niso recept za vse učence z enako oviranostjo.'
  ],
  pr: 'Štirje izmišljeni učenci iz P06: Luka (stikalo s pregledovanjem; simbole pozna, ne bere), Ana (povečava na 400 %), Tim (bralnik zaslona in brajeva vrstica), Nejc (počasnejše branje; ne razlikuje rdeče in zelene).',
  past: 'Opis ovire zamenjati z diagnozo.',
  rel: ['situacijska-ovira', 'kaj-meri-rezultat', 'individualna-podpora'],
  vir: 'P06, poglavje 1'
},
{
  id: 'udl', p: 'p06', s: 'B', t: 'Univerzalno oblikovanje za učenje', aka: ['UDL', 'UDL 3.0'],
  d: 'Načrtovanje različnih smiselnih poti do istega učnega cilja za pričakovane razlike med učenci, po treh načelih: vključevanje, predstavitev ter delovanje in izražanje.',
  r: [
    '**Zakaj – vključevanje**: smisel, vztrajanje, čustva. **Kaj – predstavitev**: zaznavanje, jezik in simboli, gradnja znanja. **Kako – delovanje in izražanje**: interakcija, izražanje, razvoj strategij. Slovenski izrazi so delovni prevodi CAST UDL 3.0.',
    'UDL ni seznam obveznih dodatkov in ne pomeni delitve razreda na »učne tipe«. Ohranimo cilj in učenčevo dejavno vlogo: učenec prepoznava namen, uporablja vire, postavlja cilje in spremlja napredovanje.',
    'Poslušanje lahko omogoči dostop do zgodbe, kadar presojamo razumevanje vsebine; če preverjamo spretnost branja, poslušanje ne nadomesti zahtevanih dejavnosti branja.'
  ],
  pr: 'Za cilj »učenec razvrsti predmete po materialu« lahko vsi vsebino spoznavajo z dejanskimi predmeti, slikami in kratko razlago, znanje pa pokažejo z razvrščanjem ali ustno utemeljitvijo, če oba načina ohranita cilj.',
  past: 'Z možnostjo izbire popestriti nalogo, ne da bi izbira služila cilju.',
  rel: ['dostopnost', 'individualna-podpora', 'ucni-stili'],
  vir: 'P06, poglavje 2',
  lit: [{ t: 'CAST (2024): UDL Guidelines 3.0', u: 'https://udlguidelines.cast.org/' }]
},
{
  id: 'dostopnost', p: 'p06', s: 'B', t: 'Dostopnost',
  d: 'Možnost zaznavanja, upravljanja in razumevanja vsebine z različnimi načini dostopa in podpornimi tehnologijami.',
  r: [
    'Dostopnost gradiva preverjamo s preverljivimi merili (WCAG). Merila ne preverjajo celotne pedagoške kakovosti naloge.',
    'Vidiki se prepletajo: možnost zvočnega odgovora je lahko načrtovana za vse (UDL), vendar mora biti tudi gumb za snemanje dostopen.'
  ],
  pr: 'Naloga z ločenima izbirama namesto vlečenja in imenovanimi gumbi je dostopna digitalna pot; Lukovo stikalo pa je individualna podpora.',
  past: 'Misliti, da dostopna naloga sama zagotovi ustrezno stikalo ali obratno.',
  rel: ['udl', 'individualna-podpora', 'wcag'],
  vir: 'P06, poglavje 2'
},
{
  id: 'individualna-podpora', p: 'p06', s: 'B', t: 'Individualna podpora',
  d: 'Prilagoditev konkretni osebi, njenim nalogam in okolju, na primer izbira stikala in hitrosti pregledovanja.',
  r: [
    'Dostopna naloga Luki ne zagotovi ustreznega stikala, njegovo stikalo pa ne more popraviti napačno izdelanega gumba. UDL omogoči smiselne poti, dostopnost zagotovi izvedljivost digitalne poti, individualna podpora pa jo poveže z učenčevim načinom upravljanja.',
    'Razlikovanje treh vidikov je didaktično, ne uradna hierarhija treh stopenj.'
  ],
  pr: 'Za učenca, ki upravlja s stikalom, izberemo ustrezno stikalo in nastavitev pregledovanja ter preverimo, ali samostojno izbere predmet in skupino.',
  past: 'Pričakovati, da individualni pripomoček odpravi napake v gradivu.',
  rel: ['udl', 'dostopnost', 'podporna-tehnologija'],
  vir: 'P06, poglavje 2'
},
{
  id: 'wcag', p: 'p06', s: 'C', t: 'WCAG 2.2', aka: ['Smernice za dostopnost spletnih vsebin'],
  d: 'Smernice za dostopnost spletnih vsebin W3C s štirimi načeli, trinajstimi smernicami in šestinosemdesetimi veljavnimi merili uspešnosti.',
  r: [
    'Načelo je široko izhodišče, merilo pa dovolj določna zahteva, da opredelimo preizkus in presodimo izpolnjevanje. Številčna oznaka (npr. 2.1.1) omogoča, da govorimo o isti zahtevi. WCAG 2.2 je dodal devet meril in odstranil 4.1.1.',
    'Izpolnjena merila ne povedo, ali naloga uči pravo vsebino ali je ustrezna za konkretnega učenca. Pri izpitni presoji je pomembna povezava ovira–merilo–popravek–dokaz, ne pomnjenje številk.'
  ],
  pr: 'Ovira: naslovi treh delov naloge so le krepki odstavki. Merilo: 1.3.1 (A). Popravek: pomenski naslovi. Preizkus: seznam naslovov v Wordu ali tipka H z bralnikom NVDA.',
  past: 'Skladnost z WCAG razumeti kot dokaz pedagoške kakovosti.',
  rel: ['nacela-wcag', 'ravni-skladnosti', 'dnevnik-pregleda'],
  vir: 'P06, poglavje 3',
  lit: [{ t: 'W3C (2024): WCAG 2.2', u: 'https://www.w3.org/TR/WCAG22/' }]
},
{
  id: 'nacela-wcag', p: 'p06', s: 'C', t: 'Štiri načela dostopnosti', aka: ['Zaznavnost', 'Upravljivost', 'Razumljivost', 'Robustnost'],
  d: 'Vsebina mora biti zaznavna, upravljiva, razumljiva in robustna, da jo lahko zanesljivo interpretirajo različni uporabniški odjemalci, tudi podporne tehnologije.',
  r: [
    'Načela povezujejo smernice in merila. V P01 smo jih uporabili kot vprašanja za celotno učno pot: ali učenec navodilo zazna, elemente upravlja, navodila razume in ali deluje z njegovo podporno tehnologijo.'
  ],
  pr: 'Gumb »Oddaj« je zaznaven, a ni dosegljiv s tipkovnico: načelo upravljivosti ni izpolnjeno.',
  past: 'Preverjati le zaznavnost (npr. kontrast) in spregledati upravljanje in razumljivost.',
  rel: ['wcag', 'dostop-ucna-pot'],
  vir: 'P01 in P06'
},
{
  id: 'ravni-skladnosti', p: 'p06', s: 'C', t: 'Ravni A, AA in AAA',
  d: 'Ravni opisujejo merila, ne stopnje učenčeve oviranosti; skladnost na ravni AA vključuje veljavna merila A in AA.',
  r: [
    'AAA je najvišja raven, ki je W3C ne priporoča kot splošne zahteve za vso vsebino vseh spletišč. Kot strokovno merilo za učna gradiva v tem predmetu uporabljamo WCAG 2.2 AA, skupaj s pedagoško presojo in preizkusom uporabe.'
  ],
  pr: 'Kontrast 4,54 : 1 dosega AA za običajno besedilo, ne pa AAA (7 : 1).',
  past: 'Ravni A, AA, AAA povezovati s stopnjami oviranosti.',
  rel: ['wcag', 'kontrast-besedila'],
  vir: 'P06, poglavji 3 in 9'
},
{
  id: 'pomenska-struktura', p: 'p06', s: 'D', t: 'Pomenska struktura', aka: ['Informacije in odnosi', '1.3.1'],
  d: 'Programsko prepoznavna vloga elementov, kot so naslov, seznam, glava tabele, gumb in oznaka polja (WCAG 1.3.1, A).',
  r: [
    'Besedilo je lahko na pogled izrazit naslov, programsko pa navaden odstavek; uporabnik bralnika zaslona ga pri premikanju po naslovih ne najde. Uporabimo pomenske naslove ustreznih ravni in logično hierarhijo, prave sezname in označene glave tabel.',
    'Opisnost naslovov obravnava 2.4.6 (AA). Veliko ali krepko besedilo samo po sebi še ni naslov.'
  ],
  pr: 'Tim ne najde naslova »Preveri zvok«, ker je le krepak odstavek. Popravek preverimo s seznamom naslovov in vrstnim redom.',
  past: 'Naslov oblikovati samo z velikostjo pisave.',
  rel: ['ime-vloga-stanje', 'bralnik-zaslona', 'dostopni-dokumenti'],
  vir: 'P06, poglavje 3',
  lit: [{ t: 'W3C: Understanding SC 1.3.1', u: 'https://www.w3.org/WAI/WCAG22/Understanding/info-and-relationships.html' }]
},
{
  id: 'ime-vloga-stanje', p: 'p06', s: 'D', t: 'Ime, vloga in stanje', aka: ['4.1.2'],
  d: 'Kontrolnik mora uporabniku sporočiti, kaj je, kaj bo naredil in v kakšnem stanju je (WCAG 4.1.2, A).',
  r: [
    '»Oddaj odgovor, gumb« sporoča ime in vlogo; »izbrano« ali »razširjeno« sporoča stanje. Pravi gumb je zato več kot napis v narisanem pravokotniku. Točen izgovor je odvisen od bralnika zaslona, brskalnika in nastavitev.'
  ],
  pr: 'Gumb z ikono brez imena bralnik zaslona napove le kot »gumb«; uporabnik ne ve, kaj bo naredil.',
  past: 'Narisati gumb in mu dodati dogodek klika, brez prave vloge in imena.',
  rel: ['pomenska-struktura', 'bralnik-zaslona', 'tipkovnica'],
  vir: 'P06, poglavje 3'
},
{
  id: 'besedilna-alternativa', p: 'p06', s: 'D', t: 'Besedilna alternativa', aka: ['Nadomestno besedilo', 'alt', '1.1.1'],
  d: 'Besedilo, ki v danem kontekstu posreduje namen oziroma bistveno informacijo netekstovne vsebine (WCAG 1.1.1, A).',
  r: [
    'Vprašamo se, kaj slika prispeva k tej razlagi ali nalogi. Ne naštevamo vsake podrobnosti, temveč prenesemo bistveno informacijo oziroma funkcijo. Ista slika ima lahko v drugem kontekstu drugačno alternativo. Ime datoteke »IMG_2041.jpg« ne pomaga.',
    'Tri vprašanja pred objavo: ali opis vsebuje podatke, potrebne za nalogo; ali vključuje nepotrebne podrobnosti; ali opravi miselni korak, ki bi ga moral opraviti učenec?'
  ],
  pr: 'Pri vprašanju »Ali lahko po tej poti varno nadaljuješ?« opis »fotografija ulice« izpusti oviro. »Prehod za pešce vodi do pločnika; tik za njim oranžna ograja zapira pešpot« poda podatek za učenčevo presojo.',
  past: 'Prisotnost atributa alt šteti za dokaz, da je alternativa vsebinsko ustrezna.',
  rel: ['alternativa-pri-nalogi', 'zvocni-opis', 'prostorska-bliznja'],
  vir: 'P06, poglavje 4',
  lit: [{ t: 'W3C WAI: Images Tutorial', u: 'https://www.w3.org/WAI/tutorials/images/' }]
},
{
  id: 'alternativa-pri-nalogi', p: 'p06', s: 'D', t: 'Podatek ni sklep',
  d: 'Besedilna alternativa pri učni nalogi poda podatek, na katerem učenec gradi presojo, ne pa že zahtevanega sklepa.',
  r: [
    'Opis »Ne, izberi drugo pot« že izvede miselni korak. Pri nalogi, ki preverja prepoznavanje simbola, lahko poimenovanje funkcije razkrije odgovor; zelo splošen opis (»tablica z dvema gumboma«) pa ne zagotovi enakovredne informacije.',
    'Merilo 1.1.1 za primere, ko bi besedilna predstavitev izničila preizkus ali vajo, zahteva vsaj opisno identifikacijo. To ne reši vprašanja pedagoške enakovrednosti: načrtujemo veljaven alternativni način dokazovanja istega cilja.'
  ],
  pr: 'Pri nalogi »Izberi simbol za utišan zvok« alternativa »prečrtan zvočnik« opiše obliko, ne pa pomena »utišano«.',
  past: 'Z alternativo razkriti pravilni odgovor.',
  rel: ['besedilna-alternativa', 'dokaz-ucenja'],
  vir: 'P06, poglavje 4'
},
{
  id: 'kontrast-besedila', p: 'p06', s: 'E', t: 'Kontrast besedila', aka: ['1.4.3', '1.4.6'], poskus: 'kontrast',
  d: 'Razmerje svetlosti med barvo besedila in podlage; za raven AA je potrebno najmanj 4,5 : 1 za običajno in 3 : 1 za veliko besedilo (WCAG 1.4.3), za AAA 7 : 1 oziroma 4,5 : 1 (1.4.6).',
  r: [
    'Vizualna presoja ni dovolj: svetlo sivo navodilo je na učiteljičinem zaslonu lahko videti sprejemljivo, učenec pa ga težko prebere. **Veliko besedilo** pomeni najmanj 18 pt (24 CSS px) oziroma 14 pt (približno 18,67 px) pri krepki pisavi; naslov ni samodejno veliko besedilo.',
    'Pri presoji razmerja ne zaokrožujemo navzgor: vrednost tik pod pragom zahteve ne izpolni. Večji kontrast ne odpravi vseh težav z berljivostjo; preverimo tudi povečavo, razmike in postavitev.'
  ],
  pr: 'Tri sive na beli podlagi iz predavanja: #999999 (približno 2,85 : 1) ne dosega AA; #767676 (približno 4,54 : 1) dosega AA; #58595B (približno 7,01 : 1) dosega tudi AAA.',
  past: 'Razmerje 4,49 : 1 zaokrožiti na 4,5 : 1.',
  rel: ['netekstovni-kontrast', 'barva-ni-edina', 'ravni-skladnosti'],
  vir: 'P06, poglavje 5; učni laboratorij Dostopno e-gradivo',
  lit: [{ t: 'W3C: Understanding SC 1.4.3', u: 'https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html' }, { t: 'WebAIM: Contrast Checker', u: 'https://webaim.org/resources/contrastchecker/' }]
},
{
  id: 'netekstovni-kontrast', p: 'p06', s: 'E', t: 'Netekstovni kontrast', aka: ['1.4.11'],
  d: 'Bistvene vizualne informacije o kontrolnikih in njihovih stanjih ter pomembni grafični elementi potrebujejo najmanj 3 : 1 glede na sosednje barve (WCAG 1.4.11, AA).',
  r: [
    'Merilo ne pomeni, da mora biti vsaka obroba vsakega gumba kontrastna. Pri lastnem oblikovanju fokusa poskrbimo, da je jasno viden in dovolj kontrasten.'
  ],
  pr: 'Obroba izbirnika odgovora v svetlo zeleni barvi na beli podlagi se ne vidi; izbiro, ali je odgovor označen, učenec težko zazna.',
  past: 'Zahtevati kontrast za vsako dekorativno obrobo ali spregledati stanje izbire.',
  rel: ['kontrast-besedila', 'fokus-izbira-aktiviranje'],
  vir: 'P06, poglavje 5'
},
{
  id: 'barva-ni-edina', p: 'p06', s: 'E', t: 'Barva ni edini nosilec informacije', aka: ['Uporaba barve', '1.4.1'],
  d: 'Barva ne sme biti edini način posredovanja informacije, odziva ali poziva k dejanju (WCAG 1.4.1, A); dodamo besedilo, simbol, vzorec ali drugo razlikovanje.',
  r: [
    'Zelena ali rdeča obroba sporoča pravilnost samo uporabniku, ki barvi razlikuje in pozna njun pomen. Kontrast in neodvisnost od barve sta različna pregleda: tudi dobro kontrastna rdeča in zelena ne zagotovita razumljivega sporočila.'
  ],
  pr: 'Namesto same rdeče obrobe ob odgovoru 8 na vprašanje 3 + 4: »Odgovor 8 ni pravilen. Preštej še enkrat: 3 in še 4.« Besedilo prenese pomen, usmeritev doda pedagoško uporabnost.',
  past: '»Pritisni rdeči gumb« kot edino navodilo.',
  rel: ['kontrast-besedila', 'poudarjanje', 'dostopna-povratna'],
  vir: 'P06, poglavje 5'
},
{
  id: 'tipkovnica', p: 'p06', s: 'F', t: 'Dostop s tipkovnico', aka: ['2.1.1', '2.1.2'],
  d: 'Vse funkcije morajo biti dosegljive prek tipkovnice (WCAG 2.1.1, A), uporabnik pa ne sme obtičati v pasti za tipkovnico (2.1.2, A).',
  r: [
    'Tipkovnični dostop je pomemben tudi za druge načine upravljanja: nekateri programi za pregledovanje, zaslonske tipkovnice in glasovno upravljanje uporabljajo tipkovnični vmesnik. Delovanje brez miške je izhodišče za Lukovo stikalo, ni pa zagotovilo, da bo vse delovalo z njegovimi nastavitvami.'
  ],
  pr: '»Oddaj« ni dosegljiv s tipkovnico → 2.1.1 → uporabimo pravi gumb z vidnim fokusom → s Tab dosežemo gumb in z Enter oddamo, nato preverimo še Lukovo stikalo.',
  past: 'Uspeh s tipkovnico razglasiti za uspeh s stikalom.',
  rel: ['fokus-izbira-aktiviranje', 'preizkus-tipkovnica', 'vlecenje'],
  vir: 'P06, poglavje 6',
  lit: [{ t: 'W3C: Understanding SC 2.1.1', u: 'https://www.w3.org/WAI/WCAG22/Understanding/keyboard.html' }]
},
{
  id: 'fokus-izbira-aktiviranje', p: 'p06', s: 'F', t: 'Fokus, izbira in aktiviranje',
  aka: ['Vidni fokus', '2.4.3', '2.4.7', '2.4.11'],
  d: 'Tri različna dejanja: fokus kaže, kje bo uporabnik ukrepal; izbira, katera možnost je označena; aktiviranje sproži dejanje.',
  r: [
    'Tipka Tab praviloma premakne fokus naprej, Shift + Tab nazaj. Gumbe aktiviramo z Enter ali preslednico, pri skupinah izbir uporabljamo tudi puščice. Preverimo dejansko obnašanje izbranega kontrolnika.',
    'Fokus mora slediti smiselnemu vrstnemu redu (2.4.3, A) in biti viden (2.4.7, AA). Po 2.4.11 (AA) fokusirani element ne sme biti v celoti zakrit z avtorjevo vsebino, na primer s pasico; popolna nezakritost je strožja zahteva 2.4.12 (AAA).'
  ],
  pr: 'V preizkusu: okvir fokusa označuje mesto delovanja, pika izbrano možnost, šele gumb odda izbiro.',
  past: 'Premik fokusa na odgovor razumeti kot oddajo odgovora.',
  rel: ['tipkovnica', 'netekstovni-kontrast', 'preizkus-tipkovnica'],
  vir: 'P06, poglavje 6'
},
{
  id: 'vlecenje', p: 'p06', s: 'F', t: 'Vlečenje in alternativa', aka: ['Premiki z vlečenjem', '2.5.7'],
  d: 'Funkcija, ki zahteva vlečenje, mora imeti možnost z enim kazalcem brez vlečenja, razen če je vlečenje bistveno (WCAG 2.5.7, AA).',
  r: [
    'Sama tipkovnična alternativa tega merila ne izpolni: preverimo tudi dva ločena dotika ali klika. Tipkovnični dostop pregledamo posebej.',
    'Pri razvrščanju učenec najprej izbere predmet, nato cilj. Funkcija tako ni odvisna od neprekinjenega vlečenja.'
  ],
  pr: 'Luka ne more izvesti vlečenja → 2.5.7 in 2.1.1 → resnost V → izbira simbola in cilja v dveh korakih → preizkus s tipkovnico in nato z Lukovim stikalom.',
  past: 'Misliti, da je tipkovnična pot dovolj za uporabnika dotika.',
  rel: ['razvrscanje-brez-vlecenja', 'velikost-cilja', 'tipkovnica'],
  vir: 'P06, poglavje 6',
  lit: [{ t: 'W3C: Understanding SC 2.5.7', u: 'https://www.w3.org/WAI/WCAG22/Understanding/dragging-movements.html' }]
},
{
  id: 'velikost-cilja', p: 'p06', s: 'F', t: 'Velikost cilja', aka: ['2.5.8', '2.5.5'],
  d: 'Cilj kazalca mora meriti najmanj 24 × 24 CSS pik ali izpolnjevati izjemo (WCAG 2.5.8, AA); strožje merilo 2.5.5 (AAA) določa 44 × 44 CSS pik.',
  r: [
    'Izjeme vključujejo zadosten razmik (krogi s premerom 24 CSS pik okoli središč manjših ciljev ne smejo sekati drugih ciljev ali krogov), enakovreden dovolj velik kontrolnik na isti strani, povezave v tekočem besedilu, nespremenjene kontrolnike brskalnika in bistveno obliko.',
    'Minimalni prag standarda ni priporočilo za optimalno velikost pri vsakem učencu. Pri pregledovanju s stikalom so pomembni tudi število možnosti, vrstni red in hitrost.'
  ],
  pr: 'V poziv za aplikacijo (P10) zapišemo gumbe vsaj 44 × 44 px in nato z učencem preverimo izbiro in popravek z njegovim načinom upravljanja.',
  past: 'Prag 24 × 24 razumeti kot priporočeno velikost za vse.',
  rel: ['vlecenje', 'css-piksel', 'dostopna-aplikacija'],
  vir: 'P06, poglavji 6 in 9'
},
{
  id: 'casovna-omejitev', p: 'p06', s: 'F', t: 'Prilagodljiv čas', aka: ['Časovna omejitev', '2.2.1'],
  d: 'Pri nebistveni časovni omejitvi mora uporabnik imeti možnost izklopa pred začetkom, nastavitve na vsaj desetkratnik ali podaljševanja po opozorilu (WCAG 2.2.1, A).',
  r: [
    'Pri podaljševanju mora biti za preprosto dejanje na voljo vsaj 20 sekund in možnost vsaj desetih podaljšanj. Merilo vsebuje izjeme.',
    'Pri cilju »prepozna simbol« kratek rok meri predvsem hitrost upravljanja, zato je najpreprostejša ustrezna rešitev lahko odstranitev omejitve. Kadar je hitrost del cilja (npr. tekoče branje), natančno opredelimo cilj, pogoje in utemeljitev; sam obstoj časovnika ne dokazuje nujnosti.'
  ],
  pr: 'Trideset sekund za tri odgovore: Luka zaradi pregledovanja zamudi rok, čeprav cilj ni hitrost → odstranimo omejitev → preverimo samostojno reševanje v njegovem tempu.',
  past: 'Ohraniti časovnik, ker je bil v predlogi.',
  rel: ['dostopna-povratna', 'linearno-pregledovanje'],
  vir: 'P06, poglavje 6',
  lit: [{ t: 'W3C: Understanding SC 2.2.1', u: 'https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable.html' }]
},
{
  id: 'preverjevalnik', p: 'p06', s: 'G', t: 'Samodejni preverjevalnik dostopnosti', aka: ['WAVE', 'Lighthouse'],
  d: 'Orodje, ki opozori na nekatere tehnične težave, ne more pa samo presoditi vseh pomenov in okoliščin; je pomoč pri pregledu, ne potrdilo o dostopnosti.',
  r: [
    'V predavanju WAVE na istem spletišču pokaže štirinajst napak, Lighthouse pa oceno 72/100. To sta prikaza različnih postopkov; ne pomenita, da je vsebina dostopna za določen odstotek učencev, in ne povesta, ali učenec doseže cilj.',
    'Obstoj nadomestnega besedila ne pomeni, da je opis uporaben; pravilno prepoznan gumb ne pove, ali je navodilo razumljivo za učenca, ki ne bere.'
  ],
  pr: 'Zapis »WAVE ne pokaže napake« je ožja ugotovitev kot »Učenec je s tipkovnico izbral in oddal odgovor«.',
  past: 'Oceno orodja prebrati kot odstotek dostopnosti.',
  rel: ['rocni-preizkus', 'dokaz-popravka'],
  vir: 'P06, poglavje 7'
},
{
  id: 'rocni-preizkus', p: 'p06', s: 'G', t: 'Ročni in uporabniški preizkus',
  d: 'Ročni pregled: nalogo opravimo brez miške, z bralnikom zaslona in s povečavo; uporabniški preizkus: opazujemo, kaj naredi učenec s svojo tehnologijo.',
  r: [
    'Vprašanja »Kje sem?«, »Kaj zdaj?« in »Ali deluje?« usmerijo pozornost v orientacijo, naslednji korak in odziv sistema. Opazujemo oklevanje, vračanje in potrebo po razlagi. Ponujeno pomoč zabeležimo; izvedbe s pomočjo ne opišemo kot samostojne.',
    'V delavnici si vloge razdelimo: tipkovnica, fokus, vlečenje in čas (Luka); naslovi, opisi in imena (Tim); povečava, kontrast in barva (Ana, Nejc); varuh cilja. Vloge v pregledu ne nadomestijo preizkusa z učencem.'
  ],
  pr: 'Pred izvedbo zapišemo načrtovani preizkus, po izvedbi opaženi izid. Če Luki naloge še nismo ponudili, ne moremo zapisati, da jo je uspešno opravil.',
  past: 'Načrt preizkusa predstaviti kot opravljen dokaz.',
  rel: ['preverjevalnik', 'dokaz-popravka', 'preizkus-tipkovnica'],
  vir: 'P06, poglavji 7 in 8'
},
{
  id: 'dokaz-popravka', p: 'p06', s: 'G', t: 'Dokaz uporabnosti popravka',
  d: 'Opis dejansko izvedenega preizkusa in opaženega delovanja, skupaj z okoliščinami ter omejitvami.',
  r: [
    'Koristen zapis: »V brskalniku na šolskem računalniku sem s Tab dosegel vse izbire, s tipkovnico izbral odgovor in ga oddal; fokus je ostal viden.« Pri uporabniškem preizkusu dodamo, kaj je naredil učenec, katero podporo je uporabljal in ali je potreboval pomoč.',
    'Omejitev poveča natančnost ugotovitve: »Luka s stikalom na šolskem računalniku odgovori 3/3. Na tablici še ni bilo preverjeno.« To ne pomeni, da lahko odložimo odpravo že znane napake.'
  ],
  pr: 'Izhodni listek: »Gumb Oddaj ni dosegljiv s tipkovnico → 2.1.1 → pravi gumb z vidnim fokusom → s Tab in Enter oddamo odgovor. Omejitev: preizkus s stikalom še ni izveden.«',
  past: 'Iz enega uspešnega preizkusa sklepati »naloga deluje za vse«.',
  rel: ['rocni-preizkus', 'dnevnik-pregleda', 'omejen-sklep'],
  vir: 'P06, poglavje 7'
},
{
  id: 'dnevnik-pregleda', p: 'p06', s: 'G', t: 'Dnevnik pregleda in prenove',
  d: 'Tabela, ki za vsako oviro zapiše, koga ovira, kje nastane, katero merilo ali načelo jo naslavlja, popravek, resnost in način preverjanja.',
  r: [
    'Resnost: **V**, kadar učenec naloge ne more opraviti; **S**, kadar jo opravi s težavo ali pomočjo; **N**, kadar težava moti, a izvedbe ne prepreči. To je delovna lestvica dejavnosti, ne razvrstitev ravni WCAG.',
    'Vrstniška presoja preveri: cilj ostane enak; popravek ne razkrije rešitve; dokaz vsebuje dejanje uporabnika; omejitve so navedene.'
  ],
  pr: 'Sedem izhodiščnih ovir Lukove e-naloge: naslov je navaden odstavek; slika brez uporabnega opisa; svetlo sivo navodilo; vlečenje majhnih simbolov; »Oddaj« ni dosegljiv in fokus ni viden; rezultat sporoča samo barva; trideset sekund za tri odgovore.',
  past: 'Zapisati popravek brez načina, kako ga bomo preverili.',
  rel: ['wcag', 'dokaz-popravka', 'rocni-preizkus'],
  vir: 'P06, poglavje 8'
},
{
  id: 'povecava-preoblikovanje', p: 'p06', s: 'H', t: 'Povečava in preoblikovanje', aka: ['Reflow', '1.4.4', '1.4.10'], globlje: true,
  d: 'Besedilo mora biti mogoče povečati do 200 % brez izgube vsebine ali funkcij (1.4.4, AA); vsebina se mora preoblikovati do širine 320 CSS pik brez drsenja v dveh smereh (1.4.10, AA).',
  r: [
    'Širina 320 CSS pik ustreza 400-odstotni povečavi pri izhodiščni širini 1280 CSS pik. Deli, ki za pomen nujno potrebujejo dvodimenzionalno postavitev (npr. nekatere tabele), imajo izjemo.',
    'Pri Ani preverimo, ali po povečavi še vidi celotno navodilo in doseže gumb.'
  ],
  pr: 'Pri učnem preizkusu »besedilo 200 %« v laboratoriju končno presojo opravimo tudi z dejanskim povečanjem brskalnika (Ctrl ali Cmd in +).',
  past: 'Povečavo preveriti le tako, da je slika večja, ne pa ali se gumb ali podnapis odreže.',
  rel: ['razmiki-besedila', 'css-piksel', 'predvajalnik'],
  vir: 'P06, poglavje 9 (izbirna poglobitev)'
},
{
  id: 'razmiki-besedila', p: 'p06', s: 'H', t: 'Razmiki besedila', aka: ['1.4.12'], globlje: true, poskus: 'razmiki',
  d: 'Vsebina mora prenesti uporabnikove nastavitve razmikov brez izgube vsebine ali funkcij: vrstice 1,5-kratnik, odstavki 2-kratnik, črke 0,12-kratnik in besede 0,16-kratnik velikosti pisave (1.4.12, AA).',
  r: [
    'Merilo ne zahteva, da avtor vse te razmike nastavi privzeto; preverja, ali vsebina prenese uporabnikovo spremembo. Začetni razmik ni isto kot preizkus WCAG.',
    'Tipična ovira je polje z omejeno višino, ki pri večjih razmikih odreže navodilo.'
  ],
  pr: 'V laboratoriju »Dostopno e-gradivo« vključimo preizkus razmikov in pregledamo vse besedilo, gumbe in navodila: nič ne sme izginiti ali postati neuporabno.',
  past: 'Misliti, da merilo predpisuje privzeti videz besedila.',
  rel: ['povecava-preoblikovanje', 'berljivost-pisave'],
  vir: 'P06, poglavje 9; učni laboratorij Dostopno e-gradivo',
  lit: [{ t: 'W3C: Understanding SC 1.4.12', u: 'https://www.w3.org/WAI/WCAG22/Understanding/text-spacing.html' }]
},
{
  id: 'css-piksel', p: 'p06', s: 'H', t: 'CSS piksel', globlje: true,
  d: 'Merska enota prikaza v spletnem vmesniku; ni nujno enaka fizični slikovni točki zaslona.',
  r: [
    'Velikosti ciljev, širine prikaza in pisav v WCAG so izražene v CSS pikah. Pri izbiri za učenca preverimo dejansko velikost, razmik in način upravljanja.'
  ],
  pr: 'Gumb 44 × 44 CSS pik je na telefonu z gostim zaslonom sestavljen iz veliko več fizičnih točk.',
  past: 'CSS piksle enačiti s fizičnimi točkami zaslona.',
  rel: ['velikost-cilja', 'povecava-preoblikovanje'],
  vir: 'P06, poglavje 9'
},
{
  id: 'dostopni-dokumenti', p: 'p06', s: 'H', t: 'Dostopni dokumenti', aka: ['WCAG2ICT', 'DOCX', 'PPTX', 'PDF'], globlje: true,
  d: 'Pri nespletnih dokumentih preverimo sloge naslovov, sezname, glave tabel, opise, pri predstavitvah še naslove diapozitivov in bralni vrstni red, pri PDF oznake, vrstni red in besedilo.',
  r: [
    'WCAG2ICT je informativni dokument W3C (2025), ki pojasnjuje uporabo meril WCAG pri nespletnih dokumentih in programski opremi; sam ni normativni standard.',
    'Sken, ki vsebuje samo sliko strani, nima strojno berljivega besedila; OCR ga lahko doda, vendar ne zagotovi pravilne strukture. Pregledamo končno datoteko, ki jo učenec prejme, ker izvoz lahko spremeni dostopnost.'
  ],
  pr: 'Sara potrebuje datoteko, po kateri se lahko premika. Popravljen izvirnik z naslovi in pomensko alternativo grafu je ustreznejši od večje fotografije.',
  past: 'Preveriti izvorni dokument in ne izvožene datoteke.',
  rel: ['pomenska-struktura', 'ocr', 'pretvorba-preimenovanje'],
  vir: 'P06, poglavje 9'
},
{
  id: 'berljivost-pisave', p: 'p06', s: 'H', t: 'Berljiva pisava in postavitev', aka: ['1.4.8'], globlje: true,
  d: 'Izberemo pisavo s šumniki, ustrezno velikost in jasno obliko; pomagajo pregledni odstavki, levo poravnano besedilo in obvladljiva dolžina vrstic.',
  r: [
    'Merilo 1.4.8 (AAA) med drugim obravnava največ 80 znakov v vrstici, poravnavo brez obojestranskega raztezanja in razmik vrstic. WCAG ne določa ene obvezne pisave ali univerzalne začetne velikosti.',
    'Pravilo »brezserifna pisava je vedno najboljša« je preveč poenostavljeno; pomembna sta prikaz in dejanska uporaba.'
  ],
  pr: 'V laboratoriju »Dostopno e-gradivo« so 18 px, širina 64 ch in razmik 1,6 začetna priporočila, ne zahteve WCAG.',
  past: 'Iskati eno »pravo« pisavo za vse učence.',
  rel: ['razmiki-besedila', 'kodiranje-znakov'],
  vir: 'P06, poglavje 9; učni laboratorij Dostopno e-gradivo'
},
{
  id: 'zdsma-en301549', p: 'p06', s: 'H', t: 'ZDSMA in EN 301 549', globlje: true,
  d: 'ZDSMA ureja dostopnost spletišč in mobilnih aplikacij zavezancev javnega sektorja; evropski standard EN 301 549 vsebuje zahteve dostopnosti IKT in v različici V4.1.1 temelji na WCAG 2.2.',
  r: [
    'ZDSMA ima izjemo za vrtce, osnovne in srednje šole, ki pa ne zajema osnovnih informacij o zavodu, vpisa in drugih upravnih informacij, na primer koledarja in urnikov. Zavezanec na obvestilo ali prošnjo odgovori v osmih dneh; če vsebinskega odgovora še ne more dati, v tem roku sporoči predvideni čas in utemelji zamudo.',
    'Objava standarda in objava harmoniziranega sklica v Uradnem listu EU sta ločena koraka; za pravno presojo preverimo veljavni sklic in področje uporabe predpisa.'
  ],
  pr: 'Šolski koledar in urnik na spletni strani šole sta upravni informaciji, za katere izjema ne velja.',
  past: 'Izjemo za šole razumeti kot izjemo za vse vsebine šolske spletne strani.',
  rel: ['wcag', 'ravni-skladnosti'],
  vir: 'P06, poglavje 9'
}
);
