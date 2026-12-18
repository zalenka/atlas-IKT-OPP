/* P09 · Podporna tehnologija */
window.ATLAS.pojmi.push(
{
  id: 'podporna-tehnologija', p: 'p09', s: 'A', t: 'Podporna tehnologija', aka: ['PT', 'Assistive technology'],
  d: 'Pripomočki ter z njimi povezani sistemi in storitve, ki človeku pomagajo ohraniti ali izboljšati zmožnost opravljanja dejavnosti; pri pouku njeno vlogo razberemo iz povezave med učencem, nalogo in oviro.',
  r: [
    'Iz stavka »učenec je uporabljal telefon« ne izvemo, koliko je opravil sam: fotografijo je morda posnel sošolec, glasno branje vključil učitelj, ali pa je učenec sam poiskal navodilo, ga poslušal po delih in izvedel vse korake. Naprava je ista, učenčeva vloga pa različna. Vlogo pripomočka pojasnimo s stavkom, ki pove, katero oviro je učenec z njim premagal in kaj je nato opravil sam.',
    'Isti telefon ima lahko pri eni nalogi običajno, pri drugi pa podporno vlogo. Sam nakup naprave ni celotna podpora; potrebni so še [sistem in storitev](#/pojem/pripomocek-sistem-storitev).',
    'V Sloveniji odločba o usmeritvi po ZUOPP-1 vsebuje tudi prilagoditve prostora in opreme ter uporabo prilagojene in pomožne izobraževalne tehnologije.'
  ],
  pr: 'Pri poskusu »Kaj se raztopi v vodi?« učenec prebere ali posluša navodilo, opravi korak, zabeleži opažanje in ga pojasni skupini. Najprej določimo, pri katerem dejanju nastane ovira.',
  past: 'Podporo enačiti z nakupom ali s fizično predajo naprave.',
  rel: ['pripomocek-sistem-storitev', 'dostop-do-naloge', 'veriga-dostopa', 'individualna-podpora', 'sett', 'zuopp'],
  vir: 'P09, razširjeni vodič, 1. poglavje (PDF, str. 2–7); Študijska literatura L1',
  lit: [{ t: 'WHO (2024): Assistive technology', u: 'https://www.who.int/news-room/fact-sheets/detail/assistive-technology' }]
},
{
  id: 'pripomocek-sistem-storitev', p: 'p09', s: 'A', t: 'Pripomoček, sistem in storitev',
  aka: ['Sistem podpore', 'Storitev podpore', 'Pripomoček'],
  d: 'Tri plasti podpore: pripomoček je izdelek ali program, sistem je povezava naprav, programov, nastavitev in gradiva, ki skupaj omogoči dejanje, storitev pa izbira, uvajanje, učenje uporabe, pomoč in vzdrževanje.',
  r: [
    'Da učenec posluša navodilo, mora delovati vse troje. **Pripomoček**: telefon s funkcijo glasnega branja. **Sistem**: navodilo je besedilo, ki ga program lahko prebere, izbran je slovenski glas, učenec doseže gumbe za začetek, premor in ponovitev; če učitelj pošlje samo fotografijo lista, je potreben še korak prepoznavanja besedila. **Storitev**: z učencem izberemo rešitev, ga naučimo funkcij in določimo, kdo pomaga ob težavi in skrbi za opremo.',
    'Ko se glas ne oglasi, ima to več možnih razlag: ali je besedilo mogoče izbrati, ali je nastavljen pravi jezik, ali učenec ve, kako po premoru nadaljuje. Vsako vprašanje vodi do drugega ukrepa; nakup druge naprave bi nekatere težave pustil nedotaknjene.'
  ],
  pr: 'Učenka na digitalnem zemljevidu po povečavi izgubi izhodišče. Storitev, ki ji pomaga in ji prepusti izbiro poti: učitelj z njo vadi prehajanje med celotnim zemljevidom in povečanim izsekom.',
  past: 'Ob težavi takoj zamenjati napravo, ne da bi preverili sistem in storitev.',
  rel: ['podporna-tehnologija', 'veriga-dostopa', 'tts', 'zaslonsko-povecevalo'],
  vir: 'P09, razširjeni vodič, 1. poglavje (PDF, str. 2–7)',
  lit: [{ t: 'WHO (2024): Assistive technology', u: 'https://www.who.int/news-room/fact-sheets/detail/assistive-technology' }]
},
{
  id: 'dostop-do-naloge', p: 'p09', s: 'A', t: 'Dostop do naloge in vsebinski namig',
  aka: ['Dostop do naloge', 'Vsebinski namig'],
  d: 'Dostop do naloge pomeni, da učenec zazna navodilo, opravi dejanje in izrazi odgovor; vsebinski namig ga usmeri k rešitvi ali mu jo razkrije in s tem spremeni, kaj učenec pokaže sam.',
  r: [
    'Pri poskusu, v katerem učenec primerja sol in pesek v vodi, ločimo tri korake: **navodilo** (prebere, posluša ali spremlja po slikah), **izvedbo** (primerja vzorca in zabeleži opažanje) in **razlago** (pove, zapiše ali s simboli sporoči, po čem se vzorca razlikujeta). Če učenec navodilo posluša, primerjavo še vedno opravi sam.',
    'Če mu posnetek že pove, kaj bo opazil, je prejel vsebinski namig; zabeležimo, kdaj ga je dobil. Ustreznost pomoči presodimo ob vsakem cilju posebej: pri uri branja, kjer je cilj razbrati besedo iz črk, poslušanje iste besede ne pokaže, kako jo učenec razbere.'
  ],
  pr: 'Učni cilj: »Razložim razliko med vzorcema.« Dostop: »Predvajam si navodilo in ga po potrebi ponovim.« Dokaz: »Pokažem opažanji in ju povežem s svojo razlago.«',
  past: 'Isti pripomoček oceniti kot ustrezen za vse učne cilje ali vsako pomoč šteti za dostop.',
  rel: ['dostop-vsebinska-pomoc', 'funkcija-dostop-dosezek', 'delez-samostojnih', 'podporna-tehnologija'],
  vir: 'P09, razširjeni vodič, 1. poglavje (PDF, str. 2–7)'
},
{
  id: 'veriga-dostopa', p: 'p09', s: 'A', t: 'Veriga dostopa',
  d: 'Pot od uporabnikovega dejanja do rezultata, razdeljena na člene: vnos, povezava, program, vsebina in izhod; oviro iščemo v posameznem členu.',
  r: [
    'Če naprava slovenščine ne podpira, je to ugotovitev v členu program. Če je besedilo v PDF samo slika, je ovira v vsebini, ne v bralniku. Takšna razčlenitev nadaljuje detektiva digitalne poti iz P02.'
  ],
  pr: 'Postaja TTS: telefon prebere »Pri 25 °C voda izhlapi hitreje, npr. na polici.« Kako izgovori »°C« in »npr.«? Če bere privzeti angleški glas, je ovira v členu program (jezik glasu).',
  past: 'Vsako oviro pripisati napravi ali učencu.',
  rel: ['detektiv-poti', 'vloga-naprave', 'podporna-tehnologija'],
  vir: 'P09, del 01; postaje v simulatorju'
},
{
  id: 'vhodna-naprava-dogodek', p: 'p09', s: 'E', t: 'Vhodna naprava in dogodek', aka: ['HID', 'Pritisk in spust'],
  d: 'Vhodna naprava (npr. stikalo, ki ga računalnik vidi kot tipkovnico ali miško) posreduje dogodke; vsak pritisk sproži dva dogodka, pritisk in spust, vsak s svojim časom.',
  r: [
    'Program po nastavitvah odloči, ali pritisk šteje. Samodejna ponovitev tipke pri držanju ni nov namerni pritisk.',
    'V razredu so pogoste tri vhodne naprave: stikalo, sledilnik pogleda in tipkovnica z velikimi tipkami.'
  ],
  pr: 'Stikalo, povezano kot tipkovnica, pošlje preslednico; aplikacija jo razume kot »izberi«.',
  past: 'Dogodek enačiti z uporabnikovo namero.',
  rel: ['namera-dogodek-odziv', 'nastavitve-stikala', 'dogodek-stanje-pravilo'],
  vir: 'P09, del 01 »Od pritiska do ukaza«; simulator, zavihek 1'
},
{
  id: 'nastavitve-stikala', p: 'p09', s: 'E', t: 'Prezri ponovitev in trajanje pritiska', poskus: 'ponovitev',
  aka: ['Ignore Repeat', 'Prezri ponovitev', 'Trajanje pritiska'],
  d: 'Nastavitvi, s katerima program filtrira dogodke: prezri ponovitev ne šteje pritiska, ki pride prehitro za sprejetim; trajanje pritiska ne šteje prekratkega pritiska.',
  r: [
    '**Prezri ponovitev** (npr. 500 ms): če se nov pritisk začne prej kot v izbranem času po začetku zadnjega sprejetega pritiska, ga program prezre. Tako izločimo nenameren dvojni pritisk, lahko pa izgubimo tudi želeno hitro drugo potrditev, npr. prve črke takoj po izbiri vrstice. **Trajanje pritiska** (npr. 300 ms): ob spustu program preveri, ali je bilo stikalo pritisnjeno dovolj dolgo; zanesljiv kratek gib lahko ostane brez učinka.',
    'V dnevniku dogodkov sta vidna pritisk in spust tudi pri pritisku, ki ne šteje. Ni enega časovnega praga, ustreznega za vse: spreminjamo eno nastavitev, drugo ohranimo, in preverimo, ali nastavitev podpira namerno izbiro.'
  ],
  pr: 'Prvi sprejeti pritisk se začne ob 0 ms, drugi ob 360 ms in traja 180 ms. Pri pragu za ponovitve 500 ms je začetek prezgoden. Pri pragu 250 ms začetek ustreza, a ob zahtevanem trajanju 300 ms je pritisk prekratek. Nastavitvi odgovarjata na različni vprašanji.',
  past: 'Večje stikalo uporabiti kot rešitev težave, ki je v pravilu obdelave.',
  rel: ['namera-dogodek-odziv', 'vhodna-naprava-dogodek', 'os-aplikacija'],
  vir: 'P02, modul 3; P09, razširjeni vodič, 5. poglavje (PDF, str. 17–20, 23)'
},
{
  id: 'stikalo', p: 'p09', s: 'E', t: 'Stikalo v razredu',
  d: 'Vhodna naprava z enim (ali več) aktivacijskimi dogodki, ki jo v razredu uporabljamo za vzrok–posledico, predvajanje enega sporočila ali izbiro.',
  r: [
    'Vzrok–posledica: pritisk sproži dogodek (npr. glasbo); namenski pritisk je lahko relevanten dokaz, če je to cilj. Eno sporočilo: komunikator, kot je BIGmack, predvaja posneto sporočilo. Izbira: s pregledovanjem učenec izbira med več možnostmi.',
    'Pregled raziskav (Roche idr., 2015; 18 študij) je poročal o dosledno pozitivnih izsledkih pri uporabi stikal; učinek pri konkretnem učencu kljub temu preverimo.'
  ],
  pr: 'Učenka s stikalom sproži predvajanje pesmi; cilj je namenski pritisk. Pri drugem cilju (izbira med dvema sporočiloma) potrebujemo pregledovanje in drugačen dokaz.',
  past: 'Uporabo stikala šteti za nižjo raven kompetence.',
  rel: ['linearno-pregledovanje', 'ravni-digcomp', 'nastavitve-stikala'],
  vir: 'P09 v3, prosojnica 7'
},
{
  id: 'sledenje-pogledu', p: 'p09', s: 'E', t: 'Sledenje pogledu', aka: ['Midas touch', 'Čas zadrževanja'],
  d: 'Alternativni vnos, pri katerem kamera sledi pogledu; izbiro običajno sproži zadrževanje pogleda (čas zadrževanja) ali drug signal.',
  r: [
    'Težava »Midasovega dotika«: če bi vse, kar pogledamo, sprožilo dejanje, bi uporabnik izbiral nenamerno. Zato nastavljamo čas zadrževanja in velikost ciljev. Potrebni so individualni preizkus, kalibracija in primerna postavitev; spremembe položaja, svetlobe in utrujenosti vplivajo na delovanje.',
    'Majhna študija (Borgestig idr., 2017; 10 otrok, brez kontrolne skupine) je poročala o doseženih 35 od 58 ciljev po 9–10 mesecih; rezultata ne posplošujemo.'
  ],
  pr: 'Učenec z gibi glave vodi kazalec prek kamere in pogosto zgreši. Spremenimo samo osvetlitev in primerjamo napačne izbire, trajanje in njegov opis napora (P02, primer 4).',
  past: 'Opremo šteti za zagotovilo primernosti za vsako nalogo ali uporabnika.',
  rel: ['vhodna-naprava-dogodek', 'velikost-cilja', 'nadzorovan-preizkus'],
  vir: 'P09 v3, prosojnica 8'
},
{
  id: 'tts', p: 'p09', s: 'D', t: 'Besedilo v govor', aka: ['TTS', 'Sinteza govora', 'Branje na glas'],
  d: 'Pretvorba digitalnega besedila v sintetizirani govor; omogoča poslušanje besedila, ki ima besedilno plast.',
  r: [
    'Potrebujemo besedilno plast, primeren glas (jezik) in nadzor predvajanja: ustavitev, ponovitev, izbiro odstavka, hitrost. TTS ne zapisuje narekovane razlage in ne »bere« slike brez dodatne obdelave (OCR).',
    'Pri pretvorbi preverimo ohranitev pomena, na primer izgovor enot in okrajšav. Primeri orodij v slovenščini: Potopni bralnik, eBralec. Metaanaliza (Wood idr., 2018; 22 študij) je za branje s podporo TTS poročala o majhnem do zmernem povprečnem učinku (d = 0,35) na bralno razumevanje.'
  ],
  pr: 'Eva prebere dolgo besedilo počasi; pri predmetni nalogi z vodenim poslušanjem po odsekih primerja odnose med organizmi. Uspeh pri vsebini ni dokaz izboljšanja dekodiranja, ki ga vadi posebej.',
  past: 'Zamenjati TTS in prepoznavanje govora ali poslušanje enačiti z razumevanjem.',
  rel: ['bralnik-zaslona', 'stt', 'funkcija-dostop-dosezek', 'glas'],
  vir: 'P01, »Funkcija, dostop in učinek«; P09, razširjeni vodič, 4. poglavje (PDF, str. 13–16)'
},
{
  id: 'zaslonsko-povecevalo', p: 'p09', s: 'B', t: 'Zaslonsko povečevalo', aka: ['Povečevalo'],
  d: 'Program, ki poveča prikaz izbranega dela zaslona; z večjo povečavo uporabnik lažje razbere črke, hkrati pa vidi manjši del strani.',
  r: [
    'Če besedilo sega daleč čez rob vidnega območja, se mora uporabnik pri vsaki vrstici vračati na začetek. Preverimo, ali se vrstice ob povečavi prilagodijo širini okna in ali po pomiku še najde zaporedno številko koraka.',
    'Pri zemljevidih in shemah pomaga pregledni prikaz celote ob povečanem izseku in dostopen gumb za vrnitev na izhodišče.'
  ],
  pr: 'Na učnem listu so naslov »Potek«, oštevilčeni koraki in gumb »Pošlji«. Učenka s povečevalom razbere besedilo drugega koraka, po pomiku pa ne ve več, kateri korak bere.',
  past: 'Večjo povečavo šteti za vedno boljšo.',
  rel: ['povecava-preoblikovanje', 'bralnik-zaslona', 'pripomocek-sistem-storitev'],
  vir: 'P09, razširjeni vodič, 2. poglavje (PDF, str. 4, 7–9)'
},
{
  id: 'bralnik-zaslona', p: 'p09', s: 'B', t: 'Bralnik zaslona', aka: ['Dostopnostno drevo', 'NVDA'],
  d: 'Program, ki omogoča branje in krmarjenje po elementih vmesnika z govorom ali brajevo vrstico; informacije dobi iz programske strukture (dostopnostnega drevesa).',
  r: [
    'Za razliko od TTS bralnik zaslona omogoča tudi orientacijo in upravljanje po naslovih, povezavah, poljih in gumbih. Potrebuje smiselno strukturo, imena kontrolnikov in tipkovnični dostop.',
    'Če je učitelj »Potek« označil kot naslov, lahko učenka do njega skoči po naslovih; pri gumbu sliši na primer »Pošlji, gumb«. Beseda, ki je samo povečana in odebeljena, je za videčega bralca naslov, v seznamu naslovov bralnika zaslona pa je morda ni.',
    'Nedostopna vsebina ne postane dostopna z menjavo bralnika: ovira je v izvornem gradivu. Dejanski vrstni red izgovorjave je odvisen od bralnika in nastavitev.'
  ],
  pr: 'Ema s TTS posluša odstavek, a ne najde razdelka »Potek« in gumba »Pošlji«. Preizkusimo bralnik zaslona, ki sporoča naslove in gumbe, in preverimo, ali ima gradivo strukturo in poimenovan gumb.',
  past: 'Oviro pripisati učenki ali pripomočku, preden pregledamo izvorno gradivo.',
  rel: ['tts', 'brajeva-vrstica', 'zaslonsko-povecevalo', 'pomenska-struktura', 'ime-vloga-stanje', 'dostopni-dokumenti'],
  vir: 'P09, razširjeni vodič, 2. poglavje (PDF, str. 4, 7–9); zgodba Sara',
  lit: [{ t: 'W3C WAI: Tools and Techniques', u: 'https://www.w3.org/WAI/people-use-web/tools-techniques/' }]
},
{
  id: 'brajeva-vrstica', p: 'p09', s: 'B', t: 'Brajeva vrstica',
  d: 'Naprava, ki besedilo, ki ga posreduje bralnik zaslona, prikaže z otipljivimi brajevimi znaki; ob pomiku na naslednji del besedila se vzorec pik spremeni.',
  r: [
    'Uporabnik s prsti bere zapis in lahko na primer preveri, kako je zapisana posamezna beseda. Ker brajeva vrstica prikazuje, kar posreduje bralnik zaslona, so tudi zanjo pomembni pravilno označeni naslovi in smiselno poimenovani gumbi.'
  ],
  pr: 'Učenka v navodilu za poskus preveri zapis besede »raztopina« znak za znakom, kar bi pri poslušanju težje naredila.',
  past: 'Brajevo vrstico obravnavati kot samostojen program, neodvisen od strukture gradiva.',
  rel: ['bralnik-zaslona', 'pomenska-struktura', 'ime-vloga-stanje'],
  vir: 'P09, razširjeni vodič, 2. poglavje (PDF, str. 4, 7–9)'
},
{
  id: 'oddaljeni-mikrofon', p: 'p09', s: 'B', t: 'Oddaljeni mikrofon', aka: ['Sistem FM', 'Daljinski mikrofon'],
  d: 'Mikrofon blizu govorca, ki njegov govor prenese v združljiv slušni pripomoček poslušalca.',
  r: [
    'Če je mikrofon pri učitelju, ima učenec boljši dostop do njegovega glasu, pri skupinskem delu pa lahko presliši vprašanje ali dogovor sošolcev. Zato posebej opazujemo oba dela ure in se dogovorimo, kako bodo do njega prišli prispevki vrstnikov: govorijo po vrsti, se obrnejo proti njemu in ključni dogovor zapišejo.',
    'Med prikazom v živo učitelj govori obrnjen proti razredu in pusti čas, da učenec prebere navodilo in nato pogleda poskus. [Podnapise](#/pojem/podnapisi) in prepis preverimo pri strokovnih izrazih, količinah in zanikanjih.'
  ],
  pr: 'Učenec po oddaljenem mikrofonu dobro sliši učiteljico, pri skupinskem delu pa zgreši predloge sošolcev. Sošolci govorijo po vrsti in sproti zapišejo predloge na skupni list.',
  past: 'Iz dobrega slišanja učitelja sklepati, da učenec sledi tudi pogovoru v skupini.',
  rel: ['podnapisi', 'situacijska-ovira', 'pripomocek-sistem-storitev'],
  vir: 'P09, razširjeni vodič, 2. poglavje (PDF, str. 4, 7–9)'
},
{
  id: 'stt', p: 'p09', s: 'D', t: 'Govor v besedilo', aka: ['STT', 'Narek', 'Prepoznavanje govora'],
  d: 'Zajem govora v predlog besedilnega zapisa, ki ga uporabnik preveri in po potrebi popravi.',
  r: [
    'Potrebujemo mikrofon, podporo jeziku (v nekaterih orodjih je slovenščina predogledni jezik z manjšo natančnostjo in ločili), preizkus hrupa in zasebnosti. Narek ne zagotovi pravilnega prepisa ali dobre vsebinske razlage.',
    'Del preizkusa je učenčev pregled in popravek zapisa, ne le nastanek besedila. Ista funkcija lahko v tišini in med skupinskim pogovorom da drugačen rezultat.'
  ],
  pr: 'Učenka narekuje »Pesek se ni raztopil«, zapis pa se glasi »Pesek se je raztopil«: pomen se je spremenil. »25 °C« zapisano kot »25 stopinj Celzija« pa pomena ne spremeni.',
  past: 'Uspeh učiteljevega prikaza v tišini šteti za dokaz delovanja med skupinskim poskusom.',
  rel: ['tts', 'wer', 'samodejni-podnapisi', 'tri-ravni'],
  vir: 'P09, razširjeni vodič, 4. poglavje (PDF, str. 13–16); primer Tina'
},
{
  id: 'ocr', p: 'p09', s: 'D', t: 'Optično prepoznavanje znakov', aka: ['OCR'],
  d: 'Obdelava, ki iz slike besedila predlaga besedilni zapis; lahko vsebuje napake v znakih, številkah in vrstnem redu.',
  r: [
    'OCR je vmesni korak, ne potrditev dostopnosti. Prepoznano besedilo primerjamo z izvirnikom in preverimo vrstni red povedi in stolpcev ter izpuščene, dodane ali spremenjene informacije. Tabela se lahko premeša.',
    'Visok delež prepoznanih besed ne zagotovi pravilnega poteka navodila. Če zajem dveh stolpcev ni zanesljiv, preizkusimo ločen zajem stolpca ali pripravljeno besedilno različico.'
  ],
  pr: 'Računalnik tekoče prebere »Dodaj sol. Zapiši sklep. Premešaj.«, v izvirniku pa je mešanje pred sklepom. Najprej preberemo prepoznano besedilo brez govora: če je vrstni red napačen že tam, popravimo razporeditev (npr. ločen zajem stolpcev). Sprememba glasu ne popravi premešanih stolpcev.',
  past: 'Ustreznost presoditi po tem, da ni napačno prepoznanih črk.',
  rel: ['besedilo-slika-besedila', 'wer', 'dostopni-dokumenti'],
  vir: 'P02, modul 5; P09, razširjeni vodič, 4. poglavje (PDF, str. 13–16)'
},
{
  id: 'wer', p: 'p09', s: 'D', t: 'Delež napačnih besed', aka: ['WER'], poskus: 'wer',
  d: 'Mera, ki šteje zamenjane, izpuščene in dodane besede glede na izvirnik in jih deli s številom besed izvirnika.',
  r: [
    'Na postajah P09 ločil in velikih začetnic ne štejemo. WER je uporaben povzetek, ne pove pa, ali je napaka spremenila pomen: ena zamenjana beseda lahko obrne opažanje. Razlika »°C« ↔ »stopinj Celzija« ni nujno napaka.'
  ],
  pr: '»Pesek se ni raztopil« → »Pesek se je raztopil«: ena zamenjava od štirih besed (WER 25 %), pomen pa je nasproten.',
  past: 'Nizek WER šteti za dokaz ohranjenega pomena.',
  rel: ['stt', 'ocr', 'samodejni-podnapisi'],
  vir: 'Simulator stikala in gradivo za postaje, zavihek 3'
},
{
  id: 'neposredna-posredna-izbira', p: 'p09', s: 'E', t: 'Neposredna in posredna izbira',
  d: 'Pri neposredni izbiri učenec izbere želeno možnost neposredno (dotik, miška, pogled); pri posredni izbiri (pregledovanje) označitev potuje po možnostih, učenec pa izbiro potrdi.',
  r: [
    'Pri neposredni izbiri učenec sam pokaže cilj; če težko natančno zadene majhno polje, ve, katero črko potrebuje, a je ne more vnesti. Pri pregledovanju z enim zanesljivim gibom doseže več polj, vendar mora pri samodejnem pomiku spremljati oznako in gib uskladiti z njenim prihodom.',
    'Pregledovanje ni nujno najhitrejši način; napačen tempo oteži izbiro. Komunikacijske aplikacije (npr. TD Snap) pogosto podpirajo dotik, pogled in pregledovanje.'
  ],
  pr: 'Nika na večjih poljih izbira neposredno; pri majhnih je izbira manj zanesljiva.',
  past: 'Pregledovanje izbrati samo zato, ker učenec uporablja stikalo, brez preizkusa drugih poti.',
  rel: ['linearno-pregledovanje', 'vrsticno-stolpcno', 'koracno-pregledovanje'],
  vir: 'P09, razširjeni vodič, 5. poglavje (PDF, str. 17–20)'
},
{
  id: 'oznacitev', p: 'p09', s: 'F', t: 'Označitev in čas označitve', poskus: 'pregledovanje',
  aka: ['Označitev', 'Čas označitve'],
  d: 'Označitev je en prikaz možnosti (ali cele vrstice), ki je na vrsti za izbiro; čas označitve pove, kako dolgo program pri samodejnem pregledovanju kaže posamezno možnost.',
  r: [
    'Pravila štetja na mreži 5 × 6 (30 polj, tudi presledek, brisanje in ločila): začnemo levo zgoraj, prva prikazana možnost šteje kot prva označitev, štejemo tudi cilj in predpostavimo pravočasen pritisk v prvem krogu. Če program hkrati poudari celo vrstico, je to ena označitev.',
    '**Čas označitve** ni isto kot **trajanje pritiska**: prvi določa, kako dolgo je možnost na voljo, drugi, kako dolgo mora uporabnik držati stikalo. Če učenec pogosto izbere znak neposredno za želenim, ga vprašamo, kdaj je želel pritisniti, podaljšamo čas označitve, ohranimo razporeditev in primerjamo več poskusov.',
    'Za trajanje izbire merimo dejanski čas do potrditve ter beležimo zamujene izbire in napor: če se oznaka premakne vsako sekundo, se J linearno prvič pokaže po desetih premikih.'
  ],
  pr: 'Črka N (3. vrstica, 3. stolpec): linearno 2 × 6 + 3 = 15 označitev in en pritisk; vrstično-stolpčno 3 + 3 = 6 označitev in dva pritiska. Če N linearno zamudimo, se prišteje vseh 30 polj: 45 označitev, še vedno en pritisk.',
  past: 'Ob zamujenih izbirah spremeniti razporeditev in čas hkrati, tako da ne vemo, kaj je pomagalo.',
  rel: ['linearno-pregledovanje', 'vrsticno-stolpcno', 'nastavitve-stikala', 'casovna-omejitev'],
  vir: 'P09, razširjeni vodič, 6. poglavje (PDF, str. 18–20, 33–34)'
},
{
  id: 'linearno-pregledovanje', p: 'p09', s: 'F', t: 'Linearno pregledovanje', poskus: 'pregledovanje',
  d: 'Označitev samodejno potuje po posameznih možnostih eno za drugo; učenec z enim stikalom potrdi izbiro, ko je cilj označen.',
  r: [
    'Oznaka potuje z leve na desno in po koncu vrstice na začetek naslednje. Število [označitev](#/pojem/oznacitev) do cilja je njegovo zaporedno mesto: za vsako celo prejšnjo vrstico prištejemo šest, nato polja do vključno cilja. Če vsak od 30 ciljev izberemo enkrat, prvi zahteva 1 označitev, zadnji 30; para (1 + 30), (2 + 29) … dajo 15 × 31 = 465, povprečje je 465 / 30 = **15,5**.',
    'Pregledovanje s stikalom je zaporedno označevanje možnosti, med katerimi uporabnik izbere s pritiskom (P06). Hitrost, število in vrstni red možnosti so del individualne nastavitve.'
  ],
  pr: 'J je 5. znak v 2. vrstici: 1 × 6 + 5 = 11 označitev. T je 3. znak v 4. vrstici: 3 × 6 + 3 = 21 označitev in ena pravočasna potrditev. Črko A dobimo že ob prvi označitvi.',
  past: 'Iz števila označitev sklepati, kateri način ustreza učencu.',
  rel: ['vrsticno-stolpcno', 'neposredna-posredna-izbira', 'casovna-omejitev'],
  vir: 'P09, razširjeni vodič, 6. poglavje (PDF, str. 18–20, 33–34); simulator, zavihek 2'
},
{
  id: 'vrsticno-stolpcno', p: 'p09', s: 'F', t: 'Vrstično-stolpčno pregledovanje', poskus: 'pregledovanje',
  d: 'Označitev najprej potuje po vrsticah; ko učenec potrdi vrstico, potuje po znakih v njej, učenec pa z istim stikalom potrdi znak.',
  r: [
    'Označitev cele vrstice šteje kot en korak, čeprav je poudarjenih šest polj. Število označitev je r + s (zaporedni številki vrstice in stolpca). Povprečje za mrežo 5 × 6 je (1 + 5) / 2 + (1 + 6) / 2 = 3 + 3,5 = **6,5**; polovica se pojavi le v povprečju, posamezna izbira vedno zahteva celo število. **Dve potrditvi ne pomenita dveh stikal.**',
    'To je teoretična primerjava; ne dokazuje manj napora ali krajše dejanske izvedbe. Primerjamo isti cilj, mrežo in hitrost ter beležimo pravilnost, pritiske, pomoč in učenčev občutek nadzora.'
  ],
  pr: 'J (2. vrstica, 5. stolpec): 2 + 5 = 7; T (4. vrstica, 3. stolpec): 4 + 3 = 7. Pri T porabimo dve označitvi več za vrstico in dve manj za stolpec. Pri A sta potrebni dve potrditvi (vrstica in polje), linearno pa ena označitev: povprečna prednost ne velja za vsak znak.',
  past: '»Drugi način uporablja dve stikali in je zato boljši za vsakega učenca.«',
  rel: ['linearno-pregledovanje', 'koracno-pregledovanje', 'omejen-sklep'],
  vir: 'P09, razširjeni vodič, 6. poglavje (PDF, str. 18–20, 33–34); simulator, zavihek 2'
},
{
  id: 'koracno-pregledovanje', p: 'p09', s: 'F', t: 'Koračno pregledovanje',
  d: 'Pregledovanje z dvema stikaloma: eno premakne označitev, drugo izbere; tempo določa uporabnik.',
  r: [
    'Pri samodejnem pregledovanju tempo določa nastavitev, pri koračnem uporabnik. Katera primerjava je smiselna, določi vprašanje: pot do cilja (linearno ali vrstično-stolpčno) ali nadzor tempa (samodejno ali koračno).'
  ],
  pr: 'Lukov način A: eno stikalo in samodejni pomik. Način B: dve stikali za pomik in izbiro v njegovem tempu.',
  past: 'Zamešati primerjavo poti z primerjavo nadzora tempa.',
  rel: ['vrsticno-stolpcno', 'delez-samostojnih', 'omejen-sklep'],
  vir: 'P09, razširjeni vodič, 5. in 8. poglavje (PDF, str. 17–20, 23–28)'
},
{
  id: 'fizicno-vodilo', p: 'p09', s: 'C', t: 'Fizično vodilo', aka: ['Vodilo za tipkovnico'],
  d: 'Plošča z odprtinami nad tipkami, ki usmerja gib in pomaga zadeti želeno tipko.',
  r: [
    'Napačna beseda v zapisu ima lahko vsaj dva vzroka: učenec je nameraval izbrati drugo črko, a pritisnil sosednjo tipko (napaka pri izvedbi giba), ali pa je pravilno narekoval besedo, ki jo je program napačno prepoznal (napaka pri pretvorbi). Preden predlagamo rešitev, ugotovimo, pri katerem koraku se namen in zapis razideta.',
    'Pri preizkusu vodila opazujemo, ali učenec redkeje pritisne sosednjo tipko in koliko napora zahteva daljše tipkanje.'
  ],
  pr: 'Učenec pogosto vnese sosednjo črko. Z vodilom in brez njega napiše dve primerljivi povedi; zabeležimo napake, popravke in njegov opis napora.',
  past: 'Vsako napačno črko pripisati neznanju zapisa.',
  rel: ['zaslonska-tipkovnica', 'stt', 'namera-dogodek-odziv'],
  vir: 'P09, razširjeni vodič, 3. poglavje (PDF, str. 10–12)'
},
{
  id: 'zaslonska-tipkovnica', p: 'p09', s: 'C', t: 'Zaslonska tipkovnica',
  d: 'Tipke so prikazane na zaslonu; uporabnik črko izbere z dotikom, kazalcem ali pogledom ali jo med pregledovanjem potrdi s stikalom.',
  r: [
    'Pri upravljanju s pogledom preverimo tudi, kako uporabnik potrdi nameravano izbiro in kako razveljavi nenamerno. Pri pregledovanju je razporeditev tipk del nastavitve, saj vpliva na število označitev do cilja.'
  ],
  pr: 'Učenka doma izbira naslove knjig z zaslonsko tipkovnico; pri knjižnem krožku ima za predlog omejen čas.',
  past: 'Zaslonsko tipkovnico šteti za enako dostopno ne glede na način izbire.',
  rel: ['neposredna-posredna-izbira', 'sledenje-pogledu', 'oznacitev', 'fizicno-vodilo'],
  vir: 'P09, razširjeni vodič, 3. poglavje (PDF, str. 10–12)'
},
{
  id: 'aak', p: 'p09', s: 'C', t: 'Podporna in nadomestna komunikacija (PINK)',
  aka: ['PINK', 'NDK', 'AAK', 'AAC', 'Nadomestna in dopolnilna komunikacija', 'Dopolnilna in nadomestna komunikacija', 'Augmentative and Alternative Communication'],
  d: 'Načini sporazumevanja, ki dopolnjujejo govor ali učencu omogočajo sporazumevanje po drugi poti; učenec z njimi oblikuje lastno sporočilo, vpraša, zavrne in popravi.',
  r: [
    'Učenec ni omejen na učiteljeve vnaprej pripravljene odgovore. Partner počaka na odgovor in se odzove na dejansko sporočilo. Število simbolov ni merilo kakovosti sporazumevanja; ni predpogoja, ki bi upravičil odlaganje podpore AAK.',
    'Podpora je lahko fizična (komunikacijska tabla) ali elektronska (naprava z govornim izhodom). Govorni izhod sam ne zagotovi avtonomnega sporazumevanja; kdo je oblikoval vsebino, je odvisno od možnosti, ki so bile učencu na voljo, in od pogovora.',
    'Predavanje (str. 12) uporablja izraz **podporna in nadomestna komunikacija (PINK)**; črka I označuje veznik »in«. V gradivih CIRIUS Kamnik se pojavlja nadomestna in dopolnilna komunikacija (NDK), v angleških virih augmentative and alternative communication (AAC).'
  ],
  pr: 'Sošolec vpraša: »Si rekel, da je sol ostala na dnu?« Učenec izbere »ne«, nato »pesek« in »na dnu«. Sošolec počaka in preveri: »Misliš pesek?« Učenec potrdi in vpraša: »Kaj pa sol?« Popravil je nesporazum in sam odprl novo vprašanje; z eno pripravljeno povedjo bi težko pokazal oboje.',
  past: 'Ponovitev pripravljene povedi šteti za lastno sporazumevanje.',
  rel: ['komunikacijski-partner', 'ujemanje-lastnosti', 'konstruktivno-aak', 'aac-aak'],
  vir: 'P09, razširjeni vodič, 3. poglavje (PDF, str. 10–12); zgodba Nika; Študijska literatura L6',
  lit: [{ t: 'ASHA: Augmentative and Alternative Communication (Practice Portal)', u: 'https://www.asha.org/practice-portal/professional-issues/augmentative-and-alternative-communication/' }, { t: 'CIRIUS Kamnik: Nadomestna komunikacija', u: 'https://cirius-kamnik.si/zdravstvo/medicinska-rehabilitacija/logopedija/nadomestna-komunikacija/' }]
},
{
  id: 'komunikacijski-partner', p: 'p09', s: 'C', t: 'Komunikacijski partner', aka: ['Pregledovanje s sogovornikom', 'Osebni komunikacijski vodič'],
  d: 'Sogovornik, ki počaka, modelira, se odzove na uporabnikovo dejansko sporočilo in preveri pomen; pri pregledovanju s sogovornikom ponuja možnosti, uporabnik pa potrdi z zanesljivim signalom.',
  r: [
    'Sogovornik ne sme voditi vsebine ali ugibanja predstavljati kot uporabnikov odgovor. Učenje uporabe vključuje tudi sogovornike: družino, sošolce, učitelje.',
    'Osebni komunikacijski vodič opredeli, kako uporabnik želi sporazumevati in kako ga podpreti; ne nadomesti neposrednega pogovora z njim.'
  ],
  pr: 'Odrasli Niki pogosto dopolnijo sporočilo, še preden ga dokonča. Pri razširjeni tabli in čakanju sogovornika Nika v treh pogovorih začne 5, 6 in 6 sporočil sama ter uporabi tudi »ne strinjam se«.',
  past: 'Pohvaliti »pravilen odgovor«, ki ga je izbral odrasli.',
  rel: ['aak', 'kdo-odloca'],
  vir: 'P09; aplikacija Podporna tehnologija v praksi, zgodba Nika'
},
{
  id: 'ujemanje-lastnosti', p: 'p09', s: 'C', t: 'Ujemanje lastnosti', aka: ['Feature matching'],
  d: 'Izbira podpore na podlagi ujemanja lastnosti pripomočka s potrebami, močmi in okolji uporabnika, ne na podlagi imena izdelka.',
  r: [
    'Primerjamo lastnosti (način izbire, besedišče, jeziki, nosilec, napajanje, rezerva) z dokazi o uporabniku. Pri večjezičnem uporabniku preverimo jezikovno dostopnost.'
  ],
  pr: 'Amir uporablja ključne besede v slovenščini in domačem jeziku. Nova tablica samo v slovenščini ne upošteva domačega sporazumevanja in dogovorjenih nastavitev.',
  past: 'Izbrati najbolj znan izdelek brez primerjave lastnosti s potrebami.',
  rel: ['aak', 'sett', 'prehod-okolij'],
  vir: 'Študijska literatura L6 (ASHA); aplikacija Podporna tehnologija v praksi'
},
{
  id: 'sett', p: 'p09', s: 'G', t: 'SETT', aka: ['Student, Environments, Tasks, Tools'],
  d: 'Okvir (Zabala) za sodelovalno urejanje informacij pred izbiro podpore: učenec, okolja, naloge in nato orodja, s ponovnim preverjanjem predpostavk.',
  r: [
    '**S** (Student, učenec) – kaj učenec zmore in kaj želi doseči sam. **E** (Environments, okolja) – kje in s kom bo delal, koliko časa ima, kakšna pomoč je na voljo. **T** (Tasks, naloge) – kateri konkretni koraki sestavljajo nalogo. **T** (Tools, orodja in strategije) – šele nato orodja, nastavitve, strategije in način preizkusa. Pri vsaki sestavini ločimo podatek iz opisa, odprto vprašanje in način preverjanja.',
    'Izbor je utemeljen preizkus: skupaj opredelimo oviro, pripravimo gradivo, naučimo uporabo ene funkcije, omogočimo vajo, nato ločeno zabeležimo izvedbo, pomoč, napor in učenčev odziv. Če preizkusa še ni bilo, napišemo načrt in pričakovani dokaz, ne izmišljenih rezultatov.'
  ],
  pr: 'Učenka ustno dobro pojasni opažanje, pri daljšem tipkanju se utrudi. Preden predlagamo narek, preverimo, ali naloga sploh zahteva pisni zapis (skupni zapisnik) ali le ustno poročanje skupini, in ali ji je prijetno narekovati pred drugimi. Nato pri dveh primerljivih opažanjih primerjamo dosedanji način in narek ter zabeležimo oblikovanje povedi, popravke, pomoč in napor.',
  past: 'Najprej izbrati napravo in šele nato iskati nalogo zanjo.',
  rel: ['qiat', 'delez-samostojnih', 'omejen-sklep', 'strokovna-odlocitev'],
  vir: 'P09, razširjeni vodič, 7. poglavje (PDF, str. 22, 27, 35); Študijska literatura L2',
  lit: [{ t: 'Zabala (2002): A brief introduction to the SETT framework', u: 'https://www.joyzabala.com/_files/ugd/f175f6_f2bae0b2b12942eda4fd66c7467059d0.pdf' }]
},
{
  id: 'qiat', p: 'p09', s: 'G', t: 'Kazalniki kakovosti QIAT', aka: ['QIAT'],
  d: 'Kazalniki kakovosti storitev podporne tehnologije (presoja potreb, uvajanje, preverjanje učinka, prehod) s pogostimi napakami, ki jih pomagajo prepoznati.',
  r: [
    'Presoja potreb poteka timsko, funkcionalno in v običajnih okoljih, z dokumentiranimi utemeljitvami. Uvajanje vključuje odgovornosti, učenje uporabe, vzdrževanje in načrt zbiranja podatkov; preverjanje učinka zahteva številčne in opisne kazalnike ter ponovno presojo.',
    'QIAT izhaja iz ameriškega sistema; pravne omembe razumemo kot kontekst vira, ne kot pravila slovenskega sistema.'
  ],
  pr: 'Načrt uvajanja z nosilcem, rokom, rezervno rešitvijo ter enim številčnim in enim opisnim kazalnikom.',
  past: 'Načrt omejiti na nabavo pripomočka.',
  rel: ['sett', 'prehod-okolij', 'uporabnost-opuscanje'],
  vir: 'Študijska literatura L3, L4, L8',
  lit: [{ t: 'QIAT: Indicators', u: 'https://qiat.org/indicators/' }, { t: 'QIAT: Evaluation of Effectiveness of AT', u: 'https://qiat.org/indicators/indicator-5-evaluation-of-effectiveness-of-at/' }]
},
{
  id: 'uporabnost-opuscanje', p: 'p09', s: 'G', t: 'Uporabnost in opuščanje pripomočkov',
  d: 'Podpora je uporabna, ko jo uporabnik dejansko uporablja pri svoji dejavnosti; neusklajen izbor, brez upoštevanja uporabnika, pogosto vodi v opuščanje.',
  r: [
    'Raziskava Phillipsa in Zhaa (1993) pri 227 odraslih je pokazala, da je bilo opuščenih 29,3 % pripomočkov. Učenčevo mnenje ni dodatek po nakupu, temveč del izbire in presoje podpore.'
  ],
  pr: 'Tina pove, da ji je narek manj naporen kot tipkanje, želi pa ohraniti možnost popravka s tipkami. To upoštevamo pri naslednjem preizkusu.',
  past: 'Izbrati podporo brez učenčevega glasu.',
  rel: ['sett', 'delez-samostojnih', 'qiat'],
  vir: 'P09 v3, prosojnica 25'
},
{
  id: 'delez-samostojnih', p: 'p09', s: 'H', t: 'Delež samostojno pravilnih izbir',
  d: 'Pri preizkusu ločimo pravilne izbire od samostojnih pravilnih izbir in delež računamo le iz dejansko izvedenih priložnosti.',
  r: [
    'Če nas zanima pravilnost, upoštevamo tudi odgovore po namigu; če nas zanima samostojnost, v števcu ohranimo le pravilne izbire brez namiga. V imenovalcu obakrat ostanejo vse izvedene priložnosti.',
    'Seja, ki odpade (npr. zaradi prazne baterije), nima izvedenih priložnosti; z izračunom 18 od 32 bi Luki pripisali osem napak, ki jih ni naredil. Izpad zabeležimo pri zanesljivosti opreme in se dogovorimo, kdo pred uro preveri napajanje.',
    'Poleg deleža zabeležimo pomoč, napor in učenčev odziv.'
  ],
  pr: 'Način A (4 seje po 8 priložnosti): pravilnih 4, 5, 3 in 4, skupaj 16 od 32 (50 %); dve sta sledili namigu, samostojno pravilnih je 14 od 32 (43,75 %). Način B (3 izvedene seje): 5, 6 in 7, skupaj 18 od 24 (75 %), brez namigov. Razlika pri samostojnih pravilnih izbirah je 75 − 43,75 = 31,25 odstotne točke; pri vseh pravilnih (50 % proti 75 %) bi odgovarjali na drugo vprašanje.',
  past: 'Odpadlo sejo šteti kot osem napak ali delež samostojnih izbir izračunati med pravilnimi (14 od 16 = 87,5 %).',
  rel: ['omejen-sklep', 'koracno-pregledovanje', 'dostop-do-naloge', 'sett'],
  vir: 'P09, razširjeni vodič, 8. poglavje (PDF, str. 23–28)'
},
{
  id: 'omejen-sklep', p: 'p09', s: 'H', t: 'Omejen sklep',
  d: 'Sklep iz preizkusa omejimo na opisano nalogo, seje in pogoje ter iz njega izpeljemo naslednji preizkus, ne splošne prednosti za vse učence ali naloge.',
  r: [
    'Med načinoma A in B sta se hkrati spremenila **število stikal in način pomikanja** (samodejni ali koračni). Podatki zato pomagajo izbrati naslednji preizkus, ne povedo pa, kateri od obeh dejavnikov je odločilno vplival na uspeh.',
    'Lukovi podatki in njegovo trikrat izraženo mnenje podpirajo preizkus B pri daljši nalogi; ne dokazujejo, da je B boljši za vsako nalogo ali za vse učence. Preverimo še napor pri daljšem delu, zanesljivost opreme in razloge za dvojne pritiske pri A (kdaj je želel ponoviti izbiro, kdaj se je pritisk sprožil nehote).'
  ],
  pr: '»V izvedenih sejah je Luka z B samostojno pravilno izbral 18 od 24 možnosti, z A 14 od 32; B je označil za lažji. To podpira preizkus B pri daljši nalogi.«',
  past: 'Iz kratkega preizkusa sklepati o trajni ali splošni prednosti.',
  rel: ['delez-samostojnih', 'previdna-razlaga', 'dokaz-popravka', 'nadzorovan-preizkus'],
  vir: 'P09, razširjeni vodič, 8. poglavje (PDF, str. 23–28)'
},
{
  id: 'prehod-okolij', p: 'p09', s: 'G', t: 'Prehod med okolji',
  d: 'Pri prehodu v novo okolje prenesemo ne le opremo, temveč tudi nastavitve, znanje, odgovornosti in rezervne rešitve; podpora sledi človeku in dejavnosti.',
  r: [
    'Kontrolni seznam pripravimo pred prehodom, ob njem in po njem. Prenos datoteke ni celoten prehod; preverimo delovanje v novih prostorih, jezike in podporo več odraslih. Vključitev uporabnika ostaja ključna.'
  ],
  pr: 'Amir prehaja k predmetnemu pouku: »Nočem v vsaki učilnici znova razlagati, kako se pogovarjam.«',
  past: 'Napravo predati brez dogovora o nastavitvah in rezervi.',
  rel: ['qiat', 'ujemanje-lastnosti', 'komunikacijski-partner'],
  vir: 'Študijska literatura L8; zgodba Amir'
},
{
  id: 'zuopp', p: 'p09', s: 'G', t: 'Podporna tehnologija v slovenskem sistemu', aka: ['ZUOPP-1'],
  d: 'Po ZUOPP-1 odločba o usmeritvi vsebuje tudi prilagoditve prostora in opreme ter uporabo prilagojene in pomožne izobraževalne tehnologije.',
  r: [
    'Strokovno izhodišče tujih virov (QIAT, ASHA) ločimo od pravne ureditve v Sloveniji. Za svetovanje o pripomočkih se šola lahko obrne na specializirane strokovne centre.'
  ],
  pr: 'V individualiziranem programu zapišemo, katera podpora se uporablja, kdo skrbi za vzdrževanje in kako preverjamo učinek.',
  past: 'Ameriške pravne zahteve iz literature razumeti kot slovenska pravila.',
  rel: ['podporna-tehnologija', 'qiat'],
  vir: 'P09 v3, zaključek (V praksi)'
}
);
