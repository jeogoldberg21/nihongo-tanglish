/* Hindi (Hinglish) layer — parallel to the Tanglish content in data.js.
   Loaded after data.js; attaches .hi / *Hi fields by index or id so the
   Tamil data stays untouched. app.js picks fields by the chosen language. */
(function () {
  var D = window.N5DATA;
  if (!D) return;
  var H = window.N5HINDI = {};

  /* kana hints — aligned with D.kana order */
  H.kana = [
    "aam ke 'a' jaisa", "imli ka chhota 'i'", "udaas ka 'u' — honth gol karo, lamba mat kheenchna",
    "ek ka 'e'", "om ka 'o'", "kaam ka 'ka'",
    "kiwi ka 'ki'", "kunji ka 'ku'", "Hindi mein alag 'ke' nahi hota, seedha 'ke' bolo",
    "koi ka 'ko'", "saal ka 'sa'", "Hindi mein alag 'shi' nahi hota. English 'ship' ka 'sh' + i jaisa",
    "subah ka 'su'", "seb ka 'se'", "sone ka 'so'",
    "taal ka halka 'ta' — Japanese ka 'ta' naram hota hai", "Hindi mein aisa sound nahi. 'chi' chhota sa bolo, 'chee' lamba nahi",
    "Hindi mein nahi hota. 'tsu' ek saath bolo, jeebh daant par", "tel ka 'te'", "tohfe ka 'to'",
    "naam ka 'na'", "neend ka 'ni'", "nuskhe ka 'nu'", "new ka 'ne' — baad mein ne particle bhi aayega",
    "note ka 'no'", "haath ka 'ha' — lekin particle ho to 'wa' padhna hai!", "hindi ka 'hi'",
    "Hindi mein nahi hota. 'hu' nahi, hawa ko halka phoonko — 'fu'", "'he' alag hai — particle ho to 'e' padhna hai",
    "ho gaya ka 'ho'", "maan ka 'ma'", "meethe ka 'mi'", "muskurahat ka 'mu'", "mehmaan ka 'me'",
    "moti ka 'mo'", "yaad ka 'ya'", "yuva ka 'yu'", "yog ka 'yo'",
    "raat ka halka 'ra' — jeebh ki nok upar lagao", "riwaayat ka 'ri'", "ruke ka 'ru'",
    "'are' ka 're'", "roti ka 'ro'", "waqt ka 'wa'",
    "aksar use nahi hota — particle mein sound sirf 'o'", "naak ka 'n' — shabd ke aakhir mein bhi aata hai"
  ];

  /* combo notes — aligned with D.combos order */
  H.combos = [
    "ka row + dakuten. 'ga' Hindi ke 'ga' jaisa.",
    "sa row + dakuten. 'ji' Hindi mein hai — 'jeet' ka 'ji'. 'zu' ajeeb lagega, seedha bolo.",
    "ta row + dakuten. ぢ づ bahut kam use hote hain, aksar 'ji zu' hi sunoge.",
    "ha row + dakuten. ha badal kar ba ho jata hai.",
    "ha row + handakuten (゜). pa sound. Hindi ke 'pa' jaisa.",
    "Chhota ya/yu/yo wala combo. Hindi ke 'kya' jaisa hi samjho.",
    "shi + chhota ya/yu/yo. 'sha' — 'shaam' ka 'sha' try karo.",
    "chi + combos. Hindi ke 'cha' jaisa — 'chaay'.",
    "na/ri row ke combos."
  ];

  /* particles — keyed by particle id; ex aligns with examples order */
  H.particles = {
    wa: {
      hinglish: "Sentence kis baare mein hai, ye set karne wala mark. 'Iske baare mein bolne wala hoon' wala matlab. Hindi mein hum bhi pehle topic laate hain, phir uspar bolte hain — bilkul waise hi. Iska direct translation nahi hota, ye topic ka mark hai.",
      hindi: "Hindi mein koi suffix nahi lagta. 'Main ek chhatra hoon' seedha bolte hain. Japanese mein watashi ko topic set karne ke liye wa lagta hai. Hindi bhi aksar subject ko nahi chhodti, Japanese bhi aksar wa hata sakti hai (optional).",
      mistake: "Hindi trap: wa = 'bhi' NAHI hai! Wa = topic. 'Bhi' matlab mo. To watashi wa = mere baare mein..., watashi mo = main bhi.",
      ex: ["Mere baare mein — main ek chhatra hoon.", "Iske baare mein — ye ek kitaab hai.", "Sushi ke baare mein — tasty hai."]
    },
    ga: {
      hinglish: "'Kaun / kya?' sawal ke jawab mein aata hai. Naye subject ko introduce karta hai. Purana topic wa, naya spotlight ga. 'Hai' (existence) wale sentence mein bhi ga aata hai.",
      hindi: "Hindi mein 'kaun aaya?' ka jawab: 'Tanaka hi aaya.' Woh 'hi' wala highlight ga jaisa hai. 'Kamre mein billi hai' — billi subject ga hai.",
      mistake: "Wa vs ga ka confusion Hindi learners ki No.1 galti hai. Topic set karna ho to wa, 'kaun/kya' ke jawab mein ga.",
      ex: ["Kaun aaya? — Tanaka hi aaya.", "Kamre mein ek billi hai.", "Baarish ho rahi hai. (abhi dhyaan gaya)"]
    },
    o: {
      hinglish: "Verb jo kaam kar raha hai, us cheez ke peeche lagta hai. 'Unagi khana chahta hoon' mein unagi object hai. Japanese mein bhi verb se pehle object + o aata hai. Hindi order bhi same hai!",
      hindi: "Hindi ke '-ko' ke barabar: kitaab-ko = hon o. Hindi mein suffix chipak kar aata hai, Japanese mein alag shabd ke roop mein — bas yehi farak hai.",
      mistake: "English order mat lagao: 'taberu unagi' mat bolo. Japanese + Hindi dono mein object pehle, verb aakhir mein.",
      ex: ["Kitaab-ko padh raha hoon.", "Mujhe unagi khana hai.", "Paani-ko pee raha hoon."]
    },
    ni: {
      hinglish: "Teen use: (1) Jaane ki jagah / dene wala vyakti — school ko, teacher ko. (2) Sahi samay — 7 baje. (3) Koi cheez kahaan hai — kamre mein. Sab ko 'ek point par pahunchna' yaad rakho.",
      hindi: "(1)(2) Hindi '-ko / samay par': school ja raha hoon, 7 baje. (3) Hindi '-mein': kamre mein hai. Hindi mein do suffix, Japanese mein ek hi ni — context se samajh jayega.",
      mistake: "De se confuse mat hona. Ni = endpoint (pahunchne ki jagah). De = kaam hone ki jagah. 'School ja raha hoon' (ni) vs 'School mein padh raha hoon' (de).",
      ex: ["School ja raha hoon.", "Teacher ko kitaab de raha hoon.", "7 baje uthta hoon.", "Kamre mein TV hai."]
    },
    e: {
      hinglish: "'Disha ki taraf' ja raha hoon wala matlab. Pahunchega ya nahi, ye zaroori nahi — direction hi main hai. Jaane wale verb ke saath ni/e dono aa sakte hain, matlab thoda badlega.",
      hindi: "Hindi '-ki taraf / -ko': school ki taraf ja raha hoon, Japan jaana hai. Sirf direction.",
      mistake: "'He' mat padho! Particle e ka sound 'e' hai. Aur jaane/aane wale verb mein ni ke saath badal bhi sakta hai; beginner stage mein dono theek hain.",
      ex: ["School ki taraf ja raha hoon (direction).", "Japan jaana chahta hoon."]
    },
    de: {
      hinglish: "Do use: (1) Kaam hone ki jagah — Tokyo mein kaam karta hoon. (2) Kaise kar raha hai — bus se ja raha hoon, pen se likh raha hoon. Hindi mein dono aksar '-mein / -se' hote hain.",
      hindi: "Jagah: '-mein' (Tokyo mein, school mein). Sadhan: '-se' (bus se, pen se). Japanese ka de dono ko cover karta hai.",
      mistake: "Ni vs de: school JA raha hoon (ni, destination) vs school MEIN padh raha hoon (de, kaam wahin). Yehi core farak hai.",
      ex: ["Tokyo mein kaam karta hoon.", "School mein kitaab padh raha hoon.", "Bus se ja raha hoon."]
    },
    to: {
      hinglish: "Noun list karna ho to 'aur', vyakti ke saath ho to 'ke saath'. Hindi mein dono '-aur / -ke saath' jaise hain.",
      hindi: "List: Hindi '-aur' (kitaab aur pen). Saath: '-ke saath' (teacher ke saath baat karta hoon).",
      mistake: "To ko sentence/verb jodne ke liye mat use karo. Sirf noun ko noun se. Verb jodne ka alag form aata hai (agle level par).",
      ex: ["Kitaab aur pen.", "Teacher ke saath baat karta hoon.", "Dost ke saath station ki taraf ja raha hoon."]
    },
    mo: {
      hinglish: "'Main bhi' Hindi mein bolte hain na, wahi mo hai. Topic wa ki jagah 'bhi' wala matlab chahiye to mo lagao.",
      hindi: "Direct equal: Hindi '-bhi'. Main bhi = watashi mo. Kitaab bhi = hon mo. Hindi suffix, Japanese alag shabd.",
      mistake: "Wa/bhi ka confusion yahin aata hai. Wa = topic (baare mein), Mo = -bhi (bhi). 'Watashi mo' = main bhi, 'watashi wa' ≠ main bhi.",
      ex: ["Main bhi ek chhatra hoon.", "Ye bhi ek kitaab hai.", "Mujhe bhi Japan jaana hai."]
    },
    no: {
      hinglish: "'Meri gaadi', 'Japan ki gaadi' bolte hain na. Japanese mein pehla noun + no + doosra noun. Order Hindi jaisa hi hai: malik pehle, cheez baad mein.",
      hindi: "Hindi '-ka/-ki/-ke': meri gaadi = watashi no kuruma. 'ki/ka' ke barabar Japanese no. Hindi bolne walon ke liye bahut aasan!",
      mistake: "English order (car of mine) mat lagao. Japanese/Hindi same hai: modifier pehle. Watashi no kuruma = meri gaadi.",
      ex: ["Ye meri gaadi hai.", "Japan ki gaadi.", "Chhatra ki kitaab."]
    },
    kara: {
      hinglish: "'Yahaan se' shuruaat. Jagah (place) mein bhi aur time mein bhi (9 baje se class) aata hai.",
      hindi: "Hindi '-se': Chennai se, subah se. Direct equal.",
      mistake: "Kara ka jodi made (tak) hai. 'Kara ... made ...' = 'se ... tak ...' Hindi pattern bilkul same.",
      ex: ["Chennai se aaya hoon.", "Kal se kaam karoonga.", "9 baje se padhta hoon."]
    },
    made: {
      hinglish: "'Tak' Hindi mein bolte hain. Kahaan tak, kitne samay tak, batane ke liye made.",
      hindi: "Hindi '-tak': station tak chala, 5 baje tak kaam. Direct equal.",
      mistake: "Kara (se) made (tak) jodi ko yaad rakho: '9ji kara 5ji made' = 9 se 5 tak.",
      ex: ["Station tak chalta hoon.", "5 baje tak kaam karta hoon."]
    },
    yori: {
      hinglish: "'Se zyada / ki tulna mein' Hindi mein bolte hain. A wa B yori ... = A, B se ... Jaise: Tokyo, Chennai se thanda hai.",
      hindi: "Hindi '-se': Chennai se Tokyo thanda. Japanese order thoda alag hai: jisse tulna karte hain (B) + yori, phir adjective.",
      mistake: "Yori se pehle tulna wala noun aata hai, phir adjective. 'Chennai yori samui Tokyo' English order mat lagao.",
      ex: ["Tokyo Chennai se thanda hai.", "Ye usse mehenga hai."]
    },
    ka: {
      hinglish: "Sentence ke aakhir mein ka lagao, sentence sawal ban jayega. Hindi mein sawal ki awaz badal jaati hai (aaya kya?), Japanese mein ka saaf mark karta hai.",
      hindi: "Hindi sawal wala '-kya?' jaisa feel: 'chhatra ho kya?', 'aaye ho?' Japanese sentence ke aakhir mein ka.",
      mistake: "Likha '?' ho sakta hai, boli gayi Japanese mein ka hi sawal ka sign hai. Ka ke bina sawal wala tone mat lagao.",
      ex: ["Chhatra ho kya?", "Kahaan se aaye ho?"]
    },
    ne: {
      hinglish: "'Hai na?' Hindi wala vibe. Sunne wale se haan bulwane ke liye aakhir mein bolte hain. Bahut friendly feel.",
      hindi: "Hindi tag '-na?': 'Achha mausam hai na?', 'tasty hai na?' Bilkul waisa hi ne hai.",
      mistake: "Formal likhne mein zyada use mat karo. Casual baatcheet ke liye perfect.",
      ex: ["Achha mausam hai na?", "Tasty hai na?"]
    },
    yo: {
      hinglish: "'Dekho, yehi hai' Hindi mein bolte hain na, wahi feel. Sunne wale ko nayi jaankari zor se batane ke liye yo.",
      hindi: "Hindi 'dekho / yehi hai': 'Ye kitaab hi hai dekho.' Japanese yo wahi zor hai.",
      mistake: "Ek hi sentence mein ne aur yo dono milakar use mat karo. Ek tone chuno.",
      ex: ["Ye kitaab hi hai, dekho.", "Kal chhutti hai, dekho."]
    },
    shika: {
      hinglish: "'Sirf ... hi' Hindi mein bolte hain. Japanese mein shika ke saath negative verb aata hai: 'yasai shika tabemasen' = main sirf sabzi khata/khati hoon, aur kuch nahi.",
      hindi: "Hindi: 'sirf sabzi hi khata hoon' wala negative feeling. Japanese grammar mein negative zaroori hai.",
      mistake: "Shika ke saath negative verb/predicate zaroori hai. 'Yasai shika tabemasen' ka matlab 'main sirf sabzi khata/khati hoon' hai, 'main sabzi nahi khata/khati' nahi.",
      ex: ["Main sirf sabzi hi khata hoon (kuch aur nahi)."]
    }
  };

  /* particle quiz explanations — aligned with D.particleQuiz order */
  H.particleQuiz = [
    "Topic set karne ke liye wa. 'Mere baare mein, main chhatra hoon.' Mo lagaya to 'main bhi' ho jayega.",
    "'Kaun aaya?' sawal ke jawab ka spotlight ga. Dare = kaun, uske baad hi ga aata hai.",
    "Object marker o. Hindi '-ko' jaisa: kitaab-ko padh raha hoon.",
    "Dene wale vyakti ko '-ko': teacher ko kitaab de raha hoon.",
    "Kaam hone ki jagah de. Tokyo mein kaam karta hoon.",
    "Sadhan (kaise ja raha hai) = de. Bus se ja raha hoon.",
    "Vyakti ke saath ho to to (saath). Dost ke saath ja raha hoon.",
    "'Mujhe bhi Japan jaana hai' — bhi matlab mo. Hindi '-bhi'.",
    "Meri gaadi. Hindi '-ki' = Japanese no.",
    "'Se' = kara. Chennai se aaya hoon.",
    "'Tak' = made. Station tak chalta hoon.",
    "'Se zyada' = yori. Chennai se Tokyo thanda hai.",
    "Sahi samay point ni. 7 baje.",
    "School mein padh raha hoon (kaam wahin) = de. School ja raha hoon to ni.",
    "Sawal ke aakhir mein ka. Sahi sentence: 'Gakusei desu ka?' — ka hi sawal ka sign hai.",
    "Shika + negative verb = sirf. 'Sirf sabzi hi khata hoon'."
  ];

  /* sentence builders — jpGloss aligns with jp/jp2 block glosses (ta),
     line aligns with the ta/ta2 Hindi sentence blocks ({role,text}) */
  H.builders = [
    { title: "School ja raha hoon", focus: "ni vs de", note: "Jaane ki jagah ni, kaam hone ki jagah de. Dono sentence dekho.",
      jpGloss: ["main", "school ko", "ja raha hoon"],
      line: [{ role: "Subject", text: "Main" }, { role: "Destination", text: "school ko", p: true }, { role: "Verb", text: "ja raha hoon" }],
      jp2Gloss: ["main", "school mein", "kitaab ko", "padh raha hoon"],
      line2: [{ role: "Subject", text: "Main" }, { role: "Place", text: "school mein", p: true }, { role: "Object", text: "kitaab ko" }, { role: "Verb", text: "padh raha hoon" }] },
    { title: "Tokyo mein kaam", focus: "de — kaam hone ki jagah", note: "Kaam hone ki jagah de hai. Dono sentence dekho.",
      jpGloss: ["main", "Tokyo mein", "kaam karta hoon"],
      line: [{ role: "Subject", text: "Main" }, { role: "Place", text: "Tokyo mein", p: true }, { role: "Verb", text: "kaam karta hoon" }],
      jp2Gloss: ["woh", "office mein", "kaam karta hai"],
      line2: [{ role: "Subject", text: "Woh" }, { role: "Place", text: "office mein", p: true }, { role: "Verb", text: "kaam karta hai" }] },
    { title: "Bus se school", focus: "de (sadhan) + e/ni (disha)", note: "",
      jpGloss: ["main", "bus se", "school ki taraf", "ja raha hoon"],
      line: [{ role: "Subject", text: "Main" }, { role: "Means", text: "bus se", p: true }, { role: "Direction", text: "school ki taraf", p: true }, { role: "Verb", text: "ja raha hoon" }] },
    { title: "Teacher ke saath baat", focus: "to — saath wala vyakti", note: "",
      jpGloss: ["main", "teacher ke saath", "baat karta hoon"],
      line: [{ role: "Subject", text: "Main" }, { role: "With", text: "teacher ke saath", p: true }, { role: "Verb", text: "baat karta hoon" }] },
    { title: "Meri kitaab", focus: "no — ka/ki/ke", note: "",
      jpGloss: ["ye", "meri", "gaadi"],
      line: [{ role: "This", text: "Ye" }, { role: "Owner", text: "meri", p: true }, { role: "Thing", text: "gaadi" }] }
  ];

  /* vocab Hindi glosses — aligned with D.vocabRaw order (186) */
  H.vocab = [
    "Subah namaste, polite tareeke se", "Namaste (din mein)", "Shaam ko namaste",
    "Shubh ratri, achhe se soiye", "Dhanyavaad (casual)", "Bahut dhanyavaad (polite)",
    "Maaf kijiye / thoda suniye", "Kripya kijiye (request mein)", "Haan", "Nahi",
    "Phir milenge, bye", "Khane se pehle bolte hain", "Khane ke baad dhanyavaad",
    "Main", "Aap (zyada use mat karo — naam use karo)", "Woh (ladka / boyfriend)",
    "Woh (ladki / girlfriend)", "Teacher / guru", "Chhatra / chhatraa", "Dost",
    "Company mein kaam karne wala", "Japan ka vyakti", "Shri / ji wala respect suffix — Tanaka-san",
    "Ek", "Do", "Teen", "Chaar", "Paanch", "Chheh", "Saat", "Aath", "Nau", "Das",
    "Sau", "Hazaar", "Das hazaar", "Aaj", "Kal (aane wala)", "Kal (beeta hua)", "Abhi",
    "Roz", "Baje wala counter — 7ji = 7 baje", "Minute wala counter",
    "Somvaar", "Mangalvaar", "Budhvaar", "Guruvaar", "Shukravaar", "Shanivaar", "Ravivaar",
    "Parivaar", "Mere pita (apne pita ke liye humble shabd)", "Meri maa",
    "Aapke pita / pitajee (respect)", "Aapki maa", "Mere bade bhai", "Meri badi behen",
    "Mera chhota bhai", "Meri chhoti behen", "Bachcha", "Sar", "Aankh", "Kaan",
    "Naak / phool (context dekho)", "Munh", "Haath / baanh", "Pair / taang", "Ungli",
    "Pake hue chaawal / khana", "Sushi", "Unagi machhli (Japan special)", "Ramen noodle soup",
    "Curry (sambar jaisi style)", "Paani", "Chaa / hari chaa", "Coffee",
    "Gaay ka maans (beef)", "Suar ka maans (pork)", "Murgi ka maans (chicken)", "Anda",
    "Machhli", "Phal", "Seb", "Chhota santra jaisa phal", "Sabzi", "Bread (Portuguese se aaya shabd)",
    "School", "Vishvavidyalaya / college", "Company / office", "Station", "Ghar", "Kamra",
    "Rasoi", "Mez / padhne ki table", "Kursi", "Darwaza (loan shabd)", "Khiraki / jhaal",
    "Kitaab", "Gaadi / car", "Bus", "Train", "Hawaai jahaaz", "Taxi", "Supermarket",
    "24 ghante khuli dukaan (convenience store)", "Aspataal", "Bank", "Pustakaalaya", "Kaksha / classroom",
    "Khana", "Peena", "Jaana", "Aana", "Lautna / ghar jaana", "Dekhna", "Sunna / sawal poochna",
    "Likhna", "Parhna", "Khareedna", "Bechna", "Banana", "Kaam karna", "Parhai karna",
    "Uthna", "Sona", "Khelna", "Tairna", "Bolna / baat karna", "Milna",
    "Aaram karna / chhutti lena", "Chalna",
    "Garam (mausam)", "Thanda (mausam)", "Chhoone par thanda", "Gunguna / halka garam",
    "Tasty / swadisht", "Mehenga / uncha", "Sasta", "Bada", "Chhota", "Naya",
    "Purana (cheez)", "Vyakta / busy", "Mazedaar / khushi wala", "Mushkil",
    "Aasan / dayaalu vyakti", "Khula / bada sthaan", "Roshan", "Andhera", "Khatarnak",
    "Shaant", "Suvidhajanak / use karne mein aasan", "Swasth / urja bhara", "Khali samay wala",
    "Theek hai / koi baat nahi", "Pasand hai", "Na-pasand hai",
    "Kisi cheez mein mahir", "Kisi cheez mein kamzor",
    "Mausam", "Baarish", "Barf", "Hawa", "Samudra", "Pahaad", "Nadi", "Aasman", "Baadal",
    "Sooraj", "Chaand", "Phool", "Ped", "Basant ritu", "Garmi ki ritu", "Patjhad ritu", "Sardi ki ritu",
    "Pariksha / test", "Pariksha (JLPT)", "Kaam / naukri", "Shabd / bhasha", "Japanese bhasha",
    "Angrezi bhasha", "Ek shabd (vocab)", "Pen", "Pencil", "Copy / notebook"
  ];

  /* kanji Hindi meanings — aligned with D.kanjiRaw order (74) */
  H.kanji = [
    "Din / sooraj", "Mahina / chaand", "Aag", "Paani", "Ped", "Sona / paisa", "Mitti", "Pahaad",
    "Nadi", "Dhaan ka khet", "Aasman / swarg", "Baarish", "Barf", "Aasman / khaali",
    "Bijli", "Gaadi", "Parhna / seekhna", "Zindagi / chhatra", "Bhasha", "Desh", "Vyakti",
    "Aadmi", "Aurat", "Bachcha", "Pita", "Maa", "Bade bhai", "Chhote bhai", "Badi behen",
    "Chhoti behen", "Dost", "Bada", "Chhota", "Beech mein / andar", "Uncha / mehenga",
    "Sasta / shaant", "Naya", "Purana", "Abhi", "Kal (aane wala)", "Kal (beeta hua)", "Aaj",
    "Hafta", "Samay", "Minute / hissa", "Kya", "Kaun", "Main", "Dekhna", "Sunna / poochna",
    "Parhna", "Likhna", "Jaana", "Aana", "Lautna", "Khana", "Peena", "Khareedna", "Bechna",
    "Kaam karna", "Aaram / chhutti", "Milna", "Bolna", "Seekhna", "Station", "Dukaan", "Ghar",
    "Kamra (2 kanji saath)", "Company (2 kanji)", "Haath", "Pair", "Aankh", "Kaan", "Munh"
  ];

  /* grammar lessons — aligned with D.grammar order; ex aligns with examples */
  H.grammar = [
    { title: "Desu — 'yehi hai' bolne wala form",
      hinglish: "'Main ek chhatra hoon' bolne ke liye Japanese mein desu lagao. Desu = polite 'hai/hoon'. Hindi mein 'hai' aakhir mein aata hai, Japanese mein bhi desu aakhir mein — matlab seedha 'hai' samjho.",
      ex: ["Main ek chhatra hoon.", "Ye ek kitaab hai.", "Woh ek gaadi hai."],
      mistake: "Desu ko English 'is' ki tarah word-by-word translate mat karo. Sentence ke aakhir mein hi aata hai, Hindi ki tarah hi." },
    { title: "Sawal — ka + question words",
      hinglish: "Sentence ke aakhir mein ka lagao to sawal khatm. Phir question words: doko = kahaan, dare = kaun, nani = kya, itsu = kab. Hindi mein sawal shabd aage aata hai, jagah thodi badlegi.",
      ex: ["Chhatra ho kya?", "Kahaan se aaye ho?", "Abhi kitne baje hain?"],
      mistake: "Ka ke bina sirf '?' lagane se Japanese sawal nahi banta. Boli mein ka zaroori hai." },
    { title: "Masu verbs — polite kaam, verb aakhir mein",
      hinglish: "Verb + masu = polite present/future. 'Kha raha hoon / khaunga' dono masu hi hoga, context se pata chalega. Order: subject, object, verb — Hindi ki tarah exact.",
      ex: ["Main chaawal kha raha hoon.", "Woh school ki taraf ja raha hai.", "Chhatra kitaab padh raha hai."],
      mistake: "Japanese mein kriya aam taur par aakhir mein aati hai, lekin particles ke kaaran kram badal sakta hai. Seedhe object ke baad を (o) aata hai." },
    { title: "Nai — 'nahi / nahi karta' negative",
      hinglish: "'Nahi khata' matlab verb + masen. Casual mein nai par khatm hota hai. Hindi mein 'nahi' verb ke peeche aata hai, Japanese mein bhi bilkul waise hi.",
      ex: ["Main sushi nahi khata.", "Aaj nahi jaunga.", "Paani nahi hai."],
      mistake: "Shika aaye to negative zaroori hai (particle lesson dekho). Noun negative 'ja arimasen' formal hai — beginner ke liye tabemasen pattern kaafi hai." },
    { title: "Past — 'khaya / aaya'",
      hinglish: "Past polite mein masu ki jagah mashita. 'Gaya, aaya, padha' sab verb ke aakhir mein badlega. i-adjective past mein -katta (atsui -> atsukatta), na-adj/noun past mein deshita.",
      ex: ["Kal station gaya tha.", "Kitaab padhi thi.", "Kal bahut garmi thi."],
      mistake: "Kal wala time shabd pehle laga sakte ho (kinou ...). Hindi mein bhi 'kal' pehle hi aata hai — aasan hai." },
    { title: "Adjectives — i-adj aur na-adj",
      hinglish: "Do type: i-adj (oishii, takai) seedha desu ke saath judta hai. na-adj (suki, genki) ke saath na mat lagao, seedha desu lagao. 'Suki desu' = pasand hai. 'Oishii desu' = tasty hai.",
      ex: ["Sushi tasty hai.", "Ye dukaan shaant hai.", "Mujhe billi pasand hai."],
      mistake: "'Suki-na desu' mat bolo. na-adj + desu ke aakhir mein na nahi aata. Noun se pehle hi na aata hai (suki na hon)." },
    { title: "Arimasu / Imasu — 'hai'",
      hinglish: "Cheez ho to arimasu, jaan-daar cheez (vyakti, billi) ho to imasu. Hindi mein dono 'hai' hi hote hain, Japanese mein do type. Jagah + ni + cheez + ga + aru/iru ka order.",
      ex: ["Kamre mein TV hai.", "School mein chhatra hain.", "Ghar mein billi hai."],
      mistake: "Jaan-daar cheezon ke liye arimasu mat use karo (billi ke liye iru). Ped, gaadi — inke liye zyadatar aru hi. Shak ho to vyakti/janwar ke liye 'iru' safe hai." },
    { title: "Iku / Kuru / Kaeru — ja raha / aa raha / laut raha",
      hinglish: "Jaane ki jagah ni/e, kaise ja raha hai de, verb aakhir mein. 'Bus se school ki taraf ja raha hoon' — Hindi order exact match karega.",
      ex: ["Bus se school ki taraf ja raha hoon.", "Chennai se Japan aa raha hoon.", "Ghar laut raha hoon."],
      mistake: "'Kuru' bolne wale ki disha se aata hai. Hindi mein bhi 'aa raha hoon' asal disha hi hota hai." },
    { title: "Tai — 'karna chahta hoon'",
      hinglish: "Verb stem + tai matlab 'karne ki ichha'. Hindi mein 'khana chahta hoon, jaana chahta hoon' jaisa. Taberu -> tabe + tai = tabetai. Iku -> iki + tai. Cheez chahiye to hoshii (+ ga/no) lagta hai.",
      ex: ["Mujhe unagi khana hai.", "Japan jaana chahta hoon.", "Mujhe ek kitaab chahiye (cheez)."],
      mistake: "'Tabetai masen' mat bolo. Tai khud adjective hai; negative = taku nai desu. Cheez chahiye to hoshii use karo, tai sirf verb ke liye." },
    { title: "Te-form + Kudasai — 'kripya karke'",
      hinglish: "Te-form 'phir' jodne wala form hai. + kudasai matlab polite request: 'kripya karke ... kijiye'. Rules: -u verb: nomu -> nonde, kaku -> kaite, iku -> itte (exception!), kuru -> kite.",
      ex: ["Kripya baithiye.", "Isse khaiye please.", "Thoda rukiye please."],
      mistake: "Te-form ke rule har verb par same nahi hote. Pehle aam verb yaad karo: itte, kite, nonde, kaite, mite (miru -> mite)." },
    { title: "Kara ~ made, yori — se / tak / se zyada",
      hinglish: "Hindi pattern hi hai: '9 se 5 tak', 'Chennai se Tokyo thanda'. Japanese mein bhi waise hi: shuruaat kara, aakhir made, tulna yori.",
      ex: ["9 baje se 5 baje tak kaam karta hoon.", "Tokyo Chennai se thanda hai.", "Kal se Japanese seekhta hoon."],
      mistake: "Tulna mein noun ka order: standard (wa) pehle, jisse tulna hai woh + yori doosre, adjective aakhir mein." }
  ];

  /* phrases — aligned with D.phrases order; lines align with each dialogue */
  H.phrases = [
    ["Pehli mulaqat par namaste (first meet).", "Mera naam ********** hai. (yahaan apna naam bolo)",
     "Main Chennai se aaya hoon.", "Japan mein aapka swagat hai (welcome).",
     "Aap mujhe jaan lenge, achha rahega.", "Bahut dhanyavaad."],
    ["Maaf kijiye, menu dijiye please.", "Ye lijiye (yehi hai).", "Unagi dijiye please.",
     "Peene ki cheez kya lenge?", "Chaa dijiye.",
     "Khana shuru kar raha hoon — dhanyavaad wale bhav ke saath.", "Khana bahut badhiya tha. Bahut tasty!"],
    ["Maaf kijiye, station kahaan hai?", "Wahaan hai (door).", "Tokyo tak kitna kiraya hai?",
     "Hazaar yen (1000 yen).", "Bahut dhanyavaad."],
    ["Ye kitne ka hai?", "Teen sau yen.", "Thoda mehenga hai na?", "Thoda kam kar dunga dekho.",
     "Toh, ye dijiye.", "Bahut dhanyavaad."],
    ["Subah namaste. Achha mausam hai na?", "Haan, bilkul waisa hi hai.", "Maaf kijiye, thoda suniye.",
     "Koi baat nahi dekho, theek hai.", "Bahut dhanyavaad. Mujhe Japanese pasand hai."]
  ];

  /* ---- attach to D ---- */
  D.kana.forEach(function (k, i) { k[4] = H.kana[i] || k[3]; });
  D.combos.forEach(function (c, i) { c.hiNote = H.combos[i] || c.note; });
  D.particles.forEach(function (p) {
    var h = H.particles[p.id]; if (!h) return;
    p.hinglish = h.hinglish; p.hindi = h.hindi; p.mistakeHi = h.mistake;
    (p.examples || []).forEach(function (ex, j) { ex.hi = (h.ex && h.ex[j]) || ex.ta; });
  });
  D.particleQuiz.forEach(function (q, i) { q.explainHi = H.particleQuiz[i] || q.explain; });
  D.builders.forEach(function (b, i) {
    var h = H.builders[i]; if (!h) return;
    b.hiTitle = h.title; b.hiFocus = h.focus; b.hiNote = h.note;
    (b.jp || []).forEach(function (x, j) { x.hi = (h.jpGloss || [])[j] || x.ta; });
    (b.jp2 || []).forEach(function (x, j) { x.hi = (h.jp2Gloss || [])[j] || x.ta; });
    b.hi = (h.line || []).map(function (x) { return { role: x.role, jp: x.text, p: !!x.p }; });
    if (h.line2) b.hi2 = h.line2.map(function (x) { return { role: x.role, jp: x.text, p: !!x.p }; });
  });
  D.vocab.forEach(function (v, i) { v.hi = H.vocab[i] || v.ta; });
  D.kanji.forEach(function (k, i) { k.hi = H.kanji[i] || k.ta; });
  D.grammar.forEach(function (g, i) {
    var h = H.grammar[i]; if (!h) return;
    g.titleHi = h.title; g.hinglish = h.hinglish; g.mistakeHi = h.mistake;
    (g.examples || []).forEach(function (ex, j) { ex.hi = (h.ex && h.ex[j]) || ex.ta; });
  });
  D.phrases.forEach(function (s, i) {
    (s.lines || []).forEach(function (l, j) { l.hi = (H.phrases[i] && H.phrases[i][j]) || l.ta; });
  });
})();
