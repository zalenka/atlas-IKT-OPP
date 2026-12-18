/* P03 · Digitalne kompetence in načrtovanje pouka */
window.ATLAS.pojmi.push(
{
  id: 'digitalna-kompetenca', p: 'p03', s: 'A', t: 'Digitalna kompetenca',
  d: 'Povezano znanje, spretnosti in odnosi za samozavestno, kritično in odgovorno ravnanje z digitalnimi tehnologijami.',
  r: [
    '**Znanje** pomeni razumevanje pojmov, povezav in pravil. **Spretnost** se pokaže v izvedbi. **Odnos** vključuje pripravljenost za odgovorno ravnanje, premišljeno preizkušanje in ustrezno iskanje pomoči. V resnični nalogi sestavine sodelujejo.',
    'Samozavest ni dokaz pravilnosti. Kritičnost pomeni presojo informacij in posledic, odgovornost se pokaže pri varovanju podatkov, spoštovanju drugih ali ravnanju z napravami. Primerna prošnja za pomoč je lahko premišljena odločitev.'
  ],
  pr: 'Luka uporablja tablico s stikalom. Znanje: ve, da zvok oddaja izhodna naprava. Spretnost: doseže nastavitev glasnosti in jo spremeni. Odnos: ob težavi poskusi in po potrebi prosi za pomoč.',
  past: 'Hitrost klikanja šteti za merilo kompetence ali iz enega dogodka sklepati o celotni digitalni kompetentnosti osebe.',
  rel: ['opis-dosezka', 'digcomp'],
  vir: 'P03, poglavje 1'
},
{
  id: 'opis-dosezka', p: 'p03', s: 'A', t: 'Natančen opis dosežka',
  d: 'Zapis, ki opiše nalogo, pogoje, učenčevo odločitev in uporabljeno pomoč, namesto splošne ocene osebe.',
  r: [
    'Namesto »slabo uporablja tablico« zapišemo: »S stikalom sam odpre nastavitve; pri izbiri zvočnega izhoda še potrebuje vsebinski namig.«',
    'Za učenje potrebujemo več kot vprašanje »Ali zna?«: »Kaj razume?«, »Kaj izvede?« in »Kako ravna, ko naloga ni povsem enaka vaji?«. Obliko odgovora prilagodimo dostopu, zahtevano znanje pa ohranimo.'
  ],
  pr: 'Premalo natančno: »Luka zna povečati glasnost.« Natančneje: »Ob znani težavi sam izbere preverjanje glasnosti; do nastavitve dostopa s stikalom in brez učiteljičinega vsebinskega namiga preveri učinek spremembe.«',
  past: 'Počasnejši tempo razumeti kot dokaz slabšega razumevanja.',
  rel: ['digitalna-kompetenca', 'ravni-digcomp', 'dostop-vsebinska-pomoc'],
  vir: 'P03, poglavji 1 in 4'
},
{
  id: 'digcomp', p: 'p03', s: 'B', t: 'DigComp 3.0', aka: ['Evropski okvir digitalnih kompetenc državljanov'],
  d: 'Evropski okvir digitalne kompetence državljanov s petimi področji in 21 kompetencami; opisuje, kaj uporabnik počne z digitalnimi tehnologijami.',
  r: [
    'Področja (delovni prevodi): 1 iskanje, vrednotenje in upravljanje informacij; 2 komuniciranje in sodelovanje; 3 ustvarjanje vsebin; 4 varnost, dobrobit in odgovorna raba; 5 prepoznavanje in reševanje problemov. Področje je širša skupina dejavnosti, kompetenca natančneje opiše vsebino.',
    'Okvir ni vezan na starost ali šolsko vlogo: tudi učiteljičino lastno digitalno ravnanje opišemo z DigComp. **Orodje ne določi kompetence**: pri isti aplikaciji učenec lahko išče fotografijo (1.1), presoja njen vir (1.2), pošlje sporočilo (2.1), ustvari kartico (3.1) ali odpravi težavo z zvokom (5.1). Osrednjo kompetenco izberemo s povedjo »Pri tej nalogi želimo, da učenec zmore …«.',
    'Odsotnost avtorja ali datuma je razlog za dodatno preverjanje, ne dokaz neresničnosti. Privlačna ali nenavadna fotografija sama ne dokazuje uporabe UI.'
  ],
  pr: 'Ista fotografija, različni cilji: če jo učenec poišče, opazujemo iskanje; če preveri izvor, vrednotenje; če jo z dovoljenjem vključi v lastna navodila, ustvarjanje in odgovorno rabo.',
  past: 'Navesti »DigComp 5.1« in misliti, da je s tem načrt že opisan.',
  rel: ['ravni-digcomp', 'digcompedu', 'izbira-okvira', 'strokovni-okvir'],
  vir: 'P03, poglavji 2 in 3',
  lit: [{ t: 'Cosgrove in Cachia (2025): DigComp 3.0, JRC', u: 'https://doi.org/10.2760/0001149' }]
},
{
  id: 'ravni-digcomp', p: 'p03', s: 'B', t: 'Ravni zahtevnosti v DigComp 3.0',
  d: 'Štiri ravni (osnovna, srednja, napredna, visoko napredna) opisujejo zahtevnost naloge, samostojnost, prilagajanje okoliščinam in obseg odgovornosti.',
  r: [
    'Na osnovni ravni gre za preproste naloge s podporo po potrebi; srednja raven poudari samostojno reševanje jasno določenih nalog; naprednejši ravni vključujeta zahtevnejše situacije, ustvarjanje rešitev in podporo drugim.',
    'Oznake niso etikete oseb. Nekdo samostojno pošilja sporočila, pri preverjanju zanesljivosti informacij pa še potrebuje pomoč. Pri pouku raje zapišemo »pri tej nalogi, ob tej opori«. **Prilagojen način upravljanja sam po sebi ne pomeni nižje ravni kompetence.**'
  ],
  pr: 'Luka v obeh primerih poveča glasnost. Prvič po navodilu »Izberi glasnost in jo povečaj«, drugič sam prepozna, da je treba preveriti glasnost, in uporabi svoj prilagojeni vnos. Razlika je v prepoznavi problema in samostojnosti odločitve.',
  past: 'Učenca razvrstiti na raven na podlagi enega uspešnega klika ali zaradi uporabe stikala.',
  rel: ['digcomp', 'opis-dosezka', 'dostop-vsebinska-pomoc'],
  vir: 'P03, poglavje 4'
},
{
  id: 'digcompedu', p: 'p03', s: 'B', t: 'DigCompEdu', aka: ['Evropski okvir digitalnih kompetenc izobraževalcev'],
  d: 'Evropski okvir digitalnih kompetenc izobraževalcev s šestimi področji in 22 kompetencami; obravnava pedagoško uporabo tehnologije.',
  r: [
    'Področja: 1 strokovno delovanje, 2 digitalni viri, 3 poučevanje in učenje, 4 vrednotenje, 5 opolnomočenje učencev, 6 spodbujanje digitalnih kompetenc učencev. Število uporabljenih aplikacij ni merilo napredka.',
    'Pri vrednotenju (4.2 analiza dokazov) digitalni podatki niso že razlaga učenja: daljši čas lahko pomeni zahtevnejše razmišljanje, težavo z dostopom ali prekinitev. Področje 6 je povezava z DigComp; podobnost naslovov ne pomeni, da sta okvira enaka.',
    'Okvir vključuje tudi razvojne stopnje A1–C2 (zavedanje, raziskovanje, vključevanje, strokovnost, vodenje, inovativnost). To niso iste štiri ravni kot pri DigComp 3.0.'
  ],
  pr: 'Aplikacija zabeleži tri pritiske »Oddaj«. Učiteljica opazi, da učenec ni dobil potrditve. Namesto sklepa o nepozornosti preveri povratno informacijo vmesnika in učenca nauči preveriti stanje oddaje (4.2 in 6.5).',
  past: 'Enačiti DigCompEdu 6.5 (učiteljevo razvijanje reševanja problemov) z DigComp 5.1 (učenčevo reševanje tehnične težave).',
  rel: ['digcomp', 'tpack', 'podatek-o-uporabi'],
  vir: 'P03, poglavje 5',
  lit: [{ t: 'Redecker (2017): DigCompEdu, JRC', u: 'https://doi.org/10.2760/159770' }]
},
{
  id: 'tpack', p: 'p03', s: 'B', t: 'TPACK', aka: ['Tehnološko-pedagoško-vsebinsko znanje', 'CK', 'PK', 'TK', 'PCK', 'TCK', 'TPK'],
  d: 'Model povezanega tehnološkega, pedagoškega in vsebinskega znanja učitelja pri poučevanju v določenem kontekstu.',
  r: [
    '**CK** je vsebinsko znanje, **PK** pedagoško znanje (razlaga, vaja, povratna informacija, opore), **TK** tehnološko znanje (možnosti in omejitve orodij). Presečišča: **PCK** usmerja razlago konkretne vsebine in predvidevanje značilnih težav, **TCK** pomaga izbrati predstavitev vsebine s tehnologijo, **TPK** poveže možnosti tehnologije z načinom učenja.',
    'Skupno presečišče je premišljena povezava vseh treh pri določeni nalogi, ne seštevek treh seznamov. Vse je umeščeno v **kontekst**: predznanje, način sporazumevanja, oprema, čas, okolje, strokovno sodelovanje.',
    'TPACK ni lestvica za učenca in ni recept »vedno uporabimo digitalno orodje«. Pri učenju zaporedja lahko kartice ali predmeti najprej bolje omogočijo opazovanje napake, pozneje robot pokaže izvajanje ukazov.'
  ],
  pr: 'Seznam »glasnost – utišanje – zvočnik« podpira učenje samo, če učenec ob njem izbira in preverja korake. Če učiteljica namesto njega izbere vse odgovore, tehnologija deluje, načrt pa ne zagotovi dokaza razumevanja.',
  past: '»Izbral sem orodje zaradi TPACK« brez opisa, katera lastnost orodja koristi kateremu cilju.',
  rel: ['tri-vloge-tehnologije', 'izbira-okvira', 'strokovni-okvir'],
  vir: 'P03, poglavje 6',
  lit: [{ t: 'Mishra in Koehler (2006): Technological pedagogical content knowledge', u: 'https://doi.org/10.1111/j.1467-9620.2006.00684.x' }]
},
{
  id: 'izbira-okvira', p: 'p03', s: 'B', t: 'Izbira okvira po predmetu presoje',
  d: 'Okvir izberemo po tem, kaj presojamo (učenčevo ravnanje, učiteljevo pedagoško odločitev ali povezavo vsebine, pedagogike in tehnologije), ne po tem, kdo nastopa v povedi.',
  r: [
    '»Učiteljica preveri, kdo lahko vidi njen dokument« opisuje njeno lastno digitalno ravnanje (DigComp). »Učiteljica pripravi dejavnost, v kateri učenci preverijo občinstvo objave« poudari pedagoško razvijanje učenčevih kompetenc (DigCompEdu).',
    'Miselni prehod pri pripravi ure: najprej učenčevo znanje in ravnanje, nato učiteljeve odločitve, nazadnje njihovo ujemanje (TPACK).'
  ],
  pr: 'Tri vprašanja ob isti tablici. DigComp: ali Luka prepozna, da mora preveriti zvok? DigCompEdu: kako učiteljica to zmožnost razvija in spremlja? TPACK: ali seznam korakov, stikalo in vaja skupaj podpirajo razumevanje zvočnega izhoda?',
  past: 'Okvir izbrati po tem, ali je v povedi omenjen učitelj.',
  rel: ['digcomp', 'digcompedu', 'tpack'],
  vir: 'P03, poglavje 2'
},
{
  id: 'tri-vloge-tehnologije', p: 'p03', s: 'C', t: 'Tri vloge tehnologije',
  d: 'Tehnologija je lahko vsebina učenja, orodje za učenje ali dostop; v isti učni situaciji so lahko prisotne vse tri vloge.',
  r: [
    'Kot **vsebino** jo obravnavamo, ko se učimo njenega delovanja, varne uporabe ali reševanja problemov. Kot **orodje** jo uporabimo za predstavitev, ustvarjanje, vajo ali spremljanje. Kot **dostop** omogoča, da učenec zazna vsebino, upravlja dejavnost ali izrazi odgovor.',
    'To je didaktična razdelitev za razmislek; naprave ni treba za vedno uvrstiti v en predal. Oznaka »tablica« v stolpcu TK še ne pojasni načrta.'
  ],
  pr: 'Če se učenec uči, zakaj zvoka ni, so nastavitve del vsebine. Če tablica le prikaže slikovni seznam, ima vlogo orodja. Če stikalo omogoča izbiro, je pomemben dostop.',
  past: 'Tehnologijo vedno obravnavati le kot sredstvo za izvedbo.',
  rel: ['tpack', 'dostop-vsebinska-pomoc', 'racunalnisko-opismenjevanje'],
  vir: 'P03, poglavji 6 in 7'
},
{
  id: 'dostop-vsebinska-pomoc', p: 'p03', s: 'C', t: 'Dostop in vsebinska pomoč',
  d: 'Dostop omogoča zaznavanje in upravljanje (stikalo, povečava, bralnik zaslona, glasovni vnos); vsebinska pomoč nakaže, kaj izbrati ali kako rešiti problem.',
  r: [
    'Če učenec sam presodi naslednji korak in ga izvede s stikalom, odločitev ostane njegova. Če učitelj na vsakem koraku pove pravilno izbiro, zabeležimo tudi to podporo, ne glede na vhodno napravo.',
    'Vnaprej določimo, kaj pomaga pri dostopu in kaj že daje vsebinski odgovor. Pri preverjanju ohranimo dostop, vsebinsko pomoč pa zabeležimo ali umaknemo.'
  ],
  pr: 'Pri preizkusu samostojnosti po vodeni vaji pripravimo nov primer brez vsebinskih namigov in ohranimo učenčev običajni način dostopa (P10). Odstranitev pripomočka, s katerim učenec izbira, bi preverjala nekaj drugega.',
  past: 'Ob »umikanju pomoči« odstraniti tudi pripomoček za dostop.',
  rel: ['pedagoska-opora', 'umikanje-pomoci', 'kdo-odloca', 'funkcija-dostop-dosezek'],
  vir: 'P03, poglavji 4 in 7'
},
{
  id: 'pedagoska-opora', p: 'p03', s: 'C', t: 'Pedagoška opora',
  d: 'Pomoč pri učenju še neobvladanega ravnanja, ki jo prilagajamo glede na potrebe in opažene dosežke.',
  r: [
    'Učitelj lahko postopek modelira, ga razčleni, doda slikovni namig ali pripravi delno rešen primer. Opora naj omogoča učenčevo sodelovanje pri tisti odločitvi, ki jo razvijamo.',
    'Če je cilj izbrati ustrezen korak, stalno kazanje na pravilen gumb lahko odvzame prav to odločitev.'
  ],
  pr: 'Učiteljica sprva pokaže, kako se odpre nastavitev. Nato Luka korak izbere ob slikovnem seznamu. Ko to zmore, učiteljica ne kaže več na pravilen simbol.',
  past: 'Oporo, ki daje odgovor, šteti za nevtralno pomoč pri izvedbi.',
  rel: ['umikanje-pomoci', 'dostop-vsebinska-pomoc', 'stopnjevanje-namigov'],
  vir: 'P03, poglavje 7'
},
{
  id: 'umikanje-pomoci', p: 'p03', s: 'C', t: 'Umikanje pomoči',
  d: 'Prilagajanje vsebinske pomoči na podlagi opažanj, npr. od modeliranja prek manj neposrednega namiga do samostojne uporabe; pripomoček za dostop pri tem ostane.',
  r: [
    'To ni obvezno zaporedje za vsakega učenca in vsako nalogo. Če se učenec ustavi, preverimo razumevanje in dostop ter pomoč po potrebi znova povečamo.',
    'Prilagojena tipkovnica ali stikalo lahko ostaneta stalna. Tudi zunanji seznam je lahko smiselna trajna opora pri vsakdanjem samostojnem delu, kadar ne nadomesti odločitve, ki jo razvijamo. Cilj ni čim hitrejše odstranjevanje opor, temveč kakovostnejše učenje in smiselna samostojnost.'
  ],
  pr: 'Stikalo ostane, namig se zmanjša: stikalo zagotavlja dostop in ne rešuje vsebinskega problema namesto Luke.',
  past: '»Ob prvem uspehu odstranimo stikalo, da razvijamo samostojnost.«',
  rel: ['pedagoska-opora', 'dostop-vsebinska-pomoc'],
  vir: 'P03, poglavje 7'
},
{
  id: 'konkretno-simbolno', p: 'p03', s: 'C', t: 'Od konkretnega k simbolnemu',
  d: 'Načelo, po katerem pojem povežemo z izkušnjo: isto idejo najprej predstavimo s predmeti, nato s karticami ali simboli in pozneje z ukazi.',
  r: [
    'Napredovanje ni tekma proti zaslonu: vsaka predstavitev naj pomaga razumeti isto idejo.'
  ],
  pr: 'Zaporedje najprej sestavimo s predmeti, nato s karticami, pozneje z ukazi za robota.',
  past: 'Digitalno predstavitev šteti za samodejno višjo stopnjo učenja.',
  rel: ['uporabi-spremeni-ustvari', 'tpack'],
  vir: 'P03, poglavje 7'
},
{
  id: 'uporabi-spremeni-ustvari', p: 'p03', s: 'C', t: 'Uporabi – spremeni – ustvari', aka: ['Use–Modify–Create'],
  d: 'Pot, ki začne pri delujočem primeru: učenec ga razišče in uporabi, namensko spremeni in nato oblikuje lastno rešitev.',
  r: [
    'Faze niso strogo linearne: ob novem izzivu se učenec lahko vrne k raziskovanju delujočega primera. Za razumevanje vprašamo, kaj pričakuje po spremembi in zakaj.'
  ],
  pr: 'Učenec zažene program za robota, spremeni en ukaz in napove, kam se bo robot premaknil, nato sestavi svoje zaporedje.',
  past: 'Faze izvajati mehanično, brez napovedi in utemeljitve sprememb.',
  rel: ['konkretno-simbolno', 'tpack'],
  vir: 'P03, poglavje 7; Lee idr. (2011)'
},
{
  id: 'kdo-odloca', p: 'p03', s: 'C', t: 'Samostojnost: kdo odloča',
  d: 'Pri presoji samostojnosti nas zanima, kdo sprejme odločitev, ne zgolj kdo se fizično dotakne naprave.',
  r: [
    'Učenec lahko izbiro sporoči s pogledom ali simbolom, izvedbo pa po dogovoru podpre druga oseba. V zapisu to jasno ločimo.',
    'Izbranih prilagoditev ne pripisujemo diagnozi avtomatično; preizkusimo jih z uporabnikom in upoštevamo strokovno sodelovanje. Učinkovita opora pomaga pokazati znanje, ne prikrije, kdo je sprejel odločitev.'
  ],
  pr: 'Pri analizi načrta: cilj je samostojna izbira ukaza, učitelj pa učenčev prst vodi do pravilne puščice. Razliko med ciljem in razporeditvijo odločanja opišemo brez vrednotenja učenčevih sposobnosti.',
  past: 'Fizično izvedbo z roko odraslega razumeti kot dokaz učenčeve odločitve ali obratno.',
  rel: ['dostop-vsebinska-pomoc', 'komunikacijski-partner', 'ucencevo-dejanje'],
  vir: 'P03, poglavji 7 in 9'
},
{
  id: 'ucni-cilj', p: 'p03', s: 'D', t: 'Učni cilj',
  d: 'Opredelitev, kaj bo učenec znal, v katerih pogojih bo to pokazal in kaj bo učitelj opazoval.',
  r: [
    '»Učenec uporablja aplikacijo« je za presojo učenja premalo določeno. Cilj lahko vsebuje dostopno obliko odziva, ne da bi znižal zahtevnost vsebine; ustna razlaga, izbor simbolov in izvedba so različne poti do dokaza.',
    'Pri izdelavi ali presoji načrta vprašamo: če odstranimo ime aplikacije, ali je še razvidno bistveno znanje?'
  ],
  pr: '»Ob nedelujočem zvoku učenec s slikovnim seznamom izbere in preveri smiselni naslednji korak.«',
  past: 'Kot cilj zapisati uporabo naprave.',
  rel: ['ucencevo-dejanje', 'dokaz-ucenja', 'nacrtovalna-karta', 'tri-ravni'],
  vir: 'P03, poglavje 8'
},
{
  id: 'ucencevo-dejanje', p: 'p03', s: 'D', t: 'Učenčevo dejanje',
  d: 'To, kar učenec med dejavnostjo dejansko naredi; v načrtu ga prepoznamo po glagolih, kot so prepozna, primerja, razvrsti, napove, preveri, utemelji, popravi.',
  r: [
    'Če vse ključne korake izvede učitelj, učenec pa opazuje, načrt ne ponudi dovolj možnosti za pokazano samostojno uporabo. Modeliranje je lahko primeren začetek, nato potrebujemo priložnost, da odločitev ali razlago prispeva učenec.'
  ],
  pr: 'Neujemanje: cilj je utemeljiti izbiro zaupanja vrednega vira, dejavnost pa je kopiranje prvega zadetka. Popravek: učenec primerja dva vira in poimenuje uporabljeno merilo.',
  past: 'Opazovanje demonstracije šteti za učenčevo dejanje.',
  rel: ['ucni-cilj', 'dokaz-ucenja', 'kdo-odloca'],
  vir: 'P03, poglavje 8'
},
{
  id: 'dokaz-ucenja', p: 'p03', s: 'D', t: 'Dokaz učenja',
  d: 'Opaženi odziv, dejanje ali izdelek, ki je povezan s ciljnim znanjem in ga presojamo po merilih, ob jasno zapisanih okoliščinah in pomoči.',
  r: [
    'Uspešen izhod še ne pojasni razumevanja: pritisk stikala, ki sproži zvok, potrdi, da je bil zvok sprožen, ne pa, ali učenec razume preverjanje zvočnega izhoda. Dokaz za ta cilj je izbira primernega koraka v novi situaciji in dostopna razlaga izbire.',
    'Načrtujemo tudi pogoje in merila. Ločeno zapišemo oviro pri dostopu in vsebinsko napako. Število situacij določimo glede na cilj; tri situacije iz predavanja so učni primer, ne standard merjenja.'
  ],
  pr: 'Če je cilj razumeti mesto shranjevanja, lep videz dokumenta ni ustrezen dokaz. Bolj povedno je, da učenka izbere dogovorjeno mapo, datoteko poimenuje in jo pozneje ponovno najde.',
  past: 'Kot dokaz uporabiti hitrost klikov ali število zbranih povezav, ki ne ustrezata cilju.',
  rel: ['ucni-cilj', 'prenos', 'funkcija-dostop-dosezek', 'preizkus-mesto-uporabe'],
  vir: 'P03, poglavje 8; P08, Pojmi'
},
{
  id: 'nacrtovalna-karta', p: 'p03', s: 'D', t: 'Načrtovalna karta',
  d: 'Sedem sestavin načrta dejavnosti: cilj, učenčevo dejanje, tehnologija z vlogo, opora in dostop, dokaz, povezava z okviroma ter kontekst.',
  r: [
    'Zapis naj bo dovolj konkreten, da drug izvajalec razume, kaj bo učenec naredil in kaj bo opazoval. Tudi kratka dejavnost omogoča premišljeno načrtovanje.',
    'Načrt je predmet utemeljene presoje: kolega preveri, ali dokaz ustreza cilju in ali opora ohrani učenčevo ključno odločitev; avtor pripravi popravljen načrt. Pri medsebojnem pregledu lahko vsak član zagovarja en pogled (vsebina, pedagogika, tehnologija).'
  ],
  pr: 'Učenci PP NIS v 7. razredu sestavijo navodila za pripravo sendviča. Sošolec navodila izvede dobesedno in razkrije, da manjka podatek, na katero rezino položiti nadev.',
  past: 'Odprte načrte ocenjevati po ujemanju z enim vzorčnim odgovorom namesto po kakovosti utemeljitve.',
  rel: ['ucni-cilj', 'miselna-skladnost', 'nacrtovalna-vprasanja'],
  vir: 'P03, poglavje 9 in načrtovalna karta'
},
{
  id: 'miselna-skladnost', p: 'p03', s: 'D', t: 'Preizkus miselne skladnosti',
  d: 'Pred oddajo načrta si predstavljamo učenčevo ravnanje korak za korakom in preverimo, ali bi nalogo lahko uspešno končal brez znanja, ki ga želimo preveriti.',
  r: [
    'Če bi lahko nalogo rešil s posnemanjem ali ugibanjem, spremenimo dokaz ali dejavnost. Preverimo tudi, ali oblika odgovora zahteva nepomembno spretnost, denimo hitro tipkanje pri cilju presojanja informacij.'
  ],
  pr: 'Načrt: »Učiteljica označi pravilen odgovor z zeleno, učenec ga izbere s stikalom; dokaz so trije pravilni kliki.« Naloga je rešljiva brez presoje, zato dokaz ne ustreza cilju.',
  past: 'Pravilne odgovore šteti za dokaz, ne da bi preverili, kako so nastali.',
  rel: ['nacrtovalna-karta', 'dokaz-ucenja'],
  vir: 'P03, poglavje 9'
},
{
  id: 'racunalnisko-opismenjevanje', p: 'p03', s: 'D', t: 'IKT kot vsebina v programu NIS',
  aka: ['Računalniško opismenjevanje', 'PP NIS'],
  d: 'V prilagojenem programu z nižjim izobrazbenim standardom je računalniško opismenjevanje specialnopedagoška dejavnost v 4., 5. in 6. razredu, po eno uro tedensko.',
  r: [
    'Izbirni predmet računalništvo v zadnjem vzgojno-izobraževalnem obdobju (učni načrt iz leta 2020) vključuje urejanje besedil, multimedijo in računalniška omrežja. To pojasni, zakaj je IKT lahko samostojna vsebina učenja.',
    'Pri načrtovanju vedno preverimo program in njegov učni načrt; PP NIS ni isto kot posebni program vzgoje in izobraževanja.'
  ],
  pr: 'Cilj iz učnega načrta »Učenec zapiše enostaven algoritem za vsakdanje opravilo« lahko povežemo z navodili za pripravo sendviča.',
  past: 'Enačiti različne prilagojene in posebne programe.',
  rel: ['tri-vloge-tehnologije', 'ucni-cilj'],
  vir: 'P03, poglavje 6; učni načrti PP NIS'
}
);
