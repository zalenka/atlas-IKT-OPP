/* P01 · IKT: delovanje, dostop in učni cilj */
window.ATLAS.pojmi.push(
{
  id: 'ikt', p: 'p01', s: 'A', t: 'Informacijsko-komunikacijske tehnologije', aka: ['IKT'],
  d: 'Tehnološka orodja in sredstva, ki omogočajo ustvarjanje, obdelavo, shranjevanje, prikazovanje, prenos in izmenjavo informacij.',
  r: [
    'Mednje sodijo **naprave**, **programska oprema** in **komunikacijska omrežja**. Prenosnik je naprava, urejevalnik besedila je program, lokalno omrežje povezuje naprave. Za strokovno razlago zato ne zadošča ime aplikacije: pojasniti moramo, kaj z njo delamo s podatki in katere sestavine pri tem sodelujejo.',
    'Predmet se osredotoča predvsem na digitalno IKT. Širši pojem vključuje tudi druge komunikacijske tehnologije, na primer radio in televizijo.'
  ],
  pr: 'Učenec z mikrofonom posname razlago, program posnetek obdela, učenec ga posluša, shrani in odda v spletno učilnico. Snemanje, predvajanje, shranjevanje in pošiljanje so različna dejanja, ki jih lahko opišemo in preizkusimo posebej. Učenec lahko odgovor zna oblikovati, a ne more upravljati majhnega gumba za snemanje; težava tedaj ni v razumevanju vsebine.',
  past: 'Poimenovati aplikacijo in misliti, da smo s tem pojasnili, kaj učenec in tehnologija počneta.',
  rel: ['ikt-internet', 'sistem-ikt', 'stiri-sestavine-ikt'],
  vir: 'P01, poglavje »Kaj so IKT?«',
  lit: [{ t: 'UNESCO Institute for Statistics (2009): Guide to measuring information and communication technologies (ICT) in education' }]
},
{
  id: 'ikt-internet', p: 'p01', s: 'A', t: 'IKT in internet',
  d: 'IKT ni isto kot internet: program lahko podatke obdela tudi brez povezave, če njegovo delovanje ne potrebuje oddaljene storitve.',
  r: [
    'Omrežje omogoča povezovanje in izmenjavo, ni pa potrebno pri vsakem opravilu. Pri izbiri gradiva zato preverimo, katere funkcije delujejo brez omrežja in katere potrebujejo oddaljeno storitev.',
    'V P02 vprašanje razširimo: kje so podatki, kje poteka obdelava in kaj deluje brez povezave.'
  ],
  pr: 'Urejevalnik na računalniku pretvori male črke v velike brez interneta. Oddaja istega besedila v spletno učilnico pa povezavo potrebuje.',
  past: 'Sklepati, da IKT vedno pomeni internet, ali obratno, da aplikacija dela brez povezave, ker se je začetni zaslon odprl.',
  rel: ['lokalno-oblak', 'wifi-internet-splet'],
  vir: 'P01, poglavje »Kaj so IKT?«'
},
{
  id: 'sistem-ikt', p: 'p01', s: 'A', t: 'Sistem IKT',
  d: 'Povezava uporabnika z namenom, podatkov ter naprav, programov in po potrebi omrežij, ki skupaj opravijo neko dejanje.',
  r: [
    'V središču je **uporabnik z namenom**. Podatki so lahko predstavljeni kot besedilo, slika, zvok ali video; v digitalnem sistemu imajo računalniški zapis. Pri vnosu jih posredujemo sistemu, program jih obdela, nato jih lahko shranimo, prenesemo ali predstavimo.',
    'Shema vhod–obdelava–izhod–shranjevanje–omrežje je poenostavljen prikaz povezanih funkcij, ne obvezno zaporedje vsakega dejanja. Vsako predvajanje na primer ne zahteva novega pošiljanja po internetu.'
  ],
  pr: 'Učenec fotografira list rastline. Kamera zajame podatke, program pripravi prikaz, učenec fotografijo poimenuje in shrani ter jo deli s skupino. Iz samega prikaza še ne vemo, kje je fotografija shranjena, kdo jo vidi in ali je že poslana; to preverimo v programu.',
  past: 'Brati shemo kot verigo, ki se vedno izvede v celoti in v istem vrstnem redu.',
  rel: ['vhod', 'obdelava', 'izhod', 'shranjevanje', 'stiri-sestavine-ikt'],
  vir: 'P01, poglavje »Kako deluje sistem IKT?«'
},
{
  id: 'vhod', p: 'p01', s: 'B', t: 'Vhod',
  d: 'Podatki ali ukazi, ki jih sistem prejme, na primer pritisk tipke, zvok pri mikrofonu, slika kamere ali meritev tipala.',
  r: [
    'Tipkovnica posreduje pritiske tipk, mikrofon zajema zvok, kamera sliko, temperaturno tipalo meri temperaturo. Vlogo naprave določimo po dejanju: zaslon na dotik je hkrati vhod (dotik) in izhod (prikaz).',
    'Pri iskanju ovire je vhod pogosto prvo mesto preverjanja: ali je sistem dejanje sploh zaznal in kako?'
  ],
  pr: 'Simbol brezžičnega omrežja označuje povezavo; ne predstavlja svetlobnega ali temperaturnega tipala.',
  past: 'Napravo razvrstiti samo po imenu, ne po funkciji v izbrani dejavnosti.',
  rel: ['obdelava', 'vloga-naprave', 'namera-dogodek-odziv', 'vhodna-naprava-dogodek'],
  vir: 'P01, poglavje »Od vhoda do izhoda in shranjevanja«'
},
{
  id: 'obdelava', p: 'p01', s: 'B', t: 'Obdelava',
  d: 'Izvajanje programskih navodil nad podatki, na primer izračun ali sprememba zapisa.',
  r: [
    'Procesor izvaja ukaze, program določa postopek. Med delom sistem uporablja delovni pomnilnik. Začasno stanje programa razlikujemo od podatkov, ki jih shranimo za kasnejšo uporabo.',
    'Za učence je koristno, da ob postopku poimenujejo podatek: kaj so vnesli, kaj se je med obdelavo spremenilo in kaj je ostalo enako.'
  ],
  pr: 'Program male črke pretvori v velike. To je obdelava; prikazan rezultat je izhod. Vsebina sporočila ostane prepoznavna, spremeni se velikost črk.',
  past: 'Opisati dogajanje s »računalnik nekaj naredi« namesto z natančnim opisom spremembe podatka.',
  rel: ['vhod', 'izhod', 'ram-shramba'],
  vir: 'P01, poglavje »Od vhoda do izhoda in shranjevanja«'
},
{
  id: 'izhod', p: 'p01', s: 'B', t: 'Izhod',
  d: 'Rezultat, ki ga sistem posreduje navzven: prikaz na zaslonu, predvajan zvok, natis ali drug zaznaven rezultat.',
  r: [
    'Izhod mora biti za uporabnika zaznaven. Zaznaven izhod pa je lahko vsebinsko napačen: glasno branje lahko tekoče izgovori besedilo, ki ga je OCR napačno prepoznal.',
    'Povratna informacija sistema, na primer »Obdelujem …« ali »Oddano«, je del uporabnega izhoda.'
  ],
  pr: 'Pri Luki se izbor premika in simbol je potrjen, zvoka pa ni. Naslednje preverjanje usmerimo v izhod: glasnost, utišanje, izbrano izhodno napravo ali predvajanje drugega znanega zvoka.',
  past: 'Iz videza zaslona sklepati, da je bil rezultat tudi shranjen ali poslan.',
  rel: ['shranjevanje', 'potrditev-oddaje', 'obdelava'],
  vir: 'P01 in P02, pot podatka'
},
{
  id: 'shranjevanje', p: 'p01', s: 'B', t: 'Shranjevanje', aka: ['Prikazano še ni shranjeno'],
  d: 'Zapis podatkov na nosilec oziroma v shrambo, da jih lahko pozneje znova odpremo.',
  r: [
    'Programi lahko shranjujejo ročno ali samodejno, vendar načina ne sklepamo iz videza zaslona. Preverimo potrditev, lokacijo in možnost ponovnega odpiranja.',
    'Lokalna shramba brskalnika ni varnostna kopija: uporabnik ali brskalnik jo lahko izbriše. Za oddajo rešitev zato uporabimo izvoz v datoteko.'
  ],
  pr: 'V laboratoriju P01 je prikazan rezultat najprej le začasen izhod. Šele gumb »Shrani rezultat« ustvari shranjeno kopijo; »Simuliraj zaprtje« izbriše začasno stanje, shranjena kopija ostane.',
  past: '»Na zaslonu je, torej je shranjeno.«',
  rel: ['ram-shramba', 'razlicica-datoteke', 'izhod'],
  vir: 'P01, »Prikazano še ni shranjeno«'
},
{
  id: 'tri-ravni', p: 'p01', s: 'C', t: 'Delovanje, namen in učni cilj',
  aka: ['Tri ravni presoje'],
  d: 'Tri povezana vprašanja strokovne razlage: kaj naprava in program naredita s podatkom, katero potrebo ali oviro naslavljamo in kaj naj učenec razume ali zmore ter s katerim dosežkom to preverimo.',
  r: [
    'Ravni niso zamenljive. »Uporabili bomo tablico« pove nekaj o napravi. »Učenec bo poslušal besedilo« opiše dejavnost. »Učenec bo s svojimi besedami pojasnil vzrok dogodka« opredeli preverljiv dosežek. Za presojo smiselnosti izbire potrebujemo vse tri.',
    'Načrtovanje lahko začnemo pri cilju in potrebi ali pri raziskovanju funkcij novega orodja. Pomembna je utemeljena povezava, ne toga smer. Tehnično razumevanje prepreči, da bi programu pripisali zmožnosti, ki jih nima, ali njegovo delovanje razglasili za dokaz učenja.'
  ],
  pr: 'Govorni vnos zmanjša zahtevo po tipkanju pri daljšem odgovoru. Če je cilj vsebinska razlaga, opazujemo njeno kakovost; če je cilj samostojno pravopisno zapisovanje, potrebujemo drugačno presojo vloge govornega vnosa.',
  past: 'Ista funkcija naj bi bila enako primerna za vsak cilj.',
  rel: ['funkcija-dostop-dosezek', 'ucni-cilj', 'tpack'],
  vir: 'P01, »Tri ravni, ki jih povezujemo«'
},
{
  id: 'funkcija-dostop-dosezek', p: 'p01', s: 'C', t: 'Funkcija, dostop in učni dosežek',
  d: 'Tri vrste dokazov: funkcija pove, kaj program naredi; dostop, ali ga uporabnik lahko zazna, razume in upravlja; učni dosežek, kaj učenec pokaže glede na vsebinski cilj.',
  r: [
    'Pri pretvorbi besedila v govor program zapisano besedilo pretvori v sintetizirani govor. Dostop preverimo pri konkretnem uporabniku in opravilu: ali najde gumb, ustavi predvajanje, nastavi hitrost, upravlja s tipkovnico? Učni učinek presojamo glede na cilj; iz samega predvajanja ne sklepamo, da je učenec besedilo razumel.',
    'Za trditev o izboljšanju potrebujemo primerjavo z ustreznim **izhodiščem**: koliko pomoči je učenec potreboval, ali je zaključil opravilo, kako je odgovoril. En uspešen poskus je dokaz o tem poskusu.'
  ],
  pr: 'Velik gumb za predvajanje lahko pomaga, ne zagotovi pa dostopnosti celotnega opravila. Obstoj gumba ne dokaže uporabnikovega dostopa.',
  past: 'Samostojno poslušanje enačiti z razumevanjem besedila.',
  rel: ['tri-ravni', 'tts', 'dokaz-ucenja', 'dostop-vsebinska-pomoc'],
  vir: 'P01, »Funkcija, dostop in učinek«'
},
{
  id: 'strokovna-odlocitev', p: 'p01', s: 'C', t: 'Strokovna odločitev o tehnologiji',
  d: 'Postopek v treh korakih: pojasnimo, kaj tehnologija je in kako deluje; povežemo jo s ciljem, učenčevo dejavnostjo in oviro; preverimo delovanje, dostop, uporabniško izkušnjo in učni dosežek.',
  r: [
    'Odločitev zapišemo v kratkem odstavku z navedeno funkcijo, utemeljitvijo in opisom preizkusa. Tak zapis omogoča, da odločitev po novih opažanjih spremenimo.',
    'Potrebe ne izpeljujemo samo iz diagnostične oznake; pomembno je konkretno učenčevo delovanje. Ime aplikacije ali navdušenje nad novostjo te razlage ne nadomesti.'
  ],
  pr: 'Pri zvočnem branju najprej ugotovimo, ali program podpira sintezo govora za uporabljeno besedilo in jezik. Nato utemeljimo, zakaj je poslušanje smiselno za tega učenca in cilj. Nazadnje opazujemo uporabo in z nalogo preverimo razumevanje.',
  past: 'Izbiro utemeljiti z navdušenjem nad orodjem ali z oznako skupine učencev.',
  rel: ['tri-ravni', 'nacrtovalna-vprasanja', 'sett'],
  vir: 'P01, »Od tehnologije do strokovne odločitve«'
},
{
  id: 'miselno-delo', p: 'p01', s: 'C', t: 'Miselno delo učenca in delo tehnologije',
  d: 'Pri dejavnosti ločimo, kaj miselno naredi učenec (primerja, razvršča, razlaga, odloča) in katero delo prevzame tehnologija (prikaže, predvaja, zapiše, premakne).',
  r: [
    'Veliko klikov samo po sebi ne pomeni poglobljenega učenja; kratka interakcija z dvema premišljenima izbirama pa lahko vključuje zahtevno odločanje. Število interakcij ni zadostno merilo kakovosti.',
    'Pri sodelovalni dejavnosti preverimo vlogo vsakega učenca. Vloge lahko določimo tako, da učenec predlaga rešitev, drugi poda razlog in tretji preveri primer.'
  ],
  pr: 'V prvi različici naloge program sam razvrsti žival, učenec potrdi predlog. V drugi učenec izbere kategorijo in odločitev utemelji, program izvede premik. Za preverjanje razvrščanja je druga različica neposrednejši dokaz.',
  past: 'Dejavnost, ki se odziva na vsak klik, šteti za miselno zahtevno.',
  rel: ['icap', 'kdo-odloca', 'interaktivnost'],
  vir: 'P01, »Kaj naredi učenec in kaj tehnologija?«'
},
{
  id: 'razvrscanje-brez-vlecenja', p: 'p01', s: 'D', t: 'Razvrščanje brez vlečenja',
  d: 'Prilagoditev upravljanja, pri kateri učenec najprej izbere kartico in nato ciljno kategorijo, program pa premik izvede po njegovi odločitvi.',
  r: [
    'Vlečenje vključuje pritisk, vzdrževanje aktivacije, premikanje in sprostitev na pravem mestu. Če vadba vlečenja ni cilj, ta zahteva lahko zakrije znanje o kategorijah. Z ločenima aktivacijama ohranimo miselno dejavnost.',
    'Program ne sme sam izbrati kategorije, sicer prevzame razvrščanje. Premik je lahko tehnično pravilen, ko je vsebinska kategorija napačna: učenec odloči, program izvede ukaz. Podpora tipkovnici in alternativa vlečenju z ločenima klikoma sta povezani, a različni preverjanji (WCAG 2.5.7).'
  ],
  pr: 'Učenec s primanjkljaji na področju finomotorike razume razliko med živalmi in rastlinami, kartice pa težko vleče. Dosežek preverimo s pravilnostjo izbire pri novih karticah in po potrebi z utemeljitvijo.',
  past: 'Misliti, da tipkovnična alternativa že pomeni možnost brez vlečenja za uporabnika miške ali dotika.',
  rel: ['vlecenje', 'tipkovnica', 'miselno-delo'],
  vir: 'P01, »Dostopnejše razvrščanje brez vlečenja«',
  lit: [{ t: 'W3C: Understanding SC 2.5.7 Dragging Movements', u: 'https://www.w3.org/WAI/WCAG22/Understanding/dragging-movements.html' }]
},
{
  id: 'dostop-ucna-pot', p: 'p01', s: 'D', t: 'Dostop po celotni učni poti',
  d: 'Dostop preverimo od začetnega navodila do povratne informacije: učenec mora vsebino zaznati, elemente upravljati in navodila razumeti.',
  r: [
    'WCAG poleg zaznavnosti, upravljivosti in razumljivosti vključuje še robustnost: vsebina mora omogočati zanesljivo interpretacijo različnim uporabniškim odjemalcem, tudi podpornim tehnologijam.',
    'Če obstane pri enem elementu, naloga kot celota še ni dostopna po tej poti. Vprašanje ni le »Ali gumb deluje?«, temveč »Ali lahko učenec izvede celotno nalogo in pokaže znanje?«.'
  ],
  pr: 'Odpremo navodilo, izberemo odgovor, odpremo namig, sprožimo preverjanje in preberemo povratno informacijo, vse brez miške.',
  past: 'Preveriti le posamezen kontrolnik, ne pa celotne poti do oddaje in odziva.',
  rel: ['nacela-wcag', 'preizkus-tipkovnica', 'situacijska-ovira'],
  vir: 'P01, »Dostop po celotni učni poti«'
},
{
  id: 'situacijska-ovira', p: 'p01', s: 'D', t: 'Situacijska ovira',
  d: 'Ovira, ki nastane zaradi okoliščin uporabe, na primer hrupa, nedosegljive miške, nejasnih korakov ali majhnega zaslona.',
  r: [
    'V hrupu je zvočno navodilo lahko neuporabno; podnapisi ali besedilna različica omogočijo drug način dostopa. Brez miške potrebujemo tipkovnično upravljanje. Pri majhnem zaslonu preverimo prilagajanje postavitve, povečavo in dosegljivost kontrolnikov.',
    'Ovire so lahko tudi začasne: oseba z zlomljeno roko ali polnimi rokami ima drugačne možnosti upravljanja kot sicer (P06).'
  ],
  pr: 'Video z razlago se v hrupni učilnici ne sliši. Podnapisi omogočijo, da učenci informacijo kljub temu dobijo.',
  past: 'Dostopnost razumeti kot vprašanje, ki zadeva samo osebe z oviranostmi.',
  rel: ['ovira-odnos', 'dostop-ucna-pot', 'podnapisi'],
  vir: 'P01, »Dostop po celotni učni poti«; P06, poglavje 1'
},
{
  id: 'preizkus-tipkovnica', p: 'p01', s: 'D', t: 'Preizkus s tipkovnico',
  d: 'Preprost preizkus, pri katerem celotno nalogo opravimo brez miške ter opazujemo viden fokus, smiselni vrstni red in sporočanje sprememb.',
  r: [
    'S tipko Tab se pomikamo med kontrolniki, z Enter ali preslednico jih aktiviramo. Preverimo, ali je izbrana kartica jasno označena, ali program sporoči premik in ali je mogoče odločitev popraviti.',
    'Preizkus je uporaben začetek, ne popolna presoja skladnosti. Dostopnost za bralnik zaslona preverimo dodatno, preizkus z dejanskimi uporabniki pa lahko pokaže ovire, ki jih tehnični pregled spregleda. Rezultat opišemo konkretno: kaj smo preverili, kako in kaj se je zgodilo.'
  ],
  pr: 'Namesto »preveril bom razumljivost« zapišemo: »Učenec bo po branju navodila povedal, kaj mora narediti najprej in kako bo oddal odgovor.« Če potrebuje pomoč, zabeležimo, pri katerem koraku in kakšno.',
  past: 'Uspešen preizkus s tipkovnico razglasiti za potrdilo o dostopnosti za vse uporabnike.',
  rel: ['tipkovnica', 'fokus-izbira-aktiviranje', 'rocni-preizkus'],
  vir: 'P01, »Preizkus s tipkovnico«'
},
{
  id: 'strokovni-okvir', p: 'p01', s: 'E', t: 'Strokovni okvir',
  d: 'Urejen opis področja (npr. DigComp, DigCompEdu, TPACK), ki daje skupni jezik, usmerja vprašanja in ima jasno mejo uporabe.',
  r: [
    'Prva funkcija okvira je **skupni jezik**: pomaga določiti, katere vidike obravnavamo. Druga so **usmerjena vprašanja**: namesto »Ali je dejavnost digitalna?« vprašamo, kaj učenec razvija, kako ravna izobraževalec ali kako se povezujejo vsebina, pedagogika in tehnologija. Tretji poudarek je **meja uporabe**: okvir ne izbere aplikacije namesto učitelja.',
    'Okviri niso seznami priporočenih aplikacij, ne določajo diagnoze in ne dokazujejo učinkovitosti orodja. Pri navajanju povemo različico ali izvor.'
  ],
  pr: 'Šibka utemeljitev: »Izbral sem to orodje zaradi TPACK.« Natančnejša: »Učenci primerjajo primere živali in rastlin; z ločenim izborom kartice in kategorije ohranimo odločanje o vsebini in zmanjšamo zahtevo po vlečenju. Razumevanje preverimo z novimi primeri.«',
  past: 'Pravilno poimenovanje okvira šteti za strokovno utemeljitev.',
  rel: ['digcomp', 'digcompedu', 'tpack', 'izbira-okvira'],
  vir: 'P01, »DigComp, DigCompEdu in TPACK« in »Čemu služijo strokovni okviri?«'
},
{
  id: 'nacrtovalna-vprasanja', p: 'p01', s: 'E', t: 'Vprašanja za načrtovanje dejavnosti',
  d: 'Konkretna vprašanja, s katerimi začnemo načrt namesto z imenom aplikacije: kdo so učenci, kaj znajo, kaj naj razumejo, kaj bodo naredili sami in kaj bo izvedel program.',
  r: [
    'Nato pojasnimo dostop: kako bodo učenci zaznali navodilo, upravljali nalogo, oddali odgovor in dobili povratno informacijo. Preverimo tudi praktične pogoje, na primer naprave, povezavo in shranjevanje.',
    'Za preverjanje cilja določimo opazen dosežek: pri razvrščanju učenčeve izbire in utemeljitve, pri razumevanju besedila vsebinske odgovore, pri učenju digitalnega postopka samostojno izvedbo.'
  ],
  pr: 'Načrt »uporabili bomo aplikacijo X« še ne pove cilja, učenčeve dejavnosti, ovire ali dokaza.',
  past: 'Sklepati, da bo dejavnost delovala na vseh napravah, ker se je odprla na našem računalniku.',
  rel: ['nacrtovalna-karta', 'ucni-cilj', 'dokaz-ucenja'],
  vir: 'P01, »Vprašanja za lastno načrtovanje«'
}
);
