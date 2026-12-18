/* P04 · Digitalni viri, avtorske pravice in odprte licence */
window.ATLAS.pojmi.push(
{
  id: 'avtorsko-delo', p: 'p04', s: 'A', t: 'Avtorsko delo',
  d: 'Po ZASP individualna intelektualna stvaritev s področja književnosti, znanosti ali umetnosti, ki je izražena na kakršenkoli način.',
  r: [
    'Pogoji niso točke za samodejno ocenjevanje kakovosti; pomagajo prepoznati, ali govorimo o človekovem konkretnem ustvarjalnem izrazu. Lepota, šolska ocena ali uporabnost izdelka same ne odločajo o varstvu.',
    'Vrsta datoteke ne določa avtorstva: besedilo, posnetek govora, fotografija, skladba ali risba so lahko načini izražanja. Pri fotografiji presojamo ustvarjalne odločitve, na primer izbor prizora, trenutka, kadra in svetlobe. Objava na družbenem omrežju avtorstva ne izbriše.'
  ],
  pr: 'Tudi preprosta učenčeva risba je lahko avtorsko delo.',
  past: 'Misliti, da je varovano samo »umetniško dovolj dobro« delo.',
  rel: ['ideja-izraz', 'avtor', 'nevarovane-stvaritve'],
  vir: 'P04, poglavje 2',
  lit: [{ t: 'GOV.SI: Avtorska in sorodne pravice (z dostopom do ZASP)', u: 'https://www.gov.si/teme/avtorska-in-sorodne-pravice/' }]
},
{
  id: 'ideja-izraz', p: 'p04', s: 'A', t: 'Ideja in konkretni izraz',
  d: 'Ideja, zamisel ali postopek kot tak ni avtorsko varovan; pri konkretni fotografiji, risbi ali besedilu pa preverjamo pogoje avtorskega dela.',
  r: [
    'Idejo lahko uporabimo, tujega izraza pa ne obravnavamo kot svojega. Učiteljica lahko postopek sama fotografira in opiše in ne potrebuje pravic na tuji fotografiji. Če pa tujo fotografijo preslika, prebarva ali iz nje izdela novo podobo, se mora vprašanje pravic nanašati tudi na izvirno delo.'
  ],
  pr: 'Zamisel »preveri glasnost, utišanje in zvočnik« ni isto kot določena fotografija tega postopka.',
  past: 'Sklepati, da je slika prosta, ker je motiv vsakdanji.',
  rel: ['avtorsko-delo', 'zbirka-predelava'],
  vir: 'P04, poglavje 2 (P04, str. 6)'
},
{
  id: 'avtor', p: 'p04', s: 'A', t: 'Avtor',
  d: 'Fizična oseba, ki je ustvarila avtorsko delo; avtor je lahko tudi učenec.',
  r: [
    'Starost ali poslovna sposobnost nista pogoj za nastanek avtorstva. Šola lahko ima določene pravice uporabe, ni pa samodejno avtorica učenčeve risbe.',
    'Pri dovoljenju za uporabo otrokovega dela ustanova uredi postopek z zakonitim zastopnikom in smiselno upošteva otroka. To je ločeno od objave njegove fotografije, imena ali drugih osebnih podatkov.'
  ],
  pr: 'Učiteljica fotografira Lukovo risbo. Fotografiranje ne prenese avtorstva na učiteljico; podpis fotografije ne sme izbrisati navedbe avtorja upodobljenega dela.',
  past: 'Avtorstvo pripisati tistemu, ki je datoteko pripravil za objavo.',
  rel: ['avtorsko-delo', 'avtor-imetnik-primerek', 'upodobljena-oseba'],
  vir: 'P04, poglavje 2'
},
{
  id: 'ui-avtorstvo', p: 'p04', s: 'A', t: 'UI in avtorstvo',
  d: 'Sistem UI ni fizična oseba in zato ni avtor v smislu ZASP; to še ne pomeni, da je vsak rezultat UI brez varovanih sestavin ali prosto uporaben.',
  r: [
    'Ločimo dve vprašanji: ali je izhod sam avtorsko delo in ali lahko njegova uporaba poseže v pravice drugih. Preverimo človekov dejanski ustvarjalni prispevek, morebitno uporabo tujih del in pogoje orodja.',
    'Kratek poziv sam ne dokazuje avtorstva nad celotnim izhodom. Dokumentiranje orodja, datuma in načina nastanka pojasni postopek, ne nadomesti presoje pravic.'
  ],
  pr: 'Pri elementu D Lukovega seznama (zvočnik, ustvarjen z UI) ločimo dovoljenje uporabe orodja od presoje avtorstva in drugih pravic ter uporabo UI razkrijemo.',
  past: '»Ustvarjeno z UI« razumeti kot splošno dovoljenje.',
  rel: ['avtor', 'gui', 'evidenca-virov'],
  vir: 'P04, poglavje 2'
},
{
  id: 'nevarovane-stvaritve', p: 'p04', s: 'A', t: 'Nevarovane stvaritve',
  d: 'ZASP v 9. členu med nevarovane stvaritve uvršča ideje, načela in odkritja, uradna besedila ter ljudske književne in umetniške stvaritve.',
  r: [
    'Izjeme zahtevajo natančen predmet presoje. Posnetek izvedbe ljudske pesmi ni isto kot pesem sama: priredba, izvedba in posnetek lahko vključujejo dodatne pravice.',
    'Tudi ob javnodomenskem besedilu preverimo prevod, ilustracije in druge prispevke v konkretni izdaji.'
  ],
  pr: 'Ljudska pesem je prosta, posnetek njene izvedbe pevskega zbora pa ne nujno.',
  past: 'Nevarovanost dela prenesti na vse sestavine konkretne izdaje.',
  rel: ['avtorsko-delo', 'trajanje-varstva', 'stiri-poti'],
  vir: 'P04, poglavje 2'
},
{
  id: 'avtor-imetnik-primerek', p: 'p04', s: 'B', t: 'Avtor, imetnik pravic in primerek',
  d: 'Avtor je ustvaril delo, imetnik pravic sme v obsegu svojih pravic dovoliti uporabo, lastnik primerka pa ima konkretno knjigo, kopijo ali datoteko.',
  r: [
    'Odgovori na vprašanja »Kdo je delo ustvaril?«, »Kdo sme dovoliti uporabo?« in »Kdo ima datoteko?« niso nujno isti. Posedovanje primerka ne prenese samodejno pravic uporabe.',
    'Tehnično zmožnost prevedemo v opis dejanja: gumb »izvozi« pove, da program omogoča izvoz, ne pa, kaj smemo z izvozom narediti. Pri licenčnem programu preverimo pogoje tiskanja, izvoza, objave in deljenja.'
  ],
  pr: 'Šola ima licenco za program s simboli. Dovoljenje za prikaz na tabli pri poučevanju in dovoljenje za nadaljnjo distribucijo zbirke simbolov sta različni vprašanji.',
  past: '»Datoteko imam« ali »kupili smo program« razumeti kot pravico, da uporabo dovolimo komurkoli.',
  rel: ['avtor', 'materialne-pravice', 'dovoljenje'],
  vir: 'P04, poglavje 3'
},
{
  id: 'moralne-pravice', p: 'p04', s: 'B', t: 'Moralne pravice',
  d: 'Pravice, ki varujejo osebno vez avtorja z delom: prva objava, priznanje avtorstva, spoštovanje dela in pravica skesanja pod zakonskimi pogoji.',
  r: [
    'Pri pouku je najlažje prepoznati priznanje avtorstva: učenčevo risbo predstavimo kot njegovo delo.',
    'Neprenosljivost moralnih pravic ne pomeni, da so vse časovno neomejene; za trajanje veljajo pravila ZASP.'
  ],
  pr: 'V razstavi izdelkov pod vsako risbo zapišemo, kdo jo je ustvaril, po dogovoru o načinu predstavitve.',
  past: 'Neprenosljivost zamenjati s časovno neomejenostjo.',
  rel: ['materialne-pravice', 'avtor'],
  vir: 'P04, poglavje 3'
},
{
  id: 'materialne-pravice', p: 'p04', s: 'B', t: 'Materialne pravice',
  aka: ['Reproduciranje', 'Predelava', 'Dajanje na voljo javnosti'],
  d: 'Pravice, ki se nanašajo na načine uporabe dela: reproduciranje (izdelava primerkov oziroma kopij), predelava (poseg v izraz dela), priobčitev in dajanje na voljo javnosti.',
  r: [
    'Za konkreten projekt je bistveno, katera od teh dejanj pokriva dovoljenje ali licenca. Pravica nastane s stvaritvijo dela: znak © ni pogoj varstva in manjkajoča oznaka licence ne pomeni dovoljenja.',
    'Vsaka tehnična sprememba ni samodejno predelava; pri CC 4.0 tehnične spremembe, potrebne za uporabo v drugem mediju ali formatu, same niso predelava v smislu licence.'
  ],
  pr: 'Dovoljenje za tisk majhnega števila delovnih listov ne pomeni dovoljenja za javno objavo urejevalne datoteke ali prodajo predelane različice.',
  past: 'Na tuji datoteki brez opozorila sklepati, da je uporaba dovoljena.',
  rel: ['moralne-pravice', 'zbirka-predelava', 'najprej-dejanje'],
  vir: 'P04, poglavje 3'
},
{
  id: 'trajanje-varstva', p: 'p04', s: 'B', t: 'Trajanje varstva',
  d: 'ZASP določa splošni rok trajanja avtorske pravice za avtorjevo življenje in 70 let po smrti, če zakon ne določa drugače.',
  r: [
    'Pri konkretnih delih so lahko pomembna posebna pravila in izračun roka. Tudi ko je osnovno delo v javni domeni, preverimo nove prispevke v izdaji in druge pravice.',
    'Čas varstva ni isti kot čas dostopa do datoteke.'
  ],
  pr: 'Letnica nastanka stare slike sama ne zadošča za sklep o datoteki, ki smo jo našli: preverimo še pogoje spletne zbirke, iz katere jo prenašamo, in nove prispevke v izdaji, na primer prevod ali spremno besedilo.',
  past: 'Iz starosti dela samodejno sklepati, da je vsaka njegova različica prosta.',
  rel: ['nevarovane-stvaritve', 'cc0-pdm'],
  vir: 'P04, poglavje 3'
},
{
  id: 'upodobljena-oseba', p: 'p04', s: 'B', t: 'Pravice upodobljene osebe in zasebnost',
  d: 'Urejena avtorska pravica na fotografiji ne uredi pravic upodobljene osebe; objavo otrokove podobe in osebnih podatkov presojamo posebej.',
  r: [
    'Licenca CC na fotografiji ne more nadomestiti ustrezne podlage za objavo učenca. Ustanova preveri podlago, obseg in namen obdelave osebnih podatkov ter svoje postopke.',
    'Fotografija brez obraza ni nujno anonimna: preverimo imena na zaslonu, identifikacijske oznake, odseve in druge podatke, po katerih bi bilo osebo mogoče prepoznati.'
  ],
  pr: 'Element B Lukovega seznama je učiteljičina fotografija tablice z Luko. Za razlago tablice otrokova podoba morda ni potrebna; smiselna rešitev je nov posnetek naprave brez prepoznavnih oseb.',
  past: 'Navedba, da je Luka učenec s posebnimi potrebami, naj bi bila zadostna podlaga za objavo.',
  rel: ['avtor', 'osebni-podatki-poziv', 'evidenca-virov'],
  vir: 'P04, poglavji 3 in 9'
},
{
  id: 'najprej-dejanje', p: 'p04', s: 'C', t: 'Najprej dejanje, potem vir',
  d: 'Pred presojo dovoljenja natančno opišemo načrtovano dejanje in občinstvo, saj so prenos, kopija, sprememba, prikaz v razredu in objava na spletu različna dejanja.',
  r: [
    '»Uporabiti« je premalo natančno. Uporabnejši je opis: »To ilustracijo želim nespremenjeno pokazati v razredu kot ponazoritev obravnavane vsebine.« Pri enem viru lahko zakonito izvedemo eno dejanje, za drugo pa potrebujemo dodatno podlago.',
    'Pomembno je, kdo ima dostop: v razredu prisotni učenci, v varnem učnem okolju upravičeni udeleženci poučevanja, na javni strani vsi. Podatek o viru in dovoljenje imata različni vlogi: za vsak sklep zapišemo »smem zato, ker …« in »pri uporabi moram …«.',
    'Pravna ustreznost mora ohraniti učno funkcijo: zamenjani simbol mora Luki še vedno sporočati utišanje.'
  ],
  pr: 'Učiteljica ima dovoljenje za uporabo fotografije pri pouku, pozneje pa želi seznam objaviti na javni strani društva. Dovoljenja ne razširimo samodejno; preberemo, katera dejanja, občinstvo in trajanje pokriva.',
  past: '»To je za izobraževanje« še ne pove, katero dejanje je dovoljeno in pod katerimi pogoji.',
  rel: ['stiri-poti', 'evidenca-virov', 'materialne-pravice'],
  vir: 'P04, poglavje 1'
},
{
  id: 'stiri-poti', p: 'p04', s: 'C', t: 'Štiri poti do dovoljene uporabe',
  d: 'Uporabo utemeljimo na eni od štirih poti: delo ni varovano, uporabo dovoli imetnik pravic, dovoljena je pod pogoji zakonske izjeme ali pa jo pokriva licenca.',
  r: [
    'Začnemo pri predmetu in dejanju; ne iščemo čim širšega dovoljenja, temveč podlago za tisto, kar dejansko potrebujemo. V vseh primerih razlikujemo prikaz, kopiranje, predelavo in javno objavo.',
    'Izjema in licenca veljata ob svojih pogojih; pogojev ne zamenjujemo. Odgovor »odvisno« je nepopoln, če ne povemo, od katerega podatka je odločitev odvisna.'
  ],
  pr: 'Ustrezne podlage: lastna ponazoritev postopka brez tujega izraza; izrecno dovoljenje imetnika za prav to objavo; preverjena licenca, katere pogoje izpolnimo; citat, ki izpolnjuje zakonske pogoje. Neustrezno: odstranitev vodnega žiga, »da ne bi motil učencev«.',
  past: 'Iskati splošno »šolsko dovoljenje« namesto podlage za konkretno dejanje.',
  rel: ['dovoljenje', 'zakonska-izjema', 'licence-cc', 'nevarovane-stvaritve'],
  vir: 'P04, poglavje 4 (P04, str. 14)'
},
{
  id: 'dovoljenje', p: 'p04', s: 'C', t: 'Dovoljenje imetnika pravic',
  d: 'Izrecna privolitev osebe, ki lahko odloča o potrebnih pravicah, za določeno delo, dejanja, občinstvo, predelave in pogoje navedbe.',
  r: [
    'Pri gradivu za javno deljenje ni dovolj vprašati »Ali lahko sliko uporabim?«. Pojasnimo, da jo želimo vključiti v spletno objavljeno gradivo, ali jo bomo spreminjali in ali bodo gradivo uporabljali tudi drugi. Tako pozneje ne ugibamo o obsegu dogovora.'
  ],
  pr: 'Soglasje sodelavke, ki je seznam preizkusila pri pouku, ni dovoljenje imetnika pravic za objavo slik v seznamu.',
  past: 'Dovoljenje razširiti na dejanja ali občinstvo, ki jih ne omenja.',
  rel: ['stiri-poti', 'avtor-imetnik-primerek'],
  vir: 'P04, poglavje 4'
},
{
  id: 'zakonska-izjema', p: 'p04', s: 'C', t: 'Zakonska izjema',
  d: 'Zakonsko določena možnost uporabe za določene namene, dejanja in pogoje; ni splošno dovoljenje za vsak učni namen.',
  r: [
    'Splošne meje v 46. členu ZASP usmerjajo k obsegu, ki ustreza namenu, dobrim običajem ter upoštevanju običajne uporabe dela in zakonitih interesov avtorja.',
    'Za šolo so pomembne posamezne izjeme: [neposredno poučevanje](#/pojem/neposredno-poucevanje) (49. člen), [elektronsko poučevanje](#/pojem/elektronsko-poucevanje) (47.b), [uporaba v korist oseb z oviranostmi](#/pojem/dostopni-format) (48.a–48.c) in [citat](#/pojem/citat) (51. člen). Pri istem učencu in delu se poti lahko razlikujejo.'
  ],
  pr: 'Ilustracija iz slikanice je lahko ustrezna ponazoritev v razredu, ni pa s tem dovoljena javna objava iste datoteke.',
  past: 'Pri pouku učencev s posebnimi potrebami pogoje izjem zamenjati s splošno izjemo za pedagoški namen.',
  rel: ['neposredno-poucevanje', 'elektronsko-poucevanje', 'dostopni-format', 'citat'],
  vir: 'P04, poglavje 4'
},
{
  id: 'citat', p: 'p04', s: 'C', t: 'Citat',
  d: 'Namensko vključevanje delov objavljenih del za ponazoritev, soočenje ali napotitev, v ustreznem obsegu in z navedbo vira ter avtorja (51. člen ZASP).',
  r: [
    'Navedba vira ni isto kot citat. V seminarski nalogi kratek odlomek analiziramo, primerjamo ali se nanj argumentirano navežemo. Slika, dodana samo za okras, ne postane citat zato, ker pod njo napišemo avtorja.',
    'Ključno vprašanje: kaj točno ta vključitev prispeva k razlagi in zakaj potrebujemo prav ta obseg?'
  ],
  pr: 'Gradiva, vključenega samo na podlagi citata, ne moremo prelicencirati pod CC. Licenco določimo za svoj prispevek, izjemo pa jasno označimo.',
  past: 'Okrasno sliko z navedenim avtorjem razglasiti za citat.',
  rel: ['zakonska-izjema', 'tasl'],
  vir: 'P04, poglavje 4'
},
{
  id: 'neposredno-poucevanje', p: 'p04', s: 'D', t: 'Uporaba pri neposrednem poučevanju',
  d: 'Po 49. členu ZASP je pod navedenimi pogoji dovoljena priobčitev objavljenih del za ponazoritev pri neposrednem poučevanju, tudi pri preverjanju znanja.',
  r: [
    'Uporaba ne sme biti namenjena gospodarski koristi, zanjo mora biti odgovorna izobraževalna ustanova, navedemo pa vir in avtorja, če sta navedena na delu. Izjema ne vključuje dajanja dela na voljo javnosti tako, da do njega vsak dostopa v času po svoji izbiri.',
    'Pomembna je beseda **ponazoritev**: povezava z učnim ciljem mora biti razvidna.'
  ],
  pr: 'Predvajanje dela skladbe, ob katerem učenci prepoznajo obravnavano glasbeno značilnost, je ponazoritev. Predvajanje glasbe samo za sprostitev ni ista uporaba, čeprav poteka v šolskem prostoru.',
  past: 'Šolski prostor razumeti kot zadostno podlago za vsako predvajanje ali prikaz.',
  rel: ['zakonska-izjema', 'elektronsko-poucevanje', 'najprej-dejanje'],
  vir: 'P04, poglavje 5'
},
{
  id: 'elektronsko-poucevanje', p: 'p04', s: 'D', t: 'Elektronsko poučevanje in varno elektronsko okolje',
  aka: ['47.b člen ZASP', 'Meja 15 %'],
  d: 'Po 47.b členu ZASP so ob pogojih dovoljene določene uporabe objavljenih del za ponazoritev pri poučevanju v prostorih ustanove ali v varnem elektronskem okolju, dostopnem le vpisanim učencem in osebam, ki poučujejo.',
  r: [
    'Geslo samo ne zadošča: ustrezati morajo tudi vsebina, občinstvo, namen in obseg. Splošne skupine staršev ali vseh zaposlenih ne vključimo samodejno v ta krog.',
    'Obseg je praviloma omejen na do 15 % dela; fotografije, ilustracije in zelo kratka dela je pod pogoji mogoče uporabiti v celoti. Meja 15 % je del pogojev, ne samostojno dovoljenje: več zaporednih 15-odstotnih kopij lahko nadomesti nakup. Pri učbenikih, delovnih zvezkih in notnih izdajah preverimo prednost ustreznih licenc, ki so zlahka dostopne na trgu.',
    'Člen predvideva tudi primerno nadomestilo, urejeno na ravni, ki jo določa zakon; učitelj ga ne uredi s kljukico v spletni učilnici.'
  ],
  pr: 'Načrt »V Moodle dam 12 % delovnega zvezka; dostop imajo učenci, starši in vsi zaposleni« spregleda krog upravičenih oseb in zlahka dostopno licenco na trgu.',
  past: '»Spletna učilnica ima geslo in kopija je manjša od 15 %, torej je dovoljeno.«',
  rel: ['neposredno-poucevanje', 'zakonska-izjema'],
  vir: 'P04, poglavje 5'
},
{
  id: 'dostopni-format', p: 'p04', s: 'E', t: 'Uporaba v korist oseb z oviranostmi', aka: ['Dostopni format', '48.a člen ZASP'],
  d: 'Po 48.a členu ZASP je ob zakonskih pogojih dovoljeno reproducirati objavljena dela, vključno z nujnimi nevsebinskimi prilagoditvami, ter jih na določene načine distribuirati in dajati na voljo v korist oseb z oviranostmi.',
  r: [
    'Uporaba mora biti neposredno povezana z oviranostjo, omejena na obseg, ki ga ta zahteva, in ne sme biti namenjena gospodarski koristi. To ni splošno dovoljenje za vse spremembe vseh gradiv, ki jih uporabimo pri učencih s posebnimi potrebami.',
    'Člena 48.b in 48.c urejata upravičene osebe, dela in izvode v dostopnem formatu ter pravila za pooblaščene subjekte pri določenih ovirah pri branju. Učitelju ni treba iz diagnoze sklepati na vse pravne posledice; preveri, ali konkretna oseba, delo in dejanje sodijo v ureditev, in upošteva institucionalne postopke.'
  ],
  pr: 'Zvest zvočni zapis istega besedila presojamo kot spremembo dostopa po tej izjemi; preoblikovanje v lahko branje pa vključuje vsebinsko predelavo, za katero potrebujemo drugo podlago.',
  past: 'Dostopnost razumeti tako, da so vsi posegi pravno enaki ali da so pogoji deljenja samodejno izpolnjeni.',
  rel: ['nevsebinska-vsebinska', 'zakonska-izjema', 'pogoj-nd'],
  vir: 'P04, poglavje 6'
},
{
  id: 'nevsebinska-vsebinska', p: 'p04', s: 'E', t: 'Nevsebinska prilagoditev in vsebinska predelava',
  aka: ['Lahko branje'],
  d: 'Nevsebinska prilagoditev spremeni dostop, ne sporočila (povečava, struktura za bralnik zaslona, Braillov zapis, zvest zvočni zapis); vsebinska predelava spremeni izraženo vsebino.',
  r: [
    'Lahko branje navadno zahteva vsebinske odločitve: preoblikujemo povedi, izberemo manj informacij, zamenjamo izraze. Za takšno predelavo in deljenje potrebujemo dovoljenje ali licenco, ki to omogoča; učna korist sama ne razširi 48.a člena.',
    'Pri pretvorbi preverimo celovitost pomena, vrstni red in točnost: slaba samodejna pretvorba lahko besedilo izpusti ali zamenja znake. Najprej opišemo, kaj v gradivu ostane enako in kaj spremenimo.'
  ],
  pr: 'Izvirnik »Zgodba o gozdni pustolovščini« s podrobno ilustracijo in prilagojena različica »V gozdu« s tremi kratkimi povedmi: druga je vsebinska predelava, ne samo sprememba formata.',
  past: 'Vsako spremembo zaradi dostopnosti šteti za tehnično prilagoditev.',
  rel: ['dostopni-format', 'pogoj-nd', 'zbirka-predelava'],
  vir: 'P04, poglavje 6 (P04, str. 16)'
},
{
  id: 'licence-cc', p: 'p04', s: 'F', t: 'Licence Creative Commons', aka: ['CC'], poskus: 'licence',
  d: 'Šest osnovnih licenc, sestavljenih iz pogojev BY, SA, NC in ND; vse zahtevajo priznanje avtorstva.',
  r: [
    'Licence so: CC BY, CC BY-SA, CC BY-NC, CC BY-NC-SA, CC BY-ND in CC BY-NC-ND. Pri preverjanju zapišemo polno oznako z različico (npr. CC BY-NC-SA 4.0) in povezavo do licence. Beseda »Creative Commons« brez teh podatkov ne pove, ali smemo deliti predelavo ali jo komercialno uporabiti.',
    'Licenca je vnaprej določeno dovoljenje pod pogoji. Podeli jo lahko le nekdo, ki ima za to pravice, in ne razreši samodejno pravic upodobljene osebe ali drugih del v kadru.'
  ],
  pr: 'Predavanja tega predmeta so označena CC BY-NC-SA; ker na naslovnici ni navedena različica, je naknadno ne določamo.',
  past: 'Kopirati samo znak CC brez povezave in izvora.',
  rel: ['pogoj-by', 'pogoj-sa', 'pogoj-nc', 'pogoj-nd', 'cc0-pdm', 'izbira-licence'],
  vir: 'P04, poglavje 7 (P04, str. 21)',
  lit: [{ t: 'Creative Commons: o licencah', u: 'https://creativecommons.org/licenses/' }]
},
{
  id: 'pogoj-by', p: 'p04', s: 'F', t: 'Pogoj BY', aka: ['Priznanje avtorstva'],
  d: 'Pogoj priznanja avtorstva: navedemo zahtevane podatke o avtorju, viru in licenci ter označimo spremembe.',
  r: [
    'Navedba ne sme namigovati, da izvirni avtor podpira naš izdelek ali naše trditve. Pri predelavi jasno ločimo avtorstvo izvirnika od svojega prispevka. V praksi si pomagamo s [TASL](#/pojem/tasl).'
  ],
  pr: '»Glasnost«, Sergio Palao, ARASAAC, CC BY-NC-SA 4.0; spremembe: obrezano.',
  past: 'Navesti le ime zbirke ali »slike z interneta«.',
  rel: ['licence-cc', 'tasl'],
  vir: 'P04, poglavje 7'
},
{
  id: 'pogoj-sa', p: 'p04', s: 'F', t: 'Pogoj SA', aka: ['Deljenje pod enakimi pogoji'],
  d: 'Če iz dela naredimo predelavo in jo delimo, uporabimo isto ali z licenco dovoljeno združljivo licenco.',
  r: [
    'Pri združljivosti preverimo pravila licence in različice; podobnost imen ni dovolj. SA se nanaša na deljeno predelavo in se ne razširi samodejno na vsako zbirko, v kateri se delo pojavi.',
    'Dodajanje strožje omejitve ni splošno pravilo združljivosti: licenci CC BY-SA in CC BY-NC-SA za skupno predelavo nista izenačeni.'
  ],
  pr: 'Ustvarjalno predelan piktogram ARASAAC (CC BY-NC-SA 4.0) v javno deljenem seznamu ohrani te pogoje; seznama zato ne moremo v celoti objaviti pod CC BY.',
  past: '»Izbral bom najstrožjo licenco« kot rešitev nezdružljivih pogojev.',
  rel: ['licence-cc', 'zbirka-predelava'],
  vir: 'P04, poglavje 7'
},
{
  id: 'pogoj-nc', p: 'p04', s: 'F', t: 'Pogoj NC', aka: ['Nekomercialno'],
  d: 'Omejitev na nekomercialno uporabo; presojamo, ali je uporaba predvsem usmerjena v komercialno korist ali denarno nadomestilo.',
  r: [
    'Oznaka organizacije ne odloči vsega: tudi neprofitna ustanova lahko načrtuje uporabo, ki zahteva presojo, brezplačen dostop do strani pa ne pove vsega o načinu uporabe. Pri nejasnem primeru poiščemo pojasnilo imetnika, dovoljenje ali vir brez omejitve.'
  ],
  pr: 'Če se odločimo gradivo prodajati, ponovno preverimo vse elemente z NC in pogodbe zbirk; prejšnje nekomercialno deljenje ni dokaz dovoljenja za prodajo.',
  past: 'Sklep graditi samo na besedi »šola«.',
  rel: ['licence-cc', 'licence-zbirk'],
  vir: 'P04, poglavje 7'
},
{
  id: 'pogoj-nd', p: 'p04', s: 'F', t: 'Pogoj ND', aka: ['Brez predelav'],
  d: 'Omejitev deljenja predelav: licence z ND ne dovoljujejo deljenja predelanega dela na tej podlagi.',
  r: [
    'Pri CC 4.0 je izdelava predelave za lastno uporabo drugačno vprašanje od njenega deljenja, tehnična pretvorba formata pa ni samodejno predelava. Prevod ali vsebinska predelava besedila sta značilna primera, pri katerih omejitev upoštevamo.',
    'Pri manjših vizualnih spremembah odločamo po dejanskem posegu in veljavnem pravu, ne po imenu orodja.'
  ],
  pr: 'Besedila pod CC BY-ND 4.0 ne moremo preoblikovati v lahko branje in deliti; uporabimo drug vir ali pridobimo dovoljenje.',
  past: 'Misliti, da ND prepoveduje tudi tehnično pretvorbo v dostopen format.',
  rel: ['licence-cc', 'nevsebinska-vsebinska', 'oiv'],
  vir: 'P04, poglavje 7'
},
{
  id: 'cc0-pdm', p: 'p04', s: 'F', t: 'CC0 in oznaka javne domene', aka: ['Public Domain Mark', 'CC0'],
  d: 'CC0 je orodje, s katerim se imetnik odpove pravicam, kolikor to dopušča pravo (z rezervnim dovoljenjem); Public Domain Mark označi delo brez znanih avtorskih omejitev, pravic pa ne podeljuje.',
  r: [
    'V obeh primerih lahko ostanejo druge pravice, na primer zasebnost ali znamke. Tudi kadar navedba ni pogoj, je sled do izvora uporabna za preverjanje in strokovno poštenost.'
  ],
  pr: 'Fotografija s CC0 prikazuje prepoznavno osebo; pravice te osebe presojamo posebej.',
  past: 'CC0 ali PDM razumeti kot odpravo vseh drugih pravic.',
  rel: ['licence-cc', 'upodobljena-oseba', 'trajanje-varstva'],
  vir: 'P04, poglavje 7'
},
{
  id: 'zbirka-predelava', p: 'p04', s: 'F', t: 'Zbirka in predelava',
  d: 'V zbirki ločena nespremenjena dela ohranijo svoje pogoje; pri predelavi delo ustvarjalno spremenimo in pri deljenju upoštevamo njegove pogoje, vključno s SA.',
  r: [
    'Meje ne določi tehnična datoteka: tudi en PDF lahko vsebuje zbirko ločenih del, spojitev v novo ilustracijo pa lahko pomeni predelavo. Pri manjši spremembi, denimo dodani obrobi, ne trdimo, da vsaka obroba ustvari predelavo.',
    'Sestavljeno gradivo pregledamo po plasteh: sestavine, nato razmerje med njimi.'
  ],
  pr: 'Načrt B (spletna zbirka z ločenimi nespremenjenimi deli, jasnimi pripisi in licencami; lastna pojasnila pod CC BY) je preglednejši od urejevalne datoteke z ustvarjalno spojenimi slikami CC BY-SA in CC BY-NC-SA.',
  past: 'Zbirko zamenjati s predelavo ali obratno.',
  rel: ['pogoj-sa', 'izbira-licence', 'materialne-pravice'],
  vir: 'P04, poglavji 7 in 9 (P04, str. 36)'
},
{
  id: 'izbira-licence', p: 'p04', s: 'F', t: 'Izbira licence za lastno gradivo',
  d: 'Odločitev o dovoljenjih: ali dovolimo predelave, komercialno uporabo in pod kakšnimi pogoji naj se delijo predelave, vendar le v obsegu lastnih pravic.',
  r: [
    'Najprej preverimo vključene elemente. S svojo oznako ne moremo drugim dovoliti več, kot smemo sami. Pri mešanem gradivu jasno določimo, kateri del zajema naša licenca in kateri deli imajo lastne pogoje.',
    'Izjava »Razen kjer je navedeno drugače …« s pregledno evidenco izjem je uporabna, ne legalizira pa vključitve, za katero dovoljenja nimamo.'
  ],
  pr: 'Pri elementu E (učiteljičino besedilo) preverimo, kdo sme licencirati besedilo; pri F (simbol iz licenčnega programa) preverimo pogoje programa ali simbol zamenjamo.',
  past: 'Izjava »vse pod CC BY« naj bi spremenila pravice na tujih elementih.',
  rel: ['licence-cc', 'zbirka-predelava', 'evidenca-virov'],
  vir: 'P04, poglavji 7 in 9'
},
{
  id: 'iskanje-vira', p: 'p04', s: 'G', t: 'Iskanje in preverjanje vira',
  d: 'Iskalnik je začetek, ne evidenca: podatke o avtorju, naslovu, licenci z različico in omejitvah preverimo na strani konkretnega vira.',
  r: [
    'Rezultat iskanja lahko kaže na kopijo, predogled ali stran, ki ni izvor dela. Filter po pravicah uporabe pomaga zožiti izbor. Manjkajočih podatkov ne dopolnimo po občutku: zapišemo, kaj manjka, poiščemo izvor ali izberemo drug vir.'
  ],
  pr: 'Ikona utišanja iz iskalnika (element C) ima neznane pogoje. Ugotovimo izvor ali izberemo drug simbol in preverimo, ali še vedno sporoča isto dejanje.',
  past: 'Pri neznanem avtorju ali licenci sklepati, da navedba ni potrebna ali da je uporaba prosta.',
  rel: ['tasl', 'licence-zbirk', 'evidenca-virov'],
  vir: 'P04, poglavje 8'
},
{
  id: 'tasl', p: 'p04', s: 'G', t: 'Navedba TASL', poskus: 'tasl',
  d: 'Vzorec sledljive navedbe: T naslov, A avtor, S vir s povezavo, L licenca s povezavo; dodamo opis sprememb.',
  r: [
    'Naslov in druge podatke navedemo, kadar so na voljo; manjkajočih ne izmišljamo. V tiskanem gradivu pripravimo berljivo navedbo povezav, v elektronskem opisna besedila povezav.',
    'Dobro mesto navedbe je ob delu ali v jasno povezani evidenci. Popolna navedba ne nadomesti dovoljenja, licence ali druge pravne podlage.'
  ],
  pr: 'Lepo oblikovana navedba brez sledi do izvirnega dela in brez povezave do licence ne nadomesti manjkajočega dokaza.',
  past: 'Misliti, da dobra navedba odpravi nezdružljivo licenco.',
  rel: ['pogoj-by', 'evidenca-virov', 'iskanje-vira'],
  vir: 'P04, poglavje 8 (P04, str. 28)'
},
{
  id: 'oiv', p: 'p04', s: 'G', t: 'Odprti izobraževalni viri', aka: ['OIV', 'Brezplačno, uredljivo, odprto'],
  d: 'Učno, poučevalno ali raziskovalno gradivo v javni domeni ali pod odprto licenco, ki omogoča dostop, ponovno uporabo, prilagajanje in razširjanje (UNESCO).',
  r: [
    'Brezplačno, uredljivo in odprto niso sopomenke. Brezplačno opisuje ceno dostopa, uredljivo tehnično možnost spremembe, odprto pravice ponovne uporabe, prilagajanja in razširjanja. Omejitve ND teh možnosti ne omogočajo v celoti.'
  ],
  pr: 'Datoteka je lahko brezplačno dostopna in povsem urejevalna, pa nima dovoljenja za javno deljenje predelav.',
  past: 'Brezplačen prenos šteti za odprto licenco.',
  rel: ['licence-cc', 'pogoj-nd', 'licence-zbirk'],
  vir: 'P04, poglavje 8'
},
{
  id: 'licence-zbirk', p: 'p04', s: 'G', t: 'Lastne licence zbirk',
  aka: ['ARASAAC', 'Pixabay', 'Pexels', 'Unsplash'],
  d: 'Zbirke slik imajo svoje pogoje uporabe; ARASAAC povezuje na CC BY-NC-SA 4.0, Pixabay, Pexels in Unsplash pa imajo lastne licence, ki niso Creative Commons.',
  r: [
    'Pri ARASAAC predavanje uporablja piktograme avtorja Sergia Palaa in navaja Vlado Aragonije kot imetnico. V evidenci zapišemo točno povezavo do izbranega piktograma in preverjeno licenco.',
    'Brezplačna uporaba v drugih zbirkah lahko vključuje omejitve nadaljnje distribucije samostojnih datotek, prodaje nespremenjenih kopij ali prikaza oseb in znamk. Vir, ki ostaja pod svojo licenco, jasno označimo in ga ne vključimo pod lastno oznako CC.'
  ],
  pr: 'Pod celoten izdelek zapisati »slike: Pixabay« ne zadošča; navedemo konkretno sliko in njene pogoje.',
  past: 'Brezplačno zbirko samodejno označiti s Creative Commons.',
  rel: ['iskanje-vira', 'pogoj-nc', 'oiv'],
  vir: 'P04, poglavje 8',
  lit: [{ t: 'ARASAAC: pogoji uporabe', u: 'https://arasaac.org/terms-of-use' }]
},
{
  id: 'evidenca-virov', p: 'p04', s: 'G', t: 'Evidenca virov',
  d: 'Zapis za vsak element gradiva: izvor ali manjkajoči podatek, načrtovano dejanje, podlaga, omejitve, potrebna zamenjava ali dovoljenje, datum preverjanja.',
  r: [
    'Evidenco pripravimo med nastajanjem gradiva, ne tik pred objavo, saj oznaka končnega izdelka ne more za nazaj ustvariti pravic na elementih. Ob spremembi gradiva ali načina objave nam ni treba znova iskati izvora.',
    'Popravek naj bo izvedljiv: namesto »pravice niso urejene« zapišemo, kateri element nima podlage, katero dejanje je sporno in kako ga nadomestimo. Nato preverimo, ali zamenjava ohrani učni cilj, razumljivost in dostopnost.'
  ],
  pr: 'Lukov seznam A–F: A piktogram ARASAAC, B učiteljičina fotografija tablice z Luko, C ikona iz iskalnika z neznanimi pogoji, D zvočnik iz UI, E učiteljičino besedilo, F simbol iz licenčnega programa. Vsak element ima svoj izvor, pogoje in odločitev.',
  past: 'Nekomercialno dovoljenje šteti za dokaz, da smemo gradivo prodajati.',
  rel: ['najprej-dejanje', 'tasl', 'izbira-licence', 'upodobljena-oseba'],
  vir: 'P04, poglavji 1 in 9; zaključna naloga »Evidenca virov in načrt deljenja«'
}
);
