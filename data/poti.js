/* Učne poti, izmišljeni učni primeri in besedilo strani O atlasu. */
window.ATLAS.poti.push(
  {
    id: 'od-pritiska-do-dokaza', naslov: 'Od pritiska do dokaza',
    opis: 'Sledimo Luki od pritiska stikala do preverjenega sklepa o podpori: kje nastane ovira, kako jo poiščemo in kaj iz preizkusa smemo skleniti.',
    vprasanje: 'Kako ločim napako sistema od učenčevega znanja in kdaj imam dovolj dokazov za naslednjo odločitev?',
    koraki: ['vhod', 'namera-dogodek-odziv', 'nastavitve-stikala', 'veriga-dostopa', 'detektiv-poti', 'nadzorovan-preizkus', 'linearno-pregledovanje', 'vrsticno-stolpcno', 'delez-samostojnih', 'omejen-sklep']
  },
  {
    id: 'cilj-dostop-dokaz', naslov: 'Cilj, dostop in dokaz',
    opis: 'Rdeča nit predmeta: kaj tehnologija naredi, ali jo učenec lahko uporablja in kaj z njo pokaže o svojem znanju.',
    vprasanje: 'Kaj bo učenec naredil sam in po čem bom prepoznal, da razume?',
    koraki: ['tri-ravni', 'funkcija-dostop-dosezek', 'miselno-delo', 'dostop-vsebinska-pomoc', 'umikanje-pomoci', 'kdo-odloca', 'ucni-cilj', 'dokaz-ucenja', 'miselna-skladnost', 'prenos']
  },
  {
    id: 'dostopno-e-gradivo', naslov: 'Dostopno e-gradivo: od ovire do dokaza',
    opis: 'Prenova Lukove e-naloge, v kateri je dobil 0 od 3 točk: načrtovanje za razlike, merila WCAG, popravki in dokaz uporabnosti.',
    vprasanje: 'Ali popravek ohrani učni cilj in kako bom dokazal, da deluje?',
    koraki: ['kaj-meri-rezultat', 'ovira-odnos', 'udl', 'wcag', 'pomenska-struktura', 'besedilna-alternativa', 'kontrast-besedila', 'barva-ni-edina', 'tipkovnica', 'vlecenje', 'casovna-omejitev', 'preverjevalnik', 'dokaz-popravka', 'dnevnik-pregleda']
  },
  {
    id: 'smem-uporabiti', naslov: 'Smem uporabiti to sliko?',
    opis: 'Lukov slikovni seznam A–F: od opisa dejanja prek pravne podlage do licence, navedbe in evidence virov.',
    vprasanje: 'Katero dejanje nameravam, za katero občinstvo in katera podlaga ga pokriva?',
    koraki: ['najprej-dejanje', 'avtorsko-delo', 'avtor-imetnik-primerek', 'stiri-poti', 'neposredno-poucevanje', 'elektronsko-poucevanje', 'dostopni-format', 'licence-cc', 'zbirka-predelava', 'tasl', 'evidenca-virov']
  },
  {
    id: 'video-ki-uci', naslov: 'Video, ki uči in je dostopen',
    opis: 'Lukovo videonavodilo s šestimi ovirami prenovimo z Mayerjevimi načeli, nato ga opremimo z alternativami in preizkusimo v predvajalniku.',
    vprasanje: 'Ali je navodilo razumljivo brez zvoka, brez slike in v učenčevem tempu?',
    koraki: ['vecpredstavnostno-ucenje', 'ctml', 'koherenca', 'prostorska-bliznja', 'casovna-bliznja', 'segmentiranje', 'predhodno-ucenje', 'redundanca', 'podnapisi', 'zvocni-opis', 'opisni-prepis', 'predvajalnik', 'preizkus-mesto-uporabe', 'zgodboris']
  },
  {
    id: 'povratna-informacija', naslov: 'Povratna informacija, ki usmeri',
    opis: 'Od pravil odzivne naloge prek podatkov o uporabi do odziva z razlogom, namiga in novega primera.',
    vprasanje: 'Kaj vem po učenčevem pravilnem odgovoru in kaj mu pomaga narediti naslednji korak?',
    koraki: ['dogodek-stanje-pravilo', 'veljaven-poskus', 'icap', 'podatek-o-uporabi', 'hattie-timperley', 'kr-kcr-ef', 'pravilnost-razlog-korak', 'dostopna-povratna', 'stopnjevanje-namigov', 'ponovni-poskus']
  },
  {
    id: 'pretvorbe', naslov: 'Pretvorbe: besedilo, govor in slika',
    opis: 'TTS, bralnik zaslona, narek in OCR: kaj vsaka pretvorba naredi, kje se zmoti in kako preverimo, da je pomen ohranjen.',
    vprasanje: 'Ali je rezultat pretvorbe vsebinsko zvest in ali ga učenec lahko uporabi?',
    koraki: ['besedilo-slika-besedila', 'tts', 'bralnik-zaslona', 'stt', 'ocr', 'wer', 'samodejni-podnapisi']
  },
  {
    id: 'ui-pri-pouku', naslov: 'UI odgovorno pri pouku',
    opis: 'Kako sistem UI deluje, kje se zmoti, kako sestavim poziv brez osebnih podatkov in kako ločim uspeh ob pomoči od samostojnega znanja.',
    vprasanje: 'Kaj moram preveriti, preden osnutek UI uporabim z učencem?',
    koraki: ['sistem-ui', 'strojno-ucenje', 'pretirano-prilagajanje', 'llm', 'verjetnost-naslednjega', 'izmisljanje', 'pristranskost', 'detektorji-ui', 'pet-sestavin-poziva', 'osebni-podatki-poziv', 'preverjanje-osnutka', 'uspeh-ob-pomoci', 'dostopna-aplikacija']
  }
);

window.ATLAS.primeri.push(
  { skupina: 'Rdeča nit predavanj', ime: 'Luka', kje: 'P02–P09 (predavanja in razširjeni vodiči)',
    opis: 'Uporablja tablico s stikalom in pregledovanjem; simbole pozna, ne bere. Uči se sam preveriti, zakaj na tablici ni zvoka (glasnost, utišanje, zvočnik). Ob njem spoznamo pot dogodka (P02), kompetenco in umikanje pomoči (P03), slikovni seznam A–F (P04), video s šestimi ovirami (P05), e-nalogo z 0 od 3 točk (P06), odziv po treh izbirah (P07), premor v videu (P08) in primerjavo načinov A in B (P09).',
    pojmi: ['namera-dogodek-odziv', 'umikanje-pomoci', 'evidenca-virov', 'snemalna-knjiga', 'kaj-meri-rezultat', 'interaktivnost', 'predvajalnik', 'delez-samostojnih'] },
  { skupina: 'Razred s štirimi potmi dostopa (P06, P08)', ime: 'Ana', kje: 'P06, P08',
    opis: 'Uporablja povečavo besedila in prikaza na 400 %. Preverimo, ali po povečavi še vidi celotno navodilo, doseže gumb in ali se podnapisi ne odrežejo.',
    pojmi: ['povecava-preoblikovanje', 'razmiki-besedila', 'predvajalnik', 'vzgani-podnapisi'] },
  { skupina: 'Razred s štirimi potmi dostopa (P06, P08)', ime: 'Tim', kje: 'P06, P08',
    opis: 'Uporablja bralnik zaslona in brajevo vrstico. Potrebuje pomen slike, naslove, imena kontrolnikov in v videu opis bistvene vidne informacije.',
    pojmi: ['pomenska-struktura', 'besedilna-alternativa', 'ime-vloga-stanje', 'zvocni-opis'] },
  { skupina: 'Razred s štirimi potmi dostopa (P06, P08)', ime: 'Nejc', kje: 'P06',
    opis: 'Bere počasneje in ne razlikuje rdeče in zelene. Preverimo, ali razume rezultat brez razlikovanja barv in ali ima dovolj časa.',
    pojmi: ['barva-ni-edina', 'casovna-omejitev', 'kontrast-besedila'] },
  { skupina: 'Razred s štirimi potmi dostopa (P06, P08)', ime: 'Maja', kje: 'P08',
    opis: 'Potrebuje zapis govora in pomembnih zvokov. Podnapis [pisk] ji pove, da se je zaslišal zvok; preverimo tudi razumevanje zapisane slovenščine.',
    pojmi: ['podnapisi', 'samodejni-podnapisi', 'dve-poti'] },
  { skupina: 'P09: dostopna vaja', ime: 'Tina', kje: 'P09, izpitni zgled na strani 35',
    opis: 'Opažanje pri naravoslovnem poskusu ustno dobro pojasni, pri daljšem tipkanju se utrudi. Preizkusimo narek in njen lasten popravek zapisa, v tišini in med pogovorom.',
    pojmi: ['stt', 'wer', 'uporabnost-opuscanje', 'sett'] },
  { skupina: 'P09: dostopna vaja', ime: 'Ema', kje: 'P09',
    opis: 'S TTS posluša označeni odstavek, sama pa ne najde razdelka »Potek« in gumba »Pošlji«. Ločimo branje vsebine od krmarjenja in upravljanja.',
    pojmi: ['tts', 'bralnik-zaslona', 'ime-vloga-stanje'] },
  { skupina: 'P09: aplikacija »Podporna tehnologija v praksi«', ime: 'Nika', kje: '4. razred, sporazumevanje',
    opis: 'Z gestami in pogledom pokaže zanimanje, njen govor sogovornikom ni vedno razumljiv. Odrasli ji postavljajo vprašanja da/ne; želi povedati svojo zamisel in tudi, kadar se ne strinja.',
    pojmi: ['aak', 'komunikacijski-partner', 'ujemanje-lastnosti'] },
  { skupina: 'P09: aplikacija »Podporna tehnologija v praksi«', ime: 'Luka (zapis razlage)', kje: '6. razred, izražanje in zapis',
    opis: 'Drug izmišljen primer z istim imenom: kroženje vode ustno dobro pojasni, pri daljšem rokopisu se utrudi. Želi, da je razlaga njegova. Razred je hrupen, domača povezava nezanesljiva.',
    pojmi: ['stt', 'lokalno-oblak', 'kdo-odloca'] },
  { skupina: 'P09: aplikacija »Podporna tehnologija v praksi«', ime: 'Eva', kje: '5. razred, dostop do besedila',
    opis: 'Dolgo besedilo o prehranjevalnih spletih prebere počasi, pri predmetni nalogi pa mora primerjati odnose med organizmi. Dostop do vsebine ne dokazuje razvoja vseh bralnih spretnosti.',
    pojmi: ['tts', 'udl', 'besedilo-slika-besedila'] },
  { skupina: 'P09: aplikacija »Podporna tehnologija v praksi«', ime: 'Vid', kje: '7. razred, poslušanje in pogovor',
    opis: 'Uporablja dogovorjeno slušno podporo. Pri učiteljevi razlagi mu ustreza prenos zvoka, v skupinski razpravi pa izgubi, kdo je kaj predlagal.',
    pojmi: ['podnapisi', 'samodejni-podnapisi', 'veriga-dostopa'] },
  { skupina: 'P09: aplikacija »Podporna tehnologija v praksi«', ime: 'Sara', kje: '8. razred, digitalna dostopnost',
    opis: 'Uporablja bralnik zaslona in tipkovnico. Nov učni list je fotografija strani s tabelo in grafom v PDF: ne potrebuje druge snovi, temveč datoteko, po kateri se lahko premika.',
    pojmi: ['dostopni-dokumenti', 'ocr', 'pretvorba-preimenovanje', 'bralnik-zaslona'] },
  { skupina: 'P09: aplikacija »Podporna tehnologija v praksi«', ime: 'Nejc (koraki naloge)', kje: '3. razred, organizacija dejavnosti',
    opis: 'Drug izmišljen primer z istim imenom: pri nalogi s petimi koraki se po prekinitvi izgubi; več opomnikov na tablici ga zmoti. Preprost pripomoček je lahko utemeljena izbira.',
    pojmi: ['koherenca', 'podporna-tehnologija'] },
  { skupina: 'P09: aplikacija »Podporna tehnologija v praksi«', ime: 'Tia', kje: '5. razred, telesni dostop',
    opis: 'Pri poskusu z vezjem želi sama sprožiti varen demonstracijski element. Zanesljivo izvede dogovorjen gib, majhen gumb pa pogosto zgreši; višina mize ji ne ustreza.',
    pojmi: ['stikalo', 'velikost-cilja', 'kdo-odloca'] },
  { skupina: 'P09: aplikacija »Podporna tehnologija v praksi«', ime: 'Amir', kje: '6. razred, prehod in kontinuiteta',
    opis: 'Uporablja elektronsko komunikacijsko podporo s ključnimi besedami v slovenščini in domačem jeziku ter prehaja k predmetnemu pouku.',
    pojmi: ['prehod-okolij', 'ujemanje-lastnosti', 'aak'] },
  { skupina: 'P10–P11: umetna inteligenca', ime: 'Učenka in šport', kje: 'Vaja »Kje imamo danes šport?«',
    opis: 'Razume kratke povedi, pozna simbola obeh prostorov in uporablja tipkovnico. GUI pri poenostavitvi spremeni pogoj »če dežuje«, odziv na napako pa takoj odpre nov primer.',
    pojmi: ['preverjanje-osnutka', 'pet-sestavin-poziva', 'dostopna-povratna'] },
  { skupina: 'P10–P11: umetna inteligenca', ime: 'Učenka in urnik', kje: 'Vaja »Od poziva do preizkusa učnega urnika«',
    opis: 'Ob urniku »branje, malica, risanje« izbere opravilo po malici. Pozna besede in simbole, zmore tipkovnico, vlečenje kartic ji je težko.',
    pojmi: ['dostopna-aplikacija', 'preizkus-aplikacije', 'osebni-podatki-poziv'] }
);

window.ATLAS.oAtlasu = `
<h1 tabindex="-1">O atlasu</h1>
<p>atlasIKT za OPP je pregled učne snovi predmeta <strong>IKT v izobraževanju oseb s posebnimi potrebami</strong> za študente 2. letnika specialne in rehabilitacijske pedagogike na Pedagoški fakulteti Univerze v Ljubljani. Pojmi iz predavanj P01–P10 so urejeni kot zemljevid: predavanje, skupina, pojem.</p>
<h2>Kako ga uporabljati</h2>
<ul>
<li><strong>Zemljevid</strong> ima tri ravni: deset predavanj v krogu (od P01 do P10 v smeri urinega kazalca), skupine pojmov okoli izbranega predavanja in pojme okoli izbrane skupine. Predavanje ali skupino približate s klikom ali z vrtenjem kolesca miške nad njo; kolesce nazaj ali tipka Esc vas vrne korak nazaj.</li>
<li><strong>Povzetek ob strani</strong> opiše izbrano raven, pokaže napredek in vsebuje seznam vseh predavanj, skupin ali pojmov kot povezave. Z njim se po atlasu premikate tudi s tipkovnico ali bralnikom zaslona.</li>
<li><strong>Pojem</strong> se odpre v oknu nad zemljevidom: opredelitev, razlaga, slikovna ponazoritev, kjer pomaga, primer iz predavanj, pogosta past, povezave na sorodne pojme in vir v gradivu. Z gumboma ‹ in › listate po vrstnem redu predavanj.</li>
<li><strong>Koda</strong> pojma, na primer P06-E1, pove njegovo lego: predavanje, skupino in zaporedje v skupini.</li>
<li>Oznaka <strong>▶</strong> pomeni poskus, pri katerem nekaj spreminjate in opazujete učinek, na primer kontrastno razmerje, pot pregledovanja, uteženo vsoto nevrona ali verjetnosti naslednjega žetona. Kljukica <strong>✓</strong> označuje pojme, ki ste jih že odprli; črtkan krog <strong>poglobitev</strong> iz dodatkov predavanj.</li>
<li><strong>Učne poti</strong> povežejo pojme iz več predavanj v zaporedje, ki se konča s kratkim kvizom. <strong>Kviz</strong> pokaže opis pojma in ponudi štiri možnosti; rezultat se ne shrani in ni ocena.</li>
<li><strong>Kazalo</strong> in <strong>iskanje</strong> vključujeta tudi kratice in sopomenke, na primer PINK, TTS, CC ali 1.4.3. Razširjeni vodiči in druga gradiva se odprejo v novem zavihku.</li>
</ul>
<p>Atlas povzema in povezuje snov; ne nadomesti predavanj, razširjenih vodičev in vaj, na katere vodijo povezave pri vsakem predavanju. Navedbe strani se nanašajo na gradiva predavanj. Vsi učenci v primerih so izmišljeni.</p>
<h2>Dostopnost</h2>
<p>Atlas je zasnovan po merilih WCAG 2.2 AA: upravljanje s tipkovnico, viden fokus, pomenski naslovi, besedilne oznake poleg barv in delovanje brez časovnih omejitev. Zemljevid je vizualni pregled; vse, kar je na njem, je dosegljivo tudi s seznami v povzetku ob strani. Slikovne ponazoritve imajo besedilni opis. V meniju <em>Prilagodi prikaz</em> lahko povečate besedilo, izberete temne ali visokokontrastne barve, večje razmike in izklopite animacije. Če pri uporabi naletite na oviro, jo sporočite izvajalki predmeta.</p>
<h2>Celostna grafična podoba</h2>
<p>Oblikovanje sledi celostni grafični podobi Univerze v Ljubljani: besedilo je v antracitno sivi, UL rdeča je barva poudarkov, predavanja so obarvana s sekundarno paleto CGP UL. Če je na računalniku nameščena pisava Univerza Sans, jo atlas uporabi, sicer po CGP nadomestno pisavo Arial.</p>
<h2>Zasebnost</h2>
<p>Atlas ne uporablja piškotkov, analitike, prijave ali zunanjih pisav. Seznam pregledanih pojmov in nastavitve prikaza se shranijo samo v vašem brskalniku; izbrišete jih z gumbom <em>Ponastavi napredek</em> ali z brisanjem podatkov brskalnika. Zunanje povezave na vire se odprejo šele, ko jih izberete.</p>
<h2>Avtorstvo in licenca</h2>
<p>Predavanja in razširjeni vodiči: doc. dr. Alenka Žerovnik, UL PEF. Besedila atlasa so povzeta po predavanjih in razširjenih vodičih predmeta; pri pripravi besedil in programiranju atlasa je sodeloval Claude (Anthropic). Vsebina atlasa je na voljo pod licenco <a href="https://creativecommons.org/licenses/by-nc-sa/4.0/deed.sl" rel="noopener noreferrer">CC BY-NC-SA 4.0</a>, programska koda pod licenco MIT. Za vire tretjih oseb, na katere atlas povezuje, veljajo njihove licence.</p>
<p>Predlog navedbe: Žerovnik, A. (2026). <em>atlasIKT za OPP: atlas učne snovi predmeta IKT v izobraževanju oseb s posebnimi potrebami</em>. Univerza v Ljubljani, Pedagoška fakulteta.</p>
`;
