/* P02 · IKT in delovanje digitalne tehnologije */
window.ATLAS.pojmi.push(
{
  id: 'stiri-sestavine-ikt', p: 'p02', s: 'A', t: 'Štiri sestavine IKT',
  d: 'Za razumevanje delovanja povežemo naprave, programe, podatke in povezave; naprava sama še ne pojasni, kaj uporabnik z njo lahko naredi.',
  r: [
    'Tablica je del sistema. Izvedbo naloge omogoča povezava vseh sestavnih delov, programov in aplikacij. Potrebujemo podatek o programu, nastavitvah, vsebini in načinu povezovanja.',
    'Opazovanje ločimo od razlage. Iz videza uporabnika ali posamezne napake ne sklepamo na njegove zmožnosti.'
  ],
  pr: 'Ista tablica lahko predvaja komunikacijsko sporočilo, prikaže učno nalogo ali shrani urnik. Pri vsaki dejavnosti vprašamo: kaj želi uporabnik doseči, kateri podatek vstopi, kaj naredi program in kateri rezultat mora biti zaznaven?',
  past: 'Napako sistema razumeti kot dokaz uporabnikove nezmožnosti.',
  rel: ['sistem-ikt', 'podatek-informacija', 'strojna-programska-oprema'],
  vir: 'P02, modul »Kaj sestavlja IKT?«, str. 2–5'
},
{
  id: 'podatek-informacija', p: 'p02', s: 'A', t: 'Podatek in informacija',
  d: 'Podatek je zapis, ki ga lahko shranimo ali obdelujemo; informacija nastane, ko podatku pripišemo pomen v kontekstu.',
  r: [
    'Zapis »B« pove, katera možnost je izbrana. Brez vprašanja in pomena možnosti B ne moremo presoditi, kaj učenec razume.',
    'Tudi čas odgovora ali število pritiskov sama po sebi še nista razlaga uspešnosti. Pomen dobita šele v povezavi z nalogo, pravili beleženja in okoliščinami (glej P07).'
  ],
  pr: 'Dnevnik pokaže 95 sekund in tri poskuse. To so podatki; razlaga, zakaj je bilo tako, zahteva dodatna opažanja.',
  past: 'Številko iz aplikacije prebrati kot neposredno informacijo o znanju.',
  rel: ['podatek-o-uporabi', 'digitalni-zapis'],
  vir: 'P02, modul »Kaj sestavlja IKT?«'
},
{
  id: 'digitalni-zapis', p: 'p02', s: 'A', t: 'Digitalni zapis',
  d: 'Digitalni sistem uporablja ločljive vrednosti; v računalniku so podatki zapisani z biti, njihov pomen pa določajo pravila, po katerih program zapis razume.',
  r: [
    'Isti zapis lahko pomeni število, znak, barvo ali del zvoka. Pomen ni razviden iz samih ničel in enic, temveč iz dogovora o predstavitvi.',
    'Podrobneje: [bit in bajt](#/pojem/bit-bajt), [kodiranje znakov](#/pojem/kodiranje-znakov), [rastrska in vektorska slika](#/pojem/rastrsko-vektorsko), [vzorčenje zvoka](#/pojem/vzorcenje-zvoka).'
  ],
  pr: 'Zaporedje 01000001 je kot število 65, po kodni tabeli ASCII pa črka A.',
  past: 'Misliti, da so biti sami po sebi besedilo, slika ali zvok.',
  rel: ['bit-bajt', 'podatek-informacija', 'datoteka-format'],
  vir: 'P02, modul »Kaj sestavlja IKT?«; dodatek A1'
},
{
  id: 'strojna-programska-oprema', p: 'p02', s: 'B', t: 'Strojna in programska oprema',
  d: 'Strojna oprema so fizični deli (kamera, procesor, delovni pomnilnik, shramba, zaslon, zvočnik); programska oprema so navodila, po katerih sistem deluje.',
  r: [
    'Pot dejanja opišemo z dejanji in podatki, ne le z imeni naprav. Aplikacija, operacijski sistem in strojna oprema sodelujejo.',
    'Shranjevanje in omrežje vključimo, kadar ju primer res uporablja.'
  ],
  pr: 'Stikalo posreduje pritisk. Program ga razume kot potrditev označenega simbola in poišče sporočilo »Želim piti«. Zvočnik ga predvaja. Zapis izbire v dnevnik je dodatno shranjevanje, ki ga mora program podpirati in izvesti.',
  past: 'Vsako težavo pripisati »napravi«, ne da bi preverili program in nastavitve.',
  rel: ['os-aplikacija', 'vloga-naprave', 'sistem-ikt'],
  vir: 'P02, modul »Sledimo enemu dejanju«, str. 6–9'
},
{
  id: 'os-aplikacija', p: 'p02', s: 'B', t: 'Operacijski sistem, aplikacija in nastavitev',
  d: 'Operacijski sistem upravlja napravo in aplikacije; aplikacija opravi konkretno nalogo; nastavitev je lahko del aplikacije ali sistema in spremeni njuno vedenje.',
  r: [
    'Ista težava ima lahko vzrok na različnih ravneh: v nastavitvi zvoka sistema, v nastavitvi aplikacije ali v izbrani izhodni napravi.',
    'Pri podporni tehnologiji (P09) so nastavitve, na primer prezri ponovitev ali hitrost pregledovanja, del same podpore.'
  ],
  pr: 'Aplikacija predvaja sporočilo, operacijski sistem pa ima utišan zvok. V aplikaciji je vse videti pravilno, zvoka ni.',
  past: 'Preverjati le aplikacijo in spregledati sistemske nastavitve.',
  rel: ['strojna-programska-oprema', 'nastavitve-stikala'],
  vir: 'P02, modul »Sledimo enemu dejanju«'
},
{
  id: 'vloga-naprave', p: 'p02', s: 'B', t: 'Vloga naprave v dejanju',
  d: 'Vlogo naprave (vhod, izhod, oboje) določimo glede na dejanje, ne glede na ime naprave.',
  r: [
    'Zaslon na dotik prikazuje rezultat in sprejema dotik, zato sodeluje kot izhod in vhod. Mikrofon zajema zvok, prikaz prepoznanih besed pa je drug del poti.',
    'Pot ni vedno enaka ravna veriga: program lahko že med obdelavo prebere simbol ali zvok iz shrambe; shranjevanje ni obvezno zadnje dejanje.'
  ],
  pr: 'Pri nareku je mikrofon vhod, prepoznavanje govora obdelava (po potrebi na oddaljeni storitvi), besedilo na zaslonu izhod.',
  past: 'Razvrščati naprave na »vhodne« in »izhodne« brez upoštevanja dejavnosti.',
  rel: ['vhod', 'izhod', 'veriga-dostopa'],
  vir: 'P02, modul »Sledimo enemu dejanju«'
},
{
  id: 'namera-dogodek-odziv', p: 'p02', s: 'B', t: 'Namera, zaznani dogodek in programski odziv',
  d: 'Tri ravni, ki jih ločimo, ko sistem dejanje razume drugače: kaj je uporabnik nameraval, kaj je sistem zaznal in kako je program dogodek obravnaval.',
  r: [
    'Uporabnik namerava izbrati en simbol, dnevnik pa zabeleži dva pritiska v 0,28 sekunde. Opazovanje sta dva zaznana dogodka; domneva je, zakaj sta nastala. Vhod je prvo mesto preverjanja, nato preverimo, kako program dogodka obravnava.',
    'Večje stikalo samo ne spremeni pravila, ki vsak signal šteje za novo izbiro. Nastavitev [prezri ponovitev](#/pojem/nastavitve-stikala) lahko filtrira hitro ponovljene dogodke, vendar ni enega praga, ustreznega za vse.'
  ],
  pr: 'Pri Luki se izbor premika in simbol je potrjen, zvoka pa ni. To podpira sklep, da sta zaznava vnosa in vsaj del obdelave delovala, ne potrjuje pa, da je celoten sistem brezhiben.',
  past: 'Napako sistema razlagati kot dokaz uporabnikove nezmožnosti.',
  rel: ['nastavitve-stikala', 'vhodna-naprava-dogodek', 'dogodek-stanje-pravilo'],
  vir: 'P02, modul »Ko sistem dejanje razume drugače«',
  poskus: 'ponovitev'
},
{
  id: 'datoteka-format', p: 'p02', s: 'C', t: 'Datoteka, format in končnica',
  d: 'Datoteka je poimenovana enota shranjenih podatkov; format določa pravila zapisa; končnica (npr. .jpg, .pdf) je le oznaka formata v imenu.',
  r: [
    'Ime in dejanska notranja zgradba nista ista stvar. Nekateri programi format prepoznajo po vsebini, zato uspešno odpiranje še ne dokazuje, da smo izvedli pretvorbo.',
    'Pri videu ločimo še vsebnik in kodek (P08).'
  ],
  pr: 'Učiteljica fotografijo preimenuje iz .jpg v .pdf in datoteka se ne odpre pravilno. Vsebina je še vedno slika JPEG, končnica pa napačno nakazuje PDF.',
  past: 'Misliti, da sprememba končnice spremeni format.',
  rel: ['pretvorba-preimenovanje', 'vsebnik-kodek'],
  vir: 'P02, modul »Datoteka ima ime, podatki imajo zapis«, str. 12, 25'
},
{
  id: 'pretvorba-preimenovanje', p: 'p02', s: 'C', t: 'Pretvorba in preimenovanje',
  d: 'Preimenovanje spremeni le ime datoteke; pretvorba (izvoz) zahteva program, ki prebere prvotni format in podatke zapiše v drugega.',
  r: [
    'Tudi pravilno ustvarjen PDF še ne pomeni, da vsebuje prepoznano, smiselno strukturirano besedilo. Če vanj vključimo le fotografijo strani, ostane stran predvsem slika.',
    'Zato opravimo dve ločeni preverjanji: najprej format in odpiranje datoteke, nato uporabnost vsebine (izbiro, iskanje, glasno branje).'
  ],
  pr: 'Sara z bralnikom zaslona odpre učni list, ki je fotografija strani v PDF. Datoteka se odpre, naslovov in nalog pa ne najde.',
  past: 'Tehnično odprtost datoteke enačiti z dostopnostjo vsebine.',
  rel: ['datoteka-format', 'besedilo-slika-besedila', 'dostopni-dokumenti'],
  vir: 'P02, modul »Datoteka ima ime, podatki imajo zapis«'
},
{
  id: 'besedilo-slika-besedila', p: 'p02', s: 'C', t: 'Besedilo ali slika besedila',
  d: 'Dve navodili sta lahko na zaslonu videti enako, vendar je eno zapisano z znaki, drugo pa kot mreža slikovnih točk, v kateri je znake treba šele prepoznati.',
  r: [
    'Pri besedilu program dostopa do znakov: omogoči iskanje, izbiro, kopiranje in glasno branje. Pri sliki besedila so črke del slike. Iz nje besedilo lahko predlaga [OCR](#/pojem/ocr), ki pa se lahko zmoti.',
    'Kopiranje besedila je začetna kontrola, ne popoln dokaz dostopnosti: preverimo tudi vrstni red, naslove in povezave med deli navodila.'
  ],
  pr: 'Izvirnik zahteva »Odštej 15«, OCR predlaga »Odštej 75«. Glasno branje novo besedilo izgovori brez zatikanja, a sporoča napačno navodilo.',
  past: 'Enak videz razumeti kot enako vsebino za program in podporno tehnologijo.',
  rel: ['ocr', 'bralnik-zaslona', 'pretvorba-preimenovanje'],
  vir: 'P02, modul »Enak videz še ne pomeni enake vsebine«, str. 13–14'
},
{
  id: 'ram-shramba', p: 'p02', s: 'D', t: 'Delovni pomnilnik in shramba', aka: ['RAM'],
  d: 'Delovni pomnilnik (RAM) podpira trenutno delo odprtih programov in se ob izklopu izprazni; shramba, na primer disk, ohrani shranjene datoteke tudi po izklopu.',
  r: [
    'Pri praktičnem delu vprašamo, ali je sprememba ostala samo v trenutnem delovnem stanju ali je bila zapisana v shrambo.',
    'Program lahko podpira samodejno shranjevanje, vendar tega ne predpostavimo. Preverimo oznako stanja shranjevanja, ime in mesto datoteke.'
  ],
  pr: 'Na učni kopiji dodamo simbol, preverimo stanje shranjevanja, zapremo in odpremo isto datoteko. Preizkus pokaže, ali se je sprememba pri teh pogojih ohranila.',
  past: '»Odprto je, torej je shranjeno.«',
  rel: ['shranjevanje', 'razlicica-datoteke', 'obdelava'],
  vir: 'P02, modul »Odprto ni nujno shranjeno«, str. 15–16'
},
{
  id: 'razlicica-datoteke', p: 'p02', s: 'D', t: 'Različica in istovetnost datoteke',
  d: 'Ime, lokacija in različica datoteke sodijo k opisu težave, saj tudi uspešno shranjena sprememba ni vidna, če pozneje odpremo drugo kopijo.',
  r: [
    'Če simbol po ponovnem odprtju manjka, sta smiselni vsaj dve domnevi: sprememba se ni shranila ali gledamo drugo datoteko oziroma različico.',
    'Pred prepisovanjem starih kopij poiščemo novejšo. S prehitrim shranjevanjem napačne kopije bi otežili ugotavljanje, kaj se je zgodilo.'
  ],
  pr: 'Učenec je doma dopolnil dokument, v šoli sprememb ni. Predvideno datoteko odpremo v spletnem vmesniku oblačne storitve in pogledamo čas zadnje spremembe ter zgodovino različic.',
  past: 'Manjkajočo spremembo razglasiti za izgubljeno, preden preverimo druge kopije.',
  rel: ['ram-shramba', 'lokalno-oblak', 'detektiv-poti'],
  vir: 'P02, modul »Odprto ni nujno shranjeno«; primer 6'
},
{
  id: 'lokalno-oblak', p: 'p02', s: 'D', t: 'Lokalno delovanje in oblačna storitev',
  d: 'Pri lokalnem delovanju nalogo opravi naša naprava, pri oblačni storitvi sodelujejo oddaljeni strežniki; ena aplikacija ima lahko oboje.',
  r: [
    'Postavimo tri ločena vprašanja: kje so podatki, kje poteka obdelava in kaj deluje brez povezave? Viden dokument še ni dokaz, da je dosegljiv brez interneta.',
    'Preizkus naj posnema predvideno rabo. Rezultat velja za preizkušene funkcije in vsebine, ni zagotovilo za vse situacije.'
  ],
  pr: 'Pred izletom brez interneta izključimo povezavo, izberemo potrebna sporočila v komunikacijski aplikaciji in preverimo, ali jih predvaja. Preverimo tudi napajanje in z uporabnikom pripravimo rezervo.',
  past: 'Odprtje začetnega zaslona aplikacije šteti za preizkus delovanja brez povezave.',
  rel: ['ikt-internet', 'wifi-internet-splet'],
  vir: 'P02, modul »Kje se naloga dejansko opravi?«, str. 17, 19'
},
{
  id: 'wifi-internet-splet', p: 'p02', s: 'D', t: 'Wi-Fi, internet in splet',
  d: 'Wi-Fi omogoča brezžično povezavo naprave z lokalnim omrežjem; internet povezuje številna omrežja; splet je ena od storitev na internetu.',
  r: [
    'Ikona Wi-Fi ne zagotavlja, da naprava doseže spletno učilnico ali strežnik z videom. Težava je lahko na poti do storitve, pri njeni obdelavi ali pri prikazu odziva.',
    'Za razložljiv preizkus spremenimo samo eno stvar: ohranimo isto napravo, isti video in isti račun, spremenimo samo omrežno povezavo.'
  ],
  pr: 'Video se doma predvaja, v šoli ne. Razlika med okoljema usmeri preverjanje v omrežje, ne izključi pa drugih razlik.',
  past: 'Ikono povezave šteti za dokaz, da je izbrana storitev dosegljiva.',
  rel: ['lokalno-oblak', 'potrditev-oddaje', 'nadzorovan-preizkus'],
  vir: 'P02, modul »Wi-Fi ni ves internet«, str. 18, 20, 30'
},
{
  id: 'potrditev-oddaje', p: 'p02', s: 'D', t: 'Potrditev stanja po oddaji',
  d: 'Povratna informacija sistema (npr. »Obdelujem …«, »Oddano«), ki uporabniku omogoči razumeti, ali je zahteva prispela in v kakšnem stanju je.',
  r: [
    'Če se zaslon po pritisku »Oddaj« ne spremeni, še ne vemo, ali zahteva ni prispela, se še obdeluje ali je oddaja uspela brez vidne potrditve. Večkratni pritisk ob nespremenjenem zaslonu ni sam po sebi dokaz nepazljivosti.',
    'Pri preverjanju najprej ugotovimo, ali je oddaja zabeležena, in ne ustvarjamo nepotrebnih ponovitev. V P07 sistemsko potrditev ločimo od učne povratne informacije.'
  ],
  pr: 'V preizkusni nalogi pritisnemo samo enkrat, opazujemo stanje 15 sekund in primerjamo prikaz uporabniku z zapisom oddaje na učiteljevi strani. Petnajst sekund je opazovalni interval te vaje, ne splošna meja.',
  past: 'Trikratni pritisk »Oddaj« razložiti kot nepotrpežljivost.',
  rel: ['izhod', 'sistemska-potrditev', 'statusno-sporocilo'],
  vir: 'P02, primer 3 »Oddaj brez odziva«'
},
{
  id: 'detektiv-poti', p: 'p02', s: 'E', t: 'Detektiv digitalne poti',
  d: 'Postopek iskanja ovire: opažanje → pot podatka → dve domnevi → en nadzorovan preizkus → previdna razlaga.',
  r: [
    'Delo začnemo z opisom opažanja: kaj je uporabnik naredil, kaj se je zgodilo in kateri rezultat je manjkal. Nato narišemo pot podatka (karta poti) in označimo postajo, ki jo bomo preverili najprej. Postaja z oviro je začetna usmeritev, ne dokončna oznaka vzroka.',
    'V skupini so tri vloge: opazovalec ločuje dejstva od razlage, kartograf poveže postaje, preizkuševalec preveri, ali načrt spremeni eno stvar. Odgovora ne ocenimo po izbrani postaji, temveč po utemeljitvi.'
  ],
  pr: 'Učenka narekuje odgovor, na zaslonu pa so tudi besede, ki jih ni izgovorila. Pot: govor → mikrofon (vhod) → prepoznavanje govora (obdelava) → po potrebi omrežje → besedilo (izhod).',
  past: 'Preizkus razumeti kot tekmovanje v hitrem ugibanju vzroka.',
  rel: ['preverljiva-domneva', 'nadzorovan-preizkus', 'previdna-razlaga', 'veriga-dostopa'],
  vir: 'P02, modul »Postani detektiv digitalne poti«, str. 24–26; delovni list »Karta poti«'
},
{
  id: 'preverljiva-domneva', p: 'p02', s: 'E', t: 'Preverljiva domneva',
  d: 'Domneva, ki napove konkretno preverjanje določenega dela poti; »ne dela« ni domneva.',
  r: [
    'Oblikujemo dve različni domnevi o različnih delih poti, ki ju lahko povežemo z opažanjem in preizkusom. »Izbran je napačen jezik prepoznavanja« in »mikrofon zajema preveč hrupa« sta domnevi o obdelavi in vhodu.'
  ],
  pr: 'Pri zaslonski tipkovnici, vodeni z gibi glave: »osvetlitev otežuje stabilno sledenje« (vhod) in »nastavitev občutljivosti ali zadrževanja ne podpira namerne izbire« (obdelava).',
  past: 'Vzrok pripisati učenkinemu govoru ali učenčevi spretnosti, preden preverimo sistem.',
  rel: ['detektiv-poti', 'nadzorovan-preizkus'],
  vir: 'P02, modul »Postani detektiv digitalne poti«'
},
{
  id: 'nadzorovan-preizkus', p: 'p02', s: 'E', t: 'Nadzorovan preizkus',
  d: 'Preizkus, pri katerem vnaprej povemo, kaj spremenimo, kaj ohranimo in kaj opazujemo, ter kaj bi pomenila izboljšava ali nespremenjen rezultat.',
  r: [
    'Med preizkusom ohranimo primerljive pogoje in spremenimo eno stvar. Ne menjamo hkrati naprave in povezave, ker potem izida ne moremo pripisati nobeni spremembi.',
    'Cilj preizkusa je podatek, ki zmanjša negotovost.'
  ],
  pr: 'Pri nareku z napačnim jezikom spremenimo samo jezik prepoznavanja v slovenščino; ohranimo isto poved, prostor, mikrofon in položaj; primerjamo prepoznano besedilo z izgovorjenim.',
  past: 'Spremeniti več stvari hkrati in izboljšanje pripisati eni od njih.',
  rel: ['preverljiva-domneva', 'previdna-razlaga', 'omejen-sklep'],
  vir: 'P02, modul »Postani detektiv digitalne poti«; rešitve detektivskih primerov'
},
{
  id: 'previdna-razlaga', p: 'p02', s: 'E', t: 'Previdna razlaga izida',
  d: 'Izid preizkusa domnevo podpre ali oslabi, ne dokaže pa nujno edinega vzroka; v poročilu uporabljamo »podpira«, »oslabi« in »naslednje preverjanje usmerimo v …«.',
  r: [
    'Če se rezultat izboljša, domnevo podpremo, ne izključimo pa hkratnega vpliva drugih dejavnikov. Če se ne izboljša, domneva še ni nujno izključena: sprememba morda ni bila dovolj učinkovita ali deluje več ovir hkrati.',
    'Isto previdnost potrebujemo pri podatkih o uporabi (P07), pri preizkusu podporne tehnologije (P09) in pri trditvah o UI (P10).'
  ],
  pr: 'Po menjavi omrežja se video naloži. Izid podpira vpliv omrežne poti, ne loči pa še med omejevanjem dostopa in obremenitvijo omrežja.',
  past: 'Iz enega izboljšanja sklepati, da je vzrok dokončno najden.',
  rel: ['nadzorovan-preizkus', 'omejen-sklep', 'podatek-o-uporabi'],
  vir: 'P02, modul »Postani detektiv digitalne poti«'
},
{
  id: 'bit-bajt', p: 'p02', s: 'F', t: 'Bit in bajt', globlje: true, poskus: 'biti',
  d: 'Bit ima vrednost 0 ali 1; bajt sestavlja osem bitov. Pomen zaporedja bitov določa dogovor o zapisu.',
  r: [
    'Pri štirimestnem dvojiškem številu imajo mesta od desne uteži 1, 2, 4 in 8. Zapis 1001 kot število pomeni 8 + 1 = 9. Za drug pomen istega zaporedja potrebujemo drug dogovor o zapisu.',
    'Pri zvoku bitna globina pove, koliko ravni lahko ima en vzorec: n bitov omogoča 2ⁿ ravni (P08).'
  ],
  pr: 'Osem bitov 01000001 je kot nepredznačeno število 65, po kodni tabeli ASCII pa črka A.',
  past: 'Misliti, da je pomen zapisan v samih bitih.',
  rel: ['digitalni-zapis', 'kodiranje-znakov', 'vzorcenje-zvoka'],
  vir: 'P02, dodatek A1, str. 27'
},
{
  id: 'kodiranje-znakov', p: 'p02', s: 'F', t: 'Kodiranje znakov in pisava', globlje: true,
  d: 'Kodiranje določa zapis znaka, pisava pa njegov videz.',
  r: [
    'Črko š lahko prikažemo z različnimi pisavami, ne da bi spremenili njen pomen. Pri preverjanju šumnikov besedo poiščemo in kopiramo ter rezultat primerjamo.',
    'Sprememba videza črk ni enaka popravljanju napačnega zapisa.'
  ],
  pr: 'V besedilu se namesto »š« izpiše nenavaden znak. Zamenjava pisave tega ne popravi, če je znak napačno zakodiran.',
  past: 'Napačen zapis šumnikov popravljati z menjavo pisave.',
  rel: ['bit-bajt', 'berljivost-pisave'],
  vir: 'P02, dodatek A2, str. 28'
},
{
  id: 'rastrsko-vektorsko', p: 'p02', s: 'F', t: 'Rastrska in vektorska slika', globlje: true,
  d: 'Rastrska slika je mreža slikovnih točk (npr. fotografija); vektorski zapis opisuje oblike in črte.',
  r: [
    'Preprosta vektorska shema pri povečanju ohrani geometrijsko ostrino; pri povečani rastrski sliki postanejo omejitve mreže bolj opazne.',
    'Format ali ostrina sama še ne zagotovita razumljivosti in dostopnosti ponazoritve; potrebujemo tudi besedilno alternativo in jasne odnose.'
  ],
  pr: 'Shema poti zvoka, shranjena kot SVG, ostane ostra pri 400-odstotni povečavi; fotografija iste sheme postane zrnata.',
  past: 'Oster vektorski prikaz šteti za samodejno dostopen.',
  rel: ['besedilna-alternativa', 'povecava-preoblikovanje'],
  vir: 'P02, dodatek A3, str. 29'
},
{
  id: 'zmogljivost-zakasnitev', p: 'p02', s: 'F', t: 'Zmogljivost prenosa in zakasnitev', globlje: true,
  d: 'Zmogljivost prenosa opisuje, koliko podatkov je mogoče prenesti v času; zakasnitev opisuje časovno zamudo na poti.',
  r: [
    'Uporabnikovo čakanje do odziva lahko vključuje tudi obdelavo v aplikaciji ali na strežniku. Iz občutka »počasi je« zato ne določimo, katera postaja je vzrok.',
    'Pri videu je pomembna količina podatkov; pri kratki oddaji odgovora lahko prevlada zakasnitev, obdelava ali odsotnost potrditve.'
  ],
  pr: 'Video se nalaga počasi (količina podatkov), oddaja kratkega odgovora pa traja zaradi obdelave na strežniku.',
  past: 'Vsako čakanje pripisati omrežju.',
  rel: ['wifi-internet-splet', 'potrditev-oddaje', 'stiskanje-locljivost'],
  vir: 'P02, dodatek A4, str. 30'
}
);
