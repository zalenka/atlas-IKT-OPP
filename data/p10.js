/* P10 (P10–P11) · Umetna inteligenca v izobraževanju */
window.ATLAS.pojmi.push(
{
  id: 'sistem-ui', p: 'p10', s: 'A', t: 'Sistem umetne inteligence', aka: ['UI', 'Definicija OECD'],
  d: 'Strojni sistem, ki iz vhodnih podatkov za izrecne ali implicitne cilje sklepa, kako ustvariti izhode, kot so napovedi, priporočila, odločitve ali nova vsebina (opredelitev OECD).',
  r: [
    'Sistemi UI se razlikujejo po stopnji samostojnosti in prilagodljivosti po uvedbi. Ključna beseda je **sklepa**: program s stalnim pravilom »če pritisneš gumb, predvajaj zvok« ni sistem UI v tem pomenu.',
    'Strojno učenje je temelj večine sodobnih sistemov UI, ne le generativne UI. Generativna UI, obdelava naravnega jezika in veliki jezikovni modeli so podmnožice širšega področja.'
  ],
  pr: 'Učenec na komunikacijski tabli izbere »želim«. Prva izvedba predvaja posnetek in odpre stran, ki jo je pripravil učitelj (stalno pravilo). Druga iz zaporedja dosedanjih izbir (vhod) z naučenimi vzorci oceni možna nadaljevanja (sklepanje) in na vrh seznama postavi »vodo« (izhod). Učenec mora še vedno lahko povedati »želim počitek« ali začeti drugo sporočilo.',
  past: 'Vsako digitalno orodje imenovati UI.',
  rel: ['racionalni-agent', 'strojno-ucenje', 'nlp', 'gui', 'pismenost-ui'],
  vir: 'P10–P11, razširjeni vodič, 1. poglavje (PDF, str. 3–10, 12–14, 73)',
  lit: [{ t: 'OECD: Explanatory memorandum on the updated OECD definition of an AI system (2024)', u: 'https://www.oecd.org/en/publications/explanatory-memorandum-on-the-updated-oecd-definition-of-an-ai-system_623da898-en.html' }]
},
{
  id: 'nlp', p: 'p10', s: 'A', t: 'Obdelava naravnega jezika', aka: ['NLP', 'Natural language processing'],
  d: 'Področje nalog, povezanih s človeškim jezikom, na primer razvrščanje sporočil, prevajanje in tvorjenje povzetka.',
  r: [
    'Izraz NLP pove, **s čim** se ukvarjamo, izraz [globoko učenje](#/pojem/globoko-ucenje) pa, **katero metodo** lahko uporabimo. Veliki jezikovni model je primer, pri katerem se oboje sreča.',
    'Pri presoji vsakdanjih naprav so vprašanja o zaznavanju, učenju in odločanju dobro izhodišče; če opisa delovanja nimamo, pojasnimo, kateri podatek nam manjka.'
  ],
  pr: 'Program razvrsti sporočila staršev po temah (opravičilo, vprašanje o dnevu dejavnosti). Pred uporabo preverimo, kako pogosto se razvrstitev ujema z vsebino sporočila.',
  past: 'NLP in globoko učenje razumeti kot isto stvar.',
  rel: ['sistem-ui', 'globoko-ucenje', 'llm'],
  vir: 'P10–P11, razširjeni vodič, 1. poglavje (PDF, str. 3–10)'
},
{
  id: 'pismenost-ui', p: 'p10', s: 'A', t: 'Pismenost o UI',
  d: 'Znanje in spretnosti, s katerimi uporabnik razume, kako sistemi UI delujejo, kje se motijo, in jih odgovorno uporablja ter presoja njihove izhode.',
  r: [
    'Akt EU o umetni inteligenci v 4. členu od 2. februarja 2025 od ponudnikov in uvajalcev sistemov UI zahteva ukrepe za zadostno pismenost o UI njihovega osebja.',
    'Za učitelja SRP pismenost pomeni tudi: ločiti uspeh ob pomoči od samostojnega znanja, varovati osebne podatke učencev in preveriti, ali osnutek ohrani pomen.'
  ],
  pr: 'Šest dejanj ob učnem videu s samodejnimi podnapisi: prepoznam funkcijo (samodejni prepis govora), ovrednotim izhod (količina in enota), pojasnim učenje (raznolikost govornih primerov), usmerim uporabo (popravim ključne izraze pred prikazom), presodim primernost (je na voljo preverjen prepis?) in preučim učinek (je učenka lahko hkrati spremljala besedilo in poskus?).',
  past: 'Pismenost o UI enačiti z znanjem pisanja pozivov.',
  rel: ['sistem-ui', 'izmisljanje', 'osebni-podatki-poziv'],
  vir: 'P10, 1. del, uvod'
},
{
  id: 'stirje-pristopi-ui', p: 'p10', s: 'A', t: 'Štirje pristopi k UI', aka: ['Russell in Norvig', 'Turingov test'],
  d: 'Russell in Norvig pristope razvrstita po tem, ali opazujemo ravnanje ali razmišljanje in ali je merilo človek ali racionalnost: človeško ravnanje, človeško razmišljanje, racionalno razmišljanje in racionalno ravnanje.',
  r: [
    '**Človeško ravnanje**: ali se sistem v pogovoru odziva podobno kot človek (sem sodi Turingov test). **Človeško razmišljanje**: ali postopek ustreza temu, kako ljudje rešujejo nalogo. **Racionalno razmišljanje**: ali sklep logično sledi iz trditev. **Racionalno ravnanje**: katera izvedljiva možnost glede na podatke obeta najboljši izid.',
    'Tudi če odgovora ne ločimo od človeškega, ne izvemo, po katerem postopku je nastal; človek in klepetalnik lahko enako prepričljivo opišeta pot skozi zaklenjena vrata. Sklep je lahko logično veljaven, čeprav uporabljeni zemljevid ni več točen, zato preverimo tudi izhodiščne podatke.'
  ],
  pr: 'Klepetalnik učencu vljudno opiše pot do knjižnice. Isti pogovor presodimo po štirih merilih: podobnost človeku, ujemanje s človeškim iskanjem poti, logična veljavnost sklepa in pričakovani čas po prehodnih poteh.',
  past: 'Prepričljiv, človeku podoben odgovor šteti za dokaz dobre odločitve.',
  rel: ['racionalni-agent', 'sistem-ui', 'izmisljanje'],
  vir: 'P10–P11, razširjeni vodič, 2. poglavje (PDF, str. 11–14)'
},
{
  id: 'racionalni-agent', p: 'p10', s: 'A', t: 'Racionalni agent',
  d: 'Agent, ki izbere dejanje z najboljšim pričakovanim izidom glede na cilj in razpoložljive podatke (Russell in Norvig).',
  r: [
    'Agent zaznava okoliščine in na njihovi podlagi deluje. Beseda **pričakovani** je pomembna: agent morda pozna običajno čakanje na dvigalo, ne more pa vedeti, kdaj bo dvigalo danes prispelo. Ločimo slabo izbiro ob znanih podatkih od neugodnega razpleta zaradi nove okoliščine.',
    'Kakovost odločitve je odvisna od tega, kako je cilj opredeljen. Učna aplikacija, ki predlaga naloge, pri katerih učenec najhitreje potrdi odgovor, mu lahko vztrajno ponuja že znane primere; če je cilj uporaba novega pravila, je merilo drugačno, v odločitev pa vključimo tudi učenca.'
  ],
  pr: 'Učenec na vozičku potrebuje najhitrejšo pot brez stopnic. Pot A traja 3 minute po stopnicah, B z dvigalom 5 minut, C po klančini 7 minut. Najprej izločimo A. Danes je pred dvigalom še 3 minute čakanja: B traja 8 minut, zato izberemo C. Pri eni minuti čakanja bi bila B krajša.',
  past: 'Racionalnost razumeti kot posnemanje človeškega mišljenja.',
  rel: ['stirje-pristopi-ui', 'sistem-ui', 'spodbujevano'],
  vir: 'P10–P11, razširjeni vodič, 2. poglavje (PDF, str. 11–14, 38, 73); Russell in Norvig (2021)'
},
{
  id: 'strojno-ucenje', p: 'p10', s: 'B', t: 'Strojno učenje', aka: ['ML', 'Machine learning'],
  d: 'Del UI, pri katerem iz primerov pridobimo model, ki prepoznane vzorce uporabi na novih podatkih, namesto da bi pravila zapisal programer.',
  r: [
    'Če model prepozna vse posnetke iz učne zbirke, še ne vemo, kako bo deloval v drugi učilnici; za preizkus potrebujemo **nove primere**, ki jih pri učenju ni videl.',
    'Načina učenja prepoznamo po tem, katere informacije dobi sistem med učenjem: [nadzorovano](#/pojem/nadzorovano), [nenadzorovano](#/pojem/nenadzorovano) ali [spodbujevano](#/pojem/spodbujevano) učenje.'
  ],
  pr: 'V Teachable Machine naučimo model ločiti dve kretnji. Preizkus z drugim ozadjem pokaže, ali se je naučil kretnje ali ozadja.',
  past: 'Uspeh na učnih primerih šteti za dokaz delovanja v novih okoliščinah.',
  rel: ['globoko-ucenje', 'ucni-podatki', 'posplosevanje', 'ucenje-inferenca', 'nadzorovano'],
  vir: 'P10–P11, razširjeni vodič, 1. in 3. poglavje (PDF, str. 3–10, 15–21)'
},
{
  id: 'globoko-ucenje', p: 'p10', s: 'B', t: 'Globoko učenje', aka: ['DL', 'Deep learning'],
  d: 'Vrsta strojnega učenja, ki uporablja nevronske mreže z več plastmi.',
  r: [
    'Pojmi so gnezdeni: strojno učenje je del UI, globoko učenje je vrsta strojnega učenja. V večplastni mreži je izhod ene plasti [nevronov](#/pojem/umetni-nevron) vhod naslednje. Veliki jezikovni modeli so primer uporabe globokega učenja.'
  ],
  pr: 'Model, ki na fotografiji loči odprto dlan od dvignjenega palca, je lahko večplastna nevronska mreža; kaj se je naučil, preverimo z novimi fotografijami.',
  past: 'Vsak sistem UI ali vsak program, ki se uči, imenovati globoko učenje.',
  rel: ['strojno-ucenje', 'umetni-nevron', 'llm', 'nlp'],
  vir: 'P10–P11, razširjeni vodič, 1. poglavje (PDF, str. 3–10)'
},
{
  id: 'nadzorovano', p: 'p10', s: 'B', t: 'Nadzorovano učenje',
  d: 'Model se uči iz primerov, pri katerih je pravilni odgovor (oznaka) že podan; napoved primerja z oznako in prilagodi uteži.',
  r: [
    'Model napove oznako, postopek učenja pa upošteva odstopanje od pravilne. Cilj je pravilno označiti nov primer.',
    '»Nadzorovano« ne pomeni, da nekdo med učenjem sedi ob računalniku: odloča, ali imamo za učne primere **podane ciljne odgovore**.'
  ],
  pr: 'Vsaka učna fotografija ima oznako »odprta dlan« ali »dvignjeni palec«; v zbirki zvočnih posnetkov je pri vsakem zapisano, ali vsebuje govor ali glasbo.',
  past: '»Učenje je nadzorovano, ker učitelj spremlja, kako program razvršča slike.«',
  rel: ['strojno-ucenje', 'nenadzorovano', 'spodbujevano', 'ucni-podatki', 'sokratov-mentor'],
  vir: 'P10–P11, razširjeni vodič, 3. in 10. poglavje (PDF, str. 15–21, 54–58)'
},
{
  id: 'nenadzorovano', p: 'p10', s: 'B', t: 'Nenadzorovano učenje',
  d: 'Model sam poišče skupine ali vzorce v neoznačenih podatkih; skupine niso določene vnaprej.',
  r: [
    'Pomen najdenih skupin mora razložiti človek: model pove, kateri primeri so si podobni, ne pa, zakaj je to za nalogo pomembno.'
  ],
  pr: 'Program dobi neoznačene fotografije kretenj in jih združi v skupine. Šele pregled pokaže, ali jih povezuje kretnja, svetlost ozadja ali kaj tretjega.',
  past: 'Najdene skupine šteti za vnaprej znane kategorije.',
  rel: ['nadzorovano', 'spodbujevano', 'strojno-ucenje'],
  vir: 'P10–P11, razširjeni vodič, 3. poglavje (PDF, str. 15–21)'
},
{
  id: 'spodbujevano', p: 'p10', s: 'B', t: 'Spodbujevano učenje', aka: ['Okrepitveno učenje'],
  d: 'Agent preizkuša dejanja in prejema nagrade glede na njihove posledice; učno informacijo daje nagrada za dejanje.',
  r: [
    'Za razliko od nadzorovanega učenja agent ne dobi pravilnega odgovora za vsak primer, temveč povratno informacijo o uspešnosti zaporedja dejanj.'
  ],
  pr: 'Agent v simulaciji glede na prikazano kretnjo premakne predmet ali počaka. Za uspešno opravljen niz premikov prejme nagrado in s poskušanjem prilagaja strategijo, da bi dolgoročno dosegel čim večjo skupno nagrado; pravilne poteze mu za vsak korak nihče ne pokaže.',
  past: 'Zamenjati nagrado s pravilno oznako.',
  rel: ['nadzorovano', 'nenadzorovano', 'racionalni-agent'],
  vir: 'P10–P11, razširjeni vodič, 3. poglavje (PDF, str. 15–21)'
},
{
  id: 'ucni-podatki', p: 'p10', s: 'B', t: 'Učni podatki',
  d: 'Primeri, iz katerih se model uči; njihova raznolikost, kakovost oznak in podobnost z okoliščinami uporabe vplivajo na delovanje in pristranskost.',
  r: [
    'Če so na vseh fotografijah dlani svetle stene, na vseh fotografijah palca pa temne, ozadje napove oznako enako dobro kot položaj prstov; tudi več sto skoraj enakih fotografij tega ne odpravi. Pri zbiranju poskrbimo za pravilne oznake, raznolike okoliščine in primerno zastopanost obeh kretenj.',
    'Pri načrtovanju upoštevamo še stroške zbiranja in obdelave podatkov, računsko zmogljivost ter porabo energije in vode za hlajenje, kjer se takšno hlajenje uporablja. Iz nabora izhodov ne moremo zanesljivo določiti sestave učnih podatkov.'
  ],
  pr: 'Model prepoznava kretnje samo pred belo steno. Preverimo ga na novih posnetkih z različnimi ozadji, kakršna pričakujemo pri pouku.',
  past: 'Kakovost modela presoditi po številu kretenj v učni zbirki.',
  rel: ['strojno-ucenje', 'posplosevanje', 'pretirano-prilagajanje', 'pristranskost'],
  vir: 'P10–P11, razširjeni vodič, 3. poglavje (PDF, str. 15–21)'
},
{
  id: 'posplosevanje', p: 'p10', s: 'B', t: 'Posploševanje', aka: ['Generalizacija'],
  d: 'Zmožnost modela, da naučene vzorce uporabi tudi pri novih primerih, ki jih pri učenju ni videl.',
  r: [
    'Za preizkus prihranimo nove primere, ki zastopajo pričakovane okoliščine uporabe: drugo ozadje, drugo osebo, drugo učilnico. Kadrov iz istega videa, iz katerega smo vzeli učne slike, ne uporabimo – sosednji kadri so si skoraj enaki in prinesejo malo novega.',
    'Spreminjamo eno okoliščino naenkrat: obe kretnji pokažemo pred obema ozadjema ob enaki razdalji in osvetlitvi, nato preverimo še vpliv razdalje.'
  ],
  pr: 'Model za glasbila preizkusimo z novimi posnetki istih glasbil drugih izvajalcev, saj se bo prav izvajalec pri pouku spremenil. Posnetke za preizkus hranimo ločeno od učnih.',
  past: 'Za preizkus uporabiti kadre iz istega posnetka kot za učenje.',
  rel: ['pretirano-prilagajanje', 'ucni-podatki', 'strojno-ucenje'],
  vir: 'P10–P11, razširjeni vodič, 3. poglavje (PDF, str. 15–21, 69)'
},
{
  id: 'pretirano-prilagajanje', p: 'p10', s: 'B', t: 'Pretirano prilagajanje', aka: ['Overfitting'],
  d: 'Napaka modela, ki se preveč prilagodi učnim primerom in zato slabo posplošuje na nove primere.',
  r: [
    'Pretirano prilagajanje je lastnost naučenega modela, ne lastnost podatkov. Nanj nas opozori zelo dober uspeh pri učenju in slabši rezultat na novih primerih iste vrste. Pred sklepom preverimo še, ali so se spremenili pogoji snemanja in ali je med oznakami napaka.'
  ],
  pr: 'Model za rokopis na učnih zapisih doseže 99 od 100, na zapisih novih piscev pa precej manj. Preverimo pretirano prilagajanje in raznolikost pisav v učnem naboru.',
  past: 'Kot pričakovani uspeh pri novih piscih navesti rezultat na učnih primerih.',
  rel: ['posplosevanje', 'strojno-ucenje', 'ucni-podatki'],
  vir: 'P10–P11, razširjeni vodič, 3. poglavje (PDF, str. 15–21, 69)'
},
{
  id: 'umetni-nevron', p: 'p10', s: 'B', t: 'Umetni nevron in utež', aka: ['Nevron', 'Utež', 'Utežena vsota'], poskus: 'nevron',
  d: 'Računska enota nevronske mreže: vsak številski vhod pomnoži s pripadajočo utežjo, prispevke sešteje in vsoto po izbranem pravilu pretvori v izhod, ki je lahko vhod v naslednjo plast.',
  r: [
    '**Utež** določa, koliko in v katero smer posamezni vhod prispeva k vsoti. Pri nadzorovanem učenju postopek na podlagi napak napovedi prilagaja uteži, da bi napako na učnih primerih zmanjšal.',
    'Celotna oblika je izhod = aktivacija(w · x + b): poleg uteži (w) in vhodov (x) še odmik (b) in aktivacijska funkcija. Izračun spodaj ponazori le seštevanje prispevkov.'
  ],
  pr: 'Oba vhoda imata vrednost 1, uteži sta 0,8 in −0,3: 1 × 0,8 + 1 × (−0,3) = 0,5. Če bi bil drugi vhod 0, bi bila vsota 0,8. Vrednost 0,5 ne pomeni 50-odstotne verjetnosti pravilne kretnje.',
  past: 'Umetni nevron enačiti z biološkim nevronom.',
  rel: ['globoko-ucenje', 'strojno-ucenje', 'ucenje-inferenca'],
  vir: 'P10–P11, razširjeni vodič, 3. poglavje (PDF, str. 15–21, 70)'
},
{
  id: 'gui', p: 'p10', s: 'C', t: 'Generativna umetna inteligenca', aka: ['GUI', 'Generativna UI'],
  d: 'UI, ki ustvarja novo vsebino, na primer besedilo, slike, zvok ali kodo, na podlagi vzorcev iz učnih podatkov in danega konteksta.',
  r: [
    'Tekoč, prepričljiv odgovor ni dokaz točnosti. GUI pri delu učitelja SRP lahko pomaga pri osnutkih (prilagojeno besedilo, vprašanja, povratna informacija, mini aplikacija), vendar učitelj preveri pomen, dostopnost in ustreznost cilju.'
  ],
  pr: 'GUI pripravi osnutek vaje »Kje imamo danes šport?«; učiteljica preveri, ali poenostavitev ohrani pogoj »če dežuje«.',
  past: 'Osnutek GUI uporabiti brez preverjanja.',
  rel: ['llm', 'izmisljanje', 'preverjanje-osnutka', 'ui-avtorstvo'],
  vir: 'P10–P11, razširjeni vodič, 4. poglavje (PDF, str. 23–28)'
},
{
  id: 'llm', p: 'p10', s: 'C', t: 'Veliki jezikovni model', aka: ['LLM', 'Large language model'],
  d: 'Nevronska mreža, ki se je učila na obsežnih zbirkah jezikovnih podatkov; pri tvorjenju besedila v vsakem koraku glede na kontekst napove možne naslednje žetone.',
  r: [
    'Pet korakov: besedilo razdeli na [žetone](#/pojem/zeton), vsakemu priredi [vektor](#/pojem/vektor), s [samopozornostjo](#/pojem/samopozornost) v plasteh [transformerja](#/pojem/transformer) poveže informacije v zaporedju, izračuna [verjetnosti nadaljevanj](#/pojem/verjetnost-naslednjega) in nadaljevanje izbere z vzorčenjem; nato postopek ponovi z dopolnjenim besedilom.',
    'Model napove naslednji **žeton**, ne besede, in poziv **obdela**, ne »razume« v človeškem pomenu. Klepetalnik je aplikacija, v kateri je model ena od sestavin (poleg npr. iskanja in pravil).'
  ],
  pr: 'V povedi »Mačka sedi na …« se dobro prilega več nadaljevanj; za ugotovitev, kje je mačka v resnici, potrebujemo dokaz.',
  past: 'Tekočnost odgovora šteti za dokaz, da model ve, kaj je res.',
  rel: ['transformer', 'zeton', 'verjetnost-naslednjega', 'kontekstno-okno', 'izmisljanje', 'nlp'],
  vir: 'P10–P11, razširjeni vodič, 4. poglavje (PDF, str. 23–28, 70)'
},
{
  id: 'transformer', p: 'p10', s: 'C', t: 'Transformer',
  d: 'Zasnova nevronske mreže, v kateri plasti s samopozornostjo povezujejo informacije z različnih mest v zaporedju žetonov in jih nato dodatno preoblikujejo.',
  r: [
    'Samopozornost je **eden od mehanizmov** v plasteh transformerja, ne sinonim zanj. V drugih delih plasti mreža združene informacije dodatno preoblikuje.',
    'Zasnovo so opisali Vaswani in sodelavci (2017). Na njej temelji večina sodobnih velikih jezikovnih modelov.'
  ],
  pr: 'V »Mačka sedi na« plast pri obdelavi zadnjega žetona poveže informacije iz »Mačka« in »sedi«, nadaljnji del plasti pa jih preoblikuje za napoved.',
  past: '»Samopozornost in transformer sta isto.«',
  rel: ['samopozornost', 'llm', 'vektor'],
  vir: 'P10–P11, razširjeni vodič, 4. poglavje (PDF, str. 23–28, 70)',
  lit: [{ t: 'Vaswani idr. (2017): Attention Is All You Need', u: 'https://arxiv.org/abs/1706.03762' }]
},
{
  id: 'zeton', p: 'p10', s: 'C', t: 'Žeton', aka: ['Token'],
  d: 'Osnovna enota, na katero jezikovni model razdeli besedilo; lahko je beseda, del besede ali ločilo.',
  r: [
    'Delitev je odvisna od uporabljenega razčlenjevalnika. Tri besede ne pomenijo nujno treh žetonov; vsak žeton dobi svojo številčno oznako.'
  ],
  pr: 'V poenostavljenem zgledu se »Mačka sedi na« razdeli na štiri žetone: »Ma«, »čka«, » sedi« in » na« (zadnja dva s presledkom na začetku).',
  past: 'Misliti, da model napoveduje cele besede.',
  rel: ['llm', 'vektor', 'kontekstno-okno'],
  vir: 'Vaja P10–P11, »Kako jezikovni model ustvari odgovor?«'
},
{
  id: 'vektor', p: 'p10', s: 'C', t: 'Vektor žetona', aka: ['Vložitev'],
  d: 'Urejen seznam števil, ki ga model priredi številčni oznaki žetona in s katerim lahko računa.',
  r: [
    'Višja številčna oznaka ne pomeni pomembnejšega žetona; oznaka le omogoči izbiro ustreznega vektorja. O povezavah med žetoni v konkretnem stavku odloča tudi kontekst.'
  ],
  pr: 'Žeton » na« ima isto oznako v »Mačka sedi na« in »Učitelj piše na«, vendar se v obdelavi poveže z različnimi informacijami.',
  past: 'Številko žetona razlagati kot pomen ali pomembnost.',
  rel: ['zeton', 'samopozornost'],
  vir: 'Vaja P10–P11, korak 2'
},
{
  id: 'samopozornost', p: 'p10', s: 'C', t: 'Samopozornost', aka: ['Večglava samopozornost', 'Self-attention'],
  d: 'Mehanizem v plasteh transformerja, ki pri obdelavi žetona različno uteži informacije iz dostopnih žetonov v zaporedju; več glav pomeni več takih izračunov v istem koraku, katerih rezultati se združijo.',
  r: [
    'Ob žetonu » na« na nadaljevanje vplivata tudi »Mačka« in »sedi«. Zato se nadaljevanje spremeni, če spremenimo kontekst, čeprav je zadnji žeton enak.',
    'Beseda »pozornost« tu pomeni računski postopek; iz nje ne sklepamo na človeku podobno zavestno osredotočanje.'
  ],
  pr: 'Če »Mačka sedi« zamenjamo z »Učitelj piše«, ostane končni » na« isti, spremenijo pa se informacije, ki jih model poveže z njim, in s tem verjetnosti nadaljevanj.',
  past: 'Pričakovati, da navodilo »upoštevaj prvo sporočilo« zanesljivo obnovi informacijo zunaj kontekstnega okna.',
  rel: ['transformer', 'vektor', 'verjetnost-naslednjega', 'kontekstno-okno'],
  vir: 'P10–P11, razširjeni vodič, 4. poglavje (PDF, str. 23–28)'
},
{
  id: 'verjetnost-naslednjega', p: 'p10', s: 'C', t: 'Verjetnost naslednjega žetona in vzorčenje', poskus: 'zeton',
  d: 'Model za vsak možni naslednji žeton izračuna verjetnost v danem kontekstu; pri vzorčenju izbere enega in postopek ponovi z dopolnjenim kontekstom.',
  r: [
    'Število ponazarja verjetnost nadaljevanja besedila, ne verjetnosti, da je nekaj res. Pri vzorčenju je možnih več izidov, zato lahko isti poziv da različna odgovora. Izbira žetona sama ne spremeni naučenih uteži.'
  ],
  pr: 'Izmišljene vrednosti iz predavanja: »preprogi« 45 %, »stolu« 20 %, »drevesu« 12 %, ostalo 23 %. Sošolec dobi »preprogi«, vi »stolu«: oba izida sta možna pri vzorčenju.',
  past: '»45 % pomeni, da je mačka s tolikšno verjetnostjo res na preprogi.«',
  rel: ['temperatura', 'llm', 'izmisljanje'],
  vir: 'Vaja P10–P11, koraka 4 in 5'
},
{
  id: 'temperatura', p: 'p10', s: 'C', t: 'Temperatura', poskus: 'zeton',
  d: 'Nastavitev, s katero pred vzorčenjem spreminjamo, kako izrazite so razlike med verjetnostmi žetonov; pri nižji vrednosti bolj izstopajo najverjetnejša nadaljevanja.',
  r: [
    'Nižja temperatura daje bolj predvidljive, višja bolj raznolike odgovore. Temperatura ne popravi manjkajočega konteksta ali napačnega vira.'
  ],
  pr: 'Če je navodilo iz začetka dolgega pogovora že zunaj kontekstnega okna, znižanje temperature in ponovitev iste zahteve ne pomagata; ponovimo zahtevo in dodamo zgled želene oblike.',
  past: 'Temperaturo šteti za nastavitev »točnosti«.',
  rel: ['verjetnost-naslednjega', 'kontekstno-okno'],
  vir: 'Vaja P10–P11, pojmovne povezave'
},
{
  id: 'kontekstno-okno', p: 'p10', s: 'C', t: 'Kontekstno okno',
  d: 'Omejeni obseg žetonov, ki jih lahko model pri obdelavi upošteva hkrati.',
  r: [
    'V kontekst sodijo navodila, dostopni deli pogovora, odlomki prilog in že ustvarjeno besedilo. Če zgodnjega navodila ni več med podatki za trenutni odgovor, ga model ne more neposredno upoštevati; ključne pogoje pri novi nalogi ponovimo.',
    'Ker se žetoni ne ujemajo s posameznimi črkami, zahtevo »besede z največ petimi črkami« vedno preverimo; enako število kartic in vrstni red.'
  ],
  pr: 'Ob novem besedilu ponovimo zahtevo »Vsako navodilo zapiši v svojo vrstico« in priložimo zgled.',
  past: 'Zanašati se, da si model zapomni vse iz začetka pogovora.',
  rel: ['zeton', 'ucenje-inferenca', 'zgled-v-pozivu'],
  vir: 'Vaja P10–P11, kviz »Navodilo iz začetka pogovora«'
},
{
  id: 'ucenje-inferenca', p: 'p10', s: 'B', t: 'Učenje modela in uporaba modela', aka: ['Inferenca'],
  d: 'Pri učenju se na podlagi napake spreminjajo uteži; pri uporabi (inferenci) model z obstoječimi utežmi obdela dodani kontekst.',
  r: [
    'Drugačen odgovor klepetalnika po vašem pojasnilu sam ne dokazuje spremembe uteži: pojasnilo je postalo del konteksta.'
  ],
  pr: 'Ko usposobljeni model uporabimo na novi sliki, z že naučenimi utežmi izračuna napoved (inferenca). Ko klepetalniku v pogovoru pojasnite napačno razumljen izraz, se spremeni kontekst, uteži pa ostanejo enake.',
  past: '»Klepetalnik se je iz mojega popravka naučil.«',
  rel: ['strojno-ucenje', 'umetni-nevron', 'kontekstno-okno', 'rag'],
  vir: 'P10–P11, razširjeni vodič, 3. poglavje (PDF, str. 15–21)'
},
{
  id: 'rag', p: 'p10', s: 'D', t: 'Iskanje pred generiranjem', aka: ['RAG'],
  d: 'Aplikacija za vprašanje poišče ustrezne odlomke v izbranih virih in jih vključi v kontekst, nato model ob njih tvori odgovor (retrieval-augmented generation).',
  r: [
    'Štirje koraki: iz vprašanja nastane iskalna poizvedba; iskalnik poišče odlomke v izbranih virih; aplikacija jih doda k vprašanju; model sestavi odgovor in ob njem lahko prikaže sklice. Napako iščemo po korakih: če je najdeni odlomek samo o vrenju, preverimo poizvedbo in izbor vira; če odlomek pravilno navaja izhlapevanje pri sobni temperaturi, odgovor pa trdi, da voda izhlapeva šele ob vrenju, popravimo razlago.',
    'RAG lahko izboljša utemeljenost, ne jamči pa ujemanja: model lahko odlomek razširi ali mu nasprotuje. Najdeni odlomek ne posodobi uteži modela.'
  ],
  pr: 'Preizkus z listom papirja: odgovor prekrijemo, iz najdenega odlomka sami izpišemo najpomembnejšo trditev in primerjamo. Posebej označimo zanikanja in izraze, kot so »samo«, »vedno« ali »pod pogojem«.',
  past: 'Sklic na vir šteti za dokaz, da je trditev iz vira.',
  rel: ['izmisljanje', 'sklep-iz-raziskave', 'kontekstno-okno', 'ucenje-inferenca'],
  vir: 'P10–P11, razširjeni vodič, 5. poglavje (PDF, str. 29–30, 71, 74)',
  lit: [{ t: 'Lewis idr. (2020): Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks', u: 'https://arxiv.org/abs/2005.11401' }]
},
{
  id: 'izmisljanje', p: 'p10', s: 'D', t: 'Halucinacija', aka: ['Izmišljanje', 'Konfabulacija'],
  d: 'Model sestavi vsebinsko napačen ali izmišljen odgovor in ga predstavi kot dejstvo, na primer prepričljivo navedbo članka, ki ne obstaja.',
  r: [
    'Izmišljanje izhaja iz načina tvorjenja besedila: model izbira verjetna nadaljevanja, ne preverja dejstev. Ko model navede raziskavo, najprej preverimo obstoj vira, nato še, ali podatki podpirajo konkretni sklep in njegov obseg.',
    'Odmeven primer je ameriška sodna zadeva Mata v. Avianca (2023), v kateri je vloga navajala šest izmišljenih sodnih odločb.'
  ],
  pr: 'Model navede članek in mu pripiše sklep o vseh učencih. Odpremo navedeni odlomek in preverimo vzorec, nalogo in izmerjeni izid.',
  past: '»Dva odgovora modela navajata enak sklep, torej imamo dve neodvisni potrditvi.«',
  rel: ['nepopoln-odgovor', 'pristranskost', 'verjetnost-naslednjega', 'rag', 'sklep-iz-raziskave'],
  vir: 'P10–P11, razširjeni vodič, 5. poglavje (PDF, str. 29–30, 71)'
},
{
  id: 'nepopoln-odgovor', p: 'p10', s: 'D', t: 'Nepopoln odgovor',
  d: 'Odgovor, ki vsebuje le pravilne povedi, a izpusti podatek, ki spremeni odločitev.',
  r: [
    'Halucinacija, nepopoln odgovor in pristranskost so tri različne težave in zahtevajo tri različne popravke. Pri nepopolnem odgovoru obnovimo izpuščeni pogoj; slogovno glajenje napake ne odpravi.'
  ],
  pr: 'Povzetek navodil za poskus opiše mešanje snovi, izpusti pa pogoj, kdaj jo sme učenec dodati. Učitelj obnovi prav ta pogoj.',
  past: 'Odgovor brez napačne povedi šteti za popolnega.',
  rel: ['izmisljanje', 'pristranskost', 'preverjanje-osnutka'],
  vir: 'P10–P11, razširjeni vodič, 5. poglavje (PDF, str. 29–30)'
},
{
  id: 'pristranskost', p: 'p10', s: 'D', t: 'Pristranskost', aka: ['Bias'],
  d: 'Sistematičen vzorec, ki lahko povzroči neuravnoteženo prikazovanje ali obravnavo ljudi in utrjuje stereotipe.',
  r: [
    'Pristranskost iščemo v vzorcu, ki se ponavlja v nizu sicer mogočih prikazov. Če so na vseh ilustracijah skupinskega dela učenci, ki uporabljajo voziček, le opazovalci, se utrjuje omejena predstava o njihovih vlogah. Pregledamo, kdo postavlja vprašanja, vodi poskus in poroča, dopolnimo prikaze in preverimo celoten nabor.',
    'Možen vir so neravnovesja v učnih podatkih, a iz samih slik natančnega vzroka ne ugotovimo; pregledamo tudi besedilo poziva in svoj izbor slik.'
  ],
  pr: 'Na vseh slikah GUI za pogovor o poklicih negovalno delo opravljajo le ženske, inženirsko le moški. Nabor utrjuje stereotip; pripravimo raznolike prikaze v obeh poklicih.',
  past: 'Iz osmih slik sklepati, da v učnih podatkih ni nobenega primera določene skupine.',
  rel: ['ucni-podatki', 'izmisljanje', 'nepopoln-odgovor', 'gui'],
  vir: 'P10–P11, razširjeni vodič, 5. poglavje (PDF, str. 29–30, 71)'
},
{
  id: 'sklep-iz-raziskave', p: 'p10', s: 'D', t: 'Od članka do odločitve', aka: ['Udeleženci, primerjava, izid'],
  d: 'Preden iz povzetka raziskave izpeljemo priporočilo za delo z učencem, preverimo udeležence, primerjavo in merjeni izid ter obseg trditve.',
  r: [
    'Povzetek »Poslušanje besedila izboljša samostojno branje vseh učencev« preseže izmišljeno raziskavo, v kateri so učenci z bralnimi težavami med poslušanjem pravilno odgovorili na več vprašanj o vsebini kot pri samostojnem branju primerljivega besedila, poznejšega branja brez opore pa niso merili. Povzetek razširi skupino in zamenja izid.',
    'Pozorni smo na besede, ki določajo obseg: »vse«, »nekatere«, »samo«, »vedno«, »pod pogojem«. Pri naravoslovju je poslušanje lahko smiselna pot do podatkov tudi brez sklepa o napredku pri branju.'
  ],
  pr: 'Najdeni odlomek: »Nekatere ptice jeseni odletijo.« Povzetek modela: »Jeseni odletijo vse ptice.« Sklic obstaja, beseda »vse« pa presega trditev v odlomku.',
  past: 'Obstoj sklica šteti za dokaz, da vir podpira povzetek.',
  rel: ['rag', 'izmisljanje', 'uspeh-ob-pomoci', 'previdna-razlaga'],
  vir: 'P10–P11, razširjeni vodič, 5. poglavje (PDF, str. 29–30, 71, 74)'
},
{
  id: 'detektorji-ui', p: 'p10', s: 'E', t: 'Detektorji besedila UI',
  d: 'Orodja, ki na podlagi izbranih značilnosti ocenjujejo, ali je besedilo podobno primerom, ki jih pripisujejo UI; rezultat ni dokaz avtorstva ali kršitve.',
  r: [
    'Pred razlago odstotka poznamo pomen kazalnika: ali orodje ocenjuje celotno besedilo, označuje odlomke ali prikazuje delež besedila z določeno oznako. »90 % UI« ni 90 % povedi in ni 90-odstotna verjetnost kršitve. **Lažno pozitiven** izid označi človeško besedilo kot ustvarjeno z UI, **lažno negativen** pusti besedilo UI neoznačeno.',
    'Izidi raziskav so odvisni od naloge, jezika in generatorja. Van Vlasselaer idr. (2026): štiri orodja so vseh 40 človeških študentskih del razvrstila pravilno; pri mešanih besedilih je bila naloga zahtevnejša (Pangram po strogem merilu 37 od 40). Vičič (2026), slovenske novice: ista metoda je dosegla 97 % točnost pri različicah ChatGPT in 64 % pri različicah DeepSeek. Taki deleži opisujejo metodo na zbirkah, ne verjetnosti, da je posamezen učenec uporabil UI.',
    'Ravnamo po korakih: vrnemo se k cilju in dogovoru o dovoljeni pomoči, pogledamo postopek (osnutke, vire) in omogočimo dostopen zagovor, ustno, pisno ali z dogovorjeno komunikacijsko podporo. Učenec, ki uporablja dogovorjeno napovedovanje besed, je lahko napačno označen.'
  ],
  pr: 'Detektor označi učenčev spis kot verjetno ustvarjen z UI. Z učencem pregledamo osnutke in dovoljeno pomoč ter ga v dostopni obliki prosimo, naj pojasni, kako je razvil zamisel.',
  past: 'Kršitev potrditi, ker jo nakaže še drugo podobno orodje.',
  rel: ['vodni-zig', 'opis-uporabe-gui', 'oznacevanje-vsebin', 'ui-avtorstvo'],
  vir: 'P10–P11, razširjeni vodič, 6. poglavje (PDF, str. 32–40, 72, 74)',
  lit: [{ t: 'Weber-Wulff idr. (2023): Testing of detection tools for AI-generated text', u: 'https://link.springer.com/article/10.1007/s40979-023-00146-z' }, { t: 'Van Vlasselaer idr. (2026): Who wrote this?', u: 'https://doi.org/10.1007/s40979-026-00226-w' }, { t: 'Vičič (2026): AI text detection for under-resourced languages (PDF)', u: 'https://ceur-ws.org/Vol-4323/invited2.pdf' }]
},
{
  id: 'vodni-zig', p: 'p10', s: 'E', t: 'Vodni žig v besedilu', aka: ['Statistični vodni žig'],
  d: 'Pri eni od metod označevanja generator med pisanjem za naslednji korak določi skupino žetonov in jim nekoliko poveča možnost izbire; orodje, ki pozna postopek, preveri, ali se ti žetoni pojavljajo pogosteje od pričakovanega.',
  r: [
    'Vodni žig je **statistični vzorec** v zaporedju, ne posamezna značilna beseda ali podpis. Skupina žetonov se lahko s kontekstom spreminja. Če metoda ni bila uporabljena, vzorca ne moremo pričakovati.',
    'Tudi zaznan signal o izvoru ne pojasni, katera pomoč je bila dogovorjena, kdo je preveril trditve in kaj študent razume.'
  ],
  pr: 'Orodje za preverjanje za vsako mesto v besedilu znova določi pričakovano skupino žetonov in prešteje, kolikokrat se pojavijo; odstopanje od pričakovanega je signal, ne dokaz kršitve.',
  past: 'Iz ene nenavadne besede sklepati na vodni žig.',
  rel: ['oznacevanje-vsebin', 'detektorji-ui', 'zeton', 'verjetnost-naslednjega'],
  vir: 'P10–P11, razširjeni vodič, 6. poglavje (PDF, str. 32–40)',
  lit: [{ t: 'Kirchenbauer idr. (2023): A Watermark for Large Language Models', u: 'https://proceedings.mlr.press/v202/kirchenbauer23a.html' }]
},
{
  id: 'oznacevanje-vsebin', p: 'p10', s: 'E', t: 'Označevanje sintetičnih vsebin', aka: ['Akt o UI', 'Strojno berljiva oznaka'],
  d: 'Strojno berljivo označevanje vsebin, ustvarjenih z UI (npr. vodni žig), ki ga za ponudnike določenih sistemov predvideva 50. člen Akta EU o umetni inteligenci.',
  r: [
    'Vodni žig je del preglednosti, ne preverjanje avtorstva študentskega dela: odsotnost zaznanega žiga ne pomeni, da besedilo ni nastalo z UI, ocena detektorja pa ni zaznan žig. Podrobnosti uvajanja pri posameznih ponudnikih se spreminjajo, zato jih preverimo ob uporabi.'
  ],
  pr: 'Slika, ustvarjena z orodjem, ki vgrajuje nevidni vodni žig, je lahko prepoznana kot sintetična; fotografija istega prizora, posneta s telefonom, ne.',
  past: 'Rezultat detektorja obravnavati kot zaznan vodni žig.',
  rel: ['vodni-zig', 'detektorji-ui', 'ui-avtorstvo'],
  vir: 'P10–P11, razširjeni vodič, 6. poglavje (PDF, str. 32–40)'
},
{
  id: 'opis-uporabe-gui', p: 'p10', s: 'E', t: 'Pregleden opis uporabe GUI',
  d: 'Kratek zapis ob nalogi, ki pove, za kaj je bilo orodje uporabljeno ter kaj je avtor izbral, dodal, preveril in zavrnil.',
  r: [
    'Zgled: »Klepetalnik sem uporabila za tri predloge zgradbe naloge. Izbrala sem drugega in mu dodala primerjavo omejitev obeh raziskav. Podatke sem preverila v izvirnikih. Prvi predlog sem zavrnila, ker je uspešnost z oporo enačil s samostojnim znanjem.« Opis je uporaben, kadar ustreza dejanskemu poteku dela in navodilom predmeta.',
    'Pred šolsko uporabo preverimo pogoje storitve, starostne omejitve, pravila ustanove in dovoljenja za gradiva; varovanih podatkov ne vnašamo v javno orodje. Če študenti različno dostopajo do plačljive storitve, vsem ponudimo isti predhodno pripravljen izhod.'
  ],
  pr: 'Dogovor dovoljuje jezikovni pregled. Orodje »lahko pomaga« spremeni v »zagotovo pomaga«. Študent v osnutkih pokaže, ali je spremembo opazil in zakaj jo je sprejel ali zavrnil; sprememba pomena je vredna popravka, tudi če je detektor ne označi.',
  past: 'Uporabo GUI zamolčati ali jo opisati splošno (»pomagal sem si z UI«).',
  rel: ['detektorji-ui', 'ui-avtorstvo', 'uspeh-ob-pomoci'],
  vir: 'P10–P11, razširjeni vodič, 6. poglavje (PDF, str. 32–40, 72, 74)',
  lit: [{ t: 'UL PEF (2025): Smernice za etično uporabo generativne umetne inteligence v pedagoškem procesu (PDF)', u: 'https://www.pef.uni-lj.si/wp-content/uploads/2025/11/Smernice-za-eticno-uporabo-generativne-umetne-inteligence-v-pedagoskem-procesu.pdf' }]
},
{
  id: 'pet-sestavin-poziva', p: 'p10', s: 'F', t: 'Pet sestavin poziva',
  d: 'Poziv gradimo iz vloge, naloge, konteksta, primera ter oblike z omejitvami.',
  r: [
    'Ob zahtevi »Poenostavi navodilo za šport« mora model sam izbrati, kaj bo krajšal, in lahko izpusti ravno izjemo, zaradi katere smo nalogo zastavili. Petdelni poziv: **vloga** (»Sodeluj kot pomočnik učiteljice pri pripravi gradiva za branje.«), **naloga** (»Preoblikuj razredni dogovor in pripravi dve vprašanji …«), **kontekst** (»Učenci poznajo besede dež, igrišče in telovadnica. Lažje sledijo kratkim povedim in eni informaciji na vrstico.«), **primer** (»Danes dežuje. Kje imamo šport?«) ter **oblika in meje** (»Opiši obe vremenski možnosti. Ohrani pravilo, kdaj smemo oditi. Rešitvi zapiši v ločen del za učiteljico.«).',
    'Vloga usmeri slog, orodju pa ne zagotovi poznavanja razrednega dogovora, učencev ali učnega načrta: izvirni dogovor priložimo. Iz ugotovitve »bralec lažje sledi eni informaciji na vrstico« izpeljemo zahtevo za besedilo; iz imena ali diagnoze take zahteve ni mogoče zanesljivo izpeljati.'
  ],
  pr: 'Vloga: »Si učitelj matematike.« Naloga: »Izdelaj vajo za izbiro večjega od dveh števil do 20.« Kontekst: »Učenec bere števila in upravlja s tipkovnico.« Primer: »Pri 8 in 12 je pravilna izbira 12; ob izbiri 8 vprašaj, katero število pride pri štetju pozneje.« Oblika: »Ena stran HTML v slovenščini, gumbi vsaj 44 × 44 px, kontrast vsaj 4,5 : 1, viden fokus, brez vlečenja in časovne omejitve.«',
  past: 'Poziv »Naredi vajo za učenca z OPP« brez cilja, konteksta in oblike.',
  rel: ['zgled-v-pozivu', 'osebni-podatki-poziv', 'preverjanje-osnutka', 'dostopna-aplikacija'],
  vir: 'P10–P11, razširjeni vodič, 7. poglavje (PDF, str. 42–49, 64, 74)'
},
{
  id: 'zgled-v-pozivu', p: 'p10', s: 'F', t: 'Zgled v pozivu',
  d: 'Strategija pozivanja, pri kateri pokažemo dokončan primer želene oblike in zahtevamo nov izdelek po istem vzorcu.',
  r: [
    'Strategijo izberemo glede na težavo v dosedanjem odzivu: če je oblika nedosledna, pokažemo še en par izvirne in prilagojene povedi; če se izgubljajo pogoji, naj model najprej izpiše vsako pravilo posebej, seznam primerjamo z izvirnikom in šele nato naročimo preoblikovanje; če se odločamo med dvema rešitvama, zahtevamo obe in primerjamo, katera od učenca zahteva želeno miselno dejanje.',
    'Po sestavi poziva zgled za preizkus odstranimo in primerjamo: je iz poziva še vedno razvidno, kako dolge in zahtevne naj bodo povedi?'
  ],
  pr: 'Kartice za besedišče imajo vsakič drugačno obliko. Za tri besede pokažemo dokončano kartico in zahtevamo kartico za novo besedo po istem vzorcu.',
  past: 'Ob nedosledni obliki le ponoviti isto zahtevo.',
  rel: ['pet-sestavin-poziva', 'kontekstno-okno'],
  vir: 'P10, 2. del, strategije pozivanja'
},
{
  id: 'osebni-podatki-poziv', p: 'p10', s: 'F', t: 'Osebni podatki v pozivu',
  d: 'V poziv vnesemo le podatke, ki jih naloga res potrebuje, in raje opišemo izmišljeno situacijo; podatki o zdravju in posebnih potrebah sodijo med posebne vrste osebnih podatkov.',
  r: [
    'Osebni podatek je vsaka informacija v zvezi z določljivo osebo (GDPR, 4. člen); obdelava naj bo omejena na nujno (načelo najmanjšega obsega, 5. člen); podatki o zdravju so posebne vrste podatkov (9. člen). Tudi kombinacija na videz nevtralnih podatkov (šola, redek dogodek) lahko osebo razkrije.',
    'V javni klepetalnik ne vnašamo učenčevega imena, ocen, zdravstvenih podatkov, fotografije ali delov individualiziranega programa; tudi po zamenjavi imena z začetnico bi ga lahko razkrila kombinacija šole, razreda in izjemnega dogodka. Nastavitve zgodovine pogovorov ali pomnilnika so ločeno vprašanje: enako skrbni smo tudi v začasnem klepetu.',
    'Preverimo nastavitve zasebnosti in pogoje orodja ter pravila ustanove; za starost uporabnikov veljajo pogoji orodij in ZVOP-2.'
  ],
  pr: 'Namesto »Luka Novak, 6. b, OŠ X, z avtizmom« zapišemo: »Izmišljen učenec bere kratke povedi, pozna simbole in izbira s tipkovnico.«',
  past: 'Ime nadomestiti z začetnico in dodati celotno poročilo o obravnavi.',
  rel: ['pet-sestavin-poziva', 'upodobljena-oseba', 'pismenost-ui'],
  vir: 'P10–P11, razširjeni vodič, 7. poglavje (PDF, str. 42–49)'
},
{
  id: 'preverjanje-osnutka', p: 'p10', s: 'F', t: 'Preverjanje osnutka GUI', poskus: 'dogovor', aka: ['Ali krajše besedilo še pomeni isto?'],
  d: 'Pred uporabo preverimo, ali osnutek ohrani pomen, pogoje in učni cilj, ali je ključ pravilen ter ali so odzivi in vmesnik dostopni.',
  r: [
    'Pri poenostavitvi se pogosto izgubi pogoj ali obseg trditve. Izvirni dogovor: »Ob dnevih, ko ne dežuje, imamo šport na igrišču, ob dežju pa v telovadnici. Ne glede na vreme smemo iz učilnice oditi šele, ko učiteljica da znak.« Vsebuje dve odločitvi: vreme določa prostor, znak določa odhod.',
    'Osnutek z napako: »Če dežuje, pojdi v telovadnico. Če sije sonce, pojdi na igrišče. Učiteljica ti bo dala znak.« Ob soncu in dežju bi obe različici pripeljali do enake izbire; **največ razkrije oblačen dan** brez dežja, za katerega osnutek nima navodila, velelnik »pojdi« pa lahko razumemo kot takojšen odhod. Preizkusimo vse štiri kombinacije vremena in znaka ter primere z zanikanjem, količino ali besedama »nekateri« in »vsi«.'
  ],
  pr: 'Popravljena različica: »Če dežuje, imamo šport v telovadnici. Če ne dežuje, imamo šport na igrišču. V učilnici počakaj na učiteljičin znak. Šele potem lahko odideš.« Učenca za primer »Oblačno je. Ne dežuje.« vprašamo, kje imajo šport, nato, ali sme oditi, če znaka še ni bilo; pri slikah preverimo, kaj mu simbol pomeni.',
  past: 'Preveriti le slovnico in videz osnutka.',
  rel: ['nepopoln-odgovor', 'pet-sestavin-poziva', 'izmisljanje', 'preizkus-aplikacije'],
  vir: 'P10–P11, razširjeni vodič, 8. poglavje (PDF, str. 50–52, 64)'
},
{
  id: 'ucne-strategije', p: 'p10', s: 'G', t: 'Učinkovite učne strategije', aka: ['Dunlosky', 'Elaboracija', 'Samorazlaga'],
  d: 'Pregled raziskav (Dunlosky idr., 2013) med strategijami z visoko uporabnostjo uvršča samotestiranje (priklic iz spomina) in razporejeno učenje, prepletanje vrst nalog pa z zmerno.',
  r: [
    '[Samotestiranje](#/pojem/samotestiranje): odgovorim brez zapiskov, nato preverim. [Razporejanje vadbe](#/pojem/razporejanje-vadbe): učenje razdelim na več srečanj. [Prepletanje vadbe](#/pojem/prepletanje-vadbe): izmenjujem različne vrste nalog. **Elaboracija**: vprašam se, zakaj je podatek odločilen. **Samorazlaga**: razložim, kako sem prišel do izbire, in katero možnost sem zavrnil.',
    'Zapišem si, ali sem rešitev našel sam, po vprašanju ali šele po ogledu zgleda; naslednje učenje začnem s pojmom, pri katerem je bila pomoč največja. Klepetalnik lahko pripravi nova vprašanja, pri presoji rešitev pa se oprem na preverjeno učno gradivo.',
    'Z GUI jih lahko podpremo: GUI postavi vprašanje, počaka na lasten odgovor, šele nato da namig in pozneje nov primer.'
  ],
  pr: 'Teden pred izpitom. Ponedeljek: brez zapiskov opišem tri načine strojnega učenja s primeri, preverim in zapišem eno nejasnost. Sreda: prepletam naloge (strojno učenje, napaka v prilagojenem navodilu) in se pri vsaki vprašam, zakaj je podatek odločilen. Petek: razložim svojo izbiro, rešim nov primer brez namigov in s predavanjem preverim negotovosti.',
  past: 'Večkratno branje zapiskov šteti za samotestiranje.',
  rel: ['samotestiranje', 'razporejanje-vadbe', 'prepletanje-vadbe', 'sokratov-mentor', 'uspeh-ob-pomoci'],
  vir: 'P10–P11, razširjeni vodič, 9. poglavje (PDF, str. 53–56, 72, 74); Dunlosky idr. (2013)',
  lit: [{ t: 'Dunlosky idr. (2013): Improving Students’ Learning With Effective Learning Techniques', u: 'https://pubmed.ncbi.nlm.nih.gov/26173288/' }]
},
{
  id: 'samotestiranje', p: 'p10', s: 'G', t: 'Samotestiranje', aka: ['Priklic', 'Practice testing'],
  d: 'Odgovor poskusimo priklicati iz spomina, preden preverimo rešitev.',
  r: [
    'Dunlosky idr. (2013) samotestiranje uvrščajo med tehnike z visoko uporabnostjo. Branje rešitve pred lastnim poskusom ni priklic; po preverjanju in popravku nalogo odložimo, naslednji poskus pokaže, kaj prikličemo po premoru.'
  ],
  pr: 'Najprej brez zapiskov opišem tri vrste strojnega učenja in jim dodam primere, nato odprem vodič in preverim.',
  past: 'Ponovno branje zapiskov šteti za samotestiranje.',
  rel: ['ucne-strategije', 'razporejanje-vadbe', 'uspeh-ob-pomoci'],
  vir: 'P10–P11, razširjeni vodič, 9. poglavje (PDF, str. 53–56)'
},
{
  id: 'razporejanje-vadbe', p: 'p10', s: 'G', t: 'Razporejanje vadbe', aka: ['Razporejeno učenje', 'Distributed practice'],
  d: 'Učenje razdelimo na več časovno ločenih srečanj, namesto da ga strnemo v eno.',
  r: [
    'Dunlosky idr. (2013) tudi razporejanje uvrščajo med tehnike z visoko uporabnostjo. Premor med srečanji omogoči, da ob naslednjem poskusu preverimo, kaj prikličemo brez nedavne ponovitve.'
  ],
  pr: 'Razliko med učenjem in inferenco pojasnim danes in jo čez nekaj dni znova prikličem brez zapiskov.',
  past: 'Vse ponavljanje strniti v en večer pred izpitom.',
  rel: ['ucne-strategije', 'samotestiranje', 'prepletanje-vadbe'],
  vir: 'P10–P11, razširjeni vodič, 9. poglavje (PDF, str. 53–56)'
},
{
  id: 'prepletanje-vadbe', p: 'p10', s: 'G', t: 'Prepletanje vadbe', aka: ['Interleaved practice'],
  d: 'V isti vadbi izmenjujemo različne vrste nalog, tako da moramo vsakič sami prepoznati, kaj naloga zahteva.',
  r: [
    'Dunlosky idr. (2013) prepletanje uvrščajo med tehnike z zmerno uporabnostjo. Koristno ga je povezati z elaboracijo: pri vsakem primeru se vprašamo, zakaj je določeni podatek odločilen.'
  ],
  pr: 'Po primeru strojnega učenja poiščem napako v prilagojenem navodilu, nato rešim primer druge vrste strojnega učenja.',
  past: 'Vaditi le en tip naloge zaporedoma in uspeh pripisati razumevanju.',
  rel: ['ucne-strategije', 'samotestiranje', 'razporejanje-vadbe'],
  vir: 'P10–P11, razširjeni vodič, 9. poglavje (PDF, str. 53–56)'
},
{
  id: 'uspeh-ob-pomoci', p: 'p10', s: 'G', t: 'Uspeh ob pomoči ni samostojno znanje',
  d: 'Boljši rezultat med vadbo z GUI se ne prenese nujno na samostojni preizkus; uspeh ob pomoči še ne potrjuje boljšega učenja.',
  r: [
    'Bastani idr. (2025, PNAS) so pri matematiki spremljali skoraj tisoč srednješolcev: kontrolna skupina je vadila brez GUI, druga z običajnim klepetalnikom (GPT Base), tretja z različico za vodenje z namigi (GPT Tutor). **Med vadbo** je bila skupina GPT Base za 48 % boljša od kontrolne, GPT Tutor za 127 %. **Na samostojnem preizkusu** brez pomoči je bila skupina GPT Base za 17 % slabša od kontrolne, pri GPT Tutor razlika ni bila statistično značilna.',
    'Števili 48 in 17 sta relativni razliki glede na kontrolno skupino pri posamezni meritvi; seštevek ni »padec znanja za 65 odstotnih točk«, 127 % pa opisuje velikost prednosti pri vaji, ne deleža pravilnih rešitev. Učno vodenje je težavo ublažilo, podatki pa ne potrjujejo, da bi GPT Tutor na preizkusu presegel kontrolno skupino; učinka tudi ne moremo napovedati za vsakega učenca ali predmet.',
    'Pri vaji naj učenec najprej poskusi sam; če obstane, dobi en namig, dovolj časa in možnost popravka. Pozneje preverimo nov primer brez vsebinske pomoči, ob ohranjenem dostopu.'
  ],
  pr: 'Po vodeni vaji pripravimo nov primer brez vsebinskih namigov in ohranimo učenčev običajni način dostopa, na primer tipkovnico.',
  past: '»GPT Tutor je dijakom prinesel 127 % več znanja.«',
  rel: ['ucne-strategije', 'sokratov-mentor', 'dostop-vsebinska-pomoc', 'dokaz-ucenja'],
  vir: 'P10–P11, razširjeni vodič, 9. poglavje (PDF, str. 53–56, 72, 74)',
  lit: [{ t: 'Bastani idr. (2025): Generative AI without guardrails can harm learning', u: 'https://doi.org/10.1073/pnas.2422633122' }]
},
{
  id: 'sokratov-mentor', p: 'p10', s: 'G', t: 'Sokratov mentor', aka: ['Sokratovo vodenje'],
  d: 'Poziv, s katerim GUI nastopi kot mentor, ki ne da rešitve, temveč postavlja vprašanja, čaka na lasten odgovor in ponudi en namig naenkrat.',
  r: [
    'Naslednje vprašanje je odvisno od našega odgovora. V zgledu iz vodiča prvo vprašanje razkrije zmoto (»nadzorovano pomeni, da je učitelj ob računalniku«), drugo usmeri pozornost na oznake, tretje postavi prvotno merilo na preizkušnjo (učitelj ostane, oznake izginejo), četrto zahteva samorazlago, zadnje preveri prenos na zvočne posnetke.',
    'Če mentor ponudi rešitev prezgodaj, ga ustavimo: »Zastavi mi drugačen primer in tokrat počakaj, da pojasnim svojo izbiro.« Mentorjev povzetek preverimo ob gradivu in podčrtamo, kaj smo res pojasnili sami.'
  ],
  pr: '»Pri razločevanju vrst strojnega učenja me vodi z enim vprašanjem naenkrat. Počakaj na moj odgovor. Če je nenatančen, izberi en del moje razlage in me z dodatnim vprašanjem usmeri k manjkajočemu podatku. Pred rešitvijo mi omogoči nov poskus. Nazadnje mi daj drugačen primer brez namigov.«',
  past: 'Uporabiti GUI tako, da namesto nas opravi miselno delo, ki ga želimo vaditi.',
  rel: ['ucne-strategije', 'uspeh-ob-pomoci', 'stopnjevanje-namigov', 'nadzorovano'],
  vir: 'P10–P11, razširjeni vodič, 10. poglavje (PDF, str. 54–58, 74)'
},
{
  id: 'dostopna-aplikacija', p: 'p10', s: 'H', t: 'Dostopna mini aplikacija za učence z OPP',
  d: 'Aplikacija, ki jo pripravimo s pozivom GUI in vnaprej določenimi merili dostopnosti ter jo preizkusimo z učencem.',
  r: [
    'Pot vodi od ovire do skice: učenec pozna besedi igrišče in telovadnica, s tipkovnico izbira med gumbi, vlečenje slike pa mu je težko. Učiteljica na papirju skicira zaslon: pravili o vremenu, današnje vreme in vprašanje, dve enakovredni možnosti, odziv, ki ostane viden, in nadaljevanje, ki ga sproži učenec.',
    'Merila v pozivu za prototip: gumba vsaj 44 × 44 CSS pik (izhodišče WCAG 2.5.8 je 24 × 24, izbrali smo večjo tarčo), kontrast besedila vsaj 4,5 : 1, jasen okvir fokusa, Tab in Enter ali preslednica, poslušanje navodila na zahtevo, brez utripanja, vlečenja in časovnih omejitev. Merimo celotno dejavno površino gumba, ne le simbola; posamezna meritev ne potrjuje dostopnosti celotne aplikacije.',
    'Izmerjene lastnosti presojamo glede na merila: večja površina ne odtehta prenizkega kontrasta. Izpolnjena merila nato dopolni preizkus izbire in popravka z učenčevim načinom upravljanja.'
  ],
  pr: '»Pripravi primer z dežjem in primer brez dežja. Ob povedi ‘Oblačno je. Ne dežuje.’ je pravilna izbira igrišče. Če izbere telovadnico, vprašaj ‘Kaj piše o dežju?’ in omogoči popravek. Ob pravilni izbiri pojasni povezavo med vremenom in prostorom. O nadaljevanju naj odloči učenec.«',
  past: 'Uporabnost potrditi s posnetkom zaslona.',
  rel: ['pet-sestavin-poziva', 'preizkus-aplikacije', 'velikost-cilja', 'kontrast-besedila'],
  vir: 'P10–P11, razširjeni vodič, 11. poglavje (PDF, str. 59–64, 74)',
  lit: [{ t: 'W3C: Understanding SC 2.5.8 Target Size (Minimum)', u: 'https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html' }, { t: 'W3C: Understanding SC 1.4.3 Contrast (Minimum)', u: 'https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html' }]
},
{
  id: 'preizkus-aplikacije', p: 'p10', s: 'H', t: 'Preizkus delovanja in preverjanje znanja',
  d: 'Pri aplikaciji ločimo preizkus delovanja (ključ, zaporedje, dostopnost) od preverjanja učenčevega samostojnega znanja ter določimo popravek in ponovni preizkus.',
  r: [
    'Tri zaporedne preverbe: **vsebina** (za vsako vreme obe izbiri; ključ, namig in razlaga ohranijo isti dogovor; pri poslušanju se razločno sliši »ne«), **upravljanje** (brez miške najdemo oba gumba, okvir fokusa kaže mesto, dosegljivi so popravek, odziv in nadaljevanje; pri stikalu preizkusimo učenčevo dejansko nastavitev) in **preizkus z učencem** (pomen simbolov, prva izbira, pomoč, popravek, napor, nov primer za samostojno odločanje).',
    'Spremenimo eno stvar in preizkus ponovimo: če namig po napaki izgine prehitro, zahtevamo »Ohrani isti primer in namig, dokler učenec ne popravi izbire ali sam nadaljuje« in pri istem primeru ponovimo napačno izbiro.'
  ],
  pr: 'Ustrezen preizkus: po napaki učenka prebere namig, popravi izbiro na istem primeru in sama nadaljuje. Trije pravilni odgovori zapored ne pokažejo, ali sta namig in popravek dosegljiva.',
  past: 'Delovanje aplikacije šteti za dokaz, da se je učenec naučil.',
  rel: ['dostopna-aplikacija', 'preverjanje-osnutka', 'dokaz-ucenja', 'funkcija-dostop-dosezek'],
  vir: 'P10–P11, razširjeni vodič, 11. poglavje (PDF, str. 59–64, 74)'
}
);
