/* Nepali (Nepglish) layer — parallel to the Tanglish/Hinglish/Manglish layers.
   Loaded after malayalam.js; attaches the Nepali fields by index or id so the
   other languages stay untouched. Kana hints go at array index 6. */
(function () {
  var D = window.N5DATA;
  if (!D) return;
  var N = window.N5NEPALI = {};

  N.kana = [
    "aama ko 'a' jasto", "ichchha ko chhoto 'i' jasto", "udaas ko 'u' — oth gol parnu, tanne hoina",
    "ek ko 'e' jasto", "om ko 'o' jasto", "kaam ko 'ka' jasto",
    "kina ko 'ki' jasto", "kukhur ko 'ku' jasto", "'ke' — 'ke garne' ko 'ke' jasto, khula cha",
    "kotha ko 'ko' jasto", "saanu ko 'sa' jasto", "Nepali ma 'shi' chhuttai hundaina. Angrezi 'ship' ko 'sh' + i jasto",
    "sukha ko 'su' jasto", "sera ko 'se' jasto", "sone ko 'so' jasto",
    "taal ko halka 'ta' — Japanese ko 'ta' naram chha", "Nepali ma yasto sound chhaina. 'chi' chhoto bhannus, 'chee' tanne hoina",
    "Nepali ma chhaina. 'tsu' sangai bhannus, jibro daant ma", "tel ko 'te' jasto", "tokri ko 'to' jasto",
    "naam ko 'na' jasto", "nilo ko 'ni' jasto", "'nu' — sidda bhannus", "ne — pachhi 'ne' particle pani aauchha",
    "note ko 'no' jasto", "haat ko 'ha' jasto — particle bhaye 'wa' padhna parcha!", "himal ko 'hi' jasto",
    "Nepali ma chhaina. 'hu' hoina, halka hawa udauda 'fu'", "'he' chhuttai ho — particle bhaye 'e'",
    "hola ko 'ho' jasto", "mama ko 'ma' jasto", "mitho ko 'mi' jasto", "mukh ko 'mu' jasto",
    "mero ko 'me' jasto", "moti ko 'mo' jasto", "yaad ko 'ya' jasto", "yug ko 'yu' jasto", "yog ko 'yo' jasto",
    "raat ko halka 'ra' — jibroko tauko mathi lagaaunus", "'ri' — sidda bhannus", "rukh ko 'ru' jasto",
    "'are' jasto 're'", "roti ko 'ro' jasto", "'wa' — sidda bhannus",
    "dherai kam prayog. Particle ma awaaz 'o' matra", "naak ko 'n' jasto — shabda ko antya ma pani aauchha"
  ];

  N.combos = [
    "ka row + dakuten. 'ga' Nepali ko 'ga' jasto.",
    "sa row + dakuten. 'ji' Nepali ma chha — 'jít' ko 'ji'. 'zu' ajeeb lagchha, sidha bhannus.",
    "ta row + dakuten. ぢ づ dherai birala prayog, 'ji zu' nai sunincha badhi.",
    "ha row + dakuten. ha ba ma badlinchha.",
    "ha row + handakuten (゜). pa sound. Nepali ko 'pa' jasto.",
    "Sano ya/yu/yo sanga milne combo. Nepali ma sidha yasto chhaina.",
    "shi + sano ya/yu/yo. 'sha' — 'shaam' ko 'sha' prayas garnus.",
    "chi + combo. Nepali ko 'cha' jasto — 'chaa'.",
    "na/ri row ka combo haru."
  ];

  N.particles = {
    wa: {
      nepglish: "Vakya ke bare ma ho bhanera set garne chinha. 'Yo vishayaka bare ma bhanna lagchhu' bhanne artha. Nepali ma pani pahile vishaya lyaera pachhi tyasbare bolchhaun — thik tyastai. Yasiko sidha anuwad hundaina, yo vishayako chinha ho.",
      nepali: "Nepali ma suffix lagdaina. 'Ma euta vidyarthi hun' sidha bhanchhaun. Japanese ma watashilai vishaya set garna wa lagchha. Nepali le pani aksar karta chhoddaina, Japanese le pani aksar wa hatauna sakchha (vaikalpik).",
      mistake: "Nepali trap: wa = '-pani' hoina! Wa = vishaya. 'Pani' bhaneko mo. Tyesai le watashi wa = mero bare ma..., watashi mo = malai pani.",
      ex: ["Mero bare ma — ma euta vidyarthi hun.", "Yasika bare ma — yo euta kitab ho.", "Sushi ko bare ma — swadilo chha."]
    },
    ga: {
      nepglish: "'Ko / ke?' prashnako uttar ma aauchha. Naya kartalai parichaya garaunchha. Purano vishaya wa, naya spotlight ga. 'Chha' (astitva) vakya ma pani ga aauchha.",
      nepali: "Nepali ma 'ko aayo?' ko uttar: 'Tanaka nai aayo.' Tyo 'nai' wala joda ga jasto ho. 'Kotha ma biralo chha' — biralo karta ga ho.",
      mistake: "Wa vs ga ko bhram Nepali sikneko No.1 galti ho. Vishaya set garna wa, ko/ke ko uttar ma ga.",
      ex: ["Ko aayo? — Tanaka nai aayo.", "Kotha ma euta biralo chha.", "Pani pariraheko chha. (bharkhar dekhen)"]
    },
    o: {
      nepglish: "Kriya le ke garchha, tyo chij ko pachhi lagchha. 'Unagi khana chahan chhu' ma unagi karma ho. Japanese ma pani kriya agadi karma + o aauchha. Nepali kram pani eutai ho!",
      nepali: "Nepali '-lai' sanga sidha barabar: kitab-lai = hon o. Nepali ma suffix chipkira aauchha, Japanese ma chhuttai shabda ko rup ma — yati nai farak ho.",
      mistake: "Angrezi kram nalagaaunus: 'taberu unagi' nabhannuhos. Japanese + Nepali duwai ma karma pahile, kriya antya ma.",
      ex: ["Kitab-lai padhdai chhu.", "Malai unagi khana chha.", "Pani-lai piunchhu."]
    },
    ni: {
      nepglish: "Tinnu prayog: (1) Jaane thaun / dine manche — school, shikshaklai. (2) Sahi samaya — 7 baje. (3) Chij kaha chha — kotha ma. Sabailai 'euta point ma pugne' samjhanuhos.",
      nepali: "(1)(2) Nepali '-lai / samaya ma': school janchhu, 7 baje. (3) Nepali '-ma': kotha ma chha. Nepali ma dui pratyaya, Japanese ma eutai ni — prasang ma bujhinechha.",
      mistake: "De sanga bhram nagarnuhos. Ni = antya bindu (pugne thaun). De = kaam hune thaun. 'School janchhu' (ni) vs 'School ma padhchhu' (de).",
      ex: ["School janchhu.", "Shikshaklai kitab dinchhu.", "7 baje uthchhu.", "Kotha ma TV chha."]
    },
    e: {
      nepglish: "'Disha tira' janchhu bhanne artha. Pugne ho ki hoina, tyo mukhya hoina — disha nai mukhya ho. Jaane kriya sanga ni/e dui pani auna sakchha, artha alikati badlinchha.",
      nepali: "Nepali '-tira': school tira janchhu, Japan jana chha. Disha matra.",
      mistake: "'He' nabhannuhos! Particle e ko awaz 'e' ho. Ra jaane/aune kriya ma ni sanga sagarnu sakchha; suruaati star ma dui thik chhan.",
      ex: ["School tira janchhu (disha).", "Japan jana chahan chhu."]
    },
    de: {
      nepglish: "Dui prayog: (1) Kaam hune thaun — Tokyo ma kaam garchhu. (2) Kasari garchha — bus ma janchhu, kalam le lekchhu. Nepali ma duwai aksar '-ma / -le' hun chhan.",
      nepali: "Thaun: '-ma' (Tokyo ma, school ma). Sadhan: '-le / -bata' (kalama le). Japanese ko de duwailai samauchha.",
      mistake: "Ni vs de: school JANCHHU (ni, gaantavya) vs school MA padhchhu (de, kaam tyahi). Yahi mukhya farak ho.",
      ex: ["Tokyo ma kaam garchhu.", "School ma kitab padhchhu.", "Bus ma janchhu."]
    },
    to: {
      nepglish: "Noun suchi garna 'ra', manche sanga bhaye 'sanga'. Nepali ma duwai '-ra / -sanga' jasto chhan.",
      nepali: "Suchi: Nepali '-ra' (kitab ra kalam). Sanga: '-sanga' (shikshak sanga bolchhu).",
      mistake: "To lai vakya/kriya jodna prayog nagarnuhos. Noun lai noun matra. Kriya jodna arko rup aauchha (pachhillo star ma).",
      ex: ["Kitab ra kalam.", "Shikshak sanga bolchhu.", "Sathi sanga station tira janchhu."]
    },
    mo: {
      nepglish: "'Mai le pani' Nepali ma bhanchhaun ni, tyahi mo ho. Vishaya wa ko satta 'pani' bhanne artha chahiyo bhane mo lagaaunus.",
      nepali: "Sidha barabar: Nepali '-pani'. Ma pani = watashi mo. Kitab pani = hon mo. Nepali pratyaya, Japanese chhuttai shabda.",
      mistake: "Wa/pani ko bhram yahi aauchha. Wa = vishaya (bare ma), Mo = -pani (pani). 'Watashi mo' = malai pani, 'watashi wa' ≠ malai pani.",
      ex: ["Ma pani euta vidyarthi hun.", "Yo pani euta kitab ho.", "Malai pani Japan jana chha."]
    },
    no: {
      nepglish: "'Mero gaadi', 'Japan ko gaadi' bhanchhaun ni. Japanese ma pahilo noun + no + dosro noun. Kram Nepali jasto nai ho: malik pahile, chij pachhi.",
      nepali: "Nepali '-ko/-ki/-ke': mero gaadi = watashi no kuruma. 'ko' sanga barabar Japanese no. Nepali bolne haruko lagi dherai sajilo!",
      mistake: "Angrezi kram (car of mine) nalagaaunus. Japanese/Nepali eutai ho: visheshan pahile. Watashi no kuruma = mero gaadi.",
      ex: ["Yo mero gaadi ho.", "Japan ko gaadi.", "Vidyarthiko kitab."]
    },
    kara: {
      nepglish: "'Yaha dekhi' suruaat. Thaun (place) ma pani samaya ma pani (9 baje dekhi kaksha) aauchha.",
      nepali: "Nepali '-bata / -dekhi': Chennai bata, bihana dekhi. Sidha barabar.",
      mistake: "Kara ko jodi made (samma) ho. 'Kara ... made ...' = 'dekhi ... samma ...' Nepali dhancha thik tyahi ho.",
      ex: ["Chennai bata aayen.", "Bholi dekhi kaam garchhu.", "9 baje dekhi padhchhu."]
    },
    made: {
      nepglish: "'Samma' Nepali ma bhanchhaun. Kaha samma, kati samaya samma, bhanna made.",
      nepali: "Nepali '-samma': station samma hidein, 5 baje samma kaam. Sidha barabar.",
      mistake: "Kara (dekhi) made (samma) jodilai samjhanuhos: '9ji kara 5ji made' = 9 dekhi 5 samma.",
      ex: ["Station samma hidchhu.", "5 baje samma kaam garchhu."]
    },
    yori: {
      nepglish: "'Bhanda' Nepali ma bhanchhaun. A wa B yori ... = A, B bhanda ... Udaharan: Tokyo, Chennai bhanda chiso chha.",
      nepali: "Nepali '-bhanda': Chennai bhanda Tokyo chiso. Japanese kram alikati farak chha: tulana garine (B) + yori, pachhi visheshan.",
      mistake: "Yori agadi tulana garine noun aauchha, pachhi visheshan. 'Chennai yori samui Tokyo' Angrezi kram nalagaaunus.",
      ex: ["Tokyo Chennai bhanda chiso chha.", "Yo tysbhanda mahango chha."]
    },
    ka: {
      nepglish: "Vakya ko antya ma ka jodnu.hos, vakya prashna banchha. Nepali ma prashna bhane awaz badlinchha (aayo?), Japanese ma ka le spashta chinha lagauchha.",
      nepali: "Nepali prashna swor '-ho?' jasto mahasusa: 'vidyarthi ho?', 'aayau?' Japanese vakya ko antya ma ka.",
      mistake: "Lekhieko '?' huna sakchha, bolieko Japanese ma ka nai prashnako chinha ho. Ka bina prashna swor nalagaaunus.",
      ex: ["Vidyarthi ho?", "Kahan bata aayau?"]
    },
    ne: {
      nepglish: "'Hoina ra?' Nepali wala mahasusa. Sunnelai huncha bhanera raji garauna antya ma bhanchha. Dherai maitri bhawa.",
      nepali: "Nepali tag '-ni?': 'Ramro mausam chha ni?', 'swadilo chha ni?' Thik tyastai ne ho.",
      mistake: "Aupacharik lekai ma dherai prayog nagarnuhos. Casual kurakaniko lagi uttam.",
      ex: ["Ramro mausam chha ni?", "Swadilo chha ni?"]
    },
    yo: {
      nepglish: "'Hernuhos, yo nai ho' Nepali ma bhanchhaun ni, tyo mahasusa. Sunnelai naya jankari jod sanga bhanna yo.",
      nepali: "Nepali 'nai/hera': 'Yo kitab nai ho hera.' Japanese yo tyahi joda ho.",
      mistake: "Eutai vakya ma ne ra yo duwai milayera prayog nagarnuhos. Euta swor channuhos.",
      ex: ["Yo kitab nai ho, hera.", "Bholi bida ho, hera."]
    },
    shika: {
      nepglish: "'Matra' bhanchhaun. Japanese ma shika sanga nakaratmak kriya aauchha: 'yasai shika tabemasen' = tarkari matra khanchhu, aru kehi khadina.",
      nepali: "Nepali: 'tarkari matra khanchhu / khandina aru' jasto nakaratmak bhawna. Japanese vyakaranma nakaratmak aniwarya chha.",
      mistake: "Shika sanga nakaratmak kriya/predicate chahinchha. 'Yasai shika tabemasen' ko artha 'tarkari matra khanchhu' ho, 'tarkari khadina' hoina.",
      ex: ["Ma tarkari matra khanchhu (aru khandina)."]
    }
  };

  N.particleQuiz = [
    "Vishaya set garna wa. 'Mero bare ma, ma vidyarthi hun.' Mo lagaye 'malai pani' banchha.",
    "'Ko aayo?' prashnako uttarko spotlight ga. Dare = ko, tyaspachhi nai ga aauchha.",
    "Karma chinha o. Nepali '-lai' jasto: kitab-lai padhchhu.",
    "Dine manchelai '-lai': shikshaklai kitab dinchhu.",
    "Kaam hune thaun de. Tokyo ma kaam garchhu.",
    "Sadhan (kasari janchha) = de. Bus ma janchhu.",
    "Manche sanga bhaye to (sanga). Sathi sanga janchhu.",
    "'Malai pani Japan jana chha' — pani bhaneko mo. Nepali '-pani'.",
    "Mero gaadi. Nepali '-ko' = Japanese no.",
    "'Dekhi/bata' = kara. Chennai bata aayen.",
    "'Samma' = made. Station samma hidchhu.",
    "'Bhanda' = yori. Chennai bhanda Tokyo chiso chha.",
    "Sahi samaya point ni. 7 baje.",
    "School ma padhchhu (kaam tyahi) = de. School janchhu bhane ni.",
    "Prashnako antya ma ka. Sahii vakya: 'Gakusei desu ka?' — ka nai prashnako chinha ho.",
    "Shika + nakaratmak kriya = matra. 'Tarkari matra khanchhu'."
  ];

  N.builders = [
    { title: "School janchhu", focus: "ni vs de", note: "Jaane thaun ni, kaam hune thaun de. Dui vakya hera.",
      jpGloss: ["ma", "school", "janchhu"],
      line: [{ role: "Subject", text: "Ma" }, { role: "Destination", text: "school", p: true }, { role: "Verb", text: "janchhu" }],
      jp2Gloss: ["ma", "school ma", "kitab lai", "padhchhu"],
      line2: [{ role: "Subject", text: "Ma" }, { role: "Place", text: "school ma", p: true }, { role: "Object", text: "kitab lai" }, { role: "Verb", text: "padhchhu" }] },
    { title: "Tokyo ma kaam", focus: "de — kaam hune thaun", note: "Kaam hune thaun de ho. Dui vakya hera.",
      jpGloss: ["ma", "Tokyo ma", "kaam garchhu"],
      line: [{ role: "Subject", text: "Ma" }, { role: "Place", text: "Tokyo ma", p: true }, { role: "Verb", text: "kaam garchhu" }],
      jp2Gloss: ["u", "karyalaya ma", "kaam garchha"],
      line2: [{ role: "Subject", text: "U" }, { role: "Place", text: "karyalaya ma", p: true }, { role: "Verb", text: "kaam garchha" }] },
    { title: "Bus ma school", focus: "de (sadhan) + e/ni (disha)", note: "",
      jpGloss: ["ma", "bus ma", "school tira", "janchhu"],
      line: [{ role: "Subject", text: "Ma" }, { role: "Means", text: "bus ma", p: true }, { role: "Direction", text: "school tira", p: true }, { role: "Verb", text: "janchhu" }] },
    { title: "Shikshak sanga bolchhu", focus: "to — sangai manche", note: "",
      jpGloss: ["ma", "shikshak sanga", "bolchhu"],
      line: [{ role: "Subject", text: "Ma" }, { role: "With", text: "shikshak sanga", p: true }, { role: "Verb", text: "bolchhu" }] },
    { title: "Mero kitab", focus: "no — ko/ki/ke", note: "",
      jpGloss: ["yo", "mero", "gaadi"],
      line: [{ role: "This", text: "Yo" }, { role: "Owner", text: "mero", p: true }, { role: "Thing", text: "gaadi" }] }
  ];

  /* vocab Nepali glosses — aligned with D.vocabRaw order (186) */
  N.vocab = [
    "Bihan ko namaskar, vinamrata purbak", "Namaskar (deuso)", "Beluka ko namaskar",
    "Subha ratri, ramrari sutnuhos", "Dhanyabaad (sadharan)", "Dherai dhanyabaad (vinamra)",
    "Maaf garnuhos / alikati sunnuhos", "Kripaya (nivedanma)", "Huncha / ho", "Hoina",
    "Phari vetounla, bye", "Khana khaanu agadi bhannu", "Khana khaepachi dhanyabaad",
    "Ma", "Tapai (dherai prayog nagarnuhos — naam prayog garnuhos)", "U (keto / premi)",
    "U (keti / premika)", "Shikshak / guru", "Vidyarthi", "Saathi",
    "Company ma kaam garne manche", "Japani manche", "Shri / samman suchak pratyaya — Tanaka-san",
    "Ek", "Dui", "Tin", "Char", "Paanch", "Chhah", "Saat", "Aath", "Nau", "Das",
    "Saya", "Hajar", "Das hajar", "Aaja", "Bholi (aune)", "Hijo (biteksiko)", "Ahile",
    "Dainik", "Baje counter — 7ji = 7 baje", "Minute counter",
    "Sombar", "Mangalbar", "Budhabar", "Bihibar", "Shukrabar", "Shanibar", "Aitabar",
    "Pariwar", "Mero buba (afno bubako lagi vinamra shabda)", "Meri aama",
    "Tapainko buba / buba sammanpurvak", "Tapainki aama", "Mero dai", "Meri didi",
    "Mero bhai", "Meri bahini", "Bachcha", "Tauko", "Aankha", "Kaan",
    "Naak / phool (prasanga herne)", "Mukh", "Haat", "Khautta", "Aunla",
    "Bhaat / khana", "Sushi", "Unagi machha (Japan vishesh)", "Ramen noodle soup",
    "Kari (sambhar jasto style)", "Paani", "Chiya", "Coffee",
    "Gaiko maasu (beef)", "Sungurko maasu (pork)", "Kukhurako maasu (chicken)", "Anda",
    "Machha", "Phal", "Syau", "Suntala jasto sano phal", "Tarkari", "Pau (Portuguese bata)",
    "School", "College", "Company / karyalaya", "Station", "Ghar", "Kotha",
    "Bhansakotha", "Table / padhne table", "Kursi", "Dhoka (loan shabda)", "Jhyal",
    "Kitab", "Gaadi", "Bus", "Rail", "Hawaai jahaj", "Taxi", "Supermarket",
    "24 ghanta khuleko pasal", "Aspatal", "Bank", "Pustakalaya", "Kaksha",
    "Khanu", "Piunu", "Janu", "Aunu", "Pharkinu (ghar janu)", "Hernu", "Sunnu / sodhnu",
    "Lekhnu", "Padhnu", "Kinnu", "Bechnu", "Banaunu", "Kaam garnu", "Adhyayan garnu",
    "Uthnu", "Sutnu", "Khelnu", "Paudi khelnu", "Bolnu", "Bhetnu",
    "Aaram garnu / bida linu", "Hindnu",
    "Garam (mausam)", "Chiso (mausam)", "Chhoda chiso", "Halka garam",
    "Swadilo", "Mahango / aglo", "Sasto", "Thulo", "Sano", "Naya",
    "Purano (chij)", "Vyakta / dherai kaam", "Ramailo", "Garho",
    "Sajilo / dayalu manche", "Pharakilo thaun", "Ujyalo", "Andhyaro", "Khatarnak",
    "Shanta", "Sajilo prayogko lagi", "Swastha / urjawan", "Phursad samaya",
    "Thik chha", "Manparchha", "Manpardaina",
    "Sipalu (sip)", "Ramrari garna sakdaina",
    "Mausam", "Barsha", "Hiun", "Hawa", "Samudra", "Pahaad", "Khola", "Aakash", "Baadal",
    "Surya", "Chandra", "Phool", "Rukh", "Basanta ritu", "Garmi ritu", "Patjhar ritu", "Jado ritu",
    "Pariksha / test", "Pariksha (JLPT)", "Kaam / jagir", "Shabda / bhasha", "Japani bhasha",
    "Angrezi bhasha", "Euta shabda (vocab)", "Kalam", "Pencil", "Copy (notebook)"
  ];

  /* kanji Nepali meanings — aligned with D.kanjiRaw order (74) */
  N.kanji = [
    "Din / surya", "Mahina / chandra", "Aago", "Paani", "Rukh", "Sun / paisa", "Mato", "Pahaad",
    "Khola", "Dhan khet", "Aakash / swarga", "Barsha", "Hiun", "Aakash / khali",
    "Bijuli", "Gaadi", "Padhne / sikne", "Jeevan / vidyarthi", "Bhasha", "Desh", "Manche",
    "Purush", "Mahila", "Bachcha", "Buba", "Aama", "Dai", "Bhai", "Didi",
    "Bahini", "Saathi", "Thulo", "Sano", "Bichha", "Aglo / mahango",
    "Sasto / shanta", "Naya", "Purano", "Ahile", "Bholi", "Hijo", "Aaja",
    "Hafta", "Samaya", "Minute / hissa", "Ke", "Ko", "Ma", "Hernu", "Sunnu",
    "Padhnu", "Lekhnu", "Janu", "Aunu", "Pharkinu", "Khanu", "Piunu", "Kinnu", "Bechnu",
    "Kaam garnu", "Aaram / bida", "Bhetnu", "Bolnu", "Siknu", "Station", "Pasal", "Ghar",
    "Kotha (2 kanji)", "Company (2 kanji)", "Haat", "Khautta", "Aankha", "Kaan", "Mukh"
  ];

  /* grammar lessons — aligned with D.grammar order; ex aligns with examples */
  N.grammar = [
    { title: "Desu — 'yo nai ho' bhane form",
      nepglish: "'Ma euta vidyarthi hun' bhanna Japanese ma desu jodnuhos. Desu = vinamra 'ho/hun'. Nepali ma 'ho' antya ma aauchha, Japanese ma pani desu antya ma — artha sidha 'ho' bhanera bujhnuhos.",
      ex: ["Ma euta vidyarthi hun.", "Yo euta kitab ho.", "Tyo euta gaadi ho."],
      mistake: "Desu lai Angrezi 'is' jastai shabda-shabda anuwad nagarnuhos. Vakya ko antya ma nai aauchha, Nepali jasto nai ho." },
    { title: "Prashna — ka + prashna shabdaharu",
      nepglish: "Vakya ko antya ma ka jodda prashna sakinchha. Pachhi prashna shabdaharu: doko = kaha, dare = ko, nani = ke, itsu = kahile. Nepali ma prashna shabda agadi aauchha, thaun alikati badlinchha.",
      ex: ["Vidyarthi ho?", "Kaha bata aayau?", "Ahile kati baje ho?"],
      mistake: "Ka bina '?' matra rakhdai ma Japanese prashna bandaina. Boleko ma ka aniwarya jasto chha." },
    { title: "Masu kriya — vinamra kaam, kriya antya ma",
      nepglish: "Kriya + masu = vinamra vartaman/bhavishya. 'Khandai chhu / khanchhu' duwai masu nai ho, prasang le thaha huncha. Kram: karta, karma, kriya — Nepali jasto thik chha.",
      ex: ["Ma bhaat khanchhu.", "U school tira janchha.", "Vidyarthi kitab padhchha."],
      mistake: "Angrezi jasto kriya bich ma nalagaaunus. Kriya sadai antya ma. Karma bhaye o chinha lagaaunus." },
    { title: "Nai — 'chaina / gardina' nakaratmak",
      nepglish: "'Khadina' bhane kriya + masen. Casual ma nai ma sakinchha. Nepali ma 'chaina' kriya pachhi aauchha, Japanese ma pani thik tyastai ho.",
      ex: ["Ma sushi khadina.", "Aaja jandalina.", "Paani chaina."],
      mistake: "Shika aayera nakaratmak aniwarya chha (particle path hernuhos). Noun nakaratmak 'ja arimasen' aupacharik ho — suruaati ko lagi tabemasen dhancha paryapta chha." },
    { title: "Biteko — 'khayen / aayen'",
      nepglish: "Biteko vinamra bhane masu ko satta mashita. 'Gayen, aayen, padhen' sabai kriya ko antya badlinchha. i-visheshan biteko ma -katta (atsui -> atsukatta), na-adj/noun biteko ma deshita.",
      ex: ["Hijo station gayen.", "Kitab padhens.", "Hijo dherai garma thiyo."],
      mistake: "Hijo jasta samaya shabda pahile rakhna sakinchha (kinou ...). Nepali ma pani 'hijo' pahile nai aauchha — sajilo chha." },
    { title: "Viseshan — i-adj ra na-adj",
      nepglish: "Dui prakar: i-adj (oishii, takai) sidha desu sanga jodinchha. na-adj (suki, genki) sanga na najodnuhos, sidha desu lagaaunus. 'Suki desu' = manparchha. 'Oishii desu' = swadilo chha.",
      ex: ["Sushi swadilo chha.", "Yo pasal shanta chha.", "Malai biralo manparchha."],
      mistake: "'Suki-na desu' nabhannuhos. na-adj + desu ko antya ma na aaudaina. Noun agadi matra na aauchha (suki na hon)." },
    { title: "Arimasu / Imasu — 'chha'",
      nepglish: "Chij bhaye arimasu, jeewit chij (manche, biralo) bhaye imasu. Nepali ma duwai 'chha' nai ho, Japanese ma dui prakar. Thaun + ni + chij + ga + aru/iru ko kram.",
      ex: ["Kotha ma TV chha.", "School ma vidyarthi haru chhan.", "Ghar ma biralo chha."],
      mistake: "Jeewit chij ko lagi arimasu prayog nagarnuhos (biralo iru). Botbiruwa, gaadi — aru nai badhi. Shanka bhaye manche/janawar ko lagi 'iru' surakshit chha." },
    { title: "Iku / Kuru / Kaeru — janchha / aauchha / pharkinchha",
      nepglish: "Jaane thaun ni/e, kasari janchha de, kriya antya ma. 'Bus ma school tira janchhu' — Nepali kram thik milchha.",
      ex: ["Bus ma school tira janchhu.", "Chennai bata Japan aauchhu.", "Ghar farkinchhu."],
      mistake: "'Kuru' bolneko disha bata aauchha. Nepali ma pani 'aunchhu' bhaneko wastawik disha nai ho." },
    { title: "Tai — 'garna chahanchhu'",
      nepglish: "Kriya stem + tai bhaneko 'garna iccha'. Nepali ma 'khana chahan chhu, jana chahan chhu' jasto. Taberu -> tabe + tai = tabetai. Iku -> iki + tai. Chij chahiyo bhane hoshii (+ ga/no) lagchha.",
      ex: ["Malai unagi khana chha.", "Japan jana chahan chhu.", "Malai euta kitab chahiyo (chij)."],
      mistake: "'Tabetai masen' nabhannuhos. Tai afro visheshan ho; nakaratmak = taku nai desu. Chij chahiyo bhane hoshii prayog garnuhos, tai kriya ko lagi matra." },
    { title: "Te-form + Kudasai — 'kripaya'",
      nepglish: "Te-form 'pachhi' jodne rup ho. + kudasai bhaneko vinamra nivedan: 'kripaya ... garnuhos'. Niyam: -u kriya: nomu -> nonde, kaku -> kaite, iku -> itte (apawad!), kuru -> kite.",
      ex: ["Kripaya basnuhos.", "Yo khanuhos please.", "Alikati parkhnuhos please."],
      mistake: "Te-form ka niyam sabai kriya ma eutai hundaina. Pahile sajha kriya haru matra samjhanuhos: itte, kite, nonde, kaite, mite (miru -> mite)." },
    { title: "Kara ~ made, yori — bata / samma / bhanda",
      nepglish: "Nepali dhancha nai ho: '9 dekhi 5 samma', 'Chennai bhanda Tokyo chiso'. Japanese ma pani tyastai: suruaat kara, antya made, tulana yori.",
      ex: ["9 baje dekhi 5 baje samma kaam garchhu.", "Tokyo Chennai bhanda chiso chha.", "Bholi dekhi Japani sikchhu."],
      mistake: "Tulanama nounko kram: manak (wa) pahile, jasko sanga tulana garine + yori dosro, visheshan antya ma." }
  ];

  N.phrases = [
    ["Pahilo bhet ma namaskar (first meet).", "Mero naam ********** ho. (yaha afno naam bhannuhos)",
     "Ma Chennai bata aayen.", "Japan ma swagat chha (welcome).",
     "Tapai malai chinnuhuncha, ramro huncha.", "Dherai dhanyabaad."],
    ["Maaf garnuhos, menu dinuhos please.", "Yo linuhos (yo nai ho).", "Unagi dinuhos please.",
     "Piune chij ke line huncha?", "Chiya dinuhos.",
     "Khana suru garchhu — dhanyabaadko bhawana sanga.", "Khana dherai ramro thiyo. Dherai swadilo!"],
    ["Maaf garnuhos, station kaha chha?", "Tyaha chha (tadha).", "Tokyo samma kati paisa lagchha?",
     "Hajar yen (1000 yen).", "Dherai dhanyabaad."],
    ["Yo kati ko ho?", "Tin saya yen.", "Alikati mahango chha ni?",
     "Alikati ghataidinchhu hera.", "Bhane, yo dinuhos.", "Dherai dhanyabaad."],
    ["Shubha bihan. Ramailo mausam chha ni?", "Huncha, tyastai ho.", "Maaf garnuhos, alikati sunnuhos.",
     "Kehi chaina hera, thik chha.", "Dherai dhanyabaad. Malai Japani manparchha."]
  ];

  /* ---- attach to D ---- */
  D.kana.forEach(function (k, i) { k[6] = N.kana[i] || k[3]; });
  D.combos.forEach(function (c, i) { c.neNote = N.combos[i] || c.note; });
  D.particles.forEach(function (p) {
    var n = N.particles[p.id]; if (!n) return;
    p.nepglish = n.nepglish; p.nepali = n.nepali; p.mistakeNe = n.mistake;
    (p.examples || []).forEach(function (ex, j) { ex.ne = (n.ex && n.ex[j]) || ex.ta; });
  });
  D.particleQuiz.forEach(function (q, i) { q.explainNe = N.particleQuiz[i] || q.explain; });
  D.builders.forEach(function (b, i) {
    var n = N.builders[i]; if (!n) return;
    b.neTitle = n.title; b.neFocus = n.focus; b.neNote = n.note;
    (b.jp || []).forEach(function (x, j) { x.ne = (n.jpGloss || [])[j] || x.ta; });
    (b.jp2 || []).forEach(function (x, j) { x.ne = (n.jp2Gloss || [])[j] || x.ta; });
    b.ne = (n.line || []).map(function (x) { return { role: x.role, jp: x.text, p: !!x.p }; });
    if (n.line2) b.ne2 = n.line2.map(function (x) { return { role: x.role, jp: x.text, p: !!x.p }; });
  });
  D.vocab.forEach(function (v, i) { v.ne = N.vocab[i] || v.ta; });
  D.kanji.forEach(function (k, i) { k.ne = N.kanji[i] || k.ta; });
  D.grammar.forEach(function (g, i) {
    var n = N.grammar[i]; if (!n) return;
    g.titleNe = n.title; g.nepglish = n.nepglish; g.mistakeNe = n.mistake;
    (g.examples || []).forEach(function (ex, j) { ex.ne = (n.ex && n.ex[j]) || ex.ta; });
  });
  D.phrases.forEach(function (s, i) {
    (s.lines || []).forEach(function (l, j) { l.ne = (N.phrases[i] && N.phrases[i][j]) || l.ta; });
  });
})();
