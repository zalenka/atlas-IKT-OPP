/* Poglavja (predavanja) in skupine pojmov.
   Pojme dodajajo datoteke p01.js … p10.js, poti in učne primere pa poti.js.
   Oznaka skupine (A, B, …) je del kode pojma, npr. P06-E1. */
window.ATLAS = {
  poglavja: [
    {
      id: 'p01', oznaka: 'P01', naslov: 'IKT: delovanje, dostop in učni cilj',
      opis: 'Uvodno predavanje loči tri vprašanja: kaj tehnologija naredi s podatki, ali jo učenec lahko zazna in upravlja ter kaj z njo pokaže o svojem znanju. Strokovni okviri dobijo prvo, zelo kratko predstavitev.',
      cilji: ['Razložiti osnovne funkcije IKT.', 'Ločiti tehnično delovanje, dostop in učni dosežek.', 'Utemeljiti prilagoditev upravljanja, ki ohrani učni cilj.', 'Prepoznati namen okvirov DigComp, DigCompEdu in TPACK.'],
      vodic: { datoteka: 'gradiva/P01_interaktivno_gradivo.html', naslov: 'P01 · interaktivno gradivo' },
      skupine: [
        { id: 'A', naslov: 'Kaj so IKT', opis: 'Kaj vse sodi med informacijsko-komunikacijske tehnologije in zakaj o IKT razmišljamo kot o sistemu naprav, programov, omrežij, podatkov in ljudi.' },
        { id: 'B', naslov: 'Od vhoda do izhoda', opis: 'Model vhod–obdelava–izhod s shranjevanjem: po katerih korakih učenčevo dejanje postane odziv naprave in kje se pot lahko prekine.' },
        { id: 'C', naslov: 'Tri ravni presoje', opis: 'Ločimo, kaj tehnologija naredi, ali jo učenec lahko uporablja in kaj pri tem pokaže glede na učni cilj; odločitev o tehnologiji je strokovna.' },
        { id: 'D', naslov: 'Dostop pri učni nalogi', opis: 'Dostop preverimo na celotni učni poti, od navodila do povratne informacije, tudi s preprostim preizkusom brez miške.' },
        { id: 'E', naslov: 'Strokovni okviri', opis: 'Okviri in vprašanja, s katerimi dejavnost z IKT načrtujemo utemeljeno, ne zaradi navdušenja nad orodjem.' }
      ]
    },
    {
      id: 'p02', oznaka: 'P02', naslov: 'IKT in delovanje digitalne tehnologije',
      opis: 'Sledimo poti podatka od dejanja do zaznavnega rezultata. Ob tem ločimo namero, zaznani dogodek in programski odziv, datoteko in format, delovni pomnilnik in shrambo ter postopek »detektiva digitalne poti«.',
      cilji: ['Opisati pot dejanja z vhodom, obdelavo, izhodom, shrambo in omrežjem.', 'Ločiti opažanje od razlage in oblikovati dve preverljivi domnevi.', 'Načrtovati en nadzorovan preizkus in izid previdno razložiti.', 'Pojasniti razliko med preimenovanjem in pretvorbo ter med besedilom in sliko besedila.'],
      vodic: { datoteka: 'gradiva/P02_vodic.html', naslov: 'P02 · interaktivni vodič' },
      skupine: [
        { id: 'A', naslov: 'Od podatka do pomena', opis: 'Podatek postane informacija šele v kontekstu; digitalni zapis je dogovorjen način, kako podatke zapišemo z biti.' },
        { id: 'B', naslov: 'Sledimo enemu dejanju', opis: 'Eno dejanje, na primer pritisk ali dotik, spremljamo skozi strojno opremo, operacijski sistem in aplikacijo do programskega odziva.' },
        { id: 'C', naslov: 'Datoteke in formati', opis: 'Kaj pove format, zakaj preimenovanje končnice ni pretvorba in zakaj slika besedila ni besedilo.' },
        { id: 'D', naslov: 'Shramba, oblak in omrežje', opis: 'Kje so podatki med delom in po shranjevanju, kaj se zgodi v oblaku in kako preverimo, da je oddaja res uspela.' },
        { id: 'E', naslov: 'Detektiv digitalne poti', opis: 'Postopek iskanja ovire: od preverljive domneve prek nadzorovanega preizkusa do previdne razlage izida.' },
        { id: 'F', naslov: 'Poglobitve A1–A4', opis: 'Izbirne poglobitve o bitih in bajtih, kodiranju znakov, rastrski in vektorski sliki ter hitrosti prenosa.' }
      ]
    },
    {
      id: 'p03', oznaka: 'P03', naslov: 'Digitalne kompetence in načrtovanje pouka',
      opis: 'Od vprašanja »Ali naprava deluje?« do vprašanja »Kaj učenec razume in o čem odloča?«. Predavanje poveže DigComp 3.0, DigCompEdu in TPACK z načrtovanjem cilja, učenčevega dejanja, dostopa in dokaza.',
      cilji: ['Ločiti učenčevo digitalno kompetenco, učiteljevo pedagoško delo in preplet vsebine, pedagogike ter tehnologije.', 'Razlikovati dostop od vsebinske pomoči in načrtovati umikanje pomoči.', 'Uskladiti cilj, učenčevo dejanje, dostop in dokaz učenja v načrtovalni karti.'],
      vodic: { datoteka: 'gradiva/P03_razsirjeni_vodic.html', naslov: 'P03 · razširjeni vodič' },
      skupine: [
        { id: 'A', naslov: 'Digitalna kompetenca', opis: 'Kaj pomeni biti digitalno kompetenten in kako dosežek opišemo natančno: z dejanjem, okoliščinami in pomočjo.' },
        { id: 'B', naslov: 'Trije okviri', opis: 'DigComp 3.0 za državljane, DigCompEdu za učitelje in TPACK za načrtovanje pouka; okvir izberemo glede na to, kaj presojamo.' },
        { id: 'C', naslov: 'Vloge tehnologije in opora', opis: 'Tehnologija je lahko vsebina, orodje ali dostop; ločimo dostop od vsebinske pomoči in načrtujemo umikanje opore.' },
        { id: 'D', naslov: 'Od cilja do dokaza', opis: 'Od učnega cilja prek učenčevega dejanja do dokaza učenja; načrtovalna karta poveže vse člene.' }
      ]
    },
    {
      id: 'p04', oznaka: 'P04', naslov: 'Digitalni viri, avtorske pravice in odprte licence',
      opis: 'Od vprašanja »Kje najdem sliko?« do utemeljene odločitve »Kaj smem z njo narediti in pod katerimi pogoji?«. Rdeča nit je Lukov slikovni seznam z elementi A–F, ki nimajo istega izvora ne istih pogojev.',
      cilji: ['Razlikovati idejo, avtorsko delo, avtorja, imetnika pravic in primerek.', 'Za konkretno uporabo vira poiskati podlago in navesti pogoje, ki odločajo.', 'Primerjati uporabo pri pouku, v varnem elektronskem okolju in na javnem spletu.', 'Razločiti dostopni format, vsebinsko predelavo in zbirko ločenih del.', 'Prebrati licenco, sestaviti navedbo TASL ter dokumentirati izvor in spremembe.'],
      vodic: { datoteka: 'gradiva/P04_razsirjeni_vodic.html', naslov: 'P04 · razširjeni vodič' },
      skupine: [
        { id: 'A', naslov: 'Avtorsko delo in avtor', opis: 'Kdaj je stvaritev avtorsko delo, kdo je avtor in zakaj ideja sama ni varovana.' },
        { id: 'B', naslov: 'Pravice in primerek', opis: 'Moralne in materialne pravice, njihovo trajanje ter razlika med avtorjem, imetnikom pravic in lastnikom primerka.' },
        { id: 'C', naslov: 'Poti do dovoljene uporabe', opis: 'Najprej opišemo, kaj bomo z virom naredili, nato izberemo pot: prosto delo, licenca, dovoljenje ali zakonska izjema.' },
        { id: 'D', naslov: 'Pouk, e-učilnica in javni splet', opis: 'Kaj zakon dopušča pri neposrednem poučevanju in kaj pri elektronskem poučevanju v varnem okolju, ne pa na javnem spletu.' },
        { id: 'E', naslov: 'Dostopni format', opis: 'Izjema v korist oseb z oviranostmi in razlika med nevsebinsko prilagoditvijo ter vsebinsko predelavo.' },
        { id: 'F', naslov: 'Licence Creative Commons', opis: 'Pogoji BY, SA, NC in ND, CC0 ter izbira licence za lastno gradivo in predelave.' },
        { id: 'G', naslov: 'Iskanje, navajanje in evidenca', opis: 'Kako najdemo in preverimo vir, ga navedemo po TASL in vodimo evidenco uporabljenih virov.' }
      ]
    },
    {
      id: 'p05', oznaka: 'P05', naslov: 'Kako se učimo iz besed, slik in zvoka',
      opis: 'Kognitivna teorija večpredstavnostnega učenja pojasni, zakaj ista vsebina v različni predstavitvi različno obremeni učenca. Ob Lukovem videu s šestimi ovirami spoznamo Mayerjeva načela in njihove meje pri učencih s posebnimi potrebami.',
      cilji: ['S CTML razložiti izbiranje, organizacijo in integracijo besednih ter slikovnih informacij.', 'Ločiti vrste miselnega dela ter podporo prilagoditi predznanju in funkcionalnemu dostopu.', 'Za konkretno oviro izbrati Mayerjevo načelo in pojasniti meje njegove uporabe.', 'Prenoviti večpredstavno razlago ob ohranjenem cilju, dostopnosti in učenčevem nadzoru.', 'Načrtovati generativno nalogo, povratno informacijo in dokaz prenosa.'],
      vodic: { datoteka: 'gradiva/P05_razsirjeni_vodic.html', naslov: 'P05 · razširjeni vodič' },
      skupine: [
        { id: 'A', naslov: 'Teorija večpredstavnostnega učenja', opis: 'Kako se učimo iz besed in slik: dva kanala, omejena zmogljivost in dejavna obdelava v delovnem spominu.' },
        { id: 'B', naslov: 'Miselno delo in obremenitev', opis: 'Odvečna, bistvena in generativna obdelava; zakaj ocena napora sama ni dokaz učenja in zakaj učni stili niso dobro izhodišče.' },
        { id: 'C', naslov: 'Zmanjševanje odvečne obdelave', opis: 'Načela, ki odstranijo nepotrebno: koherenca, poudarjanje, redundanca ter prostorska in časovna bližina.' },
        { id: 'D', naslov: 'Obvladovanje bistvene obdelave', opis: 'Kako zahtevno vsebino razdelimo in pripravimo: segmentiranje, predhodno učenje in modalnost.' },
        { id: 'E', naslov: 'Spodbujanje generativne obdelave', opis: 'Načela, ki spodbujajo osmišljanje: slike ob besedah, osebni nagovor, glas, utelešenje in lastna dejavnost.' },
        { id: 'F', naslov: 'Od klika do dokaza', opis: 'Klik še ne pokaže razumevanja; snemalna knjiga poveže prizor, namen in dokaz.' }
      ]
    },
    {
      id: 'p06', oznaka: 'P06', naslov: 'Dostopna in vključujoča učna gradiva',
      opis: 'Luka v e-nalogi dobi 0 od 3 točk, na listu pa s kazanjem odgovori pravilno. Predavanje loči načrtovanje za razlike (UDL), dostopnost gradiva (WCAG) in individualno podporo ter poveže oviro, merilo, popravek in dokaz.',
      cilji: ['Razlikovati UDL, dostopnost gradiva in individualno podporo ter pojasniti njihove povezave.', 'Oviro povezati z merilom WCAG oziroma načelom UDL in predlagati smiseln popravek.', 'Presoditi, ali prilagoditev ohrani učni cilj in ne razkrije rešitve.', 'Načrtovati tehnični pregled, ročni preizkus in preizkus z učencem ter opredeliti meje ugotovitev.'],
      vodic: { datoteka: 'gradiva/P06_razsirjeni_vodic.html', naslov: 'P06 · razširjeni vodič' },
      gradiva: [
        { datoteka: 'gradiva/P06_razsirjeni_vodic.html', naslov: 'P06 · razširjeni vodič' },
        { datoteka: 'gradiva/P06_laboratorij_dostopno_e_gradivo.html', naslov: 'Dostopno e-gradivo · učni laboratorij' }
      ],
      skupine: [
        { id: 'A', naslov: 'Ovira in rezultat', opis: 'Kaj rezultat e-naloge dejansko meri in zakaj oviro razumemo kot odnos med učencem, nalogo in gradivom.' },
        { id: 'B', naslov: 'UDL, dostopnost in individualna podpora', opis: 'Trije različni, a povezani pristopi: načrtovanje za razlike, dostopno gradivo in podpora posameznemu učencu.' },
        { id: 'C', naslov: 'WCAG 2.2', opis: 'Zgradba smernic, štiri načela (zaznavnost, upravljivost, razumljivost, robustnost) ter ravni A, AA in AAA.' },
        { id: 'D', naslov: 'Struktura in besedilna alternativa', opis: 'Pomenski naslovi, imena kontrolnikov in besedilne alternative, ki opišejo namen in ne razkrijejo rešitve.' },
        { id: 'E', naslov: 'Kontrast in barva', opis: 'Kontrast besedila in grafičnih elementov ter informacija, ki ni odvisna samo od barve.' },
        { id: 'F', naslov: 'Upravljanje naloge', opis: 'Tipkovnica, viden fokus, alternativa vlečenju, dovolj velik cilj in prilagodljiv čas.' },
        { id: 'G', naslov: 'Preverjanje dostopnosti', opis: 'Samodejni preverjevalnik, ročni in uporabniški preizkus ter dokaz, da je popravek res pomagal.' },
        { id: 'H', naslov: 'Poglobitev: povečava, dokumenti, predpisi', opis: 'Izbirne poglobitve o povečavi in preoblikovanju, razmikih, CSS pikslu, dostopnih dokumentih in predpisih.' }
      ]
    },
    {
      id: 'p07', oznaka: 'P07', naslov: 'Digitalna interaktivnost in povratne informacije',
      opis: 'Luka po treh izbirah dobi točko. Ali zna pojasniti pomen prečrtanega zvočnika? Predavanje razgradi odzivno nalogo na dogodek, stanje, pravilo in odziv, uvede ICAP ter pokaže, kako povratna informacija usmeri naslednji korak.',
      cilji: ['Opisati dogodek, stanje, pravilo in odziv v konkretni nalogi.', 'Presoditi, kaj učenec miselno počne in kaj o tem pove njegov izdelek.', 'Ločiti podatke o uporabi od dokazov razumevanja ter navesti omejitve sklepanja.', 'Oblikovati dostopen odziv na napako z razlogom in naslednjim korakom.', 'Načrtovati stopnje pomoči, ponovni poskus in nov primer za preverjanje uporabe.'],
      vodic: { datoteka: 'gradiva/P07_razsirjeni_vodic.html', naslov: 'P07 · razširjeni vodič' },
      skupine: [
        { id: 'A', naslov: 'Kako deluje odzivna naloga', opis: 'Dogodek, stanje, pravilo in odziv: kaj aplikacija zazna, kaj si zapomni in kako se odzove; pravila so pedagoške odločitve.' },
        { id: 'B', naslov: 'Miselno vključevanje', opis: 'Okvir ICAP loči pasivno, aktivno, konstruktivno in interaktivno dejavnost; način izražanja prilagodimo, miselni cilj ohranimo.' },
        { id: 'C', naslov: 'Podatki o uporabi', opis: 'Kaj zapis v dnevniku uporabe res pove in česa iz njega ne moremo razbrati.' },
        { id: 'D', naslov: 'Povratna informacija', opis: 'Od sistemske potrditve do učne povratne informacije: kam grem, kako mi gre in kaj naprej, v dostopni obliki.' },
        { id: 'E', naslov: 'Namig, ponovni poskus in prenos', opis: 'Stopnjevani namigi, ponovni poskus kot nov dokaz in preverjanje prenosa na nov primer.' }
      ]
    },
    {
      id: 'p08', oznaka: 'P08', naslov: 'Dostopen zvok, video in animacija',
      opis: 'Podnapis [pisk] Maji pove, da se je zaslišal zvok. Tim pa še vedno ne ve, kateri gumb je treba pritisniti, če ga video samo pokaže. Predavanje loči ovire po kanalih, alternative po namenu ter dostop od učenja.',
      cilji: ['Izbrati med videom, animacijo in zaporedjem slik glede na učni cilj.', 'Razlikovati podnapise, prepis, opisni prepis in zvočni opis.', 'Na konkretnem primeru utemeljiti, kaj mora vključiti dostopna alternativa.', 'Prepoznati izgubo informacije pri zajemu, obdelavi, izvozu ali predvajanju.', 'Pripraviti zgodboris in zapis preizkusa, ki loči načrt od opažanja ter dostop od učenja.'],
      vodic: { datoteka: 'gradiva/P08_razsirjeni_vodic.html', naslov: 'P08 · razširjeni vodič' },
      skupine: [
        { id: 'A', naslov: 'Kanal in pomen', opis: 'Kaj se zgodi z informacijo, če učenec enega kanala (zvoka ali slike) ne zazna, in kako jo ponudimo po več poteh.' },
        { id: 'B', naslov: 'Zajem in zapis', opis: 'Kako zajamemo razločen govor ter kaj pomenita vzorčna frekvenca in bitna globina.' },
        { id: 'C', naslov: 'Razlaga v času', opis: 'Videomodeliranje, video poziv ter izbira med animacijo in zaporedjem slik.' },
        { id: 'D', naslov: 'Besedilne in zvočne alternative', opis: 'Podnapisi, prepis, zvočni opis, opisni prepis in WebVTT: katero informacijo nadomesti posamezna alternativa.' },
        { id: 'E', naslov: 'Datoteka in predvajalnik', opis: 'Vsebnik in kodek, vžgani in izklopljivi podnapisi, stiskanje ter predvajalnik kot del dostopnosti.' },
        { id: 'F', naslov: 'Preizkus in zgodboris', opis: 'Preizkus na mestu uporabe in načrt videa, ki alternative vključi že v zgodborisu.' }
      ]
    },
    {
      id: 'p09', oznaka: 'P09', naslov: 'Podporna tehnologija',
      opis: 'Kako lahko učenec sam prebere navodilo, opravi poskus in skupini sporoči svoje opažanje? Podporna tehnologija kot pripomoček, sistem in storitev: dostop do navodil, sporočanje s PINK, pretvorbe TTS, STT in OCR, upravljanje s stikalom in štetje označitev, odločanje s SETT in razlaga Lukovih podatkov.',
      cilji: ['Pojasniti podporno tehnologijo kot pripomoček, sistem in storitev.', 'Ločiti podporo za dostop od vsebinskega namiga glede na učni cilj.', 'Pri izbranem koraku prepoznati oviro in poiskati člen verige dostopa, ki jo povzroča.', 'Primerjati načine izbire in pregledovanja ter izračunati pot do cilja.', 'Z okvirom SETT načrtovati preizkus in iz podatkov oblikovati omejen sklep.'],
      vodic: { datoteka: 'gradiva/P09_razsirjeni_vodic.html', naslov: 'P09 · razširjeni vodič' },
      gradiva: [
        { datoteka: 'gradiva/P09_razsirjeni_vodic.html', naslov: 'P09 · razširjeni vodič' },
        { datoteka: 'gradiva/P09_dostopna_vaja.html', naslov: 'P09 · dostopna vaja' },
        { datoteka: 'gradiva/P09_podporna_tehnologija_v_praksi.html', naslov: 'Podporna tehnologija v praksi · aplikacija z zgodbami' },
        { datoteka: 'gradiva/P09_simulator_stikala.html', naslov: 'Simulator stikala in gradivo za postaje' },
        { datoteka: 'gradiva/P09_studijska_literatura.html', naslov: 'Študijska literatura: podporna tehnologija' }
      ],
      skupine: [
        { id: 'A', naslov: 'Vloga podpore', opis: 'Podporna tehnologija kot pripomoček, sistem in storitev; podpora omogoči dostop, miselni korak učnega cilja pa ostane učenčev.' },
        { id: 'B', naslov: 'Dostop do navodil', opis: 'Povečevalo, bralnik zaslona, brajeva vrstica in oddaljeni mikrofon: kako učenec najde, sliši ali otipa navodilo in ga uporabi pri delu.' },
        { id: 'C', naslov: 'Sodelovanje in sporočanje', opis: 'Od nameravanega giba do vnosa ter sporazumevanje s PINK, pri katerem učenec sam oblikuje, popravi in začne sporočilo.' },
        { id: 'D', naslov: 'Pretvorbe in pomen', opis: 'TTS, STT in OCR: ali so se po pretvorbi ohranili podatki, odnosi in vrstni red ter kako učenec napako najde in popravi.' },
        { id: 'E', naslov: 'Od pritiska do izbire', opis: 'Pot od pritiska do izbire: dogodka pritiska in spusta, nastavitve, ki pritisk sprejmejo ali prezrejo, ter neposredna izbira in pregledovanje.' },
        { id: 'F', naslov: 'Štetje označitev', opis: 'Koliko označitev potrebujemo do cilja pri linearnem in vrstično-stolpčnem pregledovanju ter kdaj tempo določa uporabnik.' },
        { id: 'G', naslov: 'Presoja s SETT', opis: 'Učenec, okolja, naloge in orodja: skupna, preverljiva odločitev o podpori ter skrb za uvajanje, uporabnost in prehode.' },
        { id: 'H', naslov: 'Lukovi podatki', opis: 'Kako iz izvedenih priložnosti izračunamo delež samostojnih pravilnih izbir in kako daleč sega sklep.' }
      ]
    },
    {
      id: 'p10', oznaka: 'P10', naslov: 'Umetna inteligenca v izobraževanju',
      opis: 'Predavanji P10–P11. Kako nastane odgovor jezikovnega modela in kako presodimo, ali je učencu pomagal do znanja? Prvi del pojasni delovanje UI, učenje iz podatkov, nastajanje besedila, vire, pristranskost in avtorstvo, drugi del pa pozive in zasebnost, presojo prilagoditev, učenje z GUI in preizkus dostopne aplikacije z učencem.',
      cilji: ['Pojasniti sistem UI, strojno učenje in tri načine učenja ter prepoznati pretirano prilagajanje.', 'Opisati, kako jezikovni model z žetoni in verjetnostmi tvori besedilo, in razložiti izmišljanje ter pristranskost.', 'Sestaviti poziv s petimi sestavinami brez nepotrebnih osebnih podatkov in preveriti, ali osnutek ohrani pomen.', 'Ločiti uspeh ob pomoči GUI od samostojnega znanja in načrtovati učenje z učinkovitimi strategijami.', 'Načrtovati dostopno mini aplikacijo in jo preizkusiti z učencem.'],
      vodic: { datoteka: 'gradiva/P10_P11_razsirjeni_vodic.html', naslov: 'P10–P11 · razširjeni vodič' },
      gradiva: [
        { datoteka: 'gradiva/P10_P11_razsirjeni_vodic.html', naslov: 'P10–P11 · razširjeni vodič' },
        { datoteka: 'gradiva/P10_P11_dostopna_vaja.html', naslov: 'P10–P11 · vaja za izpit' }
      ],
      skupine: [
        { id: 'A', naslov: 'Kaj je UI in kako odloča', opis: 'Opredelitev sistema UI, pismenost o UI, obdelava naravnega jezika ter presoja odločitev po cilju in pričakovanem izidu.' },
        { id: 'B', naslov: 'Učenje iz podatkov', opis: 'Nadzorovano, nenadzorovano in spodbujevano učenje, nevron in utež, posploševanje ter razlika med učenjem in inferenco.' },
        { id: 'C', naslov: 'Kako nastaja besedilo', opis: 'Od žetona do povedi: vektor, samopozornost v transformerju, verjetnosti, vzorčenje, temperatura in kontekstno okno.' },
        { id: 'D', naslov: 'Viri in pristranskost', opis: 'Halucinacija, nepopoln odgovor in pristranskost; iskanje pred generiranjem in preverjanje, kaj vir res podpira.' },
        { id: 'E', naslov: 'Avtorstvo in odgovornost', opis: 'Kaj pove detektor, kako deluje vodni žig in kako pregledno opišemo dovoljeno uporabo GUI.' },
        { id: 'F', naslov: 'Poziv in prilagoditev', opis: 'Pet sestavin poziva, zgled, varovanje osebnih podatkov in preverjanje, ali krajše besedilo še pomeni isto.' },
        { id: 'G', naslov: 'Učenje z GUI', opis: 'Uspeh ob pomoči ni samostojno znanje; samotestiranje, razporejanje in prepletanje vadbe ter Sokratovo vodenje.' },
        { id: 'H', naslov: 'Aplikacija za učence z OPP', opis: 'Od ovire in skice do poziva za prototip ter preizkusa vsebine, upravljanja in znanja z učencem.' }
      ]
    }
  ],
  pojmi: [],
  poti: [],
  primeri: []
};
