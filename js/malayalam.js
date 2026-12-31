/* Malayalam (Manglish) layer — parallel to the Tanglish content in data.js
   and the Hinglish layer in hindi.js. Loaded after hindi.js; attaches the
   Malayalam fields by index or id so the other languages stay untouched. */
(function () {
  var D = window.N5DATA;
  if (!D) return;
  var M = window.N5MALAYALAM = {};

  /* kana hints — aligned with D.kana order; stored at index 5 */
  M.kana = [
    "amma yile 'a' pole", "ila yile cheriya 'i' pole", "'u' — lips uruttuka, valichu neettanda",
    "engane yile 'e' pole", "om yile 'o' pole", "kaaryam yile 'ka'",
    "kiliyude 'ki' pole", "kuzhiyude 'ku' pole", "Malayalam-il prithak 'ke' illa — nerittu 'ke' parayu",
    "koyil ile 'ko' pole", "samasya yile 'sa' pole", "Malayalam-il 'shi' prithak illa. English 'ship' ile 'sh' + i pole",
    "sugam ile 'su' pole", "sevikkuka yile 'se' pole", "sooryan ile 'so' pole",
    "thalayude medhuvaya 'ta' — Japanese ile 'ta' soft aanu", "Malayalam-il illa. 'chi' cheruthayi parayu, 'chee' neettanda",
    "Malayalam-il illa. 'tsu' onnichu parayu, naakku pallil thoduka", "theru pole 'te'", "thodakkam pole 'to'",
    "naadu pole 'na'", "nithyam pole 'ni'", "noolu pole 'nu'", "nehathodu pole 'ne' — particle 'ne' yum varum",
    "nodikkuka pole 'no'", "kaiyile 'ha' pole — particle aayal 'wa' ennu vaayikkuka!", "hitham pole 'hi'",
    "Malayalam-il illa. 'hu' alla, kaattu veesunnathu pole 'fu'", "'he' prithak — particle aayal 'e'",
    "'ho' — nerittu parayu", "maama pole 'ma'", "milagu pole 'mi'", "mutham pole 'mu'",
    "medhuvayi pole 'me'", "mozhi pole 'mo'", "yaathra pole 'ya'", "yuvaav pole 'yu'", "yogam pole 'yo'",
    "raavu pole soft 'ra' — naakku thumbi mukalil thoduka", "rithu pole 'ri'", "rusi pole 'ru'",
    "'are' pole 're'", "rogam pole 'ro'", "vaaram pole 'wa'",
    "apoorvam maathram. Particle sound 'o' mathram", "mookku pole 'n' — vaakkuvum avasanathilum varum"
  ];

  M.combos = [
    "ka row + dakuten. 'ga' Malayalam ile 'ga' pole.",
    "sa row + dakuten. 'ji' Malayalam-il undu — 'jeevitham' ile 'ji'. 'zu' ajeebam aayi thudangum, nerittu parayu.",
    "ta row + dakuten. ぢ づ romba apoorvam, kettukunna 'ji zu' dhaan adhikavum.",
    "ha row + dakuten. ha ba aayi maarum.",
    "ha row + handakuten (゜). pa sound. Malayalam ile 'pa' pole.",
    "Cheriya ya/yu/yo combination. Malayalam-il direct aayi illa.",
    "shi + cheriya ya/yu/yo. 'sha' Malayalam-il nerittu illa.",
    "chi + combo. 'cha' ennu parayu.",
    "na/ri row combo-kal."
  ];

  /* particles — keyed by particle id; ex aligns with examples order */
  M.particles = {
    wa: {
      manglish: "Sentence entha kurichaanu ennu set cheyyunna mark. 'Ithe kurichu parayanam' enna artham. Malayalam-ilum nammal aadyam oru vishayam vechu, pinnidu athine kurichu parayarundallo — athu pole. Direct translation illa, topic nte mark aanu.",
      malayalam: "Malayalam-il suffix illa. 'Njan oru vidyarthi aanu' ennu nerittu parayum. Japanese-il topic set cheyyan wa varunnu. Malayalam-um vaakkuvum subject-ine vidaarilla, Japanese-um vaakku wa vidaam (optional).",
      mistake: "Malayalam trap: wa = '-um' ALLA! Wa = topic. '-um' ennaal mo. So watashi wa = enne kurichu..., watashi mo = njanum.",
      ex: ["Enne kurichu — njan oru vidyarthi aanu.", "Ithine kurichu — ithu oru pusthakamanu.", "Sushiye kurichu — tasty aanu."]
    },
    ga: {
      manglish: "'Aar / enthu?' chodyathinde utharathil varum. Puthiya subject-ine parichayappeduthunnu. Pazhaya topic wa, puthiya spotlight ga. 'Undu' (existence) sentence-ilum ga varum.",
      malayalam: "Malayalam-il 'aar vannu?' utharam: 'Tanaka aanu vannathu.' Aa 'aanu' highlight ga pole. 'Muriyil pooccha undu' — pooccha subject ga aanu.",
      mistake: "Wa vs ga confusion aanu Malayalam learnersinte No.1 thettu. Topic set cheyyan wa, aar/enthu utharam ga.",
      ex: ["Aar vannu? — Tanaka aanu vannathu.", "Muriyil oru pooccha undu.", "Mazha peyyunnundu. (ippol kandu)"]
    },
    o: {
      manglish: "Verb enthaanu cheyyunnathu ennu, aa vastuvinu pinne varum. 'Unagi kazhikkaan aagraham' ennu unagi object. Japanese-ilum verbinu munnil object + o varum. Malayalam order-um same!",
      malayalam: "Malayalam '-e / -ine' suffixinu direct equal: pusthakathine = hon o. Malayalam-il suffix otti varum, Japanese-il separate word aayi varum — athra dhaan vyathyasam.",
      mistake: "English order vekkalla: 'taberu unagi' ennu parayalla. Japanese + Malayalam rendum object adhyam, verb avasanam.",
      ex: ["Pusthakathine vaayikkunnu.", "Enikku unagi kazhikkaan ishtam aanu.", "Vellathine kudikkunnu."]
    },
    ni: {
      manglish: "Munnu upayogam: (1) Pokunna sthalam / kodukkunna aalu — schoolilekku, teacherinu. (2) Kikkitu neram — 7 manikku. (3) Oru vastu ullathu — muriyil. Ellam 'oru point-il ethuka' ennu orkkuka.",
      malayalam: "Malayalam '-ilekku / -inu': schoolilekku pokunnu, 7 manikku. Sthalathinu '-il': muriyil undu. Malayalam-il randu suffix, Japanese-il oru ni maathram — context-il manasilaavum.",
      mistake: "De-yumayi confuse aakalla. Ni = endpoint (ethunna sthalam). De = kriya nadakkunna sthalam. 'Schoolilekku pokunnu' (ni) vs 'Schoolil padikkunnu' (de).",
      ex: ["Schoolilekku pokunnu.", "Teacherinu pusthakathine kodukkunnu.", "7 manikku ezhunnirikkunnu.", "Muriyil TV undu."]
    },
    e: {
      manglish: "'Dhishayilekku' pokunnu enna artham. Ethumoo ennahu mukhyamilla, direction dhaan. Pokunna verbinte koode ni/e rendum varam, artham koncham maarum.",
      malayalam: "Malayalam '-ilekku': schoolilekku pokunnu, Japanilekku pokanam. Direction maathram.",
      mistake: "'He' ennu vaayikkalla! Particle e = 'e' sound. Pokunna/varunna verb-il ni-yumayi maaridam; beginner stage-il rendum ok.",
      ex: ["Schoolilekku pokunnu (direction).", "Japanilekku pokaanam ennu aagraham."]
    },
    de: {
      manglish: "Randu upayogam: (1) Kriya nadakkunna sthalam — Tokyo-yil pani cheyyunnu. (2) Engane cheyyunnu — bus-il pokunnu, pen kondu ezhuthunnu. Malayalam-il rendum '-il / kondu' dhaan.",
      malayalam: "Sthalathinu: '-il' (Tokyo-yil, schoolil). Sadhanathinu: '-kondu' (bus kondu) illa colloquial-il '-il' (bus-il). Japanese de rendum cover cheyyum.",
      mistake: "Ni vs de: school-ILEKKU pokunnu (ni, destination) vs school-IL padikkunnu (de, angane pani). Idhaanu core vyathyasam.",
      ex: ["Tokyo-yil pani cheyyunnu.", "Schoolil pusthakathine vaayikkunnu.", "Bus-il pokunnu."]
    },
    to: {
      manglish: "Noun list cheyyan 'and', aalu koode undaayal 'koode'. Malayalam-il rendum '-um / -odu koode' pole.",
      malayalam: "List: '-um' (pusthakavum penum). Koode: '-odu koode' (teacherodoppam parayunnu).",
      mistake: "To sentence/verb cherkkan upayogikkalla. Nouninu noun maathram. Verb cherkkan vere form varum (adutha level).",
      ex: ["Pusthakavum penum.", "Teacherodoppam parayunnu.", "Snehithanodoppam stationilekku pokunnu."]
    },
    mo: {
      manglish: "'Njaanum' ennu Malayalam-il parayumallo, athu dhaan mo. Topic wa ku badhil 'um' enna artham venamengil mo iduka.",
      malayalam: "Direct equal: Malayalam '-um'. Njaanum = watashi mo. Pusthakavum = hon mo. Malayalam suffix, Japanese separate word.",
      mistake: "Wa/um confusion ivide dhaan varum. Wa = topic (kurichu), Mo = -um (um). 'Watashi mo' = njanum, 'watashi wa' ≠ njanum.",
      ex: ["Njanum oru vidyarthi aanu.", "Ithum oru pusthakamanu.", "Enikkum Japanilekku pokanam."]
    },
    no: {
      manglish: "'Ente car', 'Japaninte car' ennu parayumallo. Japanese-il adhyam noun + no + randam noun. Order Malayalam pole dhaan: udayavan aadyam, vastu pinnil.",
      malayalam: "Malayalam '-ude / -inte': ente car = watashi no kuruma. 'ude' ku equal Japanese no. Malayaleesinu romba easy!",
      mistake: "English order (car of mine) vekkalla. Japanese/Malayalam same: modifier adhyam. Watashi no kuruma = ente car.",
      ex: ["Ithu ente car aanu.", "Japaninte car.", "Vidyarthiyude pusthakam."]
    },
    kara: {
      manglish: "'Ivida ninnu' thudakkam. Sthalathilum (place) nerathilum (9 manikku ninnu class) varum.",
      malayalam: "Malayalam '-il ninnu': Chennai-yil ninnu, raaviyil ninnu. Direct equal.",
      mistake: "Kara yude pair made (vare). 'Kara ... made ...' = 'ninnu ... vare...' Malayalam pattern same.",
      ex: ["Chennai-yil ninnu vannu.", "Naaleykku ninnu pani cheyyunnu.", "9 manikku ninnu padikkunnu."]
    },
    made: {
      manglish: "'Vare' ennu Malayalam-il parayum. Evi vare, evlo neram vare ennu parayan made.",
      malayalam: "Malayalam '-vare': station vare nadannu, 5 mani vare pani. Direct equal.",
      mistake: "Kara (ninnu) made (vare) pair orkkuka: '9ji kara 5ji made' = 9 ninnu 5 vare.",
      ex: ["Station vare nadakkunnu.", "5 mani vare pani cheyyunnu."]
    },
    yori: {
      manglish: "'Vida' ennu Malayalam-il parayum. A wa B yori ... = A, B-yil ninnu ... Eg: Tokyo, Chennai-yil ninnu thanuppu.",
      malayalam: "Malayalam '-il ninnu adhikam': Chennaiyil ninnu Tokyo thanuppu. Japanese order koncham different: thulana cheyyunna (B) + yori, pinnidu adjective.",
      mistake: "Yori ku munne thulana noun varum, pinnidu adjective. 'Chennai yori samui Tokyo' English order vekkalla.",
      ex: ["Tokyo Chennai-yil ninnu thanuppu aanu.", "Ithu athil ninnu vilai adhikam aanu."]
    },
    ka: {
      manglish: "Sentence avasanathil ka cherkka, vaakku chodyam aayidum. Malayalam-il chodyam parayumbol swaram maarum (vannoo?), Japanese-il ka clear aayi mark cheyyum.",
      malayalam: "Malayalam chodya particle '-oo' pole feel: 'vannoo?', 'vidyarthi-yano?' Japanese sentence avasanathil ka.",
      mistake: "Ezhuthil '?' undaam, spoken Japanese-il ka dhaan chodya sign. Ka illathe chodya tone vekkalla.",
      ex: ["Vidyarthi-yano?", "Evida ninnu vannu?"]
    },
    ne: {
      manglish: "'Aano?' Malayalam vibe. Parayunnavane sammathippikkaan avasanathil parayunnu. Romancham friendly feel.",
      malayalam: "Malayalam tag '-oo / -alle?': 'Nalla weather allae?', 'tasty allae?' Athu pole dhaan ne.",
      mistake: "Formal ezhuthil romba upayogikkalla. Casual sambhaashanathinu perfect.",
      ex: ["Nalla kaalam allae?", "Tasty allae?"]
    },
    yo: {
      manglish: "'Nookku, ithu dhaan' ennu parayumallo, aa feel. Kekkunnavaniku puthiya information strong aayi parayan yo.",
      malayalam: "Malayalam 'dhaan/nookku': 'Ithu pusthakamanu nookku.' Japanese yo aa emphasis.",
      mistake: "Oru sentence-il ne-yum yo-yum rendum cherthu upayogikkalla. Oru tone thiranjeduthuka.",
      ex: ["Ithu pusthakamanu nookku.", "Naaley holiday aanu nookku."]
    },
    shika: {
      manglish: "'Mathram' ennu parayum. Japanese-il shika-kku koode negative verb varum: 'yasai shika tabemasen' = pachakkari maathram kazhikkum, matt onnum kazhikkilla enna artham.",
      malayalam: "Malayalam-il 'pacchakkari mathrame kazhikku' enna negative feeling. Japanese grammar-il negative nirthyamanu.",
      mistake: "Shika-kku negative verb/predicate venam. 'Yasai shika tabemasen' ennaal 'pachakkari maathram kazhikkum' aanu; 'pachakkari kazhikkilla' alla.",
      ex: ["Njan pacchakkari mathrame kazhikkum (vera kazhikkanilla)."]
    }
  };

  M.particleQuiz = [
    "Topic set cheyyan wa. 'Enne kurichu, njan oru vidyarthi aanu.' Mo idaal 'njanum' aayidum.",
    "'Aar vannu?' chodyathinde utharathinde spotlight ga. Dare = aar, athinu sesham dhaan ga.",
    "Object marker o. Malayalam '-ine' pole: pusthakathine vaayikkunnu.",
    "Kodukkunna aalinu '-inu': teacherinu pusthakathine kodukkunnu.",
    "Kriya nadakkunna sthalam de. Tokyo-yil pani cheyyunnu.",
    "Sadhanam (engane pokunnu) = de. Bus-il pokunnu.",
    "Aalu koode undaayal to (koode). Snehithanodoppam pokunnu.",
    "'Enikkum Japanilekku pokanam' — um ennaal mo. Malayalam '-um'.",
    "Ente car. Malayalam '-ude' = Japanese no.",
    "'Ninnu' = kara. Chennai-yil ninnu vannu.",
    "'Vare' = made. Station vare nadakkunnu.",
    "'Vida' = yori. Chennai-yil ninnu Tokyo thanuppu.",
    "Kikkitu neram point ni. 7 manikku.",
    "Schoolil padikkunnu (kriya avide) = de. Schoolilekku pokunnu ennaal ni.",
    "Chodyathinte avasanathil ka. Sariyaya vaakku: 'Gakusei desu ka?' — ka dhaan chodya sign.",
    "Shika + negative verb = mathram. 'Pacchakkari mathrame kazhikku'."
  ];

  M.builders = [
    { title: "Schoolilekku pokunnu", focus: "ni vs de", note: "Pokunna sthalam ni, kriya nadakkunna sthalam de. Randu sentence-um nookku.",
      jpGloss: ["njan", "schoolilekku", "pokunnu"],
      line: [{ role: "Subject", text: "Njan" }, { role: "Destination", text: "schoolilekku", p: true }, { role: "Verb", text: "pokunnu" }],
      jp2Gloss: ["njan", "schoolil", "pusthakathine", "vaayikkunnu"],
      line2: [{ role: "Subject", text: "Njan" }, { role: "Place", text: "schoolil", p: true }, { role: "Object", text: "pusthakathine" }, { role: "Verb", text: "vaayikkunnu" }] },
    { title: "Tokyo-yil pani", focus: "de — kriya nadakkunna sthalam", note: "Kriya nadakkunna sthalam de aanu. Randu sentence-um nookku.",
      jpGloss: ["njan", "Tokyo-yil", "pani cheyyunnu"],
      line: [{ role: "Subject", text: "Njan" }, { role: "Place", text: "Tokyo-yil", p: true }, { role: "Verb", text: "pani cheyyunnu" }],
      jp2Gloss: ["avan", "office-il", "pani cheyyunnu"],
      line2: [{ role: "Subject", text: "Avan" }, { role: "Place", text: "office-il", p: true }, { role: "Verb", text: "pani cheyyunnu" }] },
    { title: "Bus-il school", focus: "de (vazhi) + e/ni (dhisha)", note: "",
      jpGloss: ["njan", "bus-il", "schoolilekku", "pokunnu"],
      line: [{ role: "Subject", text: "Njan" }, { role: "Means", text: "bus-il", p: true }, { role: "Direction", text: "schoolilekku", p: true }, { role: "Verb", text: "pokunnu" }] },
    { title: "Teacherodoppam parayunnu", focus: "to — koode ulla aalu", note: "",
      jpGloss: ["njan", "teacherodoppam", "parayunnu"],
      line: [{ role: "Subject", text: "Njan" }, { role: "With", text: "teacherodoppam", p: true }, { role: "Verb", text: "parayunnu" }] },
    { title: "Ente pusthakathine", focus: "no — ude / inte", note: "",
      jpGloss: ["ithu", "ente", "car"],
      line: [{ role: "This", text: "Ithu" }, { role: "Owner", text: "ente", p: true }, { role: "Thing", text: "car" }] }
  ];

  /* vocab Malayalam glosses — aligned with D.vocabRaw order (186) */
  M.vocab = [
    "Subah namaskaaram, maryadayode (polite aayi)", "Namaskaaram (pakal)", "Sandhya namaskaaram",
    "Shubharaathri, nannaayi uranguka", "Nandri (casual)", "Valare nandri (polite)",
    "Kshamikkuka / koncham kettukolka", "Dayavayi (request-il)", "Athe / shari", "Alla",
    "Kaanam, bye", "Bhojanathinu munne parayunnathu", "Kazhichathinu sesham nandri",
    "Njan", "Neengan (romba upayogikkalla — peru upayogikkuka)", "Avan", "Aval",
    "Adhyaapak / teacher", "Vidyarthi", "Snehithan", "Company-il pani cheyyunnavan",
    "Japan kaaran", "Shri / mariyaada suffix — Tanaka-san",
    "Onnu", "Randu", "Moonu", "Naalu", "Anju", "Aaru", "Ezhu", "Ettu", "Onpathu", "Pathu",
    "Nooru", "Aayiram", "Pathinaayiram", "Innu", "Naaley (varunnathu)", "Innale (kazhinjathu)", "Ippo",
    "Dhinamum", "Mani counter — 7ji = 7 mani", "Minute counter",
    "Thingal", "Chovva", "Budhan", "Vyazhan", "Velli", "Shani", "Njaayar",
    "Kudumbam", "Ente appa (swantham appakkulla humble vaakku)", "Ente amma",
    "Neengalude appa / appa maryadayodu", "Neengalude amma", "Ente annan", "Ente chechi",
    "Ente thambi", "Ente thangachi", "Kuzhanda", "Thala", "Kannu", "Chevi",
    "Mookku / poovu (context nookku)", "Vaayi", "Kai", "Kaal", "Viral",
    "Choru / bhojanam", "Sushi", "Unagi meen (Japan special)", "Ramen noodle soup",
    "Curry (sambar pole style)", "Vellam", "Chaaya / green tea", "Coffee",
    "Pasu irachi (beef)", "Panni irachi (pork)", "Kozhi irachi (chicken)", "Mutta",
    "Meen", "Pazham", "Apple", "Cheriya orange pole pazham", "Pacchakkari", "Bread (Portuguese loan)",
    "School", "College", "Office / company", "Station", "Veedu", "Room / muri",
    "Addukkala", "Mezha / padippu mezha", "Chair / kasera", "Kathavu (loan)", "Janal",
    "Pusthakam", "Vandi / car", "Bus", "Train", "Vimaanam", "Taxi", "Supermarket",
    "24 manikkurum thurannirikkunna kadappuram", "Aspathri", "Bank", "Library / pusthakashala", "Vaguppu muri",
    "Kazhikkuka", "Kudikkuka", "Pokuka", "Varuka", "Thirichu pokuka (veetilekku)",
    "Kaanuka", "Kekkuka / chodyikkuka", "Ezhuthuka", "Vaayikkuka", "Vaanguka", "Vikkuka",
    "Undaakkuka", "Pani cheyyuka", "Padikkuka", "Ezhunnirikkuka", "Uranguka", "Kalikkuka",
    "Neenthuka", "Parayuka", "Kandamuttuka", "Vishramikkuka / leave edukkuka", "Nadakkuka",
    "Choodu (weather)", "Thanuppu (weather)", "Thodunnathinu thanuppu", "Medhuvaya choodu",
    "Ruchi / tasty", "Vila adhikam / uyaram", "Vila kurachu", "Valiyadhu", "Cheriyadhu", "Puthiyadhu",
    "Pazhayadhu", "Thirakkulla pani", "Sandhosham / jolly", "Kashtam",
    "Easy / dayayulla aalu", "Vishalamaya sthalam", "Velichamulla", "Iruttu", "Apakadham",
    "Shanthamayi", "Upayogapettadhu / easy aayi upayogikkam", "Arogyam / energetic", "Ozhivu samayam",
    "Kuzhappamilla / ok", "Enikku ishtam", "Enikku ishtamilla",
    "Nannaayi cheyyunnathu (skill)", "Nannaayi cheyyan ariyaathu",
    "Kaalavaastha", "Mazha", "Manju", "Kaattu", "Kadal", "Mala", "Aaru", "Aakaasham", "Megham",
    "Sooryan", "Chandran", "Poovu", "Maram", "Vasantha ritu", "Vekka ritu", "Ila kozhiyunna ritu", "Kulir kaalam",
    "Pariksha / test", "Pariksha (JLPT)", "Pani / joli", "Vaakku / bhasha", "Japanese bhasha",
    "English bhasha", "Oru vaakku (vocab)", "Pen", "Pencil", "Notebook"
  ];

  /* kanji Malayalam meanings — aligned with D.kanjiRaw order (74) */
  M.kanji = [
    "Dinam / sooryan", "Maasam / chandran", "Thee", "Vellam", "Maram", "Ponnu / panam", "Mannu", "Mala",
    "Aaru", "Nelavayal", "Aakaasham / swargam", "Mazha", "Manju", "Aakaasham / ozhivu",
    "Vidyuthu", "Vandi", "Padikkuka / kathukolkkuka", "Jeevitham / vidyarthi", "Bhasha", "Naadu", "Manushyan",
    "Purushan / aaan", "Sthree / pennu", "Kuzhanda", "Appan", "Amma", "Annan", "Thambi", "Chechi",
    "Thangachi", "Snehithan", "Valiyadhu", "Cheriyadhu", "Naduvil / ullil", "Uyaram / vila adhikam",
    "Vila kurachu / shanthi", "Puthiyadhu", "Pazhayadhu", "Ippo", "Naaley", "Innale", "Innu",
    "Vaaram", "Samayam", "Nimisham", "Entha", "Aar", "Njan", "Kaanuka", "Kekkuka",
    "Vaayikkuka", "Ezhuthuka", "Pokuka", "Varuka", "Thirichu varuka", "Kazhikkuka", "Kudikkuka", "Vaanguka", "Vikkuka",
    "Pani cheyyuka", "Vishramam / leave", "Kandamuttuka", "Parayuka", "Kathukolkkuka", "Station", "Kadappuram", "Veedu",
    "Room (2 kanji)", "Company (2 kanji)", "Kai", "Kaal", "Kannu", "Chevi", "Vaayi"
  ];

  /* grammar lessons — aligned with D.grammar order; ex aligns with examples */
  M.grammar = [
    { title: "Desu — 'ithu dhaan' ennu parayunna form",
      manglish: "'Njan oru vidyarthi aanu' ennu parayan Japanese-il desu chaerkkuka. Desu = maryadayulla 'aanu/aan'. Malayalam-il 'aanu' avasanathil varum, Japanese-ilum desu avasanam — artham simple aayi 'aanu' ennu manasilakkuka.",
      ex: ["Njan oru vidyarthi aanu.", "Ithu oru pusthakamanu.", "Athu oru car aanu."],
      mistake: "Desu-vine English 'is' ennu word-by-word translate cheyyalla. Sentence avasanathil dhaan varum, Malayalam pole dhaan." },
    { title: "Chodyam — ka + chodya vaakkukal",
      manglish: "Sentence avasanathil ka idaal chodyam kazhinju. Pinnidu chodya vaakkukal: doko = evide, dare = aar, nani = enthu, itsu = eppozhu. Malayalam-il chodya vaakku thanne maarum.",
      ex: ["Vidyarthi-yano?", "Evida ninnu vannu?", "Ippo ethra maniyaanu?"],
      mistake: "Ka illathe '?' maathram vechaal Japanese chodyam aagailla. Spoken-il ka nirthyamanu." },
    { title: "Masu verbs — maryadayulla pani, verb avasanam",
      manglish: "Verb + masu = maryadayulla present/future. 'Kazhikkunnu / kazhikkum' rendum masu dhaan context-il. Order: subject, object, verb — Malayalam pole exact.",
      ex: ["Njan choru kazhikkunnu.", "Avan schoolilekku pokunnu.", "Vidyarthi pusthakathine vaayikkunnu."],
      mistake: "English pole verb naduvil vekkalla. Verb eppozhum avasanam. Object undaayal o mark iduka." },
    { title: "Nai — 'illa / cheyyilla' negative",
      manglish: "'Kazhikkanilla' ennaal verb + masen. Casual-il nai ennu avasanam. Malayalam-il 'illa' verbinu pinnil varum, Japanese-ilum apole dhaan.",
      ex: ["Njan sushi kazhikkanilla.", "Innu pokanilla.", "Vellam illa."],
      mistake: "Shika varumbol negative nirthyamanu (particle lesson nookku). Noun negative 'ja arimasen' formal aanu — beginner-ku tabemasen pattern dhaan mathi." },
    { title: "Past — 'kazhichu / vannu'",
      manglish: "Past polite aayal masu ku badhil mashita. 'Poyi, vannu, vaayichu' ellam verb avasanam maarum. i-adjective past aayal -katta (atsui -> atsukatta), na-adj/noun past aayal deshita.",
      ex: ["Innale stationilekku poyi.", "Pusthakathine vaayichu.", "Innale valare choodaanu aayirunnu."],
      mistake: "Yesterday enna samayam vaakku aadyam vekkam (kinou ...). Malayalam-ilum 'innale' aadyam dhaan varum — easy." },
    { title: "Adjectives — i-adj & na-adj",
      manglish: "Randu type: i-adj (oishii, takai) nerittu desu-vumayi cherkkum. na-adj (suki, genki) ku na cherthalla, nerittu desu iduka. 'Suki desu' = ishtamanu. 'Oishii desu' = tasty aanu.",
      ex: ["Sushi tasty aanu.", "Ee kadappuram shanthamanu.", "Enikku poocchaye ishtamanu."],
      mistake: "'Suki-na desu' ennu parayalla. na-adj + desu avasanathil na varilla. Nouninu munnil dhaan na varum (suki na hon)." },
    { title: "Arimasu / Imasu — 'undu'",
      manglish: "Vastu undaayal arimasu, jeevanulla vastu (aalu, pooccha) undaayal imasu. Malayalam-il rendum 'undu' dhaan, Japanese-il randu type. Sthalatham + ni + vastu + ga + aru/iru order.",
      ex: ["Muriyil TV undu.", "Schoolil vidyarthigal undu.", "Veettil pooccha undu."],
      mistake: "Jeevulla vastukalkku arimasu upayogikkalla (pooccha iru). Cheddikal, vandi — aru dhaan adhikavum. Shak undaayal aalu/mrukangalkkaayi 'iru' safe aanu." },
    { title: "Iku / Kuru / Kaeru — pokunnu / varunnu / thirichi varunnu",
      manglish: "Pokunna sthalam ni/e, engane pokunnu de, verb avasanam. 'Bus-il schoolilekku pokunnu' — Malayalam order exact aayi match aagum.",
      ex: ["Bus-il schoolilekku pokunnu.", "Chennai-yil ninnu Japanilekku varunnu.", "Veetilekku thirichu varunnu."],
      mistake: "'Kuru' parayunnavante dhishayil ninnu varum. Malayalam-ilum 'varunnu' ennu yathartha dhisha dhaan." },
    { title: "Tai — 'cheyyan aagraham'",
      manglish: "Verb stem + tai ennaal 'cheyyan aagraham'. Malayalam-il 'kazhikkaan', 'pokaan aagraham' pole. Taberu -> tabe + tai = tabetai. Iku -> iki + tai. Vastu venamengil hoshii (+ ga/no).",
      ex: ["Enikku unagi kazhikkaan ishtam aanu.", "Japanilekku pokaanam ennu aagraham.", "Enikku oru pusthakam venam (vastu)."],
      mistake: "'Tabetai masen' ennu parayalla. Tai thanne adjective aanu; negative = taku nai desu. Vastu venamengil hoshii upayogakkuka, tai verbinu maathram." },
    { title: "Te-form + Kudasai — 'dayavayi'",
      manglish: "Te-form 'pinnidu' ennu cherikkunna form aanu. + kudasai ennaal maryadyulla request: 'dayavayi ... cheyyuka'. Rules: -u verb: nomu -> nonde, kaku -> kaite, iku -> itte (exception!), kuru -> kite.",
      ex: ["Dayavayi irikkuka.", "Ithine kazhikkuka please.", "Koncham wait cheyyuka please."],
      mistake: "Te-form rule ella verbinum ore pole illa. Aadyam podhu verbukal maathram orkkuka: itte, kite, nonde, kaite, mite (miru -> mite)." },
    { title: "Kara ~ made, yori — ninnu / vare / vida",
      manglish: "Malayalam pattern pole: '9 ninnu 5 vare', 'Chennai-yil ninnu Tokyo thanuppu'. Japanese-ilum apole dhaan: thudakkam kara, avasanam made, thulana yori.",
      ex: ["9 manikku ninnu 5 mani vare pani cheyyunnu.", "Tokyo Chennai-yil ninnu thanuppu aanu.", "Naaleykku ninnu Japanese padikkunnu."],
      mistake: "Thulana yil noun order: standard (wa) aadyam, thulana cheyyunna + yori randu, adjective avasanam." }
  ];

  M.phrases = [
    ["Modhal kaanalil namaskaaram (first meet).", "Ente peru ********** aanu. (ivide nee peru parayu)",
     "Njan Chennai-yil ninnu vannu.", "Japanilekku swagatham (welcome).",
     "Enne kurichu manasilaakkuka, nannaayirikkum.", "Valare nandri."],
    ["Kshamikkuka, menu vennam please.", "Ithaa (ithu dhaan).", "Unagi tharuka please.",
     "Kudikkaan enthaanu venam?", "Chaaya tharuka.",
     "Kazhikkaan thudangunnu — nandri bhavathodu.", "Bhojanam super. Valare tasty!"],
    ["Kshamikkuka, station evide aanu?", "Avide aanu (dooram).", "Tokyo vare ethra charge?",
     "Aayiram yen (1000 yen).", "Valare nandri."],
    ["Ithu ethra vila?", "Moonu nooru yen.", "Koncham vila adhikam aanu?",
     "Koncham kurachu tharam nookku.", "Appol, ithu tharuka.", "Valare nandri."],
    ["Suprabhatham. Nalla kaalam allae?", "Athe, appole dhaan.", "Kshamikkuka, koncham kettukolka.",
     "Kuzhappamilla nookku, ok.", "Valare nandri. Enikku Japanese ishtam aanu."]
  ];

  /* ---- attach to D ---- */
  D.kana.forEach(function (k, i) { k[5] = M.kana[i] || k[3]; });
  D.combos.forEach(function (c, i) { c.mlNote = M.combos[i] || c.note; });
  D.particles.forEach(function (p) {
    var m = M.particles[p.id]; if (!m) return;
    p.manglish = m.manglish; p.malayalam = m.malayalam; p.mistakeMl = m.mistake;
    (p.examples || []).forEach(function (ex, j) { ex.ml = (m.ex && m.ex[j]) || ex.ta; });
  });
  D.particleQuiz.forEach(function (q, i) { q.explainMl = M.particleQuiz[i] || q.explain; });
  D.builders.forEach(function (b, i) {
    var m = M.builders[i]; if (!m) return;
    b.mlTitle = m.title; b.mlFocus = m.focus; b.mlNote = m.note;
    (b.jp || []).forEach(function (x, j) { x.ml = (m.jpGloss || [])[j] || x.ta; });
    (b.jp2 || []).forEach(function (x, j) { x.ml = (m.jp2Gloss || [])[j] || x.ta; });
    b.ml = (m.line || []).map(function (x) { return { role: x.role, jp: x.text, p: !!x.p }; });
    if (m.line2) b.ml2 = m.line2.map(function (x) { return { role: x.role, jp: x.text, p: !!x.p }; });
  });
  D.vocab.forEach(function (v, i) { v.ml = M.vocab[i] || v.ta; });
  D.kanji.forEach(function (k, i) { k.ml = M.kanji[i] || k.ta; });
  D.grammar.forEach(function (g, i) {
    var m = M.grammar[i]; if (!m) return;
    g.titleMl = m.title; g.manglish = m.manglish; g.mistakeMl = m.mistake;
    (g.examples || []).forEach(function (ex, j) { ex.ml = (m.ex && m.ex[j]) || ex.ta; });
  });
  D.phrases.forEach(function (s, i) {
    (s.lines || []).forEach(function (l, j) { l.ml = (M.phrases[i] && M.phrases[i][j]) || l.ta; });
  });
})();
