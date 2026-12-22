// Škola — dodatak za svaki nalog osim vlasnikovog (gost): rod, neutralna pitanja i šale posle provera.
// Rod bira gost pri prvom ulasku ('z' ili 'm'); postaviRod('m') → ROD_M umesto ROD i muške šale (SALE_M, DOSETKE_M).
// Učitava se SAMO kad prijavljeni nije vlasnik; lekcije ostaju jedne, u lekcije.js.
// ROD: po lekciji [staro, novo] — menja se svako pojavljivanje u toj lekciji. Kad se u lekcije.js promeni
// rečenica odavde, test-ona.mjs prijavi da zamena više ne pogađa ništa.

export const ROD = {
'1-3':[['Kad bi atom uvećao','Kad bi atom uvećala']],
'2-4':[['raspravi koju si čuo','raspravi koju si čula'],['bi kratko odgovorio','bi kratko odgovorila']],
'3-1':[['(posao, kuća, smena)','(posao, kuća, grad)']],
'3-2':[['koji si proživeo','koji si proživela']],
'3-4':[['istoriju Zemlje sabio','istoriju Zemlje sabila']],
'4-1':[['što si pojeo','što si pojela'],['smena, vrućina, umor','posao, vrućina, umor']],
'4-2':[['koliko si gladan i','koliko si gladna i'],['opet gladan i umoran','opet gladna i umorna'],
 ['Kako smene utiču na to kada i šta jedeš? Šta si primetio na sebi?','Šta najviše utiče na to kada i šta jedeš — posao, raspoloženje, društvo? Šta si primetila na sebi?'],
 ['o hrani koju si čuo','o hrani koju si čula']],
'4-3':[['da si bio izložen','da si bila izložena'],['bi kratko objasnio','bi kratko objasnila']],
'4-4':[['pospan, gladan, budan','pospana, gladna, budna'],
 ['Kako ti smene utiču na san i raspoloženje — šta si već primetio','Šta najviše utiče na tvoj san i raspoloženje — šta si već primetila']],
'4-5':[['šta si uzeo','šta si uzela'],['zdravlju koji si čuo','zdravlju koji si čula'],['ga sada proverio','ga sada proverila']],
'6-6':[['bi ti stavio','bi ti stavila']],
'15-2':[['Kad nisi siguran koliko','Kad nisi sigurna koliko']],
'15-3':[['hoću SAM da','hoću SAMA da'],['Potpisao si se','Potpisala si se'],['nisi morao da uzmeš','nisi morala da uzmeš'],['bih ovo potpisao','bih ovo potpisala'],['bi mu odgovorio','bi mu odgovorila']],
'15-4':[['da si i ti pristao','da si i ti pristala'],['a nisi dobio ugovor','a nisi dobila ugovor'],['Koji si ugovor potpisao, a da ga nikad nisi stvarno pročitao? Šta bi danas prvo proverio?','Koji si ugovor potpisala, a da ga nikad nisi stvarno pročitala? Šta bi danas prvo proverila?']],
'15-5':[['što si nasledio','što si nasledila'],['da si PRIHVATIO','da si PRIHVATILA'],['Nasledio si stvari','Nasledila si stvari'],['kome bi dao i ključeve','kome bi dala i ključeve']],
'15-6':[['AKO SI POMEŠAO','AKO SI POMEŠALA']],
'5-1':[['nisi video nešto očigledno jer si bio usredsređen','nisi videla nešto očigledno jer si bila usredsređena']],
'5-2':[['umor posle smene','umor posle posla'],['Kao pisac: imaš li sećanje za koje si siguran','Imaš li sećanje za koje si sigurna']],
'5-3':[['zbog čega si ga voleo','zbog čega si ga volela'],
 ['Šta te pokreće da pišeš — unutrašnja','Šta te pokreće u onome što voliš da radiš — unutrašnja'],
 ['kad bi pisanje postalo samo posao','kad bi ti to postalo samo posao'],['Na šta si se navikao','Na šta si se navikla']],
'5-4':[['nisi sam.','nisi sama.'],['si već kliknuo','si već kliknula'],['Već sam uložio','Već sam uložila'],['si platio kartu','si platila kartu'],
 ['si već dao','si već dala'],['ne bi morao da priznaš','ne bi morala da priznaš'],['kad si nastavio','kad si nastavila'],
 ['si već mnogo uložio','si već mnogo uložila'],['bi danas uradio','bi danas uradila'],['najskloniji','najsklonija'],['Budi iskren.','Budi iskrena.']],
'5-5':[['nikad nisi čuo','nikad nisi čula'],['Kao pisac: da li ti','Da li ti'],['bi nekome objasnio','bi nekome objasnila']],
'6-2':[['Gde bi ti stao','Gde bi ti stala']],
'6-5':[['Da si živeo','Da si živela'],['bi o tome pisao','bi o tome pisala']],
'13-1':[['bi pošteno objasnio','bi pošteno objasnila']],
'13-2':[['si sad pročitao','si sad pročitala'],['Kad bi pisao','Kad bi pisala'],['bi ti uradio','bi ti uradila']],
'13-4':[['1990-im naučio','1990-im naučila'],['Kad bi pisao','Kad bi pisala'],['bi izabrao','bi izabrala']],
'13-5':[['gde si bio kad','gde si bila kad'],['bi ti predvideo','bi ti predvidela'],['bi ti verovao','bi sebi verovala']],
'7-1':[['ono što te tera da pišeš','ono što te gura napred'],['si odrastao','si odrasla']],
'7-3':[['Svaki put kad kao pisac odlučiš da kraj mora da boli','Svaki put kad kažeš da je neka pesma, boja ili kraj filma baš pogođen'],
 ['Uzmi jedan kraj koji si napisao. Koje estetsko pitanje si tu rešavao?','Seti se filma, knjige ili pesme čiji te je kraj pogodio. Šta ga čini dobrim — i da li je to samo tvoj ukus?']],
'7-4':[['si brojao','si brojala'],['Šta u tvom pisanju dolazi','Šta od onoga što znaš o ljudima dolazi']],
'7-5':[['bi mogao hteti','bi mogla hteti'],['si tada koristio','si tada koristila']],
'8-1':[['Slobodno veče posle smene: ako ga provedeš pišući','Slobodno veče posle posla: ako ga provedeš sa društvom'],
 ['ili društvo, ili serija koju nisi gledao','ili knjiga, ili serija koju nisi gledala'],['Ti ne praviš sam','Ti ne praviš sama'],
 ['da bi imao nešto drugo','da bi imala nešto drugo'],
 ['Smeni ili poslu: koji podsticaj tamo pravi suprotno od onoga što je šef hteo?','Na poslu ili u kući: koji podsticaj pravi suprotno od onoga što se htelo?']],
'8-3':[['bi ti povukao','bi ti povukla'],['radije plaćao','radije plaćala'],['pa sam biraš','pa sama biraš']],
'8-4':[['što si stekao','što si stekla'],['si osetio','si osetila']],
'8-5':[['relativno najbolji i','relativno najbolja i'],['rečenici opisao','rečenici opisala'],['bi prepustio','bi prepustila'],['bi izabrao','bi izabrala']],
'14-1':[['si do sada bio','si do sada bila'],['bi voleo','bi volela']],
'14-2':[['bi izabrao','bi izabrala']],
'14-3':[['bi voleo','bi volela']],
'14-4':[['bi voleo','bi volela']],
'14-5':[['nisi kročio','nisi kročila'],['šta bi rekao','šta bi rekla']],
'9-2':[['bi ti povukao','bi ti povukla'],['si nekad video','si nekad videla']],
'9-5':[['bi ti objasnio','bi ti objasnila'],['da budeš pošten ','da budeš poštena ']],
'10-1':[['nisi uspeo','nisi uspela'],
 ['Kad pišeš — koji od tri odgovora je tvoj','Kad bi stvarala — slikala, pevala, pisala — koji od tri odgovora bi bio tvoj'],
 ['Šta ti daje Bukovski što ti vesela knjiga ne da?','Šta ti daje tužna pesma ili film što ti vesela stvar ne da?']],
'10-2':[['ono što si stvorio','ono što si stvorila'],
 ['Tvoje priče imaju gorko-slatke krajeve — šta je, po tebi, razlika između tragedije i obične nesreće u priči?','Šta je, po tebi, razlika između tragedije i obične nesreće u priči ili filmu?']],
'10-3':[['Američka linija koju dobro znaš:','Američka linija:'],
 ['Gde bi u ovoj liniji smestio sebe kao pisca — kojoj epohi pripada tvoj glas?','Kojoj epohi iz ove linije bi ti pripadala — po tome kakve priče voliš?'],
 ['Bukovski i Karver dolaze iz realizma, a ne iz modernizma. Šta misliš, zašto im je baš ogoljena svakodnevica bila dovoljna?','Hemingvej, Bukovski i Karver pišu o ogoljenoj svakodnevici. Šta misliš, zašto je običan život nekome dovoljan za priču?']],
'10-5':[['Da li i tvoje pisanje radi isto?','Koja pesma to radi za tebe?']],
'11-1':[['tvojoj pažnji i pisanju','tvojoj pažnji i pamćenju']],
'11-2':[['„mislio drugačije','„mislila drugačije'],['što si mislio','što si mislila'],['što si rekao','što si rekla'],
 ['Koju mašinu na svom poslu bi voleo','Koju mašinu ili uređaj iz svog dana bi volela']],
'11-3':[['ne šta si rekao','ne šta si rekla'],['da li si bolestan','da li si bolesna'],['nego što si dao','nego što si dala'],['bi ovo pokazao','bi ovo pokazala'],
 ['što nisi rekao','što nisi rekla'],['koliko bi dao','koliko bi dala']],
'11-4':[['ne bi verovao','ne bi verovala']],
'12-2':[['bi ga razumeo','bi ga razumela']],
'12-3':[['Ako bi uplaćivao','Ako bi uplaćivala'],['u proseku čekao','u proseku čekala'],['da ne bi platio','da ne bi platila'],['da si stvarno bolestan','da si stvarno bolesna'],['Skoro sigurno si bolestan','Skoro sigurno si bolesna']],
'12-4':[['bi mogao da proveriš','bi mogla da proveriš'],['za koju si mislio','za koju si mislila']],
'12-5':[['dobio si nešto','dobila si nešto'],['koju si čuo','koju si čula'],['da misliš sam.','da misliš sama.'],
 ['si kupio ili poverovao','si kupila ili poverovala'],['Kad bi pisao','Kad bi pisala'],['bi mu dao','bi mu dala']]
};

// Muška verzija: lekcije su već u muškom rodu, pa se menja samo ono što je pisano lično za vlasnika.
export const ROD_M = {
'3-1':[['(posao, kuća, smena)','(posao, kuća, grad)']],
'4-1':[['smena, vrućina, umor','posao, vrućina, umor']],
'4-2':[['Kako smene utiču na to kada i šta jedeš?','Šta najviše utiče na to kada i šta jedeš — posao, raspoloženje, društvo?']],
'4-4':[['Kako ti smene utiču na san i raspoloženje','Šta najviše utiče na tvoj san i raspoloženje']],
'5-2':[['umor posle smene','umor posle posla'],['Kao pisac: imaš li','Imaš li']],
'5-3':[['Šta te pokreće da pišeš — unutrašnja','Šta te pokreće u onome što voliš da radiš — unutrašnja'],['kad bi pisanje postalo samo posao','kad bi ti to postalo samo posao']],
'5-5':[['Kao pisac: da li ti','Da li ti']],
'7-1':[['ono što te tera da pišeš','ono što te gura napred']],
'7-3':[['Svaki put kad kao pisac odlučiš da kraj mora da boli','Svaki put kad kažeš da je neka pesma, boja ili kraj filma baš pogođen'],
 ['Uzmi jedan kraj koji si napisao. Koje estetsko pitanje si tu rešavao?','Seti se filma, knjige ili pesme čiji te je kraj pogodio. Šta ga čini dobrim — i da li je to samo tvoj ukus?']],
'7-4':[['Šta u tvom pisanju dolazi','Šta od onoga što znaš o ljudima dolazi']],
'8-1':[['Slobodno veče posle smene: ako ga provedeš pišući','Slobodno veče posle posla: ako ga provedeš sa društvom'],['ili društvo, ili serija','ili utakmica, ili serija'],
 ['Smeni ili poslu: koji podsticaj tamo pravi suprotno od onoga što je šef hteo?','Na poslu ili u kući: koji podsticaj pravi suprotno od onoga što se htelo?']],
'10-1':[['Kad pišeš — koji od tri odgovora je tvoj','Kad bi stvarao — slikao, svirao, pisao — koji od tri odgovora bi bio tvoj'],
 ['Šta ti daje Bukovski što ti vesela knjiga ne da?','Šta ti daje tužna pesma ili film što ti vesela stvar ne da?']],
'10-2':[['Tvoje priče imaju gorko-slatke krajeve — šta je, po tebi, razlika između tragedije i obične nesreće u priči?','Šta je, po tebi, razlika između tragedije i obične nesreće u priči ili filmu?']],
'10-3':[['Američka linija koju dobro znaš:','Američka linija:'],
 ['Gde bi u ovoj liniji smestio sebe kao pisca — kojoj epohi pripada tvoj glas?','Kojoj epohi iz ove linije bi ti pripadao — po tome kakve priče voliš?'],
 ['Bukovski i Karver dolaze iz realizma, a ne iz modernizma. Šta misliš, zašto im je baš ogoljena svakodnevica bila dovoljna?','Hemingvej, Bukovski i Karver pišu o ogoljenoj svakodnevici. Šta misliš, zašto je običan život nekome dovoljan za priču?']],
'10-5':[['Da li i tvoje pisanje radi isto?','Koja pesma to radi za tebe?']],
'11-1':[['tvojoj pažnji i pisanju','tvojoj pažnji i pamćenju']],
'11-2':[['Koju mašinu na svom poslu bi voleo','Koju mašinu ili uređaj iz svog dana bi voleo']]
};

// Šale: po lekciji {indeks dela: tekst}, vide se posle odgovora na brzu proveru tog dela.
export const SALE = {
'1-1':{1:'Dva inženjera su čistila golubiji izmet sa antene, a smetnja je bila početak svemira. Vredi ponekad oprati stvari.',
 3:'Cela pisana istorija staje u 11 sekundi. Odluka šta ćemo za večeru i dalje traje sat vremena.'},
'1-2':{1:'Ogromna zvezda: blista, troši sve i brzo pregori. Svi znamo bar jednu takvu.',
 2:'Znači, zlatan prsten je ostatak sudara mrtvih zvezda. Probaj posle toga da nosiš bižuteriju.'},
'1-3':{1:'Atom je skoro sav prazan prostor. Kao frižider pred platu.',
 3:'Isti sastav, drugačiji raspored. Razlika se oseti tek kad ti neko za rođendan pokloni olovku.'},
'1-4':{0:'Inercija je i kad kažeš „samo još jedna epizoda", a telo ostane na kauču.',
 4:'Sad imaš naučno opravdanje za ormar: nije nered, nego drugi zakon termodinamike.'},
'1-5':{1:'Vreme je relativno: pet minuta pauze i pet minuta pred kraj posla nisu ista jedinica.',
 3:'Ništa nije sigurno dok ne pogledaš. Isto kao stanje na računu.'},
'2-1':{1:'Mesec je posledica najgoreg sudara u istoriji planete. Bar romantično izgleda.',
 3:'Tečno gvožđe se vrti ispod tebe i štiti te celog života, a nikad nije tražilo ni hvala.'},
'2-2':{0:'Vegener: tačan odgovor, ali bez postupka. Nastavnica matematike bi mu isto skinula bodove.',
 1:'Kontinenti idu brzinom rasta noktiju. Red na šalteru ide nešto sporije.'},
'2-3':{2:'Godišnja doba postoje jer je Zemlja malo nakrivljena. I eto, nakrivljena, a sve radi.',
 4:'„Kakvo zagrevanje kad je meni hladno" je isto što i „kakva glad u svetu kad sam ja upravo ručala".'},
'2-4':{1:'Fosilni ugljenik ima svoj hemijski potpis. Skoro savršen zločin, a potpisali se.',
 2:'„Klima se uvek menjala" je kao „i ranije sam silazila niz stepenice", dok letiš niz njih.'},
'2-5':{1:'Kad sipaš gorivo, kupuješ sunce staro milionima godina. Bar malo objašnjava cenu.',
 3:'Kad sledeći put istresaš pesak iz patika posle mora, znaj da bacaš stratešku sirovinu.'},
'3-1':{2:'Mitohondrije su svratile i ostale dve milijarde godina. Neki gosti stvarno ne umeju da odu.',
 3:'Proteini rade bez pauze, bez godišnjeg i bez žalbe. Nemoj to da pominješ nikome iz kadrovske.'},
'3-2':{0:'Dva metra DNK spakovana u jednu ćeliju. A kofer za pet dana mora ne može da se zatvori.',
 1:'Otprilike toliko gena ima i jedan običan crvić. Nije stvar u broju, nego u stilu.'},
'3-3':{1:'„Najsposobniji" nije najjači, nego najbolje prilagođen. U kafiću preživljava onaj ko zna gde je utičnica.',
 3:'Ti, slepi miš i kit imate isti raspored kostiju. Samo ti moraš da biraš boju laka.'},
'3-4':{2:'Kokoška je živi dinosaurus. Nedeljna supa odjednom deluje mnogo opasnije.',
 3:'Gljive su bliže tebi nego biljkama. Pica sa pečurkama je, dakle, porodična stvar.'},
'3-5':{0:'Razlagači: jedini u prirodi koji iznose đubre bez podsećanja.',
 1:'Na svakoj stepenici se izgubi oko 90% energije. Slično kao plata od prvog do petog u mesecu.'},
'4-1':{1:'Srce kucne oko sto hiljada puta dnevno i nijednom ne pita „a što uvek ja?"',
 3:'Jetra ima stotine poslova i nijedan slobodan dan. Zvuči poznato?'},
'4-2':{2:'Najveći deo energije odlazi i kad ne radiš ništa. Kauč je, dakle, neka vrsta treninga. (Nije, ali lepo zvuči.)',
 3:'„Samo jedan kolačić" je drama u tri čina: skok, pad, frižider.'},
'4-3':{0:'Semelvajsa su ismejali jer je tražio da lekari peru ruke. Svaka baba bi mu odmah poverovala.',
 4:'Antibiotik protiv virusa je kao vodoinstalater kad nestane struje. Dođe, naplati, mrak ostane.'},
'4-4':{1:'Loša vest: više ne važi izgovor „nisam uključila ostalih 90%".',
 3:'Odsad umesto „idem da spavam" možeš da kažeš „imam generalno spremanje".'},
'4-5':{0:'Uz komšijin čaj prehlada prođe za sedam dana. Bez čaja traje čitavu nedelju.',
 3:'„Upola manji rizik" može da znači i sa dva na jedan u milion. Naslov je tačan, samo je zaboravio najvažnije.'},
'6-6':{2:'Vuk se ceo život svađao oko jednog slova. A mi mu i dan-danas pišemo „nebi" i „neznam".',
 4:'Prve stranke osnovane, svađa za stolom počela. Traje i dalje, samo se deserti menjaju.'},
'15-1':{1:'Da, ljude stvarno uče uz „Stayin\' Alive". Ako ti pesma ostane u glavi do večeri, lekcija je uspela.',
 4:'Pasta za zube ide na zube, puter na hleb. Na opekotinu ide voda.'},
'15-2':{4:'Frižider konačno drži nešto važnije od magneta sa letovanja.'},
'15-3':{1:'„Kolika rata vam odgovara?" je najljubaznije pitanje koje može da te košta 70.000 dinara.',
 4:'„Ponuda važi još samo sat vremena." Isto je rekla i juče.'},
'15-4':{3:'Možeš konačno da baciš onu gomilu kutija sa terase. Račune ne diraj.',
 4:'Prava banka ne šapuće i ne traži kod. Prava banka te drži na liniji uz muziku.'},
'15-5':{4:'Fascikla „RAZNO" se ne računa. Svi znamo šta je u njoj: sve.'},
'15-6':{0:'Soda i sirće: mnogo pene, malo posla. Svi znamo bar jednog takvog čoveka.',
 2:'Krpa za sudove stara tri meseca nije krpa. To je kućni ljubimac.'},
'5-1':{3:'Ljudi nisu videli gorilu nasred snimka. Zato se nemoj čuditi kad neko ne vidi sudove u sudoperi.',
 4:'Pouzdan model ličnosti ima pet crta. Test „koja si kifla" nema nijednu, a rezultat je uvek tačan.'},
'5-2':{0:'Oko četiri stvari. Zato se iz prodavnice vratiš sa svime osim onoga zbog čega si pošla.',
 4:'Nagrada koja stiže nasumično najjače drži naviku. Nikakve veze sa šalama koje ovde iskaču kad im se hoće. Nikakve.'},
'5-3':{1:'Imenuj emociju i ona popusti. „Nisam ljuta" se, nažalost, ne računa kao imenovanje.',
 3:'Autonomija, kompetencija, povezanost. Kafa zvanično nije na spisku, ali osećamo da je propust.'},
'5-4':{1:'Kad guglaš „da li je čokolada zdrava" i otvaraš samo članke koji kažu da jeste. To.',
 2:'Nisi uštedela 2.001 dinar, nego potrošila 2.999. Izvini, neko je morao da ti kaže.'},
'5-5':{1:'Pragmatika je nauka o tome zašto „nije mi ništa" ne znači da nije ništa.',
 2:'Srpski i hindi su dalja familija. Kao i svaka familija: slabo se razumeju, ali se vidi na koga liče.'},
'6-1':{1:'Vatra je donela toplotu, sigurnost i prvu svađu oko toga da li je meso gotovo.',
 2:'Malo neandertalske DNK nosimo i mi. Kod nekih se baš vidi u saobraćaju.'},
'6-2':{1:'Čim se pojavio prvi višak hrane, počela je svađa ko je uzeo iz zajedničkog. Cimeri postoje odavno.',
 3:'Najstariji zapisi nisu pesme, nego ko kome šta duguje. Čovek je prvo zapisao dug, pa tek onda ljubav.'},
'6-3':{2:'Sedamnaestak rimskih careva rođeno je na tlu Srbije. Zato i danas za svakim stolom neko zna kako se vodi carstvo.',
 3:'Nula: najkorisnije ništa koje je iko smislio.'},
'6-4':{1:'Aristotel je do Evrope stigao okolo, preko prevoda. Uvek treba imati nekog urednog ko čuva kopiju.',
 3:'„Mračno doba" nam je dalo univerzitete i satove. Znači, zaslužno je i za predavanja u osam i za kašnjenje na njih.'},
'6-5':{0:'Štamparija: ideje su prvi put putovale brže od tračeva. Nakratko.',
 3:'Prva industrijska revolucija išla je na ugalj. Sve posle nje na kafu.'},
'13-3':{3:'Kad te dve strane ubeđuju da izabereš, a ti otvoriš svoj sto i pozoveš pola sveta.',
 4:'Zid je te noći pao i zato što se portparol zbunio i rekao „odmah". Vredi pročitati papir pre konferencije.'},
'13-5':{0:'Fukujama je objavio kraj istorije. Istorija nije bila obaveštena.'},
'7-1':{2:'Patnju pravi žudnja. Izlozi u vreme sniženja su, dakle, ozbiljna duhovna vežba.',
 3:'Konfučije je uveo red u porodicu i društvo. Porodični ručak i dalje čeka rešenje.'},
'7-3':{0:'Tales je gledao zvezde i, kaže priča, upao u bunar. Filozofija od početka ima probleme sa praktičnim delom.',
 2:'„Znam da ništa ne znam": najpametnija rečenica u istoriji i najgori odgovor na usmenom.'},
'7-4':{1:'Dekart je sumnjao u sve. Ko je ikad analizirao poruku „ok." sa tačkom, zna kako mu je bilo.',
 2:'Kiša ne pada zato što si oprala prozore. Hjum bi rekao navika uma. Prozori bi rekli drugo.'},
'7-5':{1:'Vrlina je sredina: ni cela čokolada, ni nijedna kockica. Aristotel ume da bude okrutan.',
 4:'Drugarica pita kako joj stoji haljina. Kant kaže istinu, Mil računa posledice, a Aristotel prvo pita da li je već platila.'},
'8-1':{0:'Oportunitetni trošak ove lekcije je jedna epizoda serije. Epizoda će sačekati.',
 2:'Ponuda i potražnja: zato je slobodan sto na suncu u martu vredniji od zlata.'},
'8-2':{0:'Novac vredi jer svi verujemo da vredi. Isti princip drži i rečenicu „evo, krenula sam".',
 3:'Inflacija: jedino što raste bez zalivanja.'},
'8-3':{0:'Eksternalija je kad komšija buši zid nedeljom ujutru, a trošak snose tvoji živci.',
 2:'Ko više zarađuje, više plaća. U kafani važi drugačije: plaća ko se prvi maši za novčanik.'},
'8-4':{2:'Svi kupuju jer svi kupuju. Tako nastaju i baloni i hit leta.',
 4:'Minus na kartici: jedini minus koji je nekome čist plus. Banci.'},
'8-5':{0:'Čak i ako si bolja i u kuvanju i u pranju sudova, isplati se da sudove pere neko drugi. Ekonomija tako kaže.',
 3:'Samoupravljanje: svi odlučujemo, sastanak se nastavlja sutra.'},
'14-1':{1:'Grenland je ogroman samo zbog projekcije. Dobar ugao radi i za ostrva.',
 2:'71% planete je voda, a mi je nazvali Zemlja. Vidi se ko je sedeo u komisiji.'},
'14-2':{2:'Za pustinju je bitno da je suvo, ne da je vruće. Antarktik je zvanično najgore letovanje u kategoriji.',
 3:'Na planini si bliže Suncu, a hladnije je. Džemper ne zna geografiju, ali je u pravu.'},
'14-3':{2:'Od 2007. više ljudi živi u gradu nego na selu. I više ljudi traži parking nego smisao.',
 3:'Milijarda i po ljudi govori engleski. Bar polovina samo ume da kaže da ga govori.'},
'14-4':{0:'Oko 195 država na svetu, a na letovanje svi idu u iste tri.',
 3:'Kanbera. Sidnej se i dalje pravi da nije čuo.'},
'14-5':{0:'Balkan je dobio ime po planini. Promaja je naš lični doprinos.',
 2:'Vojvodina je dno nekadašnjeg mora. Tehnički imamo more, samo je voda izašla.'},
'9-1':{1:'Ustavna monarhija: kralj maše, vlada radi. Svaka firma ima nekog ko maše.',
 2:'Tri grane vlasti paze jedna na drugu. Kao tri sestre i jedno kupatilo.'},
'9-2':{0:'Moral kaže da ne valja. Pravo kaže koliko košta.',
 1:'Precedent: jednom presuđeno, važi i sledeći put. Mame su to primenjivale pre sudova.'},
'9-3':{0:'Levica i desnica su nastale po tome ko je gde seo. Eto koliko je važno doći na vreme i izabrati mesto.',
 4:'Opiši tuđi stav tako da se čovek prepozna. „On lupeta" ne prolazi test.'},
'9-4':{1:'Pola sveta brine o jednom ostrvu zbog čipova. A ti si mislila da je tvoj telefon osetljiv.',
 4:'Ovuda su vekovima prolazili svi. Gužva na naplatnoj rampi ima duboke istorijske korene.'},
'9-5':{0:'Jedan kaže ne i svi staju. Ko je s društvom birao film, već je radio u Savetu bezbednosti.',
 3:'Kad ti se ne sviđa grupa na Vajberu, napraviš novu. Otprilike to.'},
'10-1':{3:'Ukus može da se izvežba. Ima nade i za sandale sa čarapama.',
 4:'Prvo samo opiši šta vidiš, pa tek onda sudi. Radi i za tuđe frizure.'},
'10-2':{1:'Obišao je svet i vratio se praznih ruku, ali sa dobrom pričom. Kao posle svakog godišnjeg.',
 2:'Guslar drži hiljade stihova u glavi. Mi kod od šest cifara proveravamo triput.'},
'10-3':{3:'Tok svesti: misli bez reda i tačke. Nešto kao glasovna poruka od sedam minuta.',
 4:'Nepouzdani pripovedač: „stižem za pet minuta".'},
'10-4':{2:'Slikari su verno prikazivanje prepustili aparatu i uzeli svetlo i utisak. Prvi filteri, ručni rad.',
 3:'Lice iz više uglova odjednom. Kao slika u ličnoj karti, samo namerno.'},
'10-5':{2:'Izmišljaš u hodu, a svi misle da je tako planirano. Životna veština broj jedan.',
 4:'Zato znaš svaku reč pesme iz osnovne, a ne znaš šta si prekjuče ručala.'},
'11-1':{1:'Neki kažu da je veš-mašina promenila svet više od interneta. Ali ni ona ne zna gde nestaje druga čarapa.',
 2:'Ludisti su razbijali mašine. Ko nikad nije tako pogledao štampač, neka prvi baci kamen.'},
'11-2':{2:'RAM se obriše kad se ugasi. Čovek se obriše kad uđe u drugu sobu i zaboravi po šta je došao.',
 3:'Algoritam je recept, ali bez „brašna koliko primi".'},
'11-3':{2:'Telefon zna gde si, kad spavaš i koliko puta si gledala one cipele koje nećeš kupiti. „Hoćeš", kaže telefon.',
 4:'Dvostepena prijava: petnaest sekundi gnjavaže. Lozinka 123456: ceo život uzbuđenja.'},
'11-4':{1:'Mašini trebaju hiljade slika da nauči šta je mačka. Mački treba jedan dan da shvati da si ti osoblje.',
 2:'Samouvereno priča o nečemu što ne zna. Na slavama je to poznato kao „stric".'},
'11-5':{1:'Sunce i vetar ne rade kad treba, nego kad im se hoće. Umetničke duše.',
 4:'Od Velikog praska dovde: 13,8 milijardi godina, a tebi se ništa ne vidi na licu.'},
'12-1':{2:'„Ko jede stojeći, tome se kalorije ne računaju. Jedem stojeći. Dakle…" Zaključak valjan, premisa divna, stvarnost okrutna.',
 3:'„Ako me voliš, znaš šta mi je." Lažna dilema u kućnom pakovanju.'},
'12-2':{1:'Gore 50%, dole 50%, i nisi na istom mestu. Procenti nemaju dugme za poništavanje.',
 3:'Milion sekundi je oko 12 dana, milijarda oko 32 godine. „Evo me za sekund" i dalje niko nije izmerio.'},
'12-3':{1:'Rulet nema pamćenje. Zato je uvek dobro raspoložen.',
 2:'Loto: porez na nadu, sa šarenim kuglicama.'},
'12-4':{1:'„Očekuj promene." Presvučeš majicu i eto, obistinilo se.',
 2:'Možda od kafe živiš duže. Sigurno je samo da ljudi oko tebe žive mirnije kad je popiješ.'},
'12-5':{1:'„Poslednja 2 komada!" Stoje tu od proleća, ali srce ipak brže zakuca.',
 4:'Proveriš ko priča pre nego što poveruješ. Isto ono „pogledala sam mu profil", samo za vesti.'}
};

// Muške varijante šala koje su pisane u ženskom rodu; ostale su iste za sve.
export const SALE_M = {
'1-2':{2:'Znači, zlatan prsten je ostatak sudara mrtvih zvezda. Probaj posle toga da ga izgubiš.'},
'2-3':{4:'„Kakvo zagrevanje kad je meni hladno" je isto što i „kakva glad u svetu kad sam ja upravo ručao".'},
'2-4':{2:'„Klima se uvek menjala" je kao „i ranije sam silazio niz stepenice", dok letiš niz njih.'},
'3-3':{3:'Ti, slepi miš i kit imate isti raspored kostiju. Samo ti moraš da platiš parking.'},
'4-4':{1:'Loša vest: više ne važi izgovor „nisam uključio ostalih 90%".'},
'5-2':{0:'Oko četiri stvari. Zato se iz prodavnice vratiš sa svime osim onoga zbog čega si pošao.'},
'5-4':{2:'Nisi uštedeo 2.001 dinar, nego potrošio 2.999. Izvini, neko je morao da ti kaže.'},
'7-4':{2:'Kiša ne pada zato što si oprao auto. Hjum bi rekao navika uma. Auto bi rekao drugo.'},
'8-2':{0:'Novac vredi jer svi verujemo da vredi. Isti princip drži i rečenicu „evo, krenuo sam".'},
'8-5':{0:'Čak i ako si bolji i u kuvanju i u pranju sudova, isplati se da sudove pere neko drugi. Ekonomija tako kaže. Kod kuće proveri dvaput.'},
'9-4':{1:'Pola sveta brine o jednom ostrvu zbog čipova. A ti si mislio da je tvoj telefon osetljiv.'},
'10-5':{4:'Zato znaš svaku reč pesme iz osnovne, a ne znaš šta si prekjuče ručao.'},
'11-3':{2:'Telefon zna gde si, kad spavaš i koliko puta si gledao one patike koje nećeš kupiti. „Hoćeš", kaže telefon.'},
'12-5':{4:'Proveriš ko priča pre nego što poveruješ. Isto ono „pogledao sam mu profil", samo za vesti.'}
};

// Ozbiljni delovi: ovde nema ni šale ni dosetke. '*' = cela lekcija.
export const TIHO = {'13-1':'*','13-2':'*','13-4':'*','7-2':'*','6-6':[0,1,3],'15-1':[0,2,3],'15-2':[0,1,2,3],'15-5':[0,1,2,3],'15-6':[1,3,4],'13-5':[1,2,3,4],'6-5':[1],'9-5':[1,4],'5-1':[2],'5-3':[2],'3-2':[2],'14-3':[1],'9-3':[3],'12-3':[3],'8-2':[4],'13-3':[0,1,2],'7-5':[2,3]};

// Kratke dosetke: pojave se ponekad (oko trećine provera bez šale), da ne postanu tapet.
export const TACNO = ['Eto je. Ko kaže da se ne sluša.','Glatko. Kao da si ti pisala lekciju.','Tačno, i to bez „pola-pola". Poštovanje.','Sova klima glavom.','Ovo pamti za sledeći kviz u kafani.',
'Mozak: uključen. Kafa: opravdana.','Neko se ovde pravi da ne zna, a zna.','Pet plus. Nastavnica briše suzu.','Lako ti je, vidi se.','Tačno. Možeš sad malo i da se praviš važna.'];
export const NETACNO = ['Nema veze, sad ćeš baš ovo da zapamtiš. Mozak voli da se obruka jednom.','Hrabro. Netačno, ali hrabro.','Sova je videla. Sova neće nikome reći.','Zvučalo je ubedljivo, to se mora priznati.',
'I meni bi taj odgovor bio lepši. Ali eto.','Greška je ovde najbolji način da nešto ostane u glavi.','Računa se kao zagrevanje.','Skoro. Dobro, ne baš skoro, ali lepo zvuči.','Taj odgovor je namerno bio zavodljiv.','Pogrešila si sa stilom.'];
export const KRAJ = ['Još jedna u džepu. Zvanično si opasnija za kviz nego pre petnaest minuta.','Gotovo. Sad pauza, i to zaslužena, ne ona druga.','Pređeno. Sova je ponosna, ali ne ume to da pokaže.',
'Eto, a mogla si da skroluješ.','Završeno. Večeras možeš da ubaciš ovo u razgovor kao slučajno.','Bravo. Mozak je tražio još jednu, ali ti si pametnija od njega.'];
export const PONOVLJENO = ['Kartice su završile. Ti si pobedila.','Gotovo. Kriva zaboravljanja je upravo dobila šamar.','To je to za danas. Kratko, a boli zaborav.'];

// Iste dosetke u muškom rodu: [žensko, muško].
export const DOSETKE_M = [['si ti pisala','si ti pisao'],['praviš važna','praviš važan'],['Pogrešila si','Pogrešio si'],['si opasnija','si opasniji'],['mogla si','mogao si'],['si pametnija','si pametniji'],['si pobedila','si pobedio']];
let MUSKI = false;
export function postaviRod(rod) { MUSKI = rod === 'm' }
const urodu = s => MUSKI ? DOSETKE_M.reduce((t, [z, m]) => t.split(z).join(m), s) : s;

const hes = s => { let h = 2166136261; for (const c of s) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619) >>> 0 } h ^= h >>> 15; return Math.imul(h, 2246822507) >>> 0 };
const izaberi = (niz, k) => urodu(niz[hes(k) % niz.length]);
const tiho = (id, i) => { const t = TIHO[id]; return t === '*' || (Array.isArray(t) && t.includes(+i)) };

// Tekst posle provere: šala ako je ima, inače ponekad dosetka, inače ništa.
export function posleProvere(id, i, tacno) {
  if (tiho(id, i)) return '';
  const s = (MUSKI && SALE_M[id] && SALE_M[id][i]) || (SALE[id] && SALE[id][i]);
  if (s) return s;
  const k = id + '_' + i;
  return hes(k + '?') % 3 === 0 ? izaberi(tacno ? TACNO : NETACNO, k) : '';
}
export const naKraju = id => TIHO[id] === '*' ? '' : izaberi(KRAJ, id);
export const posleKartica = dan => izaberi(PONOVLJENO, dan);

// Primeni ROD (ili ROD_M) na lekcije (u mestu). Vraća zamene koje nisu pogodile ništa.
export function primeni(lekcije) {
  const promasene = [];
  for (const l of lekcije) for (const [od, u] of (MUSKI ? ROD_M : ROD)[l.id] || []) {
    let n = 0;
    const prodji = o => { for (const k of Object.keys(o)) { const v = o[k];
      if (k === 'id' || k === 'oblast') continue;
      if (typeof v === 'string') { if (v.includes(od)) { o[k] = v.split(od).join(u); n++ } }
      else if (v && typeof v === 'object') prodji(v) } };
    prodji(l);
    if (!n) promasene.push(l.id + ': ' + od);
  }
  return promasene;
}
