(function(){
"use strict";
var D = window.N5DATA;
var $ = function(s,el){return (el||document).querySelector(s);};
var $$ = function(s,el){return Array.prototype.slice.call((el||document).querySelectorAll(s));};
function shuffle(a){var x=a.slice();for(var i=x.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=x[i];x[i]=x[j];x[j]=t;}return x;}
function pick(arr,n){return shuffle(arr).slice(0,n);}
function esc(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];});}
function truncate(s,n){s=String(s||"");return s.length>n?s.slice(0,n-3)+"…":s;}

/* XP, streak, therindha sollukkal, mudindha paadangal, quiz best — indha device-il save aagum */
var KEY="n5tanglish-v1";
var state={xp:0,streak:0,lastDay:null,lang:"ta",quizBest:{},mastered:[],grammarDone:[],kanaSeen:[],kanjiSeen:[],visitedParticles:[],visitedPhrases:[]};
try{
  var saved=JSON.parse(localStorage.getItem(KEY)||"null");
  if(saved){
    ["mastered","grammarDone","kanaSeen","kanjiSeen","visitedParticles","visitedPhrases"].forEach(function(k){if(Array.isArray(saved[k]))state[k]=saved[k];});
    if(typeof saved.xp==="number")state.xp=saved.xp;
    if(typeof saved.streak==="number")state.streak=saved.streak;
    if(typeof saved.lastDay==="string")state.lastDay=saved.lastDay;
    if(typeof saved.lang==="string")state.lang=saved.lang;
    if(saved.quizBest&&typeof saved.quizBest==="object")state.quizBest=saved.quizBest;
  }
}catch(e){}
function save(){try{localStorage.setItem(KEY,JSON.stringify(state));}catch(e){}}

/* ---------- mozzhi / language: Tamil (Tanglish) or Hindi (Hinglish) ----------
   The learner picks how Japanese is explained. Choice is saved on this device
   and every section re-renders in that language. UI chrome stays in English. */
/* Language registry — the Settings page lists exactly this. To add a language:
   1) add an entry here with available:true,
   2) add its gloss field (o[code]) in a patch file like js/hindi.js,
   3) add its explanation fields and extend the L2() call sites. */
var LANGS=[
 {code:"ta",name:"Tamil",native:"தமிழ்",label:"Tamil (Latin script)",desc:"Tamil explanations written in Latin letters",available:true},
 {code:"hi",name:"Hindi",native:"हिंदी",label:"Hindi (Latin script)",desc:"Hindi explanations written in Latin letters",available:true},
 {code:"te",name:"Telugu",native:"తెలుగు",label:"Tenglish",desc:"Telugu explanations in English letters",available:false},
 {code:"ml",name:"Malayalam",native:"മലയാളം",label:"Malayalam (Latin script)",desc:"Malayalam explanations written in Latin letters",available:true},
 {code:"ne",name:"Nepali",native:"नेपाली",label:"Nepali (Latin script)",desc:"Nepali explanations written in Latin letters",available:true},
 {code:"kn",name:"Kannada",native:"ಕನ್ನಡ",label:"Kanglish",desc:"Kannada explanations in English letters",available:false},
 {code:"bn",name:"Bengali",native:"বাংলা",label:"Banglish",desc:"Bengali explanations in English letters",available:false},
 {code:"mr",name:"Marathi",native:"मराठी",label:"Marathish",desc:"Marathi explanations in English letters",available:false}
];
function langEntry(code){for(var i=0;i<LANGS.length;i++)if(LANGS[i].code===code)return LANGS[i];return null;}
function LANG(){var e=langEntry(state.lang);return (e&&e.available)?e.code:"ta";}
function isHi(){return LANG()==="hi";}
function isMl(){return LANG()==="ml";}
function L2(ta,hi,ml,ne){var l=LANG();if(l==="ne"&&ne)return ne;if(l==="ml"&&ml)return ml;if(l==="hi"&&hi)return hi;return ta;}
function glossOf(o){if(!o)return "";var lang=LANG();if(lang==="ta")return o.ta||"";return o[lang]||o.hi||o.ta||"";}
var settingsQuery="";
function kanaHint(k){var l=LANG();if(l==="ne")return k[6]||k[5]||k[4]||k[3];if(l==="ml")return k[5]||k[4]||k[3];if(l==="hi")return k[4]||k[3];return k[3];}
function explLabel(){return isMl()?"Explanation — Malayalam (Latin script)":isHi()?"Explanation — Hindi (Latin script)":LANG()==="ne"?"Explanation — Nepali (Latin script)":"Explanation — Tamil (Latin script)";}
function noteLabel(){return isMl()?"Malayalam note:":isHi()?"Hindi note:":LANG()==="ne"?"Nepali note:":"Tamil note:";}
function blockGloss(b){if(!b)return "";var l=LANG();return b[l]||b.hi||b.ta||"";}
function nativeLine(s,two){var l=LANG(),k=two?"2":"";return s[l+k]||s["hi"+k]||s["ta"+k];}
function sentenceText(s){var l=LANG();if(l==="ta")return s.tamil;return s[l]||s.hi||s.tamil;}
function sentenceNote(s){var l=LANG();if(l==="ta")return s.note;if(l==="ne")return s.noteNe||s.noteHi||s.note;if(l==="ml")return s.noteMl||s.noteHi||s.note;if(l==="hi")return s.noteHi||s.note;return s.note;}
var STRINGS={
 brandName:{ta:"N5 Tanglish",hi:"N5 Hinglish"},
 brandSub:{ta:"Japanese for Tamilians",hi:"Japanese through Hindi"},
 sideNote:{ta:"Japanese and Tamil commonly place the verb at the end. Japanese particles mark each word’s role, so word order can vary.",hi:"Japanese aur Hindi mein aam taur par kriya aakhir mein aati hai. Japanese particles shabdon ki bhoomika batate hain, isliye kram badal sakta hai."},
 topUnitSub:{ta:"through Tamil",hi:"Hindi ke dwara"},
 heroTitle:{ta:'Learn Japanese,<br><span>through Tamil.</span>',hi:'Learn Japanese,<br><span>through Hindi.</span>'},
 heroP:{ta:"All explanations are in Tamil written in English letters (Tanglish). Every word shows Japanese, its pronunciation in romaji, and the Tamil meaning.",hi:"Saari vyakhya Hindi mein, Roman aksharon mein (Hinglish) di gayi hai. Har shabd mein Japanese, uska romaji uchcharan, aur Hindi arth dikhega."},
 compareLine:{ta:"Naan palli-la book-ah padikkiren. Both sentences put the verb at the end; Japanese particles show each word’s role.",hi:"Main school mein kitaab padh raha hoon. Subject, jagah, object, verb — Hindi order hi hai."},
 kanaHeadP:{ta:"Hiragana and katakana each have 46 basic characters. Each represents a mora (a beat of sound). Tap a tile to see a pronunciation note and hear it.",hi:"Hiragana aur katakana mein 46-46 mool akshar hote hain. Har akshar ek mora (dhvani ki lay) dikhata hai. Uchcharan dekhne aur sunne ke liye tile chunein."},
 kanaComboP:{ta:"Indha chinna kurigal sound-a maattrum. Tamil-la idhu illa. Artham maaridum.",hi:"Ye chhote nishaan awaz badal dete hain. Hindi mein ye nahi hota. Arth badal jayega."},
 kanaPracticeP:{ta:"10 questions. A Tamil note appears after each answer.",hi:"10 sawal. Har jawab ke baad Hindi note aayega."},
 particlesH1:{ta:"Particles — Tamil suffixes as separate words",hi:"Particles — Hindi postpositions as separate words"},
 particlesHeadP:{ta:'Tamil-la ending-a ottividuven: <strong>palli-<u>ku</u></strong>, <strong>book-<u>ah</u></strong>, <strong>en-<u>oda</u></strong>. Japanese-layum adhe velaiyai oru chinna word noun-ku apram vekkum. Andha word dhaan particle.',hi:'Hindi mein aakhir mein chipka dete hain: <strong>school-<u>ko</u></strong>, <strong>kitaab-<u>ko</u></strong>, <strong>meri-<u>ki</u></strong>. Japanese mein bhi wahi kaam ek chhota shabd noun ke baad karta hai. Wahi shabd particle hai.'},
 ruleP:{ta:'<strong lang="ja">がっこうに</strong> <span class="romaji-inline">gakkou ni</span> = palli-<strong>ku</strong>. <strong lang="ja">ほんを</strong> <span class="romaji-inline">hon o</span> = book-<strong>ah</strong>. Tamil suffix, Japanese separate word — avlo dhaan difference.',hi:'<strong lang="ja">がっこうに</strong> <span class="romaji-inline">gakkou ni</span> = school-<strong>ko</strong>. <strong lang="ja">ほんを</strong> <span class="romaji-inline">hon o</span> = kitaab-<strong>ko</strong>. Hindi suffix, Japanese alag shabd — bas yehi farak hai.'},
 waSub:{ta:"Ezhuthu ha, ucharippu wa",hi:"Likha ha, bola wa"},
 waBody:{ta:'<strong>Vilakkam:</strong> “Indha topic pathi solla poren” endru set panra kurippu. Pazhaiya / therindha information-kum idhu dhaan. Tamil-la urerveet-la subject-a vida maattom; Japanese topic-a mattum mark pannum.',hi:'<strong>Vyakhya:</strong> “Is topic ke baare mein bolne wala hoon” wala set karne wala nishaan. Purani / jaani hui jaankari ke liye yehi lagta hai. Hindi mein subject ko aksar nahi chhodte; Japanese topic ko hi mark karta hai.'},
 waExTa:{ta:"Naan oru maanavan.",hi:"Main ek chhatra hoon."},
 waMistake:{ta:'<strong>Watch out:</strong> <span lang="ja">は</span> = “-um” illa. Wa = topic. Mo = -um (naanum).',hi:'<strong>Watch out:</strong> <span lang="ja">は</span> = “-bhi” NAHI hai. Wa = topic. Mo = -bhi (main bhi).'},
 gaSub:{ta:"“Yaar / edhu?” kelvi oda badhil",hi:"“Kaun / kya?” sawal ka jawab"},
 gaBody:{ta:'<strong>Vilakkam:</strong> Pudhu information-a introduce panra subject. “Irukku” sentence-layum ga varum.',hi:'<strong>Vyakhya:</strong> Nayi jaankari ko introduce karne wala subject. “Hai” wale sentence mein bhi ga aata hai.'},
 gaExTa:{ta:"Yaaru vandhaanga? … Tanaka dhaan vandhaaru.",hi:"Kaun aaya? … Tanaka hi aaya."},
 gaMistake:{ta:"<strong>Remember:</strong> topic set panna wa. Yaaru/edhu endru badhil panna ga.",hi:"<strong>Remember:</strong> topic set karna ho to wa. 'Kaun/kya?' ke jawab mein ga."},
 niCard:{ta:'<span class="decision-char" lang="ja">に ni</span><h3>Endpoint / point</h3><p>Tamil: <strong>-ku / -ukku</strong>. Neramum <strong>-ku</strong>.</p><ul><li><span lang="ja">がっこうに いきます</span> — palli-ku poren</li><li><span lang="ja">7じに おきます</span> — 7 manikku ezhundhiruppen</li><li><span lang="ja">へやに ねこが います</span> — room-la poona irukku</li></ul><p class="mini-rule">Pogum idam, kudukkum aalu, exact neram, irukkum idam.</p>',hi:'<span class="decision-char" lang="ja">に ni</span><h3>Endpoint / point</h3><p>Hindi: <strong>-ko</strong>. Samay bhi <strong>-par / -baje</strong>.</p><ul><li><span lang="ja">がっこうに いきます</span> — school ja raha hoon</li><li><span lang="ja">7じに おきます</span> — 7 baje uthta hoon</li><li><span lang="ja">へやに ねこが います</span> — kamre mein billi hai</li></ul><p class="mini-rule">Jaane ki jagah, dene wala vyakti, sahi samay, cheez ki jagah.</p>'},
 eCard:{ta:'<span class="decision-char" lang="ja">へ e</span><h3>Direction</h3><p>Tamil: <strong>-ku / pakkam</strong>.</p><ul><li><span lang="ja">がっこうへ いきます</span> — palli pakkam poren</li><li><span lang="ja">にほんへ いきたい</span> — Japan poganum</li></ul><p class="mini-rule">“Nokki” poguradhu. Ezhuthu へ, ucharippu <strong>e</strong>.</p>',hi:'<span class="decision-char" lang="ja">へ e</span><h3>Direction</h3><p>Hindi: <strong>-ki taraf / -ko</strong>.</p><ul><li><span lang="ja">がっこうへ いきます</span> — school ki taraf ja raha hoon</li><li><span lang="ja">にほんへ いきたい</span> — Japan jaana hai</li></ul><p class="mini-rule">“Taraf” jaana. Likha へ hai, bolte <strong>e</strong> hain.</p>'},
 deCard:{ta:'<span class="decision-char" lang="ja">で de</span><h3>Action nadakkum idam</h3><p>Tamil: <strong>-la</strong> (idam). Vazhi na <strong>-aal / vechi</strong>.</p><ul><li><span lang="ja">とうきょうで はたらきます</span> — Tokyo-la velai seiren</li><li><span lang="ja">バスで いきます</span> — bus-la poren</li></ul><p class="mini-rule">Action nadakkum idam. “Bus-la / pen-la” endru vazhiyum.</p>',hi:'<span class="decision-char" lang="ja">で de</span><h3>Action hone ki jagah</h3><p>Hindi: <strong>-mein</strong> (jagah). Sadhan ho to <strong>-se</strong>.</p><ul><li><span lang="ja">とうきょうで はたらきます</span> — Tokyo mein kaam karta hoon</li><li><span lang="ja">バスで いきます</span> — bus se ja raha hoon</li></ul><p class="mini-rule">Kaam hone ki jagah. “Bus se / pen se” wala sadhan bhi.</p>'},
 niCallout:{ta:'<strong>Remember:</strong> <span lang="ja">に</span> = reach / point · <span lang="ja">へ</span> = nokki · <span lang="ja">で</span> = anga seiren. Tamil-la: <em>palli-<u>ku</u> poren</em> (ni/e), <em>palli-<u>la</u> padikkiren</em> (de).',hi:'<strong>Remember:</strong> <span lang="ja">に</span> = pahunch / point · <span lang="ja">へ</span> = taraf · <span lang="ja">で</span> = wahin karta hoon. Hindi mein: <em>school <u>ja</u> raha hoon</em> (ni/e), <em>school <u>mein</u> padh raha hoon</em> (de).'},
 builderP:{ta:"Pick a scene. Japanese and Tamil often put the verb last. Japanese particles mark the subject, place, and object.",hi:"Ek drishya chunein. Japanese aur Hindi mein aksar kriya aakhir mein aati hai. Japanese particles karta, jagah aur karma ki bhoomika dikhate hain."},
 thLang:{ta:"In Tamil",hi:"In Hindi"},
 particlePracticeP:{ta:"Choose the correct particle for each blank. Notes are in Tamil.",hi:"Har khaali jagah ke liye sahi particle chuno. Notes Hindi mein hain."},
 wordsHeadP:{ta:"Tap a card to see the answer (romaji + Tamil meaning). Marking “Mark known” removes it from your review list.",hi:"Card par tap karke jawab dekho (romaji + Hindi arth). “Mark known” dabane se card review list se hat jayega."},
 kanjiHeadP:{ta:"Study 74 beginner kanji. JLPT does not publish a fixed official kanji list, so lists and counts vary. Use Previous / Next to study one by one, or search and tap a kanji in the grid. The meaning is under every kanji.",hi:"Yahaan 74 shuruaati kanji padhein. JLPT ki koi nishchit adhikarik kanji suchi nahi hai, isliye suchiyon aur ginti mein farak hota hai. Ek-ek karke padhne ke liye Previous / Next chunein, ya khojkar grid mein kanji chunein."},
 kanjiSearchPh:{ta:"Search by meaning (Tamil or English), reading, or word…",hi:"Arth (Hindi ya English), uchcharan, ya shabd se khojo…"},
 grammarHeadP:{ta:"Every lesson is explained in Tamil. The “Watch out” box covers common mistakes for Tamil learners.",hi:"Har lesson Hindi mein samjhaya gaya hai. “Watch out” box mein Hindi learners ki aam galtiyan hain."},
 phrasesHeadP:{ta:"Useful sentences for real situations. Tap the speaker icon to hear each line.",hi:"Asli zindagi ke liye upyogi sentence. Har line sunne ke liye speaker icon dabao."},
 practiceHeadP:{ta:"10 questions per round. After each answer, a Tamil note appears.",hi:"10 sawal har round mein. Har jawab ke baad Hindi note aayega."},
 quizVocabSub:{ta:"Word → Tamil meaning",hi:"Word → Hindi meaning"},
 quizKanjiSub:{ta:"Kanji → Tamil meaning",hi:"Kanji → Hindi meaning"},
 settingsP:{ta:"Choose the language your Japanese lessons are explained in. Your progress stays the same whichever language you pick.",hi:"Woh bhasha chuno jismein aapke Japanese lessons samjhaye jayein. Jo bhi bhasha chuno, aapki progress wahi rahegi."},
 scriptNote:{ta:"Learner-language explanations currently use Latin letters. Japanese is shown in kana or kanji, with romaji pronunciation support.",hi:"Filhaal in bhashaon ki vyakhya Latin aksharon mein hai. Japanese kana ya kanji mein dikhayi jaati hai, saath mein romaji uchcharan bhi diya hai."},
 settingsNote:{ta:"More languages are coming soon. When yours arrives, it will appear here.",hi:"Aur bhashayein jald aa rahi hain. Aapki bhasha aate hi yahaan dikhegi."},
 langSearchPh:{ta:"Search languages…",hi:"Bhashayein khojo…"}
};
/* Malayalam (Manglish) strings for the static page text above, keyed the same way */
var STRINGS_ML={
 brandName:"N5 Manglish",brandSub:"Japanese Malayalam vazhiyil",
 sideNote:"Japanese and Malayalam commonly place the verb at the end. Japanese particles mark each word’s role, so word order can vary.",
 topUnitSub:"Malayalam vazhiyil",
 heroTitle:'Learn Japanese,<br><span>through Malayalam.</span>',
 heroP:"Ellaa vyakhyanangalum English aksharathil Malayalam-il (Manglish) aanu. Oro vaakkum Japanese, romaji uchaaranam, Malayalam artham sahitham kaanikkum.",
 compareLine:"Njaan schoolil pusthakathine vaayikkunnu. Subject, sthalam, object, verb — Malayalam order dhaan.",
 kanaHeadP:"Hiragana-yilum katakana-yilum 46-46 basic aksharangal undu. Oro aksharavum oru mora (dhvaniyude thaalam) kaanikkunnu. Uchaaranam kaanaanum kelkkaanum tile thoduka.",
 kanaComboP:"Ee cheriya kurikal sound-ine maattum. Malayalam-il ithu illa. Artham maaripovum.",
 kanaPracticeP:"10 chodyangal. Oro utharathinu seshamum Malayalam note varum.",
 particlesH1:"Particles — Malayalam suffixes separate words aayi",
 particlesHeadP:'Malayalam-il avasanathil ottikkum: <strong>school-<u>ilekku</u></strong>, <strong>pusthakathine</strong>, <strong>ente</strong> car. Japanese-ilum ade pani oru cheriya word nouninu pinnil vekkum. Aa word dhaan particle.',
 ruleP:'<strong lang="ja">がっこうに</strong> <span class="romaji-inline">gakkou ni</span> = school-<strong>ilekku</strong>. <strong lang="ja">ほんを</strong> <span class="romaji-inline">hon o</span> = pusthakathine. Malayalam suffix, Japanese separate word — athra dhaan vyathyasam.',
 waSub:"Ezhuthu ha, uchaaranam wa",
 waBody:'<strong>Vyakhya:</strong> “Ithe kurichu parayanam” ennu set cheyyunna kurippu. Pazhaya / ariyulla information-inum ithu dhaan. Malayalam-il vaakkuvum subject-ine vidaarilla; Japanese topic-ine maathram mark cheyyum.',
 waExTa:"Njan oru vidyarthi aanu.",
 waMistake:'<strong>Watch out:</strong> <span lang="ja">は</span> = “-um” alla. Wa = topic. Mo = -um (njanum).',
 gaSub:"“Aar / enthu?” chodyathinde utharam",
 gaBody:'<strong>Vyakhya:</strong> Puthiya information-ine parichayappedutunna subject. “Undu” sentence-ilum ga varum.',
 gaExTa:"Aar vannu? … Tanaka aanu vannathu.",
 gaMistake:"<strong>Remember:</strong> topic set cheyyan wa. Aar/enthu utharam ga.",
 niCard:'<span class="decision-char" lang="ja">に ni</span><h3>Endpoint / point</h3><p>Malayalam: <strong>-ilekku / -inu</strong>. Neravum <strong>-inu</strong>.</p><ul><li><span lang="ja">がっこうに いきます</span> — schoolilekku pokunnu</li><li><span lang="ja">7じに おきます</span> — 7 manikku ezhunnirikkunnu</li><li><span lang="ja">へやに ねこが います</span> — muriyil pooccha undu</li></ul><p class="mini-rule">Pokunna sthalam, kodukkunna aalu, kikkitu neram, ullaa sthalam.</p>',
 eCard:'<span class="decision-char" lang="ja">へ e</span><h3>Direction</h3><p>Malayalam: <strong>-ilekku</strong>.</p><ul><li><span lang="ja">がっこうへ いきます</span> — schoolilekku pokunnu</li><li><span lang="ja">にほんへ いきたい</span> — Japanilekku pokanam</li></ul><p class="mini-rule">“Nookki” pokunna. Ezhuthu へ, uchaaranam <strong>e</strong>.</p>',
 deCard:'<span class="decision-char" lang="ja">で de</span><h3>Kriya nadakkunna sthalam</h3><p>Malayalam: <strong>-il</strong> (sthalam). Vazhi aayal <strong>-kondu</strong>.</p><ul><li><span lang="ja">とうきょうで はたらきます</span> — Tokyo-yil pani cheyyunnu</li><li><span lang="ja">バスで いきます</span> — bus-il pokunnu</li></ul><p class="mini-rule">Kriya nadakkunna sthalam. “Bus-il / pen-il” enna vazhiyum.</p>',
 niCallout:'<strong>Remember:</strong> <span lang="ja">に</span> = ethuka / point · <span lang="ja">へ</span> = nookki · <span lang="ja">で</span> = angane cheyyunnu. Malayalam-il: <em>school<u>ilekku</u> pokunnu</em> (ni/e), <em>school<u>il</u> padikkunnu</em> (de).',
 builderP:"Oru scene thiranjedukkuka. Japanese-ilum Malayalam-ilum saadharanayaayi verb avasaanam varum. Japanese particles subject, sthalam, object ennivayude role kaanikkunnu.",
 thLang:"In Malayalam",
 particlePracticeP:"Oro blank-inum sariyaya particle thiranjedukkuka. Notes Malayalam-il aanu.",
 wordsHeadP:"Utharam kaanan card thoduka (romaji + Malayalam artham). “Mark known” ennu mark cheythal review list-il ninnu maarum.",
 kanjiHeadP:"Ivide 74 thudakka kanji padikkuka. JLPT oru nischithamaya aadhikaarika kanji pattika prasidheekarikkunnilla, athinaal pattikayum ennavum maarum. Previous / Next upayogichu oronnayi padikkuka, allenkil search cheythu grid-il kanji thoduka. Oro kanjiyudeyum keezhe Malayalam artham und.",
 kanjiSearchPh:"Artham (Malayalam illa English), uchaaranam, illa vaakku upayogichu theduka…",
 grammarHeadP:"Oro lesson-um Malayalam-il vyakhya cheythirikkunnu. “Watch out” box Malayalam learnersinte podhu thettukale kurichu parayunnu.",
 phrasesHeadP:"Yathartha jeevithathinu upayogikkuna vaakukal. Oro line-um kelkkaan speaker icon thoduka.",
 practiceHeadP:"Oro round-ilum 10 chodyangal. Oro utharathinu sesham Malayalam note varum.",
 quizVocabSub:"Word → Malayalam meaning",quizKanjiSub:"Kanji → Malayalam meaning",
 settingsP:"Japanese lessons ethu bhashayil vyakhya cheyyanam ennu thiranjedukkuka. Ethu bhasha thiranjedutalum progress maarailla.",
 scriptNote:"Ippol ee bhashaakalude vyakhyanangal Latin aksharangalil aanu. Japanese kana allenkil kanji-il kaanikkunnu; romaji uchaarana sahaayavum undu.",
 settingsNote:"Innum bhashakal varunnundu. Neengalude bhasha varumbol ivide kaanam.",
 langSearchPh:"Bhashakal theduka…"
};
Object.keys(STRINGS_ML).forEach(function(k){if(STRINGS[k])STRINGS[k].ml=STRINGS_ML[k];});
/* Nepali (Nepglish) strings for the static page text above, keyed the same way */
var STRINGS_NE={
 brandName:"N5 Nepglish",brandSub:"Japanese Nepali dwara",
 sideNote:"Japanese ra Nepali ma praya kriya antyama aauchha. Japanese particles le harek shabdako bhoomika dekhaauchhan, tesaile shabda kram badlina sakchha.",
 topUnitSub:"Nepali dwara",
 heroTitle:'Learn Japanese,<br><span>through Nepali.</span>',
 heroP:"Sabai vyakhya Nepali ma, Angrezi aksharma (Nepglish) chha. Har shabda ma Japanese, usko romaji uchcharan, ra Nepali artha dekhinchha.",
 compareLine:"Ma school ma kitab padhchhu. Karta, thaun, karma, kriya — Nepali kram nai ho.",
 kanaHeadP:"Hiragana ra katakana ma 46-46 mool akshar chhan. Pratyek aksharle euta mora (dhvaniko lay) janauchha. Uchcharan herna ra sunna tile chhannu hos.",
 kanaComboP:"Yee sanah chinha haru le awaz badalchha. Nepali ma yo chhaina. Artha badlinchha.",
 kanaPracticeP:"10 prashna. Har uttar pachhi Nepali note aauchha.",
 particlesH1:"Particles — Nepali postposition haru chhuttai shabda ma",
 particlesHeadP:'Nepali ma antya ma jodchhaun: <strong>school-<u>ma</u></strong>, <strong>kitab-<u>lai</u></strong>, <strong>mero</strong> kitab. Japanese ma pani tyahi kaam sano shabda noun pachhi baschha. Tyo shabda nai particle ho.',
 ruleP:'<strong lang="ja">がっこうに</strong> <span class="romaji-inline">gakkou ni</span> = school-<strong>ma</strong>. <strong lang="ja">ほんを</strong> <span class="romaji-inline">hon o</span> = kitab-<strong>lai</strong>. Nepali pratyaya, Japanese chhuttai shabda — yati nai farak ho.',
 waSub:"Lekhai ha, bolai wa",
 waBody:'<strong>Vyakhya:</strong> “Yo vishayaka bare ma bhanna lagchhu” bhanera set garne chinha. Purano/giyeko jankari ko lagi yo nai ho. Nepali ma karta chhoddainaun; Japanese le vishaya matra chinha lagauchha.',
 waExTa:"Ma euta vidyarthi hun.",
 waMistake:'<strong>Watch out:</strong> <span lang="ja">は</span> = “-pani” hoina. Wa = vishaya. Mo = -pani (malai pani).',
 gaSub:"“Ko / ke?” prashnako uttar",
 gaBody:'<strong>Vyakhya:</strong> Naya jankari lyaune karta. “Chha” vakya ma pani ga aauchha.',
 gaExTa:"Ko aayo? … Tanaka nai aayo.",
 gaMistake:"<strong>Remember:</strong> vishaya set garna wa. Ko/ke ko uttar ma ga.",
 niCard:'<span class="decision-char" lang="ja">に ni</span><h3>Endpoint / point</h3><p>Nepali: <strong>-ma / -lai</strong>. Samaya pani <strong>-ma</strong>.</p><ul><li><span lang="ja">がっこうに いきます</span> — school janchhu</li><li><span lang="ja">7じに おきます</span> — 7 baje uthchhu</li><li><span lang="ja">へやに ねこが います</span> — kotha ma biralo chha</li></ul><p class="mini-rule">Jaane thaun, dine manche, sahi samaya, chij raheko thaun.</p>',
 eCard:'<span class="decision-char" lang="ja">へ e</span><h3>Direction</h3><p>Nepali: <strong>-tira</strong>.</p><ul><li><span lang="ja">がっこうへ いきます</span> — school tira janchhu</li><li><span lang="ja">にほんへ いきたい</span> — Japan jana chahanchhu</li></ul><p class="mini-rule">“Tira” janchha. Lekhai へ, bolai <strong>e</strong>.</p>',
 deCard:'<span class="decision-char" lang="ja">で de</span><h3>Kaam hune thaun</h3><p>Nepali: <strong>-ma</strong> (thaun). Sadhan bhaye <strong>-le / -bata</strong>.</p><ul><li><span lang="ja">とうきょうで はたらきます</span> — Tokyo ma kaam garchhu</li><li><span lang="ja">バスで いきます</span> — bus ma janchhu</li></ul><p class="mini-rule">Kaam hune thaun. “Bus ma / kalam le” bhane sadhan pani.</p>',
 niCallout:'<strong>Remember:</strong> <span lang="ja">に</span> = pugne thaun / point · <span lang="ja">へ</span> = tira · <span lang="ja">で</span> = tyahi garchhu. Nepali ma: <em>school <u>tira</u> janchhu</em> (ni/e), <em>school <u>ma</u> padhchhu</em> (de).',
 builderP:"Euta drishya chhannu hos. Japanese ra Nepali ma praya kriya antyama aauchha. Japanese particles le karta, thaun ra karmako bhoomika dekhaauchhan.",
 thLang:"In Nepali",
 particlePracticeP:"Har khali thaunko lagi sahi particle channuhos. Note haru Nepali ma chhan.",
 wordsHeadP:"Card ma thichera uttar hernuhos (romaji + Nepali artha). “Mark known” le card review suchi bata hatauchha.",
 kanjiHeadP:"Yahaan 74 suruaati kanji padhnuhos. JLPT le nishchit adhikaarik kanji suchi prakashit gardaina, tesaile suchi ra sankhya farak hunchhan. Previous / Next le ek-ek gardai padhnuhos, athawa khojera grid bata kanji chhannu hos.",
 kanjiSearchPh:"Artha (Nepali ya English), uchcharan, athawa shabda khojnu…",
 grammarHeadP:"Har path Nepali ma samjhaieko chha. “Watch out” box ma Nepali sikneko sajha galti haru chhan.",
 phrasesHeadP:"Asli jindagi ka lagi upyogi vakya haru. Har line sunna speaker icon thichnuhos.",
 practiceHeadP:"Har round ma 10 prashna. Har uttar pachhi Nepali note aauchha.",
 quizVocabSub:"Word → Nepali meaning",quizKanjiSub:"Kanji → Nepali meaning",
 settingsP:"Tapainka Japanese path haru kun bhasha ma samjhaunuhos bhanera channuhos. Jun bhasha chhannubhaye pani progress ustai rahancha.",
 scriptNote:"Ahile yi bhashaka vyakhya Latin aksharma chhan. Japanese kana wa kanji ma dekhinchha, romaji uchcharanko sahayata sahit.",
 settingsNote:"Arulai bhasha haru aaudai chhan. Tapainko bhasha aayepachi yahi dekhincha.",
 langSearchPh:"Bhasha khojnu…"
};
Object.keys(STRINGS_NE).forEach(function(k){if(STRINGS[k])STRINGS[k].ne=STRINGS_NE[k];});
function applyStaticStrings(){
  var lang=LANG();
  $$("[data-i18n]").forEach(function(el){
    var entry=STRINGS[el.getAttribute("data-i18n")];
    if(entry){var v=entry[lang]||entry.hi||entry.ta;if(v!=null)el.innerHTML=v;}
  });
  $$("[data-i18n-ph]").forEach(function(el){
    var entry=STRINGS[el.getAttribute("data-i18n-ph")];
    if(entry){var v2=entry[lang]||entry.hi||entry.ta;if(v2!=null)el.setAttribute("placeholder",v2);}
  });
}
function syncLangUI(){
  var TITLES={ta:"N5 Tanglish — Japanese kattrukol",hi:"N5 Hinglish — Japanese Hindi mein",ml:"N5 Manglish — Japanese Malayalam vazhiyil",ne:"N5 Nepglish — Japanese Nepali ma"};
  document.title=TITLES[LANG()]||TITLES.ta;
  renderSettings();
}
function renderSettings(){
  var box=$("#langList");if(!box)return;
  var q=(settingsQuery||"").trim().toLowerCase();
  var cur=LANG();
  var rows=LANGS.filter(function(l){
    if(!q)return true;
    return (l.name+" "+l.native+" "+l.label+" "+l.code).toLowerCase().indexOf(q)>=0;
  });
  box.innerHTML=rows.length?rows.map(function(l){
    var active=l.code===cur;
    return '<button type="button" class="lang-row'+(active?" active":"")+'" data-lang-choose="'+esc(l.code)+'"'+(l.available?"":" disabled")+'>'+
      '<span class="lang-row-native">'+esc(l.native)+'</span>'+
      '<span class="lang-row-main"><strong>'+esc(l.name)+' · '+esc(l.label)+'</strong><small>'+esc(l.desc)+'</small></span>'+
      (active?'<span class="lang-current">Current</span>':(l.available?'':'<span class="lang-soon">Coming soon</span>'))+
      '</button>';
  }).join(""):'<p class="muted" style="font-weight:700">No language matches your search.</p>';
  var line=$("#currentLangLine"),e=langEntry(cur);
  if(line&&e)line.innerHTML="Currently: <strong>"+esc(e.name)+" ("+esc(e.label)+")</strong>";
}
function setLang(lang,quiet){
  var le=langEntry(lang);state.lang=(le&&le.available)?le.code:"ta";save();
  applyStaticStrings();syncLangUI();
  renderBadges();renderToday();renderKana();
  renderParticleChips();selectParticle(currentParticleId||"wa",false,false);
  renderParticleTable();renderBuilder();
  renderThemes();renderCard();renderVocabList();
  renderKanji();renderGrammar();
  renderPhrases(currentPhrase||(D.phrases[0]&&D.phrases[0].id));
  quiz=null;var qb=$("#quizBox");if(qb)qb.innerHTML="";renderQuizModesActive("");
  builderGame=null;renderBuilderHome();
  writing=null;renderWritingHome();
  renderNotes();
  if(!quiet){var TOASTS={ta:"Ippo Tamil (Tanglish) vazhiyil padichitu irukkeenga!",hi:"Ab Hindi (Hinglish) mein seekh rahe ho — badhai ho!",ml:"Ippo Malayalam (Manglish) vazhiyil padichukondirikkukayanu!",ne:"Ab tapai Nepali (Nepglish) ma sikdairahanu bhayeko cha — badhai chha!"};toast(TOASTS[LANG()]||TOASTS.ta);}
}
var toastTimer=null;
function toast(msg){var t=$("#toast");if(!t)return;t.textContent=msg;t.classList.add("show");clearTimeout(toastTimer);toastTimer=setTimeout(function(){t.classList.remove("show");},2200);}
function renderBadges(){
  var xp=$("#xpBadge"),st=$("#streakBadge");
  if(xp)xp.textContent=state.xp+" XP";
  if(st)st.textContent=state.streak+" day streak";
}
function addXP(n,quiet){state.xp+=n;save();renderBadges();if(!quiet)toast("+"+n+" XP");}
function localDateKey(d){
  return d.getFullYear()+"-"+("0"+(d.getMonth()+1)).slice(-2)+"-"+("0"+d.getDate()).slice(-2);
}
function updateStreak(){
  var today=new Date();var t=localDateKey(today);
  if(state.lastDay!==t){
    var y=new Date(today.getFullYear(),today.getMonth(),today.getDate()-1);var ys=localDateKey(y);
    state.streak=(state.lastDay===ys)?(state.streak||0)+1:1;
    state.lastDay=t;save();
  }
  if(!state.streak)state.streak=1;
}

/* ---------- kaekkal (audio) ----------
   Device-la Japanese voice irundha adha use pannum.
   Illana Google Japanese voice (internet) use pannum. */
var currentAudio=null;
function stopAudio(){
  if(currentAudio){try{currentAudio.pause();}catch(e){}currentAudio=null;}
  if("speechSynthesis" in window){try{window.speechSynthesis.cancel();}catch(e){}}
}
function googleTTS(text){
  try{
    var url="https://translate.google.com/translate_tts?ie=UTF-8&tl=ja&client=tw-ob&q="+encodeURIComponent(text);
    var a=new Audio(url);currentAudio=a;
    a.onerror=function(){toast("Sound unavailable. Check your internet connection.");};
    var p=a.play();
    if(p&&p.catch)p.catch(function(){toast("Sound unavailable. Check your internet connection.");});
  }catch(e){toast("Sound unavailable. Check your internet connection.");}
}
function loadVoices(){
  return new Promise(function(resolve){
    if(!("speechSynthesis" in window)){resolve([]);return;}
    var synth=window.speechSynthesis;
    var v=synth.getVoices();
    if(v.length){resolve(v);return;}
    var done=false,timer=null;
    var finish=function(){
      if(done)return;done=true;
      clearTimeout(timer);
      if(synth.removeEventListener){try{synth.removeEventListener("voiceschanged",finish);}catch(e){}}
      else if(synth.onvoiceschanged===finish){try{synth.onvoiceschanged=null;}catch(e){}}
      resolve(synth.getVoices());
    };
    if(synth.addEventListener){try{synth.addEventListener("voiceschanged",finish);}catch(e){}}
    else{try{synth.onvoiceschanged=finish;}catch(e){}}
    timer=setTimeout(finish,1200);
  });
}
function speak(text){
  var clean=String(text||"").replace(/\*+/g,"").replace(/？/g,"?").replace(/。/g,".");
  if(!clean)return;
  stopAudio();
  if(!("speechSynthesis" in window)){googleTTS(clean);return;}
  loadVoices().then(function(voices){
    var jv=null;
    for(var i=0;i<voices.length;i++){if(/^ja/i.test(voices[i].lang)){jv=voices[i];break;}}
    if(!jv){googleTTS(clean);return;}
    try{
      var u=new SpeechSynthesisUtterance(clean);u.lang="ja-JP";u.rate=.88;u.pitch=1;u.voice=jv;
      var fellBack=false;
      u.onerror=function(){if(!fellBack){fellBack=true;googleTTS(clean);}};
      window.speechSynthesis.speak(u);
    }catch(e){googleTTS(clean);}
  }).catch(function(){googleTTS(clean);});
}
if("speechSynthesis" in window){window.speechSynthesis.getVoices();}

/* ---------- vazhi (navigation) ---------- */
var VIEWS=["today","kana","particles","words","kanji","grammar","phrases","practice","notes","settings"];
function showView(name){
  if(VIEWS.indexOf(name)<0)name="today";
  $$(".view").forEach(function(v){v.classList.toggle("active",v.id==="view-"+name);});
  $$("[data-nav]").forEach(function(b){b.classList.toggle("active",b.getAttribute("data-nav")===name);});
  try{history.replaceState(null,"","#"+name);}catch(e){}
  window.scrollTo({top:0,behavior:"smooth"});
  if(name==="today")renderToday();
  if(name==="notes")renderNotes();
}
document.addEventListener("click",function(e){
  var sp=e.target.closest("[data-speak]");if(sp){e.preventDefault();speak(sp.getAttribute("data-speak"));return;}
  var q=e.target.closest("[data-quiz-mode]");if(q){e.preventDefault();showView("practice");startQuiz(q.getAttribute("data-quiz-mode"));return;}
  var nav=e.target.closest("[data-nav]");if(nav){showView(nav.getAttribute("data-nav"));return;}
  var go=e.target.closest("[data-go]");if(go){e.preventDefault();showView(go.getAttribute("data-go"));}
});

/* ---------- thodakkam ---------- */
function seenCount(arr){return (arr||[]).length;}
function pctOf(arr,total){return total?Math.min(100,Math.round((arr||[]).length/total*100)):0;}
function bestQuizPct(){
  var keys=Object.keys(state.quizBest||{});if(!keys.length)return 0;
  return Math.max.apply(null,keys.map(function(k){return state.quizBest[k];}));
}
function stat(num,label,sub){return '<div class="stat"><div class="num">'+esc(String(num))+'</div><div class="lbl">'+esc(label)+'</div><div class="muted" style="font-size:.82rem">'+esc(sub)+'</div></div>';}
function renderToday(){
  var mods=[
    {view:"kana",icon:"あ",title:"Kana sounds",sub:"46 hiragana + 46 katakana",pct:pctOf(state.kanaSeen,92)},
    {view:"particles",icon:"は",title:L2("Particles — Tamil vs Japanese","Particles — Hindi vs Japanese","Particles — Malayalam vs Japanese","Particles — Nepali vs Japanese"),sub:D.particles.length+L2(" particles, compared with Tamil suffixes"," particles, compared with Hindi postpositions"," particles, compared with Malayalam suffixes"," particles, compared with Nepali suffixes"),pct:pctOf(state.visitedParticles,D.particles.length)},
    {view:"words",icon:"語",title:"Words & flashcards",sub:D.vocab.length+" core N5 words",pct:pctOf(state.mastered,D.vocab.length)},
    {view:"kanji",icon:"日",title:"Kanji",sub:D.kanji.length+L2(" core kanji with Tamil meanings"," core kanji with Hindi meanings"," core kanji with Malayalam meanings"," core kanji with Nepali meanings"),pct:pctOf(state.kanjiSeen,D.kanji.length)},
    {view:"grammar",icon:"文",title:"Grammar lessons",sub:D.grammar.length+L2(" lessons explained in Tamil"," lessons explained in Hindi"," lessons explained in Malayalam"," lessons explained in Nepali"),pct:pctOf(state.grammarDone,D.grammar.length)},
    {view:"practice",icon:"問",title:"Practice quiz",sub:"Kana, particles, words, kanji",pct:bestQuizPct()}
  ];
  var avg=Math.round(mods.reduce(function(a,m){return a+m.pct;},0)/mods.length);
  var title=$("#pathPct");if(title)title.textContent=avg+"%";
  var stats=$("#todayStats");
  if(stats){
    stats.innerHTML=
      stat(state.streak,"Day streak","Keep it going")+
      stat(state.xp,"Total XP","From words, lessons and practice")+
      stat(state.mastered.length+" / "+D.vocab.length,"Words known","Marked known on flashcards")+
      stat(state.grammarDone.length+" / "+D.grammar.length,"Grammar lessons done","Lessons completed");
  }
  var list=$("#todayModules");
  if(list){
    list.innerHTML=mods.map(function(m){
      return '<button class="module-row" data-go="'+m.view+'"><span class="module-ico" lang="ja">'+esc(m.icon)+'</span>'+
      '<span style="flex:1;min-width:0"><strong>'+esc(m.title)+'</strong><small>'+esc(m.sub)+'</small>'+
      '<span class="bar" style="display:block"><i style="width:'+m.pct+'%"></i></span></span>'+
      '<span class="module-pct">'+m.pct+'%</span></button>';
    }).join("");
  }
  renderSpotlight();
}
function dayOfYearIndex(n){
  var now=new Date();var start=new Date(now.getFullYear(),0,0);
  return Math.floor((now-start)/86400000)%n;
}
function pronNote(p){
  if(p.id==="wa")return "Written <span lang=\"ja\" style=\"font-weight:800\">ha</span>, said <strong>wa</strong>";
  if(p.id==="o")return "Written <span lang=\"ja\" style=\"font-weight:800\">wo</span>, said <strong>o</strong>";
  if(p.id==="e")return "Written <span lang=\"ja\" style=\"font-weight:800\">he</span>, said <strong>e</strong>";
  return "Say it: <strong>"+esc(p.ro)+"</strong>";
}
function renderSpotlight(){
  var box=$("#particleSpotlight");if(!box)return;
  var p=D.particles[dayOfYearIndex(D.particles.length)];
  box.innerHTML='<div style="display:flex;gap:1.1rem;align-items:flex-start;flex-wrap:wrap">'+
    '<div class="spotlight-char" lang="ja">'+esc(p.jp)+'</div>'+
    '<div style="flex:1;min-width:200px"><div class="spotlight-say">'+esc(p.ro)+'</div>'+
    '<p class="muted" style="margin:.2rem 0">'+truncate(L2(p.tanglish,p.hinglish,p.manglish,p.nepglish),170)+'</p>'+
    '<p class="example-jp" style="font-size:1.05rem" lang="ja">'+esc(p.examples[0].jp)+'</p>'+
    '<p class="romaji" style="font-size:.92rem">'+esc(p.examples[0].ro)+'</p>'+
    '<p style="margin:.2rem 0">'+esc(glossOf(p.examples[0]))+'</p>'+
    '<div style="display:flex;gap:.5rem;margin-top:.7rem;flex-wrap:wrap">'+
    '<button class="btn btn-speak" data-speak="'+esc(p.examples[0].jp)+'"><svg><use href="#i-sound"/></svg> Listen</button>'+
    '<button class="btn btn-vermilion" data-spotlight-go="'+esc(p.id)+'">Learn this particle <svg><use href="#i-arrow"/></svg></button></div></div></div>';
  var b=box.querySelector("[data-spotlight-go]");
  if(b)b.addEventListener("click",function(){showView("particles");selectParticle(p.id,true);});
}

/* ---------- kana ---------- */
var kanaScript="hira",currentKanaIndex=0;
function kanaChar(entry){return kanaScript==="hira"?entry[0]:entry[1];}
function renderKana(){
  var grid=$("#kanaGrid");if(!grid)return;
  $$("[data-kana-tab]").forEach(function(b){b.classList.toggle("active",b.getAttribute("data-kana-tab")===kanaScript);});
  grid.innerHTML=D.kana.map(function(k,i){
    return '<button class="kana-tile'+(i===currentKanaIndex?" active":"")+'" data-kana="'+i+'" aria-label="'+esc(kanaChar(k))+' sound '+esc(k[2])+'"><span class="ch" lang="ja">'+esc(kanaChar(k))+'</span><span class="ro">'+esc(k[2])+'</span></button>';
  }).join("");
  $$("[data-kana-tab]").forEach(function(b){
    b.onclick=function(){kanaScript=b.getAttribute("data-kana-tab");currentKanaIndex=0;renderKana();showKanaDetail(0,true);};
  });
  $$(".kana-tile",grid).forEach(function(t){t.addEventListener("click",function(){showKanaDetail(parseInt(t.getAttribute("data-kana"),10));});});
  var combo=$("#kanaCombo");
  if(combo)combo.innerHTML=D.combos.map(function(c){return '<div class="combo"><span lang="ja">'+esc(c.jp)+'</span> · '+esc(c.ro)+'<div class="muted" style="font-size:.85rem;font-weight:600">'+esc(L2(c.note,c.hiNote,c.mlNote,c.neNote))+'</div></div>';}).join("");
  showKanaDetail(currentKanaIndex,true);
}
function updateKanaTileState(){
  $$(".kana-tile").forEach(function(t){
    var ti=parseInt(t.getAttribute("data-kana"),10);
    t.classList.toggle("active",ti===currentKanaIndex);
  });
}
function showKanaDetail(i,silent){
  var k=D.kana[i];if(!k)return;
  currentKanaIndex=i;
  var id=kanaScript+i;
  if(!silent&&(state.kanaSeen||[]).indexOf(id)<0){
    state.kanaSeen.push(id);save();
  }
  updateKanaTileState();
  var box=$("#kanaDetail");if(!box)return;
  box.innerHTML='<div class="big" lang="ja">'+esc(kanaChar(k))+'</div>'+
    '<div style="flex:1;min-width:220px"><h2 style="color:#fff">'+esc(k[2])+' '+(kanaScript==="hira"?"— hiragana ":"— katakana ")+'<span lang="ja" style="font-weight:700">'+esc(kanaScript==="hira"?k[1]:k[0])+'</span></h2>'+
    '<p><strong style="color:var(--gold)">'+noteLabel()+'</strong> '+esc(kanaHint(k))+'</p>'+
    '<p>Other script: <span lang="ja" style="font-weight:800;color:#fff">'+esc(kanaScript==="hira"?k[1]:k[0])+'</span> — same sound "'+esc(k[2])+'".</p></div>'+
    '<button class="btn" data-speak="'+esc(kanaChar(k))+'"><svg><use href="#i-sound"/></svg> Listen</button>';
}

/* ---------- particles ---------- */
var currentParticleId=null;
function particleById(id){for(var i=0;i<D.particles.length;i++)if(D.particles[i].id===id)return D.particles[i];return D.particles[0];}
function renderParticleChips(){
  var box=$("#particleChips");if(!box)return;
  box.innerHTML=D.particles.map(function(p){
    return '<button data-particle="'+esc(p.id)+'" class="'+(p.id===currentParticleId?"active":"")+'" aria-label="Particle '+esc(p.ro)+'"><span class="pc-jp" lang="ja">'+esc(p.jp)+'</span><span class="pc-ro">'+esc(p.ro)+'</span></button>';
  }).join("");
  $$("[data-particle]",box).forEach(function(b){b.addEventListener("click",function(){selectParticle(b.getAttribute("data-particle"));});});
}
function selectParticle(id,scroll,mark){
  currentParticleId=id;renderParticleChips();
  if(mark!==false&&(state.visitedParticles||[]).indexOf(id)<0){state.visitedParticles.push(id);save();}
  var p=particleById(id);var box=$("#particleDetail");if(!box)return;
  box.innerHTML=
  '<article class="particle-detail"><div class="pd-head">'+
    '<div class="pd-char" lang="ja">'+esc(p.jp)+'</div>'+
    '<div class="pd-title" style="flex:1;min-width:220px"><h2>'+esc(p.ro)+'</h2>'+
    '<p class="muted" style="font-weight:700">'+pronNote(p)+'</p></div>'+
    '<button class="icon-btn" data-speak="'+esc(p.examples[0].jp)+'" aria-label="Listen" style="width:52px;height:52px"><svg><use href="#i-sound"/></svg></button>'+
  '</div>'+
  '<div class="pd-grid">'+
    '<div class="pd-box tanglish"><h3>'+explLabel()+'</h3><p>'+esc(L2(p.tanglish,p.hinglish,p.manglish,p.nepglish))+'</p></div>'+
    '<div class="pd-box tamil"><h3>'+L2("In Tamil","In Hindi","In Malayalam","In Nepali")+'</h3><p>'+esc(L2(p.tamil,p.hindi,p.malayalam,p.nepali))+'</p></div>'+
    '<div class="pd-box mistake"><h3>Watch out</h3><p>'+esc(L2(p.mistake,p.mistakeHi,p.mistakeMl,p.mistakeNe))+'</p></div>'+
  '</div>'+
  '<div class="pd-examples"><h3>Examples</h3>'+
    p.examples.map(function(ex){
      return '<div class="pd-example"><div><div class="ex-jp" lang="ja">'+esc(ex.jp)+'</div><div class="romaji" style="font-size:.95rem">'+esc(ex.ro)+'</div>'+
      '<div>'+esc(glossOf(ex))+'</div></div>'+
      '<div class="ex-side"><button class="icon-btn" data-speak="'+esc(ex.jp)+'" aria-label="Listen"><svg><use href="#i-sound"/></svg></button></div></div>';
    }).join("")+
  '</div></article>';
  if(scroll)box.scrollIntoView({behavior:"smooth",block:"start"});
}
function renderParticleTable(){
  var tb=$("#particleTableBody");if(!tb)return;
  tb.innerHTML=D.particles.map(function(p){
    var tamilShort=String(L2(p.tamil,p.hindi,p.malayalam,p.nepali)).split(".")[0]+".";
    return '<tr data-particle-row="'+esc(p.id)+'" style="cursor:pointer" tabindex="0"><td class="t-jp" lang="ja">'+esc(p.jp)+'</td><td><strong>'+esc(p.ro)+'</strong></td><td class="t-tamil">'+esc(truncate(tamilShort,120))+'</td><td><span lang="ja" style="font-weight:700">'+esc(p.examples[0].jp)+'</span><div class="muted" style="font-size:.85rem">'+esc(p.examples[0].ro)+'</div><div style="font-size:.9rem">'+esc(glossOf(p.examples[0]))+'</div></td></tr>';
  }).join("");
  $$("[data-particle-row]",tb).forEach(function(r){
    function go(){selectParticle(r.getAttribute("data-particle-row"));$("#particleDetail").scrollIntoView({behavior:"smooth"});}
    r.addEventListener("click",go);
    r.addEventListener("keydown",function(e){if(e.key==="Enter")go();});
  });
}
function renderBuilder(){
  var row=$("#builderScenes");if(!row)return;
  row.innerHTML=D.builders.map(function(s,i){return '<button data-builder="'+i+'" class="'+(i===0?"active":"")+'">'+esc(L2(s.title,s.hiTitle,s.mlTitle,s.neTitle))+'</button>';}).join("");
  $$("[data-builder]",row).forEach(function(b){b.addEventListener("click",function(){
    $$("[data-builder]",row).forEach(function(x){x.classList.toggle("active",x===b);});
    renderBuilderScene(parseInt(b.getAttribute("data-builder"),10));
  });});
  renderBuilderScene(0);
}
function blocksHTML(blocks,isTamil){
  return '<div class="builder-blocks">'+blocks.map(function(b,i){
    return (i>0?'<span class="b-arrow"><svg><use href="#i-arrow"/></svg></span>':'')+
    '<div class="b-block'+(b.p?" is-particle":"")+'"><small>'+esc(b.role)+'</small><div class="'+(isTamil?"":"b-jp")+'" '+(isTamil?'style="font-weight:800;font-size:1.15rem"':'lang="ja"')+'>'+esc(b.jp)+'</div>'+
    (b.ro?'<div class="romaji" style="font-size:.88rem">'+esc(b.ro)+'</div>':'')+
    (b&&!isTamil?'<div class="muted" style="font-size:.88rem">'+esc(blockGloss(b))+'</div>':'')+'</div>';
  }).join("")+'</div>';
}
function renderBuilderScene(i){
  var s=D.builders[i];var out=$("#builderOutput");if(!s||!out)return;
  var native=L2("Tamil","Hindi","Malayalam","Nepali");
  var html='<div class="panel" style="margin-bottom:1rem"><div class="panel-head"><h3>'+esc(L2(s.title,s.hiTitle,s.mlTitle,s.neTitle))+'</h3><span class="pill" style="font-size:.8rem">'+esc(L2(s.focus,s.hiFocus,s.mlFocus,s.neFocus))+'</span></div>'+
    '<h4 style="margin:.4rem 0 0;color:var(--verm)">Japanese</h4>'+blocksHTML(s.jp,false)+
    '<h4 style="margin:1rem 0 0;color:var(--indigo)">'+native+' — verb usually last</h4>'+blocksHTML(nativeLine(s,false),true)+
    (L2(s.note,s.hiNote,s.mlNote,s.neNote)?'<p class="callout" style="margin-top:1rem">'+esc(L2(s.note,s.hiNote,s.mlNote,s.neNote))+'</p>':'')+'</div>';
  if(s.jp2){
    html+='<div class="panel"><div class="panel-head"><h3>De version</h3></div>'+
      '<h4 style="margin:.4rem 0 0;color:var(--verm)">Japanese</h4>'+blocksHTML(s.jp2,false)+
      '<h4 style="margin:1rem 0 0;color:var(--indigo)">'+native+'</h4>'+blocksHTML(nativeLine(s,true),true)+'</div>';
  }
  out.innerHTML=html;
}

/* ---------- sollukkal / flashcards ---------- */
function themeLabel(t){return t;}
var fcTheme="All",fcList=[],fcIndex=0,fcFlipped=false;
function themes(){var seen=[],out=["All"];D.vocab.forEach(function(v){if(seen.indexOf(v.theme)<0){seen.push(v.theme);out.push(v.theme);}});return out;}
function filteredVocab(){return fcTheme==="All"?D.vocab.slice():D.vocab.filter(function(v){return v.theme===fcTheme;});}
function renderThemes(){
  var box=$("#themeChips");if(!box)return;
  box.innerHTML=themes().map(function(t){
    var label=t==="All"?L2("Ellam","Sabhi","Ellavum","Sabai"):themeLabel(t);
    return '<button data-theme="'+esc(t)+'" class="'+(t===fcTheme?"active":"")+'">'+esc(label)+'</button>';
  }).join("");
  $$("[data-theme]",box).forEach(function(b){b.addEventListener("click",function(){fcTheme=b.getAttribute("data-theme");fcIndex=0;fcFlipped=false;renderThemes();renderCard();renderVocabList();});});
}
function renderCard(){
  fcList=filteredVocab();if(!fcList.length)return;
  if(fcIndex>=fcList.length)fcIndex=0;if(fcIndex<0)fcIndex=fcList.length-1;
  var v=fcList[fcIndex];
  var card=$("#flashcard");card.classList.toggle("flipped",fcFlipped);
  $("#fcTheme").textContent=themeLabel(v.theme);
  $("#fcFrontJp").textContent=v.jp;
  $("#fcRomaji").textContent=v.ro;
  $("#fcTa").textContent=glossOf(v);
  var known=(state.mastered||[]).indexOf(v.id)>=0;
  $("#fcKnown span").textContent=known?"Known — tap to undo":"Mark known";
  var knownInTheme=fcList.filter(function(x){return (state.mastered||[]).indexOf(x.id)>=0;}).length;
  $("#fcMeta").textContent="Card "+(fcIndex+1)+" of "+fcList.length+" · "+knownInTheme+" known in this set · "+state.mastered.length+" words known overall";
}
function renderVocabList(){
  var box=$("#vocabList");if(!box)return;
  var list=filteredVocab();
  box.innerHTML=list.map(function(v,i){
    var known=(state.mastered||[]).indexOf(v.id)>=0;
    return '<button class="vocab-item'+(known?" known":"")+'" data-vocab-index="'+i+'"><span><span class="v-jp" lang="ja">'+esc(v.jp)+'</span><span class="v-sub">'+esc(v.ro)+'</span></span><span class="v-ta">'+esc(glossOf(v))+'</span></button>';
  }).join("");
  $$("[data-vocab-index]",box).forEach(function(b){b.addEventListener("click",function(){
    fcIndex=parseInt(b.getAttribute("data-vocab-index"),10);fcFlipped=false;renderCard();
    var c=$("#flashcard");if(c)c.scrollIntoView({behavior:"smooth",block:"center"});
  });});
}
function initFlashcards(){
  renderThemes();renderCard();renderVocabList();
  var card=$("#flashcard");
  card.addEventListener("click",function(){fcFlipped=!fcFlipped;renderCard();});
  card.addEventListener("keydown",function(e){if(e.key==="Enter"||e.key===" "){e.preventDefault();fcFlipped=!fcFlipped;renderCard();}});
  $("#fcNext").addEventListener("click",function(){fcIndex++;fcFlipped=false;renderCard();});
  $("#fcPrev").addEventListener("click",function(){fcIndex--;fcFlipped=false;renderCard();});
  $("#fcShuffle").addEventListener("click",function(){
    if(fcList.length<2)return;var n;do{n=Math.floor(Math.random()*fcList.length);}while(n===fcIndex);
    fcIndex=n;fcFlipped=false;renderCard();
  });
  $("#fcSpeak").addEventListener("click",function(){var v=fcList[fcIndex];if(v)speak(v.jp);});
  $("#fcKnown").addEventListener("click",function(){
    var v=fcList[fcIndex];if(!v)return;var idx=(state.mastered||[]).indexOf(v.id);
    if(idx>=0){state.mastered.splice(idx,1);save();}
    else{state.mastered.push(v.id);save();addXP(10);}
    renderCard();renderVocabList();
  });
}

/* ---------- kanji ---------- */
var KANJI_GROUPS={
  "Time & numbers":["日","月","週","時間","分","今","明日","昨日","今日","何"],
  "Nature":["火","水","木","土","山","川","田","天","雨","雪","空","電"],
  "People & family":["人","男","女","子","父","母","兄","弟","姉","妹","友","私","誰"],
  "Body":["手","足","目","耳","口"],
  "Actions (verbs)":["見","聞","読","書","行","来","帰","食","飲","買","売","働","休","会","話","習"],
  "Places & things":["車","駅","店","家","部屋","会社"],
  "Study & concepts":["学","生","語","国","大","小","中","高","安","新","古","金"]
};
function kanjiCat(k){
  for(var label in KANJI_GROUPS){if(KANJI_GROUPS[label].indexOf(k.ch)>=0)return label;}
  return "More kanji";
}
var currentKanjiId=null,kanjiQuery="";
function filteredKanji(){
  var q=kanjiQuery.trim().toLowerCase();
  return D.kanji.filter(function(k){
    if(!q)return true;
    var hay=[k.ch,k.ta,k.hi||"",k.ml||"",k.ne||"",k.en,k.reading,k.exJp,k.exRo].join(" ").toLowerCase();
    return hay.indexOf(q)>=0;
  });
}
function renderKanji(){
  var grid=$("#kanjiGrid");if(!grid)return;
  var inp=$("#kanjiSearch");
  if(inp&&!inp.dataset.bound){
    inp.dataset.bound="1";
    inp.addEventListener("input",function(){kanjiQuery=inp.value;renderKanji();});
  }
  var list=filteredKanji();
  var cnt=$("#kanjiCount");if(cnt)cnt.textContent=list.length+" of "+D.kanji.length+" kanji";
  if(!list.length){
    grid.innerHTML='<p class="muted" style="grid-column:1/-1;font-weight:700">No kanji match your search. Try another word.</p>';
    var emptyBox=$("#kanjiDetail");
    if(emptyBox)emptyBox.innerHTML='<div class="detail-panel"><p>No kanji match your search. Try another word.</p></div>';
    return;
  }
  grid.innerHTML=list.map(function(k){
    var seen=(state.kanjiSeen||[]).indexOf(k.id)>=0;
    return '<button class="kanji-tile'+(k.id===currentKanjiId?" active":"")+(seen?" seen":"")+'" data-kanji="'+esc(k.id)+'"><span class="k-ch" lang="ja">'+esc(k.ch)+'</span><span class="k-en">'+esc(truncate(glossOf(k),22))+'</span></button>';
  }).join("");
  $$("[data-kanji]",grid).forEach(function(b){b.addEventListener("click",function(){
    selectKanji(b.getAttribute("data-kanji"));
    var e=document.querySelector("#kanjiDetail");
    if(e)e.scrollIntoView({behavior:"smooth",block:"start"});
  });});
  var inList=false;list.forEach(function(x){if(x.id===currentKanjiId)inList=true;});
  if(!inList)currentKanjiId=list[0].id;
  selectKanji(currentKanjiId,true);
}
var kanjiMetaCache={};
var KANJI_EX_GLOSS={
  "日本":{ta:"Japan",hi:"Japan",ml:"Japan",ne:"Japan"},
  "ひ":{ta:"Neruppu",hi:"Aag",ml:"Thee",ne:"Aago"},
  "おかね":{ta:"Panam",hi:"Paisa",ml:"Panam",ne:"Paisa"},
  "つち":{ta:"Mannu",hi:"Mitti",ml:"Mannu",ne:"Mato"},
  "たんぼ":{ta:"Vayal",hi:"Dhaan ka khet",ml:"Nelavayal",ne:"Dhan khet"},
  "にほん":{ta:"Japan",hi:"Japan",ml:"Japan",ne:"Japan"},
  "おとこ":{ta:"Aan",hi:"Aadmi",ml:"Purushan",ne:"Purush"},
  "おんな":{ta:"Penn",hi:"Aurat",ml:"Sthree",ne:"Mahila"},
  "へやの なか":{ta:"Room-kulla",hi:"Kamre ke andar",ml:"Muriyude ullil",ne:"Kotha bhitra"},
  "まいしゅう":{ta:"Ovvoru vaaramum",hi:"Har hafte",ml:"Ella vaaravum",ne:"Harek hafta"},
  "じかん":{ta:"Neram",hi:"Samay",ml:"Samayam",ne:"Samaya"},
  "なん":{ta:"Enna",hi:"Kya",ml:"Entha",ne:"Ke"},
  "だれ":{ta:"Yaaru",hi:"Kaun",ml:"Aar",ne:"Ko"},
  "ならう":{ta:"Kathukkuradhu",hi:"Seekhna",ml:"Kathukolkkuka",ne:"Siknu"},
  "みせ":{ta:"Kadai",hi:"Dukaan",ml:"Kadappuram",ne:"Pasal"}
};
function exampleTamilGloss(k){
  for(var i=0;i<D.vocab.length;i++){if(D.vocab[i].jp===k.exJp)return glossOf(D.vocab[i]);}
  if(KANJI_EX_GLOSS[k.exJp])return glossOf(KANJI_EX_GLOSS[k.exJp]);
  return k.exEn;
}
function loadKanjiMeta(k,cb){
  if(k.ch.length!==1){cb(null);return;}
  if(Object.prototype.hasOwnProperty.call(kanjiMetaCache,k.ch)){cb(kanjiMetaCache[k.ch]);return;}
  try{
    fetch("https://kanjiapi.dev/v1/kanji/"+encodeURIComponent(k.ch))
      .then(function(r){return r.ok?r.json():null;})
      .then(function(j){kanjiMetaCache[k.ch]=j;cb(j);})
      .catch(function(){kanjiMetaCache[k.ch]=null;cb(null);});
  }catch(e){kanjiMetaCache[k.ch]=null;cb(null);}
}
function selectKanji(id,silent){
  currentKanjiId=id;
  if(!silent&&(state.kanjiSeen||[]).indexOf(id)<0){state.kanjiSeen.push(id);save();addXP(2,true);}
  var k=null;D.kanji.forEach(function(x){if(x.id===id)k=x;});if(!k)return;
  $$(".kanji-tile").forEach(function(t){
    t.classList.toggle("active",t.getAttribute("data-kanji")===id);
    var tid=t.getAttribute("data-kanji");
    t.classList.toggle("seen",(state.kanjiSeen||[]).indexOf(tid)>=0);
  });
  var box=$("#kanjiDetail");if(!box)return;
  var pills=k.reading.split("·").map(function(s){return s.trim();}).filter(function(s){return !!s;})
    .map(function(s){return '<span class="ke-pill">'+esc(s)+'</span>';}).join("");
  var gloss=exampleTamilGloss(k);
  box.innerHTML='<article class="kanji-entry">'+
    '<div class="ke-head"><div class="ke-glyph" lang="ja">'+esc(k.ch)+'</div>'+
    '<div class="ke-headmain"><div class="ke-badges"><span class="ke-badge is-jlpt">JLPT N5</span><span class="ke-badge">'+esc(kanjiCat(k))+'</span><span class="ke-badge is-stroke" id="keStrokes" hidden></span></div>'+
    '<h2>'+esc(glossOf(k))+'</h2><p class="ke-en">English meaning: '+esc(k.en)+'</p>'+
    '<div class="detail-nav"><button class="btn btn-ghost" id="kanjiPrev" type="button">← Previous</button><button class="btn btn-ghost" id="kanjiNext" type="button">Next →</button></div></div>'+
    '<button class="icon-btn ke-listen" data-speak="'+esc(k.exJp)+'" aria-label="Listen"><svg><use href="#i-sound"/></svg></button></div>'+
    '<div class="ke-sections">'+
    '<section class="ke-sec"><h3>Reading</h3><div class="ke-pills">'+pills+'</div><p class="ke-meta-line" id="keReadingsApi"></p></section>'+
    '<section class="ke-sec"><h3>Stroke order</h3><p class="ke-meta-line" id="keStrokeText">—</p><p><a href="https://jisho.org/search/'+encodeURIComponent(k.ch+" #kanji")+'" target="_blank" rel="noopener">See stroke order animation on Jisho</a></p></section>'+
    '</div>'+
    '<section class="ke-example"><div><h3>Example word</h3><div class="ke-ex-jp" lang="ja">'+esc(k.exJp)+'</div><div class="ke-ex-sub"><span class="ke-pill">'+esc(k.exRo)+'</span><span>'+esc(gloss)+'</span></div></div><button class="icon-btn" data-speak="'+esc(k.exJp)+'" aria-label="Listen"><svg><use href="#i-sound"/></svg></button></section>'+
    '</article>';
  var list=filteredKanji();var idx=-1;
  list.forEach(function(x,i){if(x.id===id)idx=i;});
  function step(d){
    if(!list.length||idx<0)return;
    var nxt=list[(idx+d+list.length)%list.length];
    selectKanji(nxt.id);
    box.scrollIntoView({behavior:"smooth",block:"start"});
  }
  var pb=$("#kanjiPrev"),nb=$("#kanjiNext");
  if(pb)pb.addEventListener("click",function(){step(-1);});
  if(nb)nb.addEventListener("click",function(){step(1);});
  loadKanjiMeta(k,function(j){
    if(currentKanjiId!==k.id||!j)return;
    var st=document.getElementById("keStrokes"),stText=document.getElementById("keStrokeText"),apiLine=document.getElementById("keReadingsApi");
    if(st&&j.stroke_count){st.hidden=false;st.textContent=j.stroke_count+" strokes";}
    if(stText&&j.stroke_count)stText.textContent=j.stroke_count+" strokes in total.";
    if(apiLine){
      var kun=(j.kun_readings||[]).join(", "),on=(j.on_readings||[]).join(", ");
      apiLine.textContent=((kun?("Kun-yomi: "+kun+"  "):"")+(on?("On-yomi: "+on):""));
    }
  });
}

/* ---------- ilakkanam ---------- */
function renderGrammar(){
  var box=$("#grammarList");if(!box)return;
  box.innerHTML=D.grammar.map(function(g,i){
    var done=(state.grammarDone||[]).indexOf(g.id)>=0;
    return '<article class="grammar-item'+(i===0?" open":"")+'" id="gram-'+esc(g.id)+'">'+
    '<button class="grammar-head" data-gram-head="'+i+'"><span class="g-no">'+(i+1)+'</span><span><strong>'+esc(L2(g.title,g.titleHi,g.titleMl,g.titleNe))+'</strong></span>'+
    (done?'<span class="g-done"><svg><use href="#i-check"/></svg>Done</span>':'')+'</button>'+
    '<div class="grammar-body"><div class="g-pattern" lang="ja">'+esc(g.pattern)+'</div><div class="romaji" style="font-size:.95rem;margin-bottom:.8rem">'+esc(g.patternRo)+'</div>'+
    '<div class="g-box ta"><h4>'+explLabel()+'</h4><p>'+esc(L2(g.tanglish,g.hinglish,g.manglish,g.nepglish))+'</p></div>'+
    '<div class="g-examples">'+g.examples.map(function(ex){
      return '<div class="g-ex"><div><span class="ex-jp" lang="ja">'+esc(ex.jp)+'</span><br><span class="ex-ro">'+esc(ex.ro)+'</span> — <span class="ex-ta">'+esc(glossOf(ex))+'</span></div>'+
      '<button class="icon-btn" style="margin-left:auto" data-speak="'+esc(ex.jp)+'" aria-label="Listen"><svg><use href="#i-sound"/></svg></button></div>';
    }).join("")+'</div>'+
    '<div class="g-box wrong" style="margin-top:.9rem"><h4>Watch out</h4><p>'+esc(L2(g.mistake,g.mistakeHi,g.mistakeMl,g.mistakeNe))+'</p></div>'+
    (done?'<p style="margin-top:.9rem;font-weight:800;color:var(--green)">Lesson complete.</p>'
         :'<button class="btn btn-dark" style="margin-top:.9rem" data-gram-done="'+esc(g.id)+'"><svg><use href="#i-check"/></svg> Mark lesson done (+10 XP)</button>')+
    '</div></article>';
  }).join("");
  $$("[data-gram-head]",box).forEach(function(b){b.addEventListener("click",function(){b.parentNode.classList.toggle("open");});});
  $$("[data-gram-done]",box).forEach(function(b){b.addEventListener("click",function(){
    var id=b.getAttribute("data-gram-done");
    if((state.grammarDone||[]).indexOf(id)<0){state.grammarDone.push(id);save();addXP(10);}
    renderGrammar();
    var el=document.getElementById("gram-"+id);if(el){el.classList.add("open");el.scrollIntoView({behavior:"smooth",block:"start"});}
  });});
}

/* ---------- vaarththaigal ---------- */
var currentPhrase=null;
function renderPhraseTabs(){
  var box=$("#phraseTabs");if(!box)return;
  box.innerHTML=D.phrases.map(function(s){return '<button data-phrase="'+esc(s.id)+'" class="'+(s.id===currentPhrase?"active":"")+'">'+esc(s.title)+'</button>';}).join("");
  $$("[data-phrase]",box).forEach(function(b){b.addEventListener("click",function(){renderPhrases(b.getAttribute("data-phrase"));});});
}
function renderPhrases(id){
  currentPhrase=id||(D.phrases[0]&&D.phrases[0].id);
  if((state.visitedPhrases||[]).indexOf(currentPhrase)<0){state.visitedPhrases.push(currentPhrase);save();}
  renderPhraseTabs();
  var s=null;D.phrases.forEach(function(x){if(x.id===currentPhrase)s=x;});if(!s)return;
  $("#phraseBody").innerHTML='<p class="muted" style="font-weight:700;margin-bottom:.9rem">'+esc(s.title)+'</p>'+
   s.lines.map(function(l){
     return '<div class="phrase-line'+(l.who==="B"?" b":"")+'"><span class="who">'+esc(l.who)+'</span>'+
     '<div><div class="phrase-jp" lang="ja">'+esc(l.jp)+'</div><div class="phrase-ro">'+esc(l.ro)+'</div><div class="phrase-ta">'+esc(glossOf(l))+'</div></div>'+
     '<button class="icon-btn" data-speak="'+esc(l.jp)+'" aria-label="Listen"><svg><use href="#i-sound"/></svg></button></div>';
   }).join("");
}

/* ---------- payirchi ---------- */
var MODE_LABELS={kana:"Kana",particle:"Particles",vocab:"Words",kanji:"Kanji",mixed:"Mixed"};
var quiz=null;
function kanaQuestions(n){
  return pick(D.kana,n).map(function(k){
    var others=pick(D.kana.filter(function(x){return x[2]!==k[2];}),3).map(function(x){return x[2];});
    return {prompt:k[0],sub:L2("Indha kana oda sound enna?","Is kana ki awaz kya hai?","Ee kana yude sound enthaanu?","Yo kana ko awaz ke ho?"),speakText:k[0],choices:shuffle([k[2]].concat(others)).map(function(x){return {label:x,value:x};}),answer:k[2],explain:"<span lang=\"ja\" style=\"font-weight:800\">"+esc(k[0])+"</span> = <strong>"+esc(k[2])+"</strong> — "+esc(kanaHint(k))};
  });
}
function vocabQuestions(n){
  return pick(D.vocab,n).map(function(v){
    var gt=glossOf(v);
    var others=pick(D.vocab.filter(function(x){return glossOf(x)!==gt;}),3).map(function(x){return glossOf(x);});
    return {prompt:v.jp,sub:v.ro+L2(" — Tamil artham enna?"," — Hindi arth kya hai?"," — Malayalam artham enthaanu?"," — Nepali artha ke ho?"),speakText:v.jp,choices:shuffle([gt].concat(others)).map(function(x){return {label:x,value:x};}),answer:gt,explain:"<span lang=\"ja\" style=\"font-weight:800\">"+esc(v.jp)+"</span> ("+esc(v.ro)+") = <strong>"+esc(gt)+"</strong>"};
  });
}
function kanjiQuestions(n){
  return pick(D.kanji,n).map(function(k){
    var gt=glossOf(k);
    var others=pick(D.kanji.filter(function(x){return glossOf(x)!==gt;}),3).map(function(x){return glossOf(x);});
    return {prompt:k.ch,sub:L2("Indha kanji oda Tamil artham enna?","Is kanji ka Hindi arth kya hai?","Ee kanji yude Malayalam artham enthaanu?","Yo kanji ko Nepali artha ke ho?"),speakText:k.exJp,choices:shuffle([gt].concat(others)).map(function(x){return {label:x,value:x};}),answer:gt,explain:"<span lang=\"ja\" style=\"font-weight:800\">"+esc(k.ch)+"</span> = <strong>"+esc(gt)+"</strong>. "+L2("Ucharippu: ","Uchcharan: ","Uchaaranam: ","Uchchaaran: ")+esc(k.reading)+". Example: <span lang=\"ja\">"+esc(k.exJp)+"</span> ("+esc(k.exRo)+")"};
  });
}
function particleQuestions(n){
  return shuffle(D.particleQuiz).slice(0,Math.min(n,D.particleQuiz.length)).map(function(q){
    return {prompt:q.q,sub:q.ro,speakText:q.q.replace(/___/g,""),choices:shuffle(q.choices).map(function(pid){var p=particleById(pid);return {label:'<span lang="ja" style="font-weight:800">'+esc(p.jp)+'</span> '+esc(p.ro),value:pid};}),answer:q.a,explain:esc(L2(q.explain,q.explainHi,q.explainMl,q.explainNe))};
  });
}
function genQuestions(mode){
  if(mode==="kana")return kanaQuestions(10);
  if(mode==="vocab")return vocabQuestions(10);
  if(mode==="kanji")return kanjiQuestions(10);
  if(mode==="particle")return particleQuestions(10);
  return shuffle(kanaQuestions(3).concat(vocabQuestions(3)).concat(kanjiQuestions(2)).concat(particleQuestions(2)));
}
function startQuiz(mode){
  quiz={mode:mode,list:genQuestions(mode),idx:0,correct:0,answered:false};
  renderQuizModesActive(mode);
  renderQuestion();
}
function renderQuizModesActive(mode){
  $$("#quizModes button").forEach(function(b){b.style.borderColor=b.getAttribute("data-quiz-mode")===mode?"var(--verm)":"";});
}
function renderQuestion(){
  var box=$("#quizBox");if(!box||!quiz)return;
  if(quiz.idx>=quiz.list.length){renderQuizResult();return;}
  var q=quiz.list[quiz.idx];quiz.answered=false;
  box.innerHTML='<div class="quiz-box"><div class="q-meta"><span>'+esc(MODE_LABELS[quiz.mode]||quiz.mode)+'</span><span>Question '+(quiz.idx+1)+' / '+quiz.list.length+'</span><span>Score: '+quiz.correct+'</span></div>'+
   '<div class="q-prompt" lang="ja">'+esc(q.prompt)+'<small>'+esc(q.sub)+'</small></div>'+
   (q.speakText?'<div style="text-align:center"><button class="btn btn-speak" data-speak="'+esc(q.speakText)+'"><svg><use href="#i-sound"/></svg> Listen</button></div>':'')+
   '<div class="q-options">'+q.choices.map(function(c,i){return '<button class="q-option" data-choice="'+i+'">'+c.label+'</button>';}).join("")+'</div>'+
   '<div id="qExplain"></div></div>';
  $$(".q-option",box).forEach(function(b){b.addEventListener("click",function(){answerQuiz(parseInt(b.getAttribute("data-choice"),10));});});
}
function answerQuiz(ci){
  if(!quiz||quiz.answered)return;quiz.answered=true;
  var q=quiz.list[quiz.idx];var chosen=q.choices[ci];var correct=chosen.value===q.answer;
  if(correct){quiz.correct++;addXP(2,true);}
  $$(".q-option").forEach(function(b,i){
    b.disabled=true;
    if(q.choices[i].value===q.answer)b.classList.add("correct");
    else if(i===ci)b.classList.add("wrong");
  });
  var answerLabel=q.choices.filter(function(c){return c.value===q.answer;})[0].label;
  var ex=$("#qExplain");
  ex.innerHTML='<div class="q-explain'+(correct?"":" bad")+'"><strong>'+(correct?"Correct.":"Not quite. Correct answer: "+answerLabel)+'</strong><div style="margin-top:.3rem">'+q.explain+'</div>'+
   '<div class="q-actions"><button class="btn btn-dark" id="qNext">'+(quiz.idx===quiz.list.length-1?"See result":"Next question")+' <svg><use href="#i-arrow"/></svg></button></div></div>';
  var nb=$("#qNext");if(nb)nb.addEventListener("click",function(){quiz.idx++;renderQuestion();});
}
function renderQuizResult(){
  var box=$("#quizBox");if(!box||!quiz)return;
  var total=quiz.list.length;
  var pct=total?Math.round(quiz.correct/total*100):0;
  var prev=(state.quizBest||{})[quiz.mode]||0;
  if(pct>prev){state.quizBest[quiz.mode]=pct;save();}
  var bonus=pct>=80?20:(pct>=50?10:0);
  if(bonus)addXP(bonus,true);
  box.innerHTML='<div class="quiz-box"><div class="q-result"><div class="score">'+quiz.correct+" / "+total+'</div>'+
   '<p style="font-weight:800;font-size:1.15rem">'+quiz.correct+' of '+total+' correct.</p><p class="muted">Best in this mode: '+Math.max(prev,pct)+'%'+(bonus?' · Bonus +'+bonus+' XP':'')+'</p></div>'+
   '<div class="q-actions"><button class="btn btn-vermilion" id="qAgain">Play again <svg><use href="#i-arrow"/></svg></button>'+
   '<button class="btn btn-ghost" id="qMode">Change mode</button></div></div>';
  $("#qAgain").addEventListener("click",function(){startQuiz(quiz.mode);});
  $("#qMode").addEventListener("click",function(){quiz=null;box.innerHTML="";renderQuizModesActive("");});
}

/* ---------- sentence builder game ---------- */
var BUILDER_SENTENCES=[
{level:"E",tamil:"Naan oru maanavan.",note:"wa = topic marker. Tamil-la subject-a topic-a set pannum, Japanese-la wa mark pannum.",tokens:[["わたしは","watashi wa"],["がくせいです","gakusei desu"]]},
{level:"E",tamil:"Idhu oru book.",note:"kore = idhu (pakathula irukkardhu). sore = naduvula, are = dhooram.",tokens:[["これは","kore wa"],["ほんです","hon desu"]]},
{level:"E",tamil:"Naan sushi saapduren.",note:"Object + o, verb last — Tamil order maadhiri dhaan.",tokens:[["わたしは","watashi wa"],["すしを","sushi o"],["たべます","tabemasu"]]},
{level:"E",tamil:"Avan palli pakkam poraan.",note:"e = dhisai (towards / nokki). Ezhuthu he, ucharippu e.",tokens:[["かれは","kare wa"],["がっこうへ","gakkou e"],["いきます","ikimasu"]]},
{level:"E",tamil:"Enakku poona pidikkum.",note:"suki (pidikkum) oda thing ga mark varum. Tamil-la order maarum, Japanese-la thing munnadi varum.",tokens:[["わたしは","watashi wa"],["ねこが","neko ga"],["すきです","suki desu"]]},
{level:"E",tamil:"Adhu oru car.",note:"are = adhu (dhooram). kore / sore / are = pakam / nadu / dhooram.",tokens:[["あれは","are wa"],["くるまです","kuruma desu"]]},
{level:"M",tamil:"Naan palli-la book padikkiren.",note:"de = action nadakkum idam. Tamil-la '-la' pola.",tokens:[["わたしは","watashi wa"],["がっこうで","gakkou de"],["ほんを","hon o"],["よみます","yomimasu"]]},
{level:"M",tamil:"Avan nanban-oda station pakkam poraan.",note:"to = oda / kooda (with). Aalu kooda irundha to varum.",tokens:[["かれは","kare wa"],["ともだちと","tomodachi to"],["えきへ","eki e"],["いきます","ikimasu"]]},
{level:"M",tamil:"Naan bus-la palli pakkam poren.",note:"de = vazhi (by bus). Tamil-la 'bus-la' nu solradhu pola.",tokens:[["わたしは","watashi wa"],["バスで","basu de"],["がっこうへ","gakkou e"],["いきます","ikimasu"]]},
{level:"M",tamil:"Naan teacher-ku book kudkuren.",note:"ni = kodukkura aalu (-ku). Tamil-la 'teacher-ku' pola.",tokens:[["わたしは","watashi wa"],["せんせいに","sensei ni"],["ほんを","hon o"],["あげます","agemasu"]]},
{level:"M",tamil:"Naan book-um pen-um vaanguren.",note:"Noun list panna to = '-um' (and). Rendu noun-kku naduvula varum.",tokens:[["わたしは","watashi wa"],["ほんと","hon to"],["ペンを","pen o"],["かいます","kaimasu"]]},
{level:"M",tamil:"Avan daily 7 manikku ezhundhirupaan.",note:"ni = exact time point. Tamil-la '7 manikku' pola.",tokens:[["かれは","kare wa"],["まいにち","mainichi"],["7じに","shichi-ji ni"],["おきます","okimasu"]]},
{level:"H",tamil:"Naan 9 manikku irundhu 5 mani varai office-la velai seiren.",note:"kara...made pair: irundhu...varai. Tamil pattern maadhiri dhaan.",tokens:[["わたしは","watashi wa"],["9じから","ku-ji kara"],["5じまで","go-ji made"],["かいしゃで","kaisha de"],["はたらきます","hatarakimasu"]]},
{level:"H",tamil:"Naan naalaikku nanban-oda station varai nadappen.",note:"made = varai (until). Noun apram made varum.",tokens:[["わたしは","watashi wa"],["あした","ashita"],["ともだちと","tomodachi to"],["えきまで","eki made"],["あるきます","arukimasu"]]},
{level:"H",tamil:"Avan daily bus-la palli pakkam poraan.",note:"de (vazhi) + e (dhisai) rendu onnu sentence-la varalam.",tokens:[["かれは","kare wa"],["まいにち","mainichi"],["バスで","basu de"],["がっこうへ","gakkou e"],["いきます","ikimasu"]]},
{level:"H",tamil:"Naan netru teacher-kitta irundhu Japanese kathukitten.",note:"ni = source / kodukkura aalu. 'Teacher ni' na teacher-kitta irundhu nu artham.",tokens:[["わたしは","watashi wa"],["きのう","kinou"],["せんせいに","sensei ni"],["にほんごを","nihongo o"],["ならいました","naraimashita"]]},
{level:"H",tamil:"Tokyo Chennai vida romba kulira irukku.",note:"yori = vida (than). zutto = romba / innum adhigama (much).",tokens:[["とうきょうは","Tokyo wa"],["チェンナイより","Chennai yori"],["ずっと","zutto"],["さむいです","samui desu"]]},
{level:"H",tamil:"Avan book padichadhukku apram thoonguraan.",note:"te-form + kara = apram (after doing...). yomu -> yonde -> yonde kara.",tokens:[["かれは","kare wa"],["ほんを","hon o"],["よんでから","yonde kara"],["ねます","nemasu"]]}
];
/* Hindi (Hinglish) versions of the builder sentences above, aligned by index */
var BUILDER_SENTENCES_HI=[
{hi:"Main ek chhatra hoon.",noteHi:"wa = topic marker. Hindi mein bhi subject ko topic ki tarah set karte hain, Japanese mein wa mark karta hai."},
{hi:"Ye ek kitaab hai.",noteHi:"kore = ye (paas wala). sore = beech wala, are = door wala."},
{hi:"Main sushi kha raha hoon.",noteHi:"Object + o, verb aakhir mein — Hindi order bilkul jaisa."},
{hi:"Woh school ki taraf ja raha hai.",noteHi:"e = disha (taraf). Likha he hai, bolte 'e' hain."},
{hi:"Mujhe billi pasand hai.",noteHi:"suki (pasand) ke saath cheez par ga mark lagta hai. Hindi mein order badalta hai, Japanese mein cheez pehle aati hai."},
{hi:"Woh ek gaadi hai.",noteHi:"are = woh (door). kore / sore / are = paas / beech / door."},
{hi:"Main school mein kitaab padh raha hoon.",noteHi:"de = kaam hone ki jagah. Hindi mein '-mein' jaisa."},
{hi:"Woh dost ke saath station ki taraf ja raha hai.",noteHi:"to = ke saath. Vyakti ke saath ho to to aata hai."},
{hi:"Main bus se school ki taraf ja raha hoon.",noteHi:"de = sadhan (bus se). Hindi mein 'bus se' bolne jaisa."},
{hi:"Main teacher ko kitaab de raha hoon.",noteHi:"ni = dene wala vyakti (-ko). Hindi mein 'teacher ko' jaisa."},
{hi:"Main kitaab aur pen khareed raha hoon.",noteHi:"Noun list karne ke liye to = '-aur'. Do noun ke beech mein aata hai."},
{hi:"Woh roz 7 baje uthta hai.",noteHi:"ni = sahi samay point. Hindi mein '7 baje' jaisa."},
{hi:"Main 9 baje se 5 baje tak office mein kaam karta hoon.",noteHi:"kara...made jodi: se...tak. Hindi pattern bilkul jaisa."},
{hi:"Main kal dost ke saath station tak chalunga.",noteHi:"made = tak (until). Noun ke baad made aata hai."},
{hi:"Woh roz bus se school ki taraf jaata hai.",noteHi:"de (sadhan) + e (disha) dono ek sentence mein aa sakte hain."},
{hi:"Main kal teacher se Japanese seekha tha.",noteHi:"ni = dene wala/srot. 'Sensei ni' matlab teacher se (seekha)."},
{hi:"Tokyo Chennai se bahut thanda hai.",noteHi:"yori = se zyada (than). zutto = bahut / zyada (much)."},
{hi:"Woh kitaab padhne ke baad sota hai.",noteHi:"te-form + kara = baad (after doing...). yomu -> yonde -> yonde kara."}
];
BUILDER_SENTENCES.forEach(function(s,i){var h=BUILDER_SENTENCES_HI[i];if(h){s.hi=h.hi;s.noteHi=h.noteHi;}});
/* Malayalam (Manglish) versions of the builder sentences, aligned by index */
var BUILDER_SENTENCES_ML=[
{ml:"Njan oru vidyarthi aanu.",noteMl:"wa = topic marker. Malayalam-ilum subject-ine topic aayi set cheyyum, Japanese-il wa mark cheyyum."},
{ml:"Ithu oru pusthakamanu.",noteMl:"kore = ithu (aduthu). sore = naduvil, are = dooram."},
{ml:"Njan sushi kazhikkunnu.",noteMl:"Object + o, verb avasanam — Malayalam order pole dhaan."},
{ml:"Avan schoolilekku pokunnu.",noteMl:"e = dhisha (ilekku). Ezhuthu he, uchaaranam e."},
{ml:"Enikku pooccha ishtamanu.",noteMl:"suki (ishtam) nte vastu ga mark varum. Malayalam-il order maarum, Japanese-il vastu munnil varum."},
{ml:"Athu oru car aanu.",noteMl:"are = athu (dooram). kore / sore / are = aduthu / nadu / dooram."},
{ml:"Njan schoolil pusthakathine vaayikkunnu.",noteMl:"de = kriya nadakkunna sthalam. Malayalam-il '-il' pole."},
{ml:"Avan snehithanodoppam stationilekku pokunnu.",noteMl:"to = odu koode (koode). Aalu koode undaayal to varum."},
{ml:"Njan bus-il schoolilekku pokunnu.",noteMl:"de = vazhi (bus-il). Malayalam-il 'bus-il' ennu parayunnathu pole."},
{ml:"Njan teacherinu pusthakathine kodukkunnu.",noteMl:"ni = kodukkunna aalu (-inu). Malayalam-il 'teacherinu' pole."},
{ml:"Njan pusthakavum penum vaangunnu.",noteMl:"Noun list cheyyan to = '-um' (and). Randu nouninu naduvil varum."},
{ml:"Avan dhinamum 7 manikku ezhunnirikkunnu.",noteMl:"ni = kikkitu neram point. Malayalam-il '7 manikku' pole."},
{ml:"Njan 9 manikku ninnu 5 mani vare office-il pani cheyyunnu.",noteMl:"kara...made pair: ninnu...vare. Malayalam pattern pole dhaan."},
{ml:"Njan naaley snehithanodoppam station vare nadakkum.",noteMl:"made = vare (until). Nouninu pinnil made varum."},
{ml:"Avan dhinamum bus-il schoolilekku pokunnu.",noteMl:"de (vazhi) + e (dhisha) rendum oru sentence-il varam."},
{ml:"Njan innale teacherodu ninnu Japanese padichu.",noteMl:"ni = srothassu / kodukkunna aalu. 'Sensei ni' na teacherodu ninnu enna artham."},
{ml:"Tokyo Chennai-yil ninnu valare thanuppu aanu.",noteMl:"yori = vida (than). zutto = valare / innum adhikam (much)."},
{ml:"Avan pusthakathine vaayichathinu sesham urangunnu.",noteMl:"te-form + kara = sesham (after doing...). yomu -> yonde -> yonde kara."}
];
BUILDER_SENTENCES.forEach(function(s,i){var h=BUILDER_SENTENCES_ML[i];if(h){s.ml=h.ml;s.noteMl=h.noteMl;}});
/* Nepali (Nepglish) versions of the builder sentences, aligned by index */
var BUILDER_SENTENCES_NE=[
{ne:"Ma euta vidyarthi hun.",noteNe:"wa = vishaya chinha. Nepali ma pani kartalai vishaya jasari set garinchha, Japanese ma wa le chinha lagauchha."},
{ne:"Yo euta kitab ho.",noteNe:"kore = yo (najik). sore = bichha ma, are = tadha."},
{ne:"Ma sushi khanchhu.",noteNe:"Karma + o, kriya antya ma — Nepali kram jasto nai ho."},
{ne:"U school tira janchha.",noteNe:"e = disha (tira). Lekhai he, bolai e."},
{ne:"Malai biralo manparchha.",noteNe:"suki (manparne) sanga chij ma ga chinha lagchha. Nepali ma kram badlinchha, Japanese ma chij agadi aauchha."},
{ne:"Tyo euta gaadi ho.",noteNe:"are = tyo (tadha). kore / sore / are = najik / bichha / tadha."},
{ne:"Ma school ma kitab padhchhu.",noteNe:"de = kaam hune thaun. Nepali ma '-ma' jasto."},
{ne:"U sathisanga station tira janchha.",noteNe:"to = sanga (sath). Manche sanga bhaye to aauchha."},
{ne:"Ma bus ma school tira janchhu.",noteNe:"de = sadhan (bus ma). Nepali ma 'bus ma' bhane jasto."},
{ne:"Ma shikshaklai kitab dinchhu.",noteNe:"ni = dine manche (-lai). Nepali ma 'shikshaklai' jasto."},
{ne:"Ma kitab ra kalam kinchhu.",noteNe:"Noun suchi garna to = '-ra' (ra). Dui noun ko bich ma aauchha."},
{ne:"U hara din 7 baje uthchha.",noteNe:"ni = sahi samaya point. Nepali ma '7 baje' jasto."},
{ne:"Ma 9 baje dekhi 5 baje samma karyalaya ma kaam garchhu.",noteNe:"kara...made jodi: dekhi...samma. Nepali dhancha jasto nai ho."},
{ne:"Ma bholi sathisanga station samma hidchhu.",noteNe:"made = samma (samma). Noun pachhi made aauchha."},
{ne:"U hara din bus ma school tira janchha.",noteNe:"de (sadhan) + e (disha) dui pani eutai vakya ma auna sakchha."},
{ne:"Ma hijo shikshak bata Japani sikyen.",noteNe:"ni = dine manche/srot. 'Sensei ni' ko artha shikshak bata (sikyen)."},
{ne:"Tokyo Chennai bhanda dherai chiso chha.",noteNe:"yori = bhanda (bhanda badhi). zutto = dherai / ajha badhi (much)."},
{ne:"U kitab padhisakepachi sutchha.",noteNe:"te-form + kara = pachhi (after doing...). yomu -> yonde -> yonde kara."}
];
BUILDER_SENTENCES.forEach(function(s,i){var h=BUILDER_SENTENCES_NE[i];if(h){s.ne=h.ne;s.noteNe=h.noteNe;}});
var builderGame=null;
function sbShuffleTiles(n){
  var a=[];for(var i=0;i<n;i++)a.push(i);
  var s=shuffle(a),tries=0;
  while(s.join(",")===a.join(",")&&tries++<10)s=shuffle(a);
  return s;
}
function renderBuilderHome(){
  var body=document.getElementById("builderGameBody");if(!body)return;
  body.innerHTML='<p class="muted">'+L2("Read the Tamil sentence, then tap the Japanese tiles in the correct order. Tap a placed tile to send it back.","Hindi sentence padho, phir Japanese tiles ko sahi order mein dabao. Rakha hua tile wapas bhejne ke liye uspar tap karo.","Malayalam vaakku vaayichu, pinnidu Japanese tiles sariyaya order-il thoduka. Vecha tile thirichu ayakkanaan athil thoduka.","Nepali vakya padhnuhos, ani Japanese tiles sahi kram ma thichnuhos. Rakheko tile farkauna tyas ma thichnuhos.")+'</p>'+
  '<div class="sb-levels">'+
  '<button class="btn btn-ghost" data-sb-level="E">Easy<small style="display:block;font-weight:600;color:var(--muted)">2–3 tiles · 6 sentences</small></button>'+
  '<button class="btn btn-ghost" data-sb-level="M">Medium<small style="display:block;font-weight:600;color:var(--muted)">4 tiles · 6 sentences</small></button>'+
  '<button class="btn btn-ghost" data-sb-level="H">Hard<small style="display:block;font-weight:600;color:var(--muted)">4–5 tiles · 6 sentences</small></button>'+
  '</div>';
  $$("[data-sb-level]",body).forEach(function(b){b.addEventListener("click",function(){startBuilderGame(b.getAttribute("data-sb-level"));});});
}
function startBuilderGame(level){
  var pool=BUILDER_SENTENCES.filter(function(s){return s.level===level;});
  builderGame={level:level,list:shuffle(pool),idx:0,solved:0,firstTryRight:0,round:null};
  renderBuilderRound(true);
}
function newBuilderRound(){
  var s=builderGame.list[builderGame.idx];
  var placed=[];for(var i=0;i<s.tokens.length;i++)placed.push(null);
  builderGame.round={placed:placed,pool:sbShuffleTiles(s.tokens.length),firstTry:true,flags:null,solved:false};
}
function sbPlace(tok){
  var r=builderGame.round;if(!r||r.solved)return;
  var slot=-1;for(var i=0;i<r.placed.length;i++){if(r.placed[i]===null){slot=i;break;}}
  if(slot<0)return;
  r.placed[slot]=tok;
  r.pool=r.pool.filter(function(x){return x!==tok;});
  r.flags=null;
  renderBuilderRound(false);
}
function sbRemove(i){
  var r=builderGame.round;if(!r||r.solved)return;
  var tok=r.placed[i];if(tok===null)return;
  r.placed[i]=null;r.pool.push(tok);r.flags=null;
  renderBuilderRound(false);
}
function renderBuilderRound(fresh){
  var body=document.getElementById("builderGameBody");if(!body||!builderGame)return;
  if(builderGame.idx>=builderGame.list.length){renderBuilderResult();return;}
  if(fresh||!builderGame.round)newBuilderRound();
  var s=builderGame.list[builderGame.idx],r=builderGame.round;
  var slotsHtml=r.placed.map(function(tok,i){
    if(tok===null)return '<div class="sb-slot">'+(i+1)+'</div>';
    var cls=(r.flags?(r.flags[i]?" is-good":" is-bad"):"");
    return '<div class="sb-slot'+cls+'"><button type="button" class="sb-tile'+cls+'" data-sb-slot="'+i+'"><span class="sb-jp" lang="ja">'+esc(s.tokens[tok][0])+'</span><span class="sb-ro">'+esc(s.tokens[tok][1])+'</span></button></div>';
  }).join("");
  var poolHtml=r.pool.map(function(tok){
    return '<button type="button" class="sb-tile" data-sb-pool="'+tok+'"><span class="sb-jp" lang="ja">'+esc(s.tokens[tok][0])+'</span><span class="sb-ro">'+esc(s.tokens[tok][1])+'</span></button>';
  }).join("");
  var full=true;r.placed.forEach(function(x){if(x===null)full=false;});
  var fullJp=s.tokens.map(function(t){return t[0];}).join(" ");
  body.innerHTML='<div class="sb-top"><span>Sentence '+(builderGame.idx+1)+' / '+builderGame.list.length+'</span><span>First-try correct: '+builderGame.firstTryRight+'</span></div>'+
  '<p class="sb-label">Build this sentence in Japanese:</p><p class="sb-prompt">'+esc(sentenceText(s))+'</p>'+
  '<div class="sb-slots">'+slotsHtml+'</div>'+
  '<p class="sb-label">Tiles</p><div class="sb-loop">'+(poolHtml||'<span class="muted">All tiles placed</span>')+'</div>'+
  '<div class="sb-actions"><button class="btn btn-vermilion" id="sbCheck" '+((full&&!r.solved)?"":"disabled")+'>Check answer</button>'+
  '<button class="btn btn-ghost" id="sbClear">Clear</button>'+
  '<button class="btn btn-speak" data-speak="'+esc(fullJp)+'"><svg><use href="#i-sound"/></svg> Listen</button></div>'+
  '<div id="sbFeedback"></div>';
  $$("[data-sb-pool]",body).forEach(function(b){b.addEventListener("click",function(){sbPlace(parseInt(b.getAttribute("data-sb-pool"),10));});});
  $$("[data-sb-slot]",body).forEach(function(b){b.addEventListener("click",function(){sbRemove(parseInt(b.getAttribute("data-sb-slot"),10));});});
  var checkBtn=document.getElementById("sbCheck"),clearBtn=document.getElementById("sbClear");
  if(checkBtn)checkBtn.addEventListener("click",sbCheck);
  if(clearBtn)clearBtn.addEventListener("click",function(){
    var rr=builderGame.round;for(var i=0;i<rr.placed.length;i++)rr.placed[i]=null;
    rr.pool=sbShuffleTiles(rr.placed.length);rr.flags=null;renderBuilderRound(false);
  });
}
function markSlotClasses(flags){
  $$(".sb-slot").forEach(function(el,i){
    if(!el.querySelector(".sb-tile"))return;
    el.classList.add(flags[i]?"is-good":"is-bad");
    var b=el.querySelector(".sb-tile");if(b)b.classList.add(flags[i]?"is-good":"is-bad");
  });
}
function sbCheck(){
  var b=builderGame;if(!b||!b.round||b.round.solved)return;
  var s=b.list[b.idx],r=b.round;
  var flags=[];var done=true;
  for(var i=0;i<r.placed.length;i++){if(r.placed[i]===null){done=false;break;}flags.push(r.placed[i]===i);}
  if(!done)return;
  var correctCount=flags.filter(function(x){return x;}).length;
  var fb=document.getElementById("sbFeedback");if(!fb)return;
  if(correctCount===flags.length){
    r.solved=true;b.solved++;
    if(r.firstTry)b.firstTryRight++;
    addXP(5);
    markSlotClasses(flags);
    var last=b.idx===b.list.length-1;
    fb.innerHTML='<div class="q-explain"><strong>Correct.</strong><div style="margin-top:.3rem">'+esc(sentenceNote(s))+'</div>'+
    '<div class="q-actions" style="justify-content:flex-start"><button class="btn btn-dark" id="sbNext">'+(last?"See result":"Next sentence")+' <svg><use href="#i-arrow"/></svg></button></div></div>';
    var cb=document.getElementById("sbCheck");if(cb)cb.disabled=true;
    var nb=document.getElementById("sbNext");
    if(nb)nb.addEventListener("click",function(){b.idx++;renderBuilderRound(true);});
  }else{
    r.firstTry=false;r.flags=flags;
    fb.innerHTML='<div class="q-explain bad"><strong>Not quite — '+correctCount+' of '+flags.length+' tiles are in the right place.</strong><div style="margin-top:.3rem">Tap a wrong tile to send it back, then tap the correct one.</div></div>';
    markSlotClasses(flags);
  }
}
function renderBuilderResult(){
  var body=document.getElementById("builderGameBody");if(!body||!builderGame)return;
  var total=builderGame.list.length;
  body.innerHTML='<div class="q-result"><div class="score">'+builderGame.firstTryRight+' / '+total+'</div>'+
  '<p style="font-weight:800;font-size:1.15rem">sentences correct on first try.</p>'+
  '<p class="muted">'+builderGame.solved+' of '+total+' sentences completed.</p></div>'+
  '<div class="q-actions"><button class="btn btn-vermilion" id="sbAgain">Play again <svg><use href="#i-arrow"/></svg></button>'+
  '<button class="btn btn-ghost" id="sbChange">Change level</button></div>';
  document.getElementById("sbAgain").addEventListener("click",function(){startBuilderGame(builderGame.level);});
  document.getElementById("sbChange").addEventListener("click",function(){renderBuilderHome();});
}

/* ---------- kurippugal / study notes ----------
   Our own offline handbook, generated from the lesson data in the currently
   selected language. The same fragment powers the on-page preview, the
   downloadable standalone HTML file, and the print stylesheet. */
var NOTES_INTRO={
 ta:{title:"N5 Quick Notes — eppadi padikkanum?",html:'<p><strong>1. Word order:</strong> Japanese-ilum Tamil-ilum verb podhuvaaga kadaisiyil varum. Japanese particles peyarchchollin pangai kaattum; adhanaal word order maaralaam. <span lang="ja">わたしは ほんを よみます</span> = Naan oru puththagathai padikkiren. English order-ai appadiye pinpatra vendaam.</p><p><strong>2. Mukkiya particles:</strong> <span lang="ja">は wa</span> = topic. <span lang="ja">が ga</span> = subject-ai kurikkum; puthiya/valiyuruththappatta thagavalil varalaam. <span lang="ja">を o</span> = neradi object. <span lang="ja">に ni</span> = destination, recipient, neram, allathu iruppidam. <span lang="ja">で de</span> = seyal nadakkum idam allathu vazhi. Palli-kku poren (ni) vs palli-yil padikkiren (de).</p><p><strong>3. Study plan:</strong> Hiragana 46 basic kana, katakana 46 basic kana — irandaiyum audio-udan pazhagunga. Apram particles-ai Tamil urubugaludan oppidunga. Dhinamum sila vaarthaigal flashcards-il padichu, kana ezhuthip paarthu, grammar lessons-um phrases-um thodarnthu payirchi seiyunga.</p>'},
 hi:{title:"N5 Quick Notes — kaise padhen?",html:'<p><strong>1. Shabd kram:</strong> Japanese aur Hindi mein aam taur par kriya aakhir mein aati hai. Japanese particles shabdon ki bhoomika batate hain, isliye kram badal sakta hai. <span lang="ja">わたしは ほんを よみます</span> = Main kitaab padhta/padhti hoon. English kram ko seedha copy na karein.</p><p><strong>2. Zaroori particles:</strong> <span lang="ja">は wa</span> = vishay. <span lang="ja">が ga</span> = subject, khaas taur par nayi ya ubhaari hui jaankari. <span lang="ja">を o</span> = seedha karma. <span lang="ja">に ni</span> = manzil, praaptakarta, samay, ya maujoodgi ki jagah. <span lang="ja">で de</span> = kaam ki jagah ya saadhan. School ja raha hoon (ni) vs school mein padh raha hoon (de).</p><p><strong>3. Padhai ki yojana:</strong> Hiragana ke 46 aur katakana ke 46 mool kana ko audio ke saath seekhein. Phir particles ko Hindi postpositions se milakar dekhein. Roz kuch shabd flashcards se padhein, kana likhein, aur grammar aur phrases ka abhyas karein.</p>'},
 ml:{title:"N5 Quick Notes — engane padikkuka?",html:'<p><strong>1. Vaakku order:</strong> Japanese-ilum Malayalam-ilum order onnu dhaan — <strong>subject, object, verb</strong>. Verb eppozhum avasanam varum. <span lang="ja">わたしは ほんを よみます</span> = Njan pusthakathine vaayikkunnu. English order copy cheyyaalla.</p><p><strong>2. Golden particle rules:</strong> <span lang="ja">は wa</span> = topic set cheyyunnu. <span lang="ja">が ga</span> = aar/enthu chodyathinde utharam. <span lang="ja">を o</span> = object (-ine). <span lang="ja">に ni</span> = pokunna sthalam / neram (-ekku). <span lang="ja">で de</span> = kriya nadakkunna sthalam (-il) illa vazhi (-kondu). School-<u>ilekku</u> pokunnu (ni) vs school-<u>il</u> padikkunnu (de) — ee oru vyathyasam orkkuka.</p><p><strong>3. Padana plan:</strong> Aadyam kana (46 hiragana + 46 katakana) — soundodu kelkka. Pinnidu particles-ine Malayalam suffix-umayi thulana cheyyuka. Dhinamum 10 vaakkukal flashcards-il, writing practice-il kana trace cheyyuka, avasanam grammar lessons order-il vaayichu phrases urathu parayuka. Dhinamum koncham, thudarchayodu — athra dhaan rahasyam.</p>'},
 ne:{title:"N5 Quick Notes — kasari padhne?",html:'<p><strong>1. Shabd kram:</strong> Japanese ra Nepali ma praya kriya antyama aauchha. Japanese particles le shabdako bhoomika dekhaauchhan, tesaile kram badlina sakchha. <span lang="ja">わたしは ほんを よみます</span> = Ma kitab padhchhu. Angrezi kram sidha copy nagarnuhos.</p><p><strong>2. Mukhiya particles:</strong> <span lang="ja">は wa</span> = vishaya. <span lang="ja">が ga</span> = karta, khas gari naya wa jod diyeko jankari. <span lang="ja">を o</span> = sidha karma. <span lang="ja">に ni</span> = gantavya, praptakarta, samaya, athawa astitwako thaun. <span lang="ja">で de</span> = kaam hune thaun wa sadhan. School janchhu (ni) vs schoolma padhchhu (de).</p><p><strong>3. Padhai yojana:</strong> Hiragana ka 46 ra katakana ka 46 mool kana audio sanga siknuhos. Tespachhi particles lai Nepali postposition sanga tulana garnuhos. Dainik kehi shabda flashcards bata padhnuhos, kana lekhne abhyas garnuhos, ra grammar ra phrases ko abhyas garnuhos.</p>'}
};
function notesFragment(){
  var lang=LANG(),e=langEntry(lang),intro=NOTES_INTRO[lang]||NOTES_INTRO.ta;
  var langName=e?e.name:"Tamil";
  var h='<section class="notes-intro"><h2 class="subhead" style="margin-top:0">'+esc(intro.title)+'</h2>'+intro.html+'</section>';
  h+='<section class="notes-sec" id="notes-kana"><h2 class="subhead">Kana</h2><div class="table-wrap" style="padding:0"><table class="notes-table"><thead><tr><th>Hiragana</th><th>Katakana</th><th>Romaji</th><th>'+esc(langName)+' note</th></tr></thead><tbody>'+
    D.kana.map(function(k){return '<tr><td class="jp" lang="ja">'+esc(k[0])+'</td><td class="jp" lang="ja">'+esc(k[1])+'</td><td class="ro">'+esc(k[2])+'</td><td>'+esc(kanaHint(k))+'</td></tr>';}).join("")+
    '</tbody></table></div></section>';
  h+='<section class="notes-sec" id="notes-particles"><h2 class="subhead">Particles</h2><div class="table-wrap" style="padding:0"><table class="notes-table"><thead><tr><th>Particle</th><th>Romaji</th><th>In '+esc(langName)+'</th><th>Example</th></tr></thead><tbody>'+
    D.particles.map(function(p){
      var cmp=String(L2(p.tamil,p.hindi,p.malayalam,p.nepali)).split(".")[0]+".";
      var ex=p.examples[0];
      return '<tr><td class="jp" lang="ja">'+esc(p.jp)+'</td><td class="ro">'+esc(p.ro)+'</td><td>'+esc(cmp)+'</td><td><span class="jp" lang="ja">'+esc(ex.jp)+'</span><div class="ro">'+esc(ex.ro)+'</div><div>'+esc(glossOf(ex))+'</div></td></tr>';
    }).join("")+
    '</tbody></table></div></section>';
  h+='<section class="notes-sec" id="notes-kanji"><h2 class="subhead">Kanji</h2><div class="table-wrap" style="padding:0"><table class="notes-table"><thead><tr><th>Kanji</th><th>Meaning ('+esc(langName)+')</th><th>Reading</th><th>Example</th></tr></thead><tbody>'+
    D.kanji.map(function(k){return '<tr><td class="jp" lang="ja">'+esc(k.ch)+'</td><td>'+esc(glossOf(k))+'</td><td>'+esc(k.reading)+'</td><td><span class="jp" lang="ja">'+esc(k.exJp)+'</span> <span class="ro">'+esc(k.exRo)+'</span> — '+esc(exampleTamilGloss(k))+'</td></tr>';}).join("")+
    '</tbody></table></div></section>';
  h+='<section class="notes-sec" id="notes-words"><h2 class="subhead">Words</h2>'+
    themes().slice(1).map(function(t){
      var rows=D.vocab.filter(function(v){return v.theme===t;}).map(function(v){return '<tr><td class="jp" lang="ja">'+esc(v.jp)+'</td><td class="ro">'+esc(v.ro)+'</td><td>'+esc(glossOf(v))+'</td></tr>';}).join("");
      return '<h3 style="margin:1.2rem 0 .5rem">'+esc(themeLabel(t))+'</h3><div class="table-wrap" style="padding:0"><table class="notes-table"><thead><tr><th>Japanese</th><th>Romaji</th><th>'+esc(langName)+'</th></tr></thead><tbody>'+rows+'</tbody></table></div>';
    }).join("")+'</section>';
  h+='<section class="notes-sec" id="notes-grammar"><h2 class="subhead">Grammar</h2>'+
    D.grammar.map(function(g,i){
      return '<article style="margin:1.4rem 0"><h3>'+(i+1)+'. '+esc(L2(g.title,g.titleHi,g.titleMl,g.titleNe))+'</h3>'+
      '<p><span class="jp" lang="ja">'+esc(g.pattern)+'</span> <span class="ro">'+esc(g.patternRo)+'</span></p>'+
      '<p>'+esc(L2(g.tanglish,g.hinglish,g.manglish,g.nepglish))+'</p>'+
      g.examples.map(function(ex){return '<div><span class="jp" lang="ja">'+esc(ex.jp)+'</span> <span class="ro">'+esc(ex.ro)+'</span> — '+esc(glossOf(ex))+'</div>';}).join("")+
      '<p style="margin-top:.4rem"><strong>Watch out:</strong> '+esc(L2(g.mistake,g.mistakeHi,g.mistakeMl,g.mistakeNe))+'</p></article>';
    }).join("")+'</section>';
  h+='<section class="notes-sec" id="notes-phrases"><h2 class="subhead">Phrases</h2>'+
    D.phrases.map(function(s){
      return '<h3 style="margin:1.4rem 0 .5rem">'+esc(s.title)+'</h3><div class="table-wrap" style="padding:0"><table class="notes-table"><thead><tr><th>A/B</th><th>Japanese</th><th>Romaji</th><th>'+esc(langName)+'</th></tr></thead><tbody>'+
      s.lines.map(function(l){return '<tr><td>'+esc(l.who)+'</td><td class="jp" lang="ja">'+esc(l.jp)+'</td><td class="ro">'+esc(l.ro)+'</td><td>'+esc(glossOf(l))+'</td></tr>';}).join("")+
      '</tbody></table></div>';
    }).join("")+'</section>';
  return h;
}
function renderNotes(){
  var body=$("#notesBody");if(!body)return;
  body.innerHTML=notesFragment();
  var btn=$("#notesDownloadBtn"),e=langEntry(LANG());
  if(btn)btn.textContent="Download notes ("+(e?e.name:"")+")";
}
function downloadNotes(){
  var e=langEntry(LANG());
  var css="body{font-family:system-ui,-apple-system,'Segoe UI',sans-serif;color:#17202b;margin:24px;line-height:1.55;max-width:920px}h1{font-size:2rem}h2.subhead{font-size:1.5rem;margin:2rem 0 .8rem;border-bottom:2px solid #e6ddcb;padding-bottom:.3rem}table{width:100%;border-collapse:collapse;font-size:.92rem}th,td{border:1px solid #d8cbb0;padding:.4rem .6rem;text-align:left;vertical-align:top}th{background:#f3eee3}.jp{font-family:'Noto Sans JP','Yu Gothic',sans-serif;font-weight:700}.ro{color:#2e4c96;font-weight:800}.notes-intro{border:2px solid #e6ddcb;border-radius:16px;padding:1rem 1.2rem;margin-bottom:2rem}.notes-sec{margin:2rem 0}@media print{body{margin:12px}}";
  var doc='<!doctype html><html lang="'+esc(LANG())+'"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>N5 Study Notes — '+esc(e?e.name:"Tamil")+'</title><style>'+css+'</style></head><body><h1>N5 Study Notes'+(e?' — '+esc(e.name):'')+'</h1>'+notesFragment()+'</body></html>';
  var blob=new Blob([doc],{type:"text/html;charset=utf-8"});
  var a=document.createElement("a");
  a.href=URL.createObjectURL(blob);
  a.download="n5-notes-"+LANG()+".html";
  document.body.appendChild(a);a.click();document.body.removeChild(a);
  setTimeout(function(){try{URL.revokeObjectURL(a.href);}catch(err){}},1500);
  var TOASTS={ta:"Notes download aayiduchu — offline padikkalam!",hi:"Notes download ho gaye — offline padho!",ml:"Notes download aayi — offline padikkuka!",ne:"Notes download bhayo — offline padhnuhos!"};
  toast(TOASTS[LANG()]||TOASTS.ta);
}

/* ---------- ezhuthu payirchi / writing practice ----------
   Trace the faint guide glyph on canvas. Scoring = share of the glyph's
   ink pixels covered by the learner's strokes (with a small tolerance),
   so no stroke-order dataset is needed and it works fully offline. */
var WRITE_SIZE=360,WRITE_FONT='240px "Noto Sans JP",sans-serif';
var WSTR={
 ta:{intro:"Guide character mela ezhudhi pazhagunga. Konjam nerathukku appuram guide-a maraichu, ninaivil irundhu ezhudha try pannunga!",check:"Check",clear:"Clear",next:"Next character",seeResult:"Result paaru",hide:"Guide-a marai",show:"Guide-a kaattu",trace:"Indha character-a trace pannunga:",pass:"Super! Character nalla cover aayiduchu.",again:"Konjam ink miss aagudhu — guide oda lines mela meendum ezhudhunga.",tooMuch:"Guide-kku veliyila romba ink irukku — clear pannittu guide lines mela mattum trace pannunga.",resultUnit:"characters correct.",hira:"Hiragana",kata:"Katakana",kanji:"Kanji"},
 hi:{intro:"Guide akshar par likhkar abhyas karo. Thodi der baad guide chhupakar, yaad se likhne ki koshish karo!",check:"Check",clear:"Saaf karo",next:"Agla akshar",seeResult:"Result dekho",hide:"Guide chhupao",show:"Guide dikhao",trace:"Is akshar ko trace karo:",pass:"Badhai ho! Akshar achhi tarah cover ho gaya.",again:"Thodi syahi miss hai — guide ki rekhao par dobara likho.",tooMuch:"Guide ke bahar bahut zyada ink hai — saaf karke sirf guide lines par trace karo.",resultUnit:"akshar sahi hue.",hira:"Hiragana",kata:"Katakana",kanji:"Kanji"},
 ml:{intro:"Guide aksharam mela ezhuthi parichayikkuka. Kurach nerathinu sesham guide maraachu, ormathil ninnu ezhuthaan prayathikkuka!",check:"Check cheyyuka",clear:"Maaykkuka",next:"Adutha aksharam",seeResult:"Result kaanuka",hide:"Guide maraikkuka",show:"Guide kaanikkuka",trace:"Ee aksharathine trace cheyyuka:",pass:"Adipoli! Aksharam nannaayi cover aayi.",again:"Koncham ink kandilla — guide lines mela veendum ezhuthuka.",tooMuch:"Guide-inu purathu adhikam ink undu — maaychu guide lines-il maathram trace cheyyuka.",resultUnit:"aksharangal shariyaayi.",hira:"Hiragana",kata:"Katakana",kanji:"Kanji"},
 ne:{intro:"Guide akshar maathi lekhera abhyas garnuhos. Alikati pachhi guide lukaera, samjhana bata lekhna prayas garnuhos!",check:"Check garnuhos",clear:"Saaf garnuhos",next:"Arko akshar",seeResult:"Result hernuhos",hide:"Guide lukaunuhos",show:"Guide dekhaunuhos",trace:"Yo akshar lai trace garnuhos:",pass:"Ramro! Akshar ramrari cover bhayo.",again:"Ali ink chhuto chha — guide ka rekha maathi feri lekhnuhos.",tooMuch:"Guide bahira dherai ink chha — saaf garera guide lines maathi matra trace garnuhos.",resultUnit:"akshar haru sahi bhae.",hira:"Hiragana",kata:"Katakana",kanji:"Kanji"}
};
function wStr(){return WSTR[LANG()]||WSTR.ta;}
var writing=null,lastWritingMode="hira",writingRoundAtRender=0;
function writingList(mode){
  if(mode==="kata")return shuffle(D.kana.map(function(k){return {ch:k[1],sub:k[2],speak:k[1]};}));
  if(mode==="kanji")return shuffle(D.kanji.filter(function(k){return k.ch.length===1;}).map(function(k){return {ch:k.ch,sub:glossOf(k)+" · "+k.reading,speak:k.exJp};}));
  return shuffle(D.kana.map(function(k){return {ch:k[0],sub:k[2],speak:k[0]};}));
}
function renderWritingHome(){
  var body=document.getElementById("writingGameBody");if(!body)return;
  var s=wStr();
  var kanjiN=D.kanji.filter(function(k){return k.ch.length===1;}).length;
  body.innerHTML='<p class="muted">'+esc(s.intro)+'</p>'+
  '<div class="sb-levels">'+
  '<button class="btn btn-ghost" data-write-mode="hira">'+esc(s.hira)+'<small style="display:block;font-weight:600;color:var(--muted)">'+D.kana.length+' characters</small></button>'+
  '<button class="btn btn-ghost" data-write-mode="kata">'+esc(s.kata)+'<small style="display:block;font-weight:600;color:var(--muted)">'+D.kana.length+' characters</small></button>'+
  '<button class="btn btn-ghost" data-write-mode="kanji">'+esc(s.kanji)+'<small style="display:block;font-weight:600;color:var(--muted)">'+kanjiN+' characters</small></button>'+
  '</div>';
  $$("[data-write-mode]",body).forEach(function(b){b.addEventListener("click",function(){startWriting(b.getAttribute("data-write-mode"));});});
}
function startWriting(mode){
  lastWritingMode=mode;
  writing={mode:mode,list:writingList(mode),idx:0,passed:0,solved:false,showGuide:true,ink:[],round:0};
  renderWritingRound(true);
}
function drawWriteGuide(){
  var c=document.getElementById("writeGuide");if(!c||!writing)return;
  var x=c.getContext("2d");
  x.clearRect(0,0,WRITE_SIZE,WRITE_SIZE);
  x.strokeStyle="rgba(23,32,43,.16)";x.lineWidth=2;
  x.strokeRect(4,4,WRITE_SIZE-8,WRITE_SIZE-8);
  x.beginPath();
  x.moveTo(WRITE_SIZE/2,4);x.lineTo(WRITE_SIZE/2,WRITE_SIZE-4);
  x.moveTo(4,WRITE_SIZE/2);x.lineTo(WRITE_SIZE-4,WRITE_SIZE/2);
  x.moveTo(4,4);x.lineTo(WRITE_SIZE-4,WRITE_SIZE-4);
  x.moveTo(WRITE_SIZE-4,4);x.lineTo(4,WRITE_SIZE-4);
  x.stroke();
  if(writing.showGuide){
    x.font="700 "+WRITE_FONT;x.fillStyle="rgba(178,51,23,.16)";
    x.textAlign="center";x.textBaseline="middle";
    x.fillText(writing.list[writing.idx].ch,WRITE_SIZE/2,WRITE_SIZE/2+14);
  }
}
var WRITE_GRID=4,WRITE_GW=Math.ceil(WRITE_SIZE/WRITE_GRID);
function computeWriteInk(){
  if(!writing)return;
  var off=document.createElement("canvas");off.width=WRITE_SIZE;off.height=WRITE_SIZE;
  var x=off.getContext("2d");
  x.font="700 "+WRITE_FONT;x.fillStyle="#000";x.textAlign="center";x.textBaseline="middle";
  x.fillText(writing.list[writing.idx].ch,WRITE_SIZE/2,WRITE_SIZE/2+14);
  var d=x.getImageData(0,0,WRITE_SIZE,WRITE_SIZE).data;
  var ink=[],mask=new Uint8Array(WRITE_GW*WRITE_GW);
  for(var py=0;py<WRITE_SIZE;py+=2)for(var px=0;px<WRITE_SIZE;px+=2){
    if(d[(py*WRITE_SIZE+px)*4+3]>90){
      ink.push([px,py]);
      var gx=Math.floor(px/WRITE_GRID),gy=Math.floor(py/WRITE_GRID);
      for(var dy=-3;dy<=3;dy++)for(var dx=-3;dx<=3;dx++){
        var nx=gx+dx,ny=gy+dy;
        if(nx>=0&&ny>=0&&nx<WRITE_GW&&ny<WRITE_GW&&dx*dx+dy*dy<=10)mask[ny*WRITE_GW+nx]=1;
      }
    }
  }
  writing.ink=ink;
  writing.mask=mask;
}
function writeCoverage(){
  var uc=document.getElementById("writeUser");if(!uc||!writing||!writing.ink.length)return {recall:0,precision:0};
  var d=uc.getContext("2d").getImageData(0,0,WRITE_SIZE,WRITE_SIZE).data;
  var hit=0,R=7;
  for(var i=0;i<writing.ink.length;i++){
    var px=writing.ink[i][0],py=writing.ink[i][1],found=false;
    for(var dy=-R;dy<=R&&!found;dy+=3)for(var dx=-R;dx<=R&&!found;dx+=3){
      var nx=px+dx,ny=py+dy;
      if(nx>=0&&ny>=0&&nx<WRITE_SIZE&&ny<WRITE_SIZE&&d[(ny*WRITE_SIZE+nx)*4+3]>0)found=true;
    }
    if(found)hit++;
  }
  var userTotal=0,userOnGuide=0;
  if(writing.mask){
    for(var uy=0;uy<WRITE_SIZE;uy+=WRITE_GRID)for(var ux=0;ux<WRITE_SIZE;ux+=WRITE_GRID){
      if(d[(uy*WRITE_SIZE+ux)*4+3]>0){
        userTotal++;
        if(writing.mask[Math.floor(uy/WRITE_GRID)*WRITE_GW+Math.floor(ux/WRITE_GRID)])userOnGuide++;
      }
    }
  }
  return {recall:hit/writing.ink.length,precision:userTotal?userOnGuide/userTotal:0};
}
function renderWritingRound(fresh){
  var body=document.getElementById("writingGameBody");if(!body||!writing)return;
  if(writing.idx>=writing.list.length){renderWritingResult();return;}
  if(fresh)writing.round++;writingRoundAtRender=writing.round;
  var item=writing.list[writing.idx],s=wStr();
  writing.solved=false;writing.showGuide=true;
  body.innerHTML='<div class="sb-top"><span>Character '+(writing.idx+1)+' / '+writing.list.length+'</span><span>Passed: '+writing.passed+'</span></div>'+
  '<p class="write-prompt">'+esc(s.trace)+' <span class="write-big" lang="ja">'+esc(item.ch)+'</span> <span class="muted" style="font-weight:700">'+esc(item.sub)+'</span></p>'+
  '<div class="write-stage"><canvas id="writeGuide" width="'+WRITE_SIZE+'" height="'+WRITE_SIZE+'"></canvas><canvas id="writeUser" class="write-user" width="'+WRITE_SIZE+'" height="'+WRITE_SIZE+'"></canvas></div>'+
  '<div class="write-controls">'+
  '<button class="btn btn-speak" data-speak="'+esc(item.speak)+'"><svg><use href="#i-sound"/></svg> Listen</button>'+
  '<button class="btn btn-ghost" id="writeClear" type="button">'+esc(s.clear)+'</button>'+
  '<button class="btn btn-ghost" id="writeGuideToggle" type="button">'+esc(s.hide)+'</button>'+
  '<button class="btn btn-vermilion" id="writeCheck" type="button">'+esc(s.check)+'</button></div>'+
  '<div id="writeFeedback"></div>';
  drawWriteGuide();computeWriteInk();
  if(document.fonts&&document.fonts.ready)document.fonts.ready.then(function(){
    if(writing&&writing.round===writingRoundAtRender){drawWriteGuide();computeWriteInk();}
  });
  var uc=document.getElementById("writeUser");
  var uctx=uc.getContext("2d");
  uctx.lineWidth=11;uctx.lineCap="round";uctx.lineJoin="round";uctx.strokeStyle="#17202b";
  var drawing=false,lx=0,ly=0;
  function pos(e){var r=uc.getBoundingClientRect();return {x:(e.clientX-r.left)*WRITE_SIZE/r.width,y:(e.clientY-r.top)*WRITE_SIZE/r.height};}
  uc.addEventListener("pointerdown",function(e){
    if(!writing||writing.solved)return;
    e.preventDefault();try{uc.setPointerCapture(e.pointerId);}catch(err){}
    var p=pos(e);lx=p.x;ly=p.y;drawing=true;
    uctx.beginPath();uctx.moveTo(lx,ly);uctx.lineTo(lx+0.1,ly+0.1);uctx.stroke();
  });
  uc.addEventListener("pointermove",function(e){
    if(!drawing||writing.solved)return;
    var p=pos(e);
    uctx.beginPath();uctx.moveTo(lx,ly);uctx.lineTo(p.x,p.y);uctx.stroke();
    lx=p.x;ly=p.y;
  });
  function stopDraw(){drawing=false;}
  uc.addEventListener("pointerup",stopDraw);
  uc.addEventListener("pointercancel",stopDraw);
  var clearBtn=document.getElementById("writeClear");
  if(clearBtn)clearBtn.addEventListener("click",function(){
    uctx.clearRect(0,0,WRITE_SIZE,WRITE_SIZE);
    var fb=document.getElementById("writeFeedback");if(fb)fb.innerHTML="";
  });
  var togBtn=document.getElementById("writeGuideToggle");
  if(togBtn)togBtn.addEventListener("click",function(){
    writing.showGuide=!writing.showGuide;drawWriteGuide();
    togBtn.textContent=writing.showGuide?wStr().hide:wStr().show;
  });
  var checkBtn=document.getElementById("writeCheck");
  if(checkBtn)checkBtn.addEventListener("click",writeCheck);
}
function writeCheck(){
  if(!writing||writing.solved)return;
  var res=writeCoverage();
  var pct=Math.round(res.recall*100);
  var fb=document.getElementById("writeFeedback");if(!fb)return;
  var s=wStr();
  if(pct>=80&&res.precision>=0.65){
    writing.solved=true;writing.passed++;addXP(5);
    var last=writing.idx===writing.list.length-1;
    fb.innerHTML='<div class="q-explain"><strong>'+pct+'% — '+esc(s.pass)+'</strong>'+
    '<div class="q-actions" style="justify-content:flex-start"><button class="btn btn-dark" id="writeNext">'+esc(last?s.seeResult:s.next)+' <svg><use href="#i-arrow"/></svg></button></div></div>';
    var nb=document.getElementById("writeNext");
    if(nb)nb.addEventListener("click",function(){writing.idx++;renderWritingRound(true);});
    var cb=document.getElementById("writeCheck");if(cb)cb.disabled=true;
  }else if(pct>=80){
    fb.innerHTML='<div class="q-explain bad"><strong>'+pct+'% — '+esc(s.tooMuch)+'</strong></div>';
  }else{
    fb.innerHTML='<div class="q-explain bad"><strong>'+pct+'% — '+esc(s.again)+'</strong></div>';
  }
}
function renderWritingResult(){
  var body=document.getElementById("writingGameBody");if(!body||!writing)return;
  var total=writing.list.length,s=wStr();
  body.innerHTML='<div class="q-result"><div class="score">'+writing.passed+' / '+total+'</div>'+
  '<p style="font-weight:800;font-size:1.15rem">'+writing.passed+' '+esc(s.resultUnit)+'</p></div>'+
  '<div class="q-actions"><button class="btn btn-vermilion" id="writeAgain">Play again <svg><use href="#i-arrow"/></svg></button>'+
  '<button class="btn btn-ghost" id="writeChange">Change mode</button></div>';
  document.getElementById("writeAgain").addEventListener("click",function(){startWriting(writing.mode);});
  document.getElementById("writeChange").addEventListener("click",function(){writing=null;renderWritingHome();});
}

/* ---------- thodakkam init ---------- */
applyStaticStrings();
syncLangUI();
updateStreak();
renderBadges();
renderToday();
renderKana();
renderParticleChips();
selectParticle(currentParticleId||"wa",false,false);
renderParticleTable();
renderBuilder();
initFlashcards();
renderKanji();
renderGrammar();
renderPhrases(D.phrases[0].id);
renderBuilderHome();
renderWritingHome();
renderNotes();
var builderCard=document.getElementById("builderModeCard");
if(builderCard)builderCard.addEventListener("click",function(){
  var sg=document.getElementById("sentenceGame");
  if(sg)sg.scrollIntoView({behavior:"smooth",block:"start"});
});
var writingCard=document.getElementById("writingModeCard");
if(writingCard)writingCard.addEventListener("click",function(){
  var sg=document.getElementById("writingGame");
  if(sg)sg.scrollIntoView({behavior:"smooth",block:"start"});
  if(!writing)startWriting(lastWritingMode);
});
var notesDlBtn=$("#notesDownloadBtn");
if(notesDlBtn)notesDlBtn.addEventListener("click",downloadNotes);
var notesPrBtn=$("#notesPrintBtn");
if(notesPrBtn)notesPrBtn.addEventListener("click",function(){window.print();});
$$("[data-notes-jump]").forEach(function(b){b.addEventListener("click",function(){
  var t=document.getElementById(b.getAttribute("data-notes-jump"));
  if(t)t.scrollIntoView({behavior:"smooth",block:"start"});
});});
var langListEl=$("#langList");
if(langListEl)langListEl.addEventListener("click",function(e){var b=e.target.closest("[data-lang-choose]");if(b&&!b.disabled)setLang(b.getAttribute("data-lang-choose"));});
var langSearchEl=$("#langSearch");
if(langSearchEl)langSearchEl.addEventListener("input",function(){settingsQuery=langSearchEl.value;renderSettings();});
window.addEventListener("hashchange",function(){
  var h=(location.hash||"").replace("#","");
  if(h&&VIEWS.indexOf(h)>=0)showView(h);
});
var hash=(location.hash||"").replace("#","");
if(hash&&VIEWS.indexOf(hash)>=0)showView(hash);else showView("today");
})();
