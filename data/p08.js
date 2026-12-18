/* P08 · Dostopen zvok, video in animacija */
window.ATLAS.pojmi.push(
{
  id: 'preizkus-brez-kanala', p: 'p08', s: 'A', t: 'Preizkus brez kanala',
  d: 'Analitično orodje: posnetek pregledamo brez zvoka in nato zvočno pot brez slike ter zabeležimo, kateri podatek manjka.',
  r: [
    'Dostopnost videa začnemo načrtovati pri pomenu informacije. Vprašamo se: kaj mora učenec izvedeti ali narediti, kateri podatek to omogoča in kako ga bo dobil?',
    'Preizkus odkrije enostransko sporočanje, ne nadomesti pa izkušnje učenca in uporabniškega preizkusa. Izklop zvoka na primer ne pove, ali lahko Luka s svojim stikalom pravočasno zaustavi predvajanje.'
  ],
  pr: 'V uvodnem poskusu zvonec spremlja podnapis »[zvonec]«, navodilo za naslednji korak pa je samo zapisano na zaslonu. Brez zvoka gledalec dobi podatek o zvoncu; brez slike zvonec sliši, navodila pa ne dobi.',
  past: 'Težavo pripisati slabi kakovosti snemanja, čeprav pomemben podatek ni bil načrtovan za drugo pot.',
  rel: ['dve-poti', 'modalnost', 'zgodboris'],
  vir: 'P08, poglavje 1'
},
{
  id: 'dve-poti', p: 'p08', s: 'A', t: 'Ista informacija po več poteh',
  d: 'Delovna usmeritev, da naj ima vsaka pomembna informacija vsaj dve dostopni poti; ukrep izberemo po konkretni oviri in ohranimo isti učni cilj.',
  r: [
    'Usmeritev pomaga iskati manjkajoče alternative. Pri presoji se osredotočimo na pomemben pomen in potrebe uporabnika, ne na mehansko podvajanje vsake podrobnosti. Dve poti nista sami po sebi zagotovilo, da gradivo doseže vse učence.',
    'Oznaka skupine OPP ne določi vseh potreb. Tudi podnapisi niso za vsakega gluhega učenca zadostna jezikovna podpora: preverimo razumevanje zapisane slovenščine in morebitno potrebo po znakovnem jeziku.'
  ],
  pr: 'Maja potrebuje zapis govora in pomembnih zvokov. Tim opis bistvene vidne informacije. Luka dosegljiv premor in ponovitev. Ana berljive podnapise in kontrole pri povečavi.',
  past: 'Število oblik šteti za merilo kakovosti.',
  rel: ['preizkus-brez-kanala', 'udl', 'podnapisi', 'zvocni-opis'],
  vir: 'P08, poglavji 1 in 10'
},
{
  id: 'zajem-govora', p: 'p08', s: 'B', t: 'Zajem govora',
  d: 'Govor snemamo v mirnem prostoru s čim manj odmeva, mikrofon približamo govorcu in pred celotnim snemanjem posnamemo kratek preizkus.',
  r: [
    'Digitalni posnetek nastane v več korakih (zajem, urejanje, kodiranje, shranjevanje, dekodiranje, predvajanje) in pri vsakem lahko izgubimo podatek. Glasba pod govorom oteži razločevanje besed; samo zvišanje glasnosti ne izboljša razmerja med govorom in že posnetim šumom.',
    'Orodja za čiščenje lahko zmanjšajo nekatere motnje, iz izgubljenih delov pa ne obnovimo prvotne informacije. Merilo 1.4.7 (AAA) za vnaprej posneto vsebino samo z zvokom zahteva, da ozadja ni, ga je mogoče izklopiti ali je vsaj 20 dB tišje od govora; to ni splošna zahteva AA za vsak video.'
  ],
  pr: 'Razumljiv govor olajša tudi pregled samodejnih podnapisov, ni pa zagotovilo, da bo samodejni zapis pravilen.',
  past: 'Računati, da bo obdelava vedno popravila slab zajem.',
  rel: ['vzorcenje-zvoka', 'samodejni-podnapisi', 'vhod'],
  vir: 'P08, poglavje 2'
},
{
  id: 'vzorcenje-zvoka', p: 'p08', s: 'B', t: 'Vzorčna frekvenca in bitna globina', poskus: 'zvok',
  d: 'Vzorčna frekvenca pove, kolikokrat na sekundo izmerimo signal (Hz); bitna globina, koliko ravni ima posamezen vzorec (n bitov omogoča 2ⁿ ravni).',
  r: [
    'Osem bitov omogoča 256 ravni, šestnajst bitov 65.536. Za idealno obnovitev ustrezno frekvenčno omejenega signala mora vzorčna frekvenca presegati dvakratnik najvišje ohranjene frekvence.',
    'Zvok CD uporablja 44,1 kHz in 16 bitov: stereo brez stiskanja zahteva 44.100 × 16 × 2 = 1.411.200 bitov na sekundo. Višja nastavitev ne odstrani odmeva in ne popravi nerazumljivega govora.'
  ],
  pr: 'Pri slikovnih podatkih: 1920 × 1080 slikovnih točk × 24 bitov × 25 sličic na sekundo je približno 1,24 Gbit/s surovih podatkov. Zato uporabljamo kodeke.',
  past: 'Višjo vzorčno frekvenco šteti za rešitev slabega zajema.',
  rel: ['bit-bajt', 'zajem-govora', 'vsebnik-kodek'],
  vir: 'P08, poglavji 2 in 7'
},
{
  id: 'videomodeliranje', p: 'p08', s: 'C', t: 'Videomodeliranje',
  d: 'Učenec opazuje posnetek modela, ki izvede ciljno spretnost, nato jo izvede sam; model je lahko vrstnik, odrasli ali učenec sam (samomodeliranje).',
  r: [
    'Pogled kamere lahko približamo učenčevemu vidiku. Pregledi uvrščajo videomodeliranje med z dokazi podprte prakse za otroke, mladostnike in mlade odrasle z avtizmom; to ne pomeni zagotovljenega učinka za vsakega učenca ali vse OPP.',
    'Učinek preverimo pri konkretnem cilju in učencu.'
  ],
  pr: 'Posnetek pokaže, kako vrstnik iz pogleda prvoosebne kamere preveri glasnost na tablici; nato učenec isti postopek izvede na svoji tablici.',
  past: 'Z dokazi podprto prakso razumeti kot zagotovilo uspeha pri vsakem učencu.',
  rel: ['video-poziv', 'animacija-staticna'],
  vir: 'P08, poglavje 3; AFIRM, NCAEP'
},
{
  id: 'video-poziv', p: 'p08', s: 'C', t: 'Video poziv',
  d: 'Posnetek prikaže en korak, sledi premor za učenčevo izvedbo, nato nadaljevanje, prilagojeno uporabniku.',
  r: [
    'Premor omogoči razmislek ali izvedbo; sam klik Naprej ni dokaz učenja. Kontrole morajo biti dosegljive z učenčevim načinom upravljanja.'
  ],
  pr: 'Pri Luki so koraki glasnost, utišanje in zvočni izhod; po vsakem ima možnost izvesti korak ter izbrati »Naprej« ali »Ponovi«.',
  past: 'Video, ki teče brez premora, šteti za video poziv.',
  rel: ['videomodeliranje', 'segmentiranje', 'predvajalnik'],
  vir: 'P08, poglavje 3'
},
{
  id: 'animacija-staticna', p: 'p08', s: 'C', t: 'Animacija ali zaporedje slik',
  d: 'Video ali animacija pomaga pokazati spremembo, vendar informacija med predvajanjem mineva; zaporedje slik pomaga, ko mora učenec primerjati korake in se vračati.',
  r: [
    'Höffler in Leutner (2007) sta v metaanalizi 26 študij s 76 primerjavami ugotovila povprečno prednost animacij d = 0,37, v podskupini postopkovno-motoričnega znanja d = 1,06. To so povprečja, ne odstotki izboljšanja ali zagotovilo za posameznika, in ne dokazujejo enake prednosti pri vseh OPP.',
    'Odločitev ni »video je vedno boljši«, temveč »kateri prikaz najbolje podpira ta cilj in način uporabe«, skupaj z možnostjo nadzora tempa.'
  ],
  pr: 'Za vezanje vezalk je kratek posnetek giba uporaben; za primerjavo petih korakov sestavljanja modela je pregledno zaporedje slik lahko boljše.',
  past: '»Animacija je vedno boljša od statične slike.«',
  rel: ['videomodeliranje', 'gibanje-utripanje', 'segmentiranje'],
  vir: 'P08, poglavje 3; Höffler in Leutner (2007)'
},
{
  id: 'podnapisi', p: 'p08', s: 'D', t: 'Podnapisi za dostopnost', aka: ['Captions', '1.2.2'],
  d: 'Časovno usklajen zapis govora in pomembnih negovornih zvokov, po potrebi z identifikacijo govorca (WCAG 1.2.2, A za posneti sinhronizirani medij).',
  r: [
    'Vsakega nepomembnega zvoka iz ozadja ni treba opisovati, pomembne pa da: pri video navodilu je pisk lahko dokaz odziva naprave. Prevod samo dialoga običajno izpusti del teh podatkov; presojamo vsebino, ne oznake »subtitles«.',
    'Kratke smiselne vrstice in dovolj časa za branje olajšajo spremljanje. Priporočilo do dveh vrstic je oblikovno izhodišče, ne zahteva WCAG. Izklopljivi podnapisi omogočajo izbiro; ne odstranjujemo jih zaradi poenostavljene razlage načela redundance.'
  ],
  pr: '»Učiteljica: Poglej zvočnik spodaj desno. Ne pritisni še.« Nato ob dejanskem zvoku »[pisk]«, nato »Zdaj pritisni gumb za glasnost.«',
  past: 'Prevod dialoga enačiti s podnapisi za dostopnost.',
  rel: ['samodejni-podnapisi', 'prepis', 'webvtt', 'redundanca'],
  vir: 'P08, poglavje 5',
  lit: [{ t: 'W3C WAI: Captions/Subtitles', u: 'https://www.w3.org/WAI/media/av/captions/' }]
},
{
  id: 'samodejni-podnapisi', p: 'p08', s: 'D', t: 'Samodejni podnapisi',
  d: 'Samodejni prepis govora je osnutek za pregled: preverimo vsebinsko točnost, nikalnice, pomembne zvoke, govorce in časovno uskladitev.',
  r: [
    'Skupni odstotek točnosti ne pove, ali je vsebina primerna za uporabo: že ena izpuščena nikalnica obrne navodilo. Pri učenju novih izrazov lahko napaka v ključnem izrazu spremeni pomen ali oteži prepoznavanje.',
    'Brez posnetka ne podajamo izmišljenih časovnih oznak; čase uskladimo z dejanskim posnetkom.'
  ],
  pr: 'Ponazorjeni zapis z navedeno 95-odstotno točnostjo izpusti »Ne« iz povedi »Ne pritisni še« in ne vsebuje piska.',
  past: 'Visok odstotek prepoznanih besed šteti za dokaz pravilnega navodila.',
  rel: ['podnapisi', 'wer', 'stt'],
  vir: 'P08, poglavje 5'
},
{
  id: 'prepis', p: 'p08', s: 'D', t: 'Prepis', aka: ['Transkript'],
  d: 'Celotno besedilo govora in pomembnih zvokov, berljivo neodvisno od časovnice posnetka.',
  r: [
    'Prepis omogoči branje v lastnem tempu in pregledovanje. Sam ne nadomesti zahtevanih sinhroniziranih podnapisov. Če je pomemben pritisk na neimenovani gumb, prepis dialoga ne zadošča: potrebujemo opis vidnega dejanja.'
  ],
  pr: 'Prepis podkasta o kroženju vode učenec prebere pred poslušanjem in si označi nove izraze.',
  past: 'Prepis ponuditi namesto podnapisov pri videu.',
  rel: ['opisni-prepis', 'podnapisi'],
  vir: 'P08, poglavje 4'
},
{
  id: 'zvocni-opis', p: 'p08', s: 'D', t: 'Zvočni opis', aka: ['Avdiodeskripcija', 'Vgrajeni opis', '1.2.3', '1.2.5'],
  d: 'Govorno podana pomembna vidna informacija, ki je osnovni zvok še ne sporoča; lahko je vgrajena v glavni govor.',
  r: [
    'Opis lahko vključuje dejanja, pomembne predmete, položaje, spremembe, izraze in besedilo na zaslonu; izbor je odvisen od cilja. Dober opis ne določa število podrobnosti, temveč uporabnost za razumevanje. Opis ne sme prekriti pomembnega govora; če ni dovolj premorov, prilagodimo izvedbo.',
    'Pri učnih videih pogosto načrtujemo **vgrajeni opis** že v scenariju: govorec poimenuje, kar pokaže, in uskladi besedo z dejanjem. Če je informacija že izgovorjena, je ne podvajamo. Za posneti video z zvokom WCAG zahteva na ravni A zvočni opis ali medijsko alternativo (1.2.3), na ravni AA zvočni opis (1.2.5).'
  ],
  pr: 'Iz »Pritisni tukaj« naredimo »Pritisni gumb za glasnost na desnem robu tablice«. Tim dobi predmet in položaj brez pogleda na prst.',
  past: '»Video, v katerem oseba govori, ne potrebuje opisa« velja le, če ni pomembnih vidnih informacij.',
  rel: ['opisni-prepis', 'besedilna-alternativa', 'casovna-bliznja'],
  vir: 'P08, poglavji 4 in 6',
  lit: [{ t: 'W3C WAI: Description of Visual Information', u: 'https://www.w3.org/WAI/media/av/description/' }]
},
{
  id: 'opisni-prepis', p: 'p08', s: 'D', t: 'Opisni prepis',
  d: 'Besedilo, ki združi govor, pomembne zvoke in pomembno vidno dogajanje v samostojno, strukturirano celoto.',
  r: [
    'Opisni prepis ni kopija podnapisov: vključi tudi, kateri gumb se pritisne, kaj se spremeni in kateri napis se pojavi. Uporabnik ga bere v svojem tempu ali s podporno tehnologijo, na primer brajevo vrstico.',
    'Pri običajnem posnetem videu z zvokom lahko izpolni pot medijske alternative pri 1.2.3, ne nadomesti pa zvočnega opisa na ravni AA (1.2.5). Ozko izjemo za medij, ki je jasno označena alternativa že podanemu besedilu, preverimo posebej.'
  ],
  pr: 'Navodilo za drugi korak je samo na sliki: vključimo ga v glavni govor in v opisni prepis, nato preverimo, ali je postopek razumljiv brez pogleda na zaslon.',
  past: 'Opisni prepis šteti za izpolnitev zahteve AA po zvočnem opisu.',
  rel: ['prepis', 'zvocni-opis', 'podnapisi'],
  vir: 'P08, poglavje 4'
},
{
  id: 'webvtt', p: 'p08', s: 'D', t: 'WebVTT', aka: ['.vtt'],
  d: 'Besedilni format za časovno označene podnapise, opise, poglavja in druge sledi.',
  r: [
    'Datoteka .vtt se na spletu naloži kot ločena sled; vrsta »captions« označuje podnapise z zvočnimi informacijami. Obstoj datoteke še ne zagotovi, da jo objavljeni predvajalnik naloži in pravilno prikaže.',
    'Prekrivanja so tehnično lahko dovoljena; dobra časovna ureditev ni samodejno dokaz berljivosti.'
  ],
  pr: 'Referenčni zapis vaje: prvi napis 0,5–2,5 s; »[pisk]« 3,1–3,9 s; »Ne pritisni še.« 4,4–7,0 s.',
  past: 'Naložiti .vtt v urejevalnik in ne preveriti objavljenega videa.',
  rel: ['podnapisi', 'vzgani-podnapisi', 'predvajalnik'],
  vir: 'P08, poglavje 5'
},
{
  id: 'vsebnik-kodek', p: 'p08', s: 'E', t: 'Vsebnik in kodek', aka: ['MP4', 'H.264'],
  d: 'Vsebnik (npr. MP4) organizira medijske sledi in časovne podatke; kodek določa, kako sta zvok ali slika kodirana in dekodirana.',
  r: [
    'H.264 je primer video kodeka, AAC zvočnega. Končnica ne pove vsega: predvajalnik in naprava morata podpirati dejansko uporabljeno kombinacijo. Stiskanje je lahko izgubno ali brezizgubno.'
  ],
  pr: 'Datoteka .mp4 se na enem računalniku predvaja, na drugem ne, ker ta ne podpira uporabljenega kodeka.',
  past: 'Iz končnice sklepati na vse kodeke v datoteki.',
  rel: ['datoteka-format', 'stiskanje-locljivost', 'aac-aak'],
  vir: 'P08, poglavje 7'
},
{
  id: 'vzgani-podnapisi', p: 'p08', s: 'E', t: 'Vžgani in izklopljivi podnapisi',
  d: 'Vžgani podnapisi so del slike videa; izklopljiva besedilna sled je ločena in jo predvajalnik lahko prikaže, prilagodi ali izklopi.',
  r: [
    'Vžgani napisi se povečajo skupaj s sliko, ne moremo pa jih ločeno izklopiti ali prilagajati, bralnik zaslona pa jih praviloma ne dobi kot besedilo. Podpora izklopljivi sledi je odvisna od predvajalnika, zato preverimo konkretno izvedbo.'
  ],
  pr: 'Ana pri povečavi potrebuje večje podnapise; vžganih ne more povečati neodvisno od slike.',
  past: 'Vžgano besedilo šteti za neodvisno besedilno sled.',
  rel: ['webvtt', 'podnapisi', 'predvajalnik'],
  vir: 'P08, poglavje 7'
},
{
  id: 'stiskanje-locljivost', p: 'p08', s: 'E', t: 'Stiskanje, ločljivost in izrez kadra',
  d: 'Stiskanje zmanjša količino podatkov (izgubno ne ohrani vseh podrobnosti); ločljivost opisuje prostorsko podrobnost, sličice na sekundo časovno gostoto, izrez kadra pa prostor pomembnega predmeta.',
  r: [
    'Pomembno vprašanje ni le prihranek megabajtov, temveč ali je še mogoče razbrati, kar zahteva naloga: droben napis, položaj prsta ali kratek gib. Izvoz primerjamo z izvirnikom na ciljnem zaslonu.',
    'Večja ločljivost ne odpravi slabo izbranega kadra. Pri hitrem gibu pomagajo ustrezen zajem, upočasnitev in premor; pri počasnem prenosu iščemo manjšo datoteko ob ohranjenem pomenu.'
  ],
  pr: 'Po izvozu z močnim stiskanjem se napis »Mute« na zaslonu tablice ne da več prebrati.',
  past: 'Kakovost videa presojati le po ločljivosti.',
  rel: ['vsebnik-kodek', 'zmogljivost-zakasnitev'],
  vir: 'P08, poglavje 7'
},
{
  id: 'aac-aak', p: 'p08', s: 'E', t: 'AAC ali AAK?',
  d: 'V medijski datoteki AAC pomeni Advanced Audio Coding (zvočni kodek); v komunikacijski stroki je AAC angleška kratica za Augmentative and Alternative Communication, slovensko AAK, NDK ali PINK.',
  r: [
    'V strokovnem zapisu kratico ob prvi rabi razložimo, da ne zamenjamo tehnologije zapisa zvoka s podporo sporazumevanju.'
  ],
  pr: '»Video je kodiran s H.264 in AAC« govori o zapisu, ne o komunikacijski podpori.',
  past: 'Kratico uporabiti brez razlage v besedilu za starše ali sodelavce.',
  rel: ['vsebnik-kodek', 'aak'],
  vir: 'P08, poglavje 7 in Pojmi'
},
{
  id: 'predvajalnik', p: 'p08', s: 'E', t: 'Predvajalnik kot del dostopnosti',
  d: 'Alternativa mora biti dosegljiva tam, kjer učenec posnetek uporablja; predvajalnik zato obravnavamo kot del gradiva.',
  r: [
    'Podnapisi, ki so ostali v urejevalniku, v objavljenem videu ne pomagajo. Pri pregledovanju s stikalom lahko pot do gumba traja: premor postavimo na hitro dosegljivo mesto ali izberemo izvedbo z bližnjico oziroma samodejnim premorom po koraku. »Premor je prva kontrola« je praktičen predlog za Lukov primer, ne besedilo merila.',
    'Pri Ani povečamo prikaz in preverimo, ali se gumb izgubi zunaj dosegljivega dela, ali se podnapisi odrežejo in ali še lahko nadaljuje.'
  ],
  pr: 'S tipkovnico preizkusimo predvajanje, premor, ponovitev in naslednji segment; vklop podnapisov ne sme premakniti časa.',
  past: 'Preizkusiti video v urejevalniku namesto v objavljenem predvajalniku.',
  rel: ['segmentiranje', 'video-poziv', 'preizkus-mesto-uporabe', 'gibanje-utripanje'],
  vir: 'P08, poglavje 8'
},
{
  id: 'gibanje-utripanje', p: 'p08', s: 'E', t: 'Gibanje, utripanje in samodejni zvok',
  aka: ['2.3.1', '1.4.2', '2.2.2', '2.3.3'],
  d: 'Gibanje naj služi razlagi; WCAG omejuje bliske (2.3.1), zahteva nadzor samodejnega zvoka (1.4.2) ter možnost ustavitve gibanja, utripanja in drsenja (2.2.2).',
  r: [
    'Po 2.3.1 (A) je dovoljeno največ tri bliske v katerem koli enosekundnem obdobju ali utripanje pod splošnim in rdečim pragom; »največ trije« ni celoten opis merila. Po 1.4.2 (A) samodejni zvok, daljši od treh sekund, potrebuje premor oziroma ustavitev ali neodvisen nadzor glasnosti.',
    'Po 2.2.2 (A) gibanje, utripanje in drsenje, ki se začne samodejno, traja več kot pet sekund in je prikazano ob drugi vsebini, potrebuje možnost premora, ustavitve ali skritja (z izjemo bistvenega gibanja); pri samodejnem posodabljanju petsekundni prag ne velja. Merilo 2.3.3 (AAA) omogoča izklop nebistvene animacije, sprožene z interakcijo.'
  ],
  pr: 'Namesto treh utripajočih puščic uporabimo miren okvir ob gumbu in hkrati povemo: »Prečrtan zvočnik, desno od glasnosti.«',
  past: 'Iz številčnega praga sklepati o varnosti poljubne animacije.',
  rel: ['poudarjanje', 'predvajalnik', 'animacija-staticna'],
  vir: 'P08, poglavje 8'
},
{
  id: 'preizkus-mesto-uporabe', p: 'p08', s: 'F', t: 'Preizkus na mestu uporabe',
  d: 'Objavljeno različico preverimo v dejanskem okolju, na učenčevi napravi, ločeno za dostop (doseže informacijo in kontrole) in za učenje (razume in uporabi).',
  r: [
    'Zapišemo napravo, predvajalnik, različico, datum, način dostopa, preverjeno dejanje, opažanje, pomoč in kaj ostaja nepreverjeno. Uspešen vklop podnapisov ni dokaz razumevanja navodila; pravilen korak po pomoči ni samodejno dokaz samostojne izvedbe.',
    'Opazovanje usmeri popravek: če se podnapisi ne prikažejo, pregledamo objavo in sled; če se prikažejo, a navodilo ostane nerazumljivo, je naslednja naloga vsebinska ali jezikovna prilagoditev.'
  ],
  pr: '»Na šolskem računalniku bomo odprli objavljeni video v spletni učilnici in preverili, ali uporabnik s tipkovnico vklopi podnapise, ustavi posnetek in ponovno predvaja drugi del. Tablica bo pregledana posebej.« To je načrt, dokler preizkus ni izveden.',
  past: 'Ilustracije uspešnih preizkusov iz predavanja prepisati v dnevnik kot dejanske rezultate.',
  rel: ['predvajalnik', 'dokaz-popravka', 'dokaz-ucenja'],
  vir: 'P08, poglavje 9'
},
{
  id: 'zgodboris', p: 'p08', s: 'F', t: 'Zgodboris z alternativami',
  d: 'Načrt videa po kadrih, ki za vsak korak zapiše, kaj učenec vidi in sliši, kaj je v podnapisu, katero vidno informacijo je treba opisati, premor in učenčevo dejanje.',
  r: [
    'Na papirju opazimo, ali navodilo obstaja samo v enem kanalu ali ali govor in slika opisujeta različna koraka. Če stolpec »Zvočni opis« ostane prazen, ker je podatek že v govoru, dopišemo »že vključeno v govor«.',
    'Dva pregleda pomena in en pregled izvedbe: samo govor in opis (ali je vse jasno brez slike?), slika in podnapisi (ali je vse jasno brez zvoka?), nato preizkus premora, alternativ in nadaljevanja v končnem predvajalniku.'
  ],
  pr: 'Kader 1 – glasnost. Slika: gumb na desnem robu tablice. Govor: »Pritisni gumb za glasnost na desnem robu.« Podnapis: isto in »[pisk]« ob dejanskem zvoku. Opis: že v govoru. Premor: učenec izvede korak, nato »Naprej« ali »Ponovi«.',
  past: 'Opis zvoka avtomatično dodati v vsak kader ali izmisliti pisk, ki ga v posnetku ni.',
  rel: ['snemalna-knjiga', 'preizkus-brez-kanala', 'dve-poti'],
  vir: 'P08, poglavje 10'
}
);
