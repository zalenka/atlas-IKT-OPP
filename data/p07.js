/* P07 · Digitalna interaktivnost in povratne informacije */
window.ATLAS.pojmi.push(
{
  id: 'interaktivnost', p: 'p07', s: 'A', t: 'Interaktivnost učnega okolja',
  d: 'Okolje se odziva na učenčevo dejanje; tehnična odzivnost sama še ne dokazuje miselnega vključevanja.',
  r: [
    'Pritisk lahko odpre naslednjo stran, ustavi video, spremeni parameter ali sproži povratno informacijo. Moreno in Mayer razlikujeta dialog, nadzor, manipuliranje, iskanje in navigacijo; naloga lahko vključuje več vrst.',
    'Izbira poti je smiselna interaktivnost, vendar sama ni preverjanje znanja. Interaktivna tehnologija in interaktivno vključevanje po ICAP nista isti pojem.'
  ],
  pr: 'Luka po treh izbirah dobi točko. Vemo, da je bila zadnja izbira pravilna; ne vemo, ali razume pomen križca ob zvočniku, ali je izločal odgovore ali izbral naključno.',
  past: 'Odzivnost naloge na vsak klik šteti za interaktivno učenje.',
  rel: ['dogodek-stanje-pravilo', 'icap', 'miselno-delo'],
  vir: 'P07, poglavji 1 in 2; Moreno in Mayer (2007)'
},
{
  id: 'dogodek-stanje-pravilo', p: 'p07', s: 'A', t: 'Dogodek, stanje, pravilo in odziv', poskus: 'enaloga',
  aka: ['Dogodek', 'Stanje', 'Pravilo', 'Odziv'],
  d: 'Dogodek je to, kar program zazna; stanje so trenutno shranjeni podatki; pravilo določi, kaj program ob dogodku v takem stanju naredi; odziv je zaznavna posledica, novo stanje pa določa, kaj je mogoče naslednjič.',
  r: [
    'Dogodki so na primer aktiviranje gumba »Preveri«, sprememba izbire, konec videa ali potek časovnika. Stanje vsebuje izbrani simbol, število oddanih poskusov, odprte namige in podatek, ali oddaja že poteka.',
    'Program zazna samo predvidene podatke: ne ve samodejno, ali Luka okleva zaradi nerazumevanja, utrujenosti ali premikanja stikala. Lahko pa loči prazno izbiro od napačne, če avtor tako pravilo predvidi in orodje to omogoča. V Scratchu, pri micro:bitu in na spletnih straneh se delovanje pogosto začne z dogodkom; v H5P del vedenja izberemo z nastavitvami, del določa tip vsebine.'
  ],
  pr: 'Isti pritisk, različni stanji: če ni nič izbrano, je smiseln odziv »Najprej izberi simbol« in število poskusov ostane enako; če je izbran napačen simbol, pravilo zabeleži veljaven poskus in pokaže namig.',
  past: 'Pozabiti na prazno izbiro in nehoteno podvojeno oddajo.',
  rel: ['namera-dogodek-odziv', 'veljaven-poskus', 'pravila-pedagoske', 'cloveski-program'],
  vir: 'P07, poglavje 2'
},
{
  id: 'veljaven-poskus', p: 'p07', s: 'A', t: 'Opredelitev poskusa',
  d: 'Pred štetjem določimo pomen podatka, na primer da je »poskus« obdelana veljavna vsebinska izbira; prazna oddaja in podvojeni dogodek iste oddaje nista nov poskus.',
  r: [
    '»Število poskusov« kot število veljavnih oddaj je pred prvo oddajo nič, po prvi ena. Če uporabimo »številko naslednjega poskusa«, se začne pri ena. Obe rešitvi sta izvedljivi, v isti tabeli pa ju ne smemo mešati.',
    'Sprejem vnosa potrdimo, da učenec ne pritiska znova zaradi negotovosti; med obdelavo preprečimo podvojeno oddajo brez izgube odgovora.'
  ],
  pr: 'Dvojni pritisk med obdelavo ne prišteje poskusa in ne preskoči razlage.',
  past: 'Primerjati dnevnike, ki »poskus« opredeljujejo različno.',
  rel: ['dogodek-stanje-pravilo', 'podatek-o-uporabi'],
  vir: 'P07, poglavji 2 in 3'
},
{
  id: 'pravila-pedagoske', p: 'p07', s: 'A', t: 'Pravila so pedagoške odločitve',
  d: 'Vsaka veja naloge (preskoči vprašanje, razkrij rešitev, ponudi drugačno podporo) vpliva na učenčevo nadaljnje delo in pomen rezultata.',
  r: [
    'Odločimo se, ali je namen dejavnosti učenje, utrjevanje ali preverjanje brez pomoči. Isti pravilen odgovor v različnih pogojih ne pomeni istega dokaza: če pomoč ponudimo med preverjanjem, dosežek razložimo kot izvedbo s podporo.',
    'Prednost in tveganje presojamo skupaj: neomejeni poskusi omogočajo vajo, lahko pa dopuščajo izločanje možnosti brez razumevanja. Vzorčni načrt mora izbrano orodje podpirati; preizkusimo ga, namesto da sklepamo po imenih nastavitev.'
  ],
  pr: 'Pri učenju pomena simbola je po drugi napaki uporabna primerjava dveh simbolov s poudarjeno razliko, nato nova izbira.',
  past: 'Vejitev naloge šteti za zgolj tehnično nastavitev.',
  rel: ['dogodek-stanje-pravilo', 'stopnjevanje-namigov'],
  vir: 'P07, poglavje 3'
},
{
  id: 'icap', p: 'p07', s: 'B', t: 'ICAP', aka: ['Pasivno', 'Aktivno', 'Konstruktivno', 'Interaktivno vključevanje'],
  d: 'Okvir (Chi in Wylie) za pasivno, aktivno, konstruktivno in interaktivno vključevanje, ki ga razvrščamo po opaznem ravnanju in nastalem prispevku.',
  r: [
    '**P**asivno: sprejemanje. **A**ktivno: usmerjeno ravnanje z vsebino, npr. namenska izbira danih možnosti ali označevanje. **C** konstruktivno: ustvarjanje novih sklepov, ki presegajo ponujeno. **I** interaktivno: soustvarjanje, v katerem se partnerja odzivata na vsebino drug drugega.',
    'Razvrščamo dejavnost v določenem trenutku, ne osebnosti ali sposobnosti učenca. Zaporedje je pogojna napoved o dejavnostih pri primerljivih pogojih, ne zagotovljena lestvica izidov. Tiho poslušanje lahko spremlja intenzivno mišljenje, opazno klikanje pa ga ne dokazuje.',
    'Delo v paru ni samodejno interaktivno: če se učenca samo izmenjujeta pri pritiskanju, ne soustvarjata razumevanja. Klik na pripravljen razlog ne dokazuje konstruktivnega prispevka.'
  ],
  pr: 'Po izbiri simbola ne vprašamo samo »Ali je prav?«, temveč »Kateri del simbola je bil odločilen? Pokaži ali sestavi razlog.« Nato učenec primerja svoj razlog z drugim.',
  past: '»Vaja z dvajsetimi kliki je interaktivna raven ICAP.«',
  rel: ['konstruktivno-aak', 'miselno-delo', 'generativna-dejavnost', 'interaktivnost'],
  vir: 'P07, poglavje 4; Chi in Wylie (2014)'
},
{
  id: 'konstruktivno-aak', p: 'p07', s: 'B', t: 'Izražanje prilagodimo, miselnega cilja ne opustimo',
  d: 'Konstruktivni ali interaktivni prispevek ni vezan na tekoč govor ali pisanje; učenec ga lahko izrazi z AAK, kazanjem ali gradnjo modela.',
  r: [
    'Presodimo, koliko povezave je učenec ustvaril sam in koliko mu je predloga že povedala. AAK omogoči predlaganje, vprašanje, strinjanje z razlogom, dopolnitev ali ugovor, ne samo pritisk za potrditev.'
  ],
  pr: 'Učenec v novem primeru napove stanje zvoka in oblikuje razlog s kombinacijo simbolov »prečrtano – zvočnik – ni zvoka«, ki ni ponujena kot gotov odgovor.',
  past: 'Zaradi oblike sporazumevanja učencu ponuditi le izbiro gotovih odgovorov.',
  rel: ['icap', 'aak', 'generativna-dejavnost'],
  vir: 'P07, poglavje 4'
},
{
  id: 'podatek-o-uporabi', p: 'p07', s: 'C', t: 'Podatek o uporabi', aka: ['Dnevnik uporabe'],
  d: 'Zapis sistemsko zaznanega dejanja; njegov pomen je odvisen od definicije dogodka, pravil beleženja in okoliščin dostopa.',
  r: [
    'Dnevnik prikazuje zaznane dogodke, ne neposredno razumevanja. Počasnejši odgovor ni samodejno dokaz manjšega znanja: čas lahko vključuje pregledovanje možnosti, vračanje, poslušanje odziva, razmišljanje in zakasnitev naprave.',
    'Najprej določimo, kaj podatki pomenijo: ali »poskus« pomeni vsak pritisk ali veljavno oddajo, ali se odpiranje istega namiga šteje večkrat, ali čas teče med premorom. Prazna vrednost ni nujno nič dogodkov. Zbiramo le potrebne podatke, jasno opredelimo namen in uporabnikom pojasnimo, kaj se beleži.'
  ],
  pr: 'Previden zapis: »Sistem beleži tri veljavne oddaje in dva odprta namiga. Po zadnjem namigu je Luka pravilno izbral simbol. Njegovega razloga še nimamo; naslednjič preverimo soroden simbol in uporabo podpore.«',
  past: '95 sekund razlagati kot slabo znanje ali nizko motivacijo.',
  rel: ['podatek-informacija', 'veljaven-poskus', 'digcompedu', 'previdna-razlaga'],
  vir: 'P07, poglavje 5'
},
{
  id: 'sistemska-potrditev', p: 'p07', s: 'D', t: 'Sistemska potrditev in učna povratna informacija',
  d: 'Sistemska potrditev pove, da je sistem sprejel vnos; učna povratna informacija usmeri v vsebino in naslednje dejanje.',
  r: [
    'Učenec lahko potrebuje oboje: prva zmanjšuje negotovost glede delovanja, druga podpira napredovanje proti cilju. Čas potrditve sprejema in čas učne razlage sta različni odločitvi.'
  ],
  pr: '»Odgovor je shranjen« in »Zvok je izklopljen, ko je zvočnik prečrtan; primerjaj oba simbola«.',
  past: 'Sporočilo »Shranjeno« šteti za povratno informacijo o učenju.',
  rel: ['potrditev-oddaje', 'hattie-timperley', 'statusno-sporocilo'],
  vir: 'P07, poglavje 6'
},
{
  id: 'hattie-timperley', p: 'p07', s: 'D', t: 'Kam grem, kako mi gre, kaj naprej?',
  aka: ['Hattie in Timperley', 'Ravni povratne informacije'],
  d: 'Hattie in Timperley povratno informacijo povežeta s tremi vprašanji: cilj in merilo uspeha, trenutno stanje glede na cilj ter naslednji izvedljivi korak.',
  r: [
    'Raven odziva pove, na kaj ga usmerimo: na nalogo, na postopek ali na samouravnavanje. Raven osebe (»bravo«) učencu malo pove o tem, kaj ohraniti ali spremeniti; spodbuden ton ne nadomesti vsebinske informacije.',
    'Izbira ravni sledi potrebi: če učenec ne pozna pomena simbola, potrebuje informacijo o nalogi; če dva podobna simbola zamenjuje, postopek primerjanja; če razliko pozna, a odda brez preverjanja, podporo samopreverjanju.'
  ],
  pr: 'GUI predlaga »Odlično!« za odgovor »Prišel je prepozno« na vprašanje o vzroku. Boljše: »Povedal si, kaj se je zgodilo. Iščemo še vzrok. Kaj se je zgodilo z avtobusom?«',
  past: 'Splošno pohvalo ali skupni odstotek šteti za uporabno povratno informacijo.',
  rel: ['pravilnost-razlog-korak', 'kr-kcr-ef', 'samouravnavanje'],
  vir: 'P07, poglavje 6; Hattie in Timperley (2007)'
},
{
  id: 'kr-kcr-ef', p: 'p07', s: 'D', t: 'KR, KCR in EF', aka: ['Informacija o pravilnosti', 'Pravilni odgovor', 'Obrazložena povratna informacija'],
  d: 'KR pove, ali je odgovor pravilen; KCR prikaže pravilni odgovor; EF doda obrazložitev, na primer razlog, odnos ali primer.',
  r: [
    'Van der Kleij, Feskens in Eggen (2015) so združili 40 študij s 70 velikostmi učinka v računalniških učnih okoljih. Povprečne velikosti učinka so bile za KR 0,05, za KCR 0,32 in za EF 0,49.',
    'Vrednosti niso odstotki izboljšanja ali napoved za konkretnega učenca. Agregatni rezultat podpira premišljeno uporabo obrazložitve, ne dokazuje enakega učinka za vse naloge ali za učence s posebnimi potrebami.'
  ],
  pr: '»Napačno.« (KR) · »Pravilno je: prečrtan zvočnik.« (KCR) · »To je glasnost. Utišano prepoznaš po križcu ob zvočniku. Poišči ga.« (EF)',
  past: 'Velikost učinka 0,49 prebrati kot 49-odstotno izboljšanje.',
  rel: ['hattie-timperley', 'pravilnost-razlog-korak'],
  vir: 'P07, poglavje 6; Van der Kleij idr. (2015)'
},
{
  id: 'pravilnost-razlog-korak', p: 'p07', s: 'D', t: 'Pravilnost, razlog in naslednji korak',
  d: 'Delovni okvir za oblikovanje odziva: kaj izbrani odgovor pomeni oziroma ali ustreza cilju, na katero lastnost ali odnos naj bo učenec pozoren in kaj lahko zdaj primerja, preveri ali poskusi.',
  r: [
    'Okvir uporabimo ob že pojasnjenem cilju. Ni zahteva, da mora vsako sporočilo vsebovati tri dolge povedi. Ali je odziv uporaben, ugotovimo šele z naslednjo dejavnostjo.'
  ],
  pr: 'Učenec kovinsko žlico uvrsti med lesene predmete: »Ta žlica ne spada med lesene predmete. Narejena je iz kovine. Primerjaj jo s kovinskim ključem in izberi ustrezno skupino.«',
  past: 'Napoved »po odzivu bo primerjal simbola« zapisati kot opažanje.',
  rel: ['hattie-timperley', 'kr-kcr-ef', 'dostopna-povratna'],
  vir: 'P07, poglavji 1 in 7'
},
{
  id: 'samouravnavanje', p: 'p07', s: 'D', t: 'Samouravnavanje',
  d: 'Učenec načrtuje, spremlja in preverja svoje delo; odziv ga lahko usmeri k strategiji preverjanja.',
  r: [
    'V DigCompEdu (3.4) učitelj učence vodi pri načrtovanju, spremljanju in presoji lastnega učenja z digitalno podporo.'
  ],
  pr: 'Učenec razliko med simboloma pozna, a pogosto odda brez preverjanja. Odziv: »Preden oddaš, preveri, ali je zvočnik prečrtan.«',
  past: 'Odziv na raven samouravnavanja ponuditi učencu, ki pomena še ne pozna.',
  rel: ['hattie-timperley', 'digcompedu'],
  vir: 'P07, Pojmi; poglavje 6'
},
{
  id: 'dostopna-povratna', p: 'p07', s: 'D', t: 'Dostopna povratna informacija',
  d: 'Dobra razlaga pomaga samo, če jo učenec lahko zazna in uporabi: odziv je programsko zaznaven, ne temelji le na barvi in ostane dosegljiv dovolj dolgo.',
  r: [
    'Odziv, ki se za trenutek pojavi v kotu zaslona, lahko ostane neopažen; zvočna razlaga brez ponovitve lahko izgine. Pri Luki, ki ne bere, bistveno informacijo dobi tudi s simbolom, prikazom razlike ali govorom; uporabnost pa ne sme biti odvisna samo od zvoka.',
    'Merilo 2.2.1 ne predpisuje dobesedno, da mora vsako sporočilo ostati do zaprtja; trajno dostopna razlaga, ki jo učenec sam zapre ali ponovi, je smiselna praktična rešitev. Pri H5P preverimo priporočila za točen tip in različico ter izdelano nalogo.'
  ],
  pr: 'Po preverjanju odgovora: programsko označeno statusno sporočilo s simbolom in besedilom, gumb »Poskusi znova« in fokus, ki ostane na smiselnem mestu.',
  past: 'Odziv sporočiti z barvo ali s kratkim utripom.',
  rel: ['statusno-sporocilo', 'barva-ni-edina', 'casovna-omejitev'],
  vir: 'P07, poglavje 7'
},
{
  id: 'statusno-sporocilo', p: 'p07', s: 'D', t: 'Statusno sporočilo', aka: ['4.1.3'],
  d: 'Obvestilo o rezultatu dejanja, napredku ali napaki brez spremembe konteksta, ki ga podporna tehnologija lahko predstavi, ne da bi prejelo fokus (WCAG 4.1.3, AA).',
  r: [
    'Merilo ne pomeni, da se fokus v aplikaciji nikoli ne sme premakniti. Pri statusu po preverjanju odgovora nepotreben premik lahko prekine delo, zato preverimo smiselno nadaljevanje.'
  ],
  pr: 'Sporočilo »Odgovor je oddan« bralnik zaslona prebere, uporabnik pa ostane pri gumbu, s katerim nadaljuje.',
  past: 'Sporočilo samo vizualno prikazati brez programske oznake.',
  rel: ['dostopna-povratna', 'potrditev-oddaje', 'ime-vloga-stanje'],
  vir: 'P07, poglavje 7',
  lit: [{ t: 'W3C: Understanding SC 4.1.3', u: 'https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html' }]
},
{
  id: 'stopnjevanje-namigov', p: 'p07', s: 'E', t: 'Stopnjevanje namigov',
  d: 'Namig pomaga narediti korak, ne opravi vsega namesto učenca; začnemo s podporo, ki lahko zadošča, in jo po potrebi povečujemo.',
  r: [
    'Stopnjevanje ni podaljševanje besedila: vsaka stopnja doda novo pomoč, na primer usmeritev pozornosti, jasnejšo primerjavo ali model postopka. Po modelu učenec spet dobi priložnost za lastno dejanje. Uporabljeno pomoč zabeležimo.',
    'Raziskave ne podpirajo enega najboljšega časa razlage za vse; upoštevamo predznanje, zahtevnost in cilj ter omogočimo ponovni dostop do pomoči.'
  ],
  pr: 'Pri ulomkih: »Najprej preveri celoti, nato primerjaj po en del.« Če potrebujemo obrazložitev: »Pri enako veliki celoti več enakih delov pomeni manjši posamezni del.«',
  past: 'Ob prvi napaki razkriti rešitev.',
  rel: ['pedagoska-opora', 'ponovni-poskus', 'pravila-pedagoske'],
  vir: 'P07, poglavje 8'
},
{
  id: 'ponovni-poskus', p: 'p07', s: 'E', t: 'Ponovni poskus kot nov dokaz',
  d: 'Ponovni poskus naj prinese nov dokaz: premeščanje možnosti zmanjša odgovarjanje po zapomnjenem položaju, ne odpravi pa ugibanja, zato dodamo utemeljitev ali drugačen prikaz iste lastnosti.',
  r: [
    'Pravilen odgovor po razkritju rešitve je lahko del učenja, ni pa enak dokazu samostojnega reševanja brez podpore.'
  ],
  pr: 'Luka po namigu pravilno izbere utišan zvočnik. Nato pokažemo drugačno ikono v opravilni vrstici računalnika in prosimo, naj označi odločilni del ter s simboli izrazi razlog.',
  past: 'Novo točko na istem mestu šteti za dokaz razumevanja.',
  rel: ['prenos', 'stopnjevanje-namigov', 'klik-razumevanje'],
  vir: 'P07, poglavje 8'
},
{
  id: 'prenos', p: 'p07', s: 'E', t: 'Prenos znanja',
  d: 'Uporaba naučenega odnosa ali postopka v spremenjeni situaciji; en uspešen primer še ne dokazuje trajnega in splošnega obvladanja.',
  r: [
    'Nov primer ohrani bistveni odnos, spremeni pa prikaz, položaj, napravo ali števila. Razlaga razloga poda več informacij o razumevanju kot sam pravilen klik.'
  ],
  pr: 'Učenec pri enako veliki celoti izbere osmino kot večji del od četrtine. Za prenos uporabimo tretjino in šestino enake celote ter prosimo za razlog; pogoja enake celote in enakih delov sta bistvena.',
  past: 'Ponovitev znanega odgovora šteti za prenos.',
  rel: ['ponovni-poskus', 'klik-razumevanje', 'dokaz-ucenja', 'potopitev'],
  vir: 'P07, poglavje 8; P05, poglavje 9'
},
{
  id: 'vprasanja-v-videu', p: 'p07', s: 'E', t: 'Vprašanja v videu',
  d: 'Vprašanje, umeščeno ob vsebino, na katero se nanaša, lahko med ogledom podpira sledenje, ob koncu pa povezovanje in uporabo.',
  r: [
    'V raziskavi Szpunarja in sodelavcev so vmesni preizkusi v posnetih predavanjih zmanjšali odtavanje misli in izboljšali končni preizkus; tega ne posplošimo v zagotovilo za vsak video ali vse učence. Gumb »Želiš več?« je izbira poti, ne dokaz znanja. Vprašanje v videu mora biti dostopno.'
  ],
  pr: 'Po odseku o glasnosti video počaka in vpraša, kaj bo učenec preveril, če je ikona vključena, zvoka pa ni.',
  past: 'Izbiro poti v videu šteti za preverjanje znanja.',
  rel: ['segmentiranje', 'video-poziv'],
  vir: 'P07, poglavje 8; Szpunar, Khan in Schacter (2013)'
},
{
  id: 'cloveski-program', p: 'p07', s: 'E', t: 'Človeški program',
  d: 'Dejavnost, pri kateri en član skupine zapiše pravila odzivne naloge, drugi pa kot »računalnik« sledi samo zapisanemu; vrzeli odkrijemo pred izdelavo v digitalnem orodju.',
  r: [
    'Vsaka vrstica tabele pravil vsebuje trenutno stanje, pogoj »če …«, odziv, novo stanje in pričakovano učenčevo dejanje. Testni primeri: oddaja brez izbire, dva zaporedna napačna odgovora, dvojni pritisk in pravilna izbira z nadaljevanjem.',
    'Vloge so programer, računalnik, učenec in opazovalec. Poročilo loči načrt (»namig bo usmeril primerjavo«) od opaženega (»učenec je po namigu pokazal križec«). Igra vlog je simulacija pravil, ne dokaz učinka pri resničnem učencu.'
  ],
  pr: 'Vrstica: napačno, prvi poskus → »To je glasnost. Izklopljen zvok označi prečrtan zvočnik. Poišči ga.« → odziv ostane dostopen; učenec odpre ponovni poskus in primerja.',
  past: 'Tehnično pravilno vejitev šteti za uporabno pojasnilo.',
  rel: ['dogodek-stanje-pravilo', 'veljaven-poskus', 'pravilnost-razlog-korak'],
  vir: 'P07, poglavje 9'
}
);
