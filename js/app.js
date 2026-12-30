(function(){
"use strict";
var D = window.N5DATA;
var $ = function(s,el){return (el||document).querySelector(s);};
var $$ = function(s,el){return Array.prototype.slice.call((el||document).querySelectorAll(s));};
function shuffle(a){var x=a.slice();for(var i=x.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=x[i];x[i]=x[j];x[j]=t;}return x;}
function pick(arr,n){return shuffle(arr).slice(0,n);}
function esc(s){return String(s==null?"":s);}
function truncate(s,n){s=String(s||"");return s.length>n?s.slice(0,n-3)+"…":s;}

/* XP, streak, therindha sollukkal, mudindha paadangal, quiz best — indha device-il save aagum */
var KEY="n5tanglish-v1";
var state={xp:0,streak:0,lastDay:null,quizBest:{},mastered:[],grammarDone:[],kanaSeen:[],kanjiSeen:[],visitedParticles:[],visitedPhrases:[]};
try{
  var saved=JSON.parse(localStorage.getItem(KEY)||"null");
  if(saved){
    ["mastered","grammarDone","kanaSeen","kanjiSeen","visitedParticles","visitedPhrases"].forEach(function(k){if(Array.isArray(saved[k]))state[k]=saved[k];});
    if(typeof saved.xp==="number")state.xp=saved.xp;
    if(typeof saved.streak==="number")state.streak=saved.streak;
    if(typeof saved.lastDay==="string")state.lastDay=saved.lastDay;
    if(saved.quizBest&&typeof saved.quizBest==="object")state.quizBest=saved.quizBest;
  }
}catch(e){}
function save(){try{localStorage.setItem(KEY,JSON.stringify(state));}catch(e){}}
var toastTimer=null;
function toast(msg){var t=$("#toast");if(!t)return;t.textContent=msg;t.classList.add("show");clearTimeout(toastTimer);toastTimer=setTimeout(function(){t.classList.remove("show");},2200);}
function renderBadges(){
  var xp=$("#xpBadge"),st=$("#streakBadge");
  if(xp)xp.textContent=state.xp+" XP";
  if(st)st.textContent=state.streak+" day streak";
}
function addXP(n,quiet){state.xp+=n;save();renderBadges();if(!quiet)toast("+"+n+" XP");}
function updateStreak(){
  var today=new Date();var t=today.toISOString().slice(0,10);
  if(state.lastDay!==t){
    var y=new Date(today);y.setDate(y.getDate()-1);var ys=y.toISOString().slice(0,10);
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
    var v=window.speechSynthesis.getVoices();
    if(v.length){resolve(v);return;}
    var done=false;
    var finish=function(){if(!done){done=true;resolve(window.speechSynthesis.getVoices());}};
    try{window.speechSynthesis.onvoiceschanged=finish;}catch(e){}
    setTimeout(finish,1200);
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
var VIEWS=["today","kana","particles","words","kanji","grammar","phrases","practice"];
function showView(name){
  if(VIEWS.indexOf(name)<0)name="today";
  $$(".view").forEach(function(v){v.classList.toggle("active",v.id==="view-"+name);});
  $$("[data-nav]").forEach(function(b){b.classList.toggle("active",b.getAttribute("data-nav")===name);});
  try{history.replaceState(null,"","#"+name);}catch(e){}
  window.scrollTo({top:0,behavior:"smooth"});
  if(name==="today")renderToday();
}
document.addEventListener("click",function(e){
  var sp=e.target.closest("[data-speak]");if(sp){e.preventDefault();speak(sp.getAttribute("data-speak"));return;}
  var q=e.target.closest("[data-quiz-mode]");if(q){e.preventDefault();showView("practice");startQuiz(q.getAttribute("data-quiz-mode"));return;}
  var nav=e.target.closest("[data-nav]");if(nav){showView(nav.getAttribute("data-nav"));return;}
  var go=e.target.closest("[data-go]");if(go){e.preventDefault();showView(go.getAttribute("data-go"));}
});

/* ---------- thodakkam ---------- */
function seenCount(arr){return (arr||[]).length;}
function pctOf(arr,total){return total?Math.round((arr||[]).length/total*100):0;}
function bestQuizPct(){
  var keys=Object.keys(state.quizBest||{});if(!keys.length)return 0;
  return Math.max.apply(null,keys.map(function(k){return state.quizBest[k];}));
}
function stat(num,label,sub){return '<div class="stat"><div class="num">'+esc(String(num))+'</div><div class="lbl">'+esc(label)+'</div><div class="muted" style="font-size:.82rem">'+esc(sub)+'</div></div>';}
function renderToday(){
  var mods=[
    {view:"kana",icon:"あ",title:"Kana sounds",sub:"46 hiragana + 46 katakana",pct:pctOf(state.kanaSeen,92)},
    {view:"particles",icon:"は",title:"Particles — Tamil vs Japanese",sub:D.particles.length+" particles, compared with Tamil suffixes",pct:pctOf(state.visitedParticles,D.particles.length)},
    {view:"words",icon:"語",title:"Words & flashcards",sub:D.vocab.length+" core N5 words",pct:pctOf(state.mastered,D.vocab.length)},
    {view:"kanji",icon:"日",title:"Kanji",sub:D.kanji.length+" core kanji with Tamil meanings",pct:pctOf(state.kanjiSeen,D.kanji.length)},
    {view:"grammar",icon:"文",title:"Grammar lessons",sub:D.grammar.length+" lessons explained in Tamil",pct:pctOf(state.grammarDone,D.grammar.length)},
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
    '<p class="muted" style="margin:.2rem 0">'+truncate(p.tanglish,170)+'</p>'+
    '<p class="example-jp" style="font-size:1.05rem" lang="ja">'+esc(p.examples[0].jp)+'</p>'+
    '<p class="romaji" style="font-size:.92rem">'+esc(p.examples[0].ro)+'</p>'+
    '<p style="margin:.2rem 0">'+esc(p.examples[0].ta)+'</p>'+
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
  if(combo)combo.innerHTML=D.combos.map(function(c){return '<div class="combo"><span lang="ja">'+esc(c.jp)+'</span> · '+esc(c.ro)+'<div class="muted" style="font-size:.85rem;font-weight:600">'+esc(c.note)+'</div></div>';}).join("");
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
    '<p><strong style="color:var(--gold)">Tanglish note:</strong> '+esc(k[3])+'</p>'+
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
    '<div class="pd-box tanglish"><h3>Explanation — Tanglish</h3><p>'+esc(p.tanglish)+'</p></div>'+
    '<div class="pd-box tamil"><h3>In Tamil</h3><p>'+esc(p.tamil)+'</p></div>'+
    '<div class="pd-box mistake"><h3>Watch out</h3><p>'+esc(p.mistake)+'</p></div>'+
  '</div>'+
  '<div class="pd-examples"><h3>Examples</h3>'+
    p.examples.map(function(ex){
      return '<div class="pd-example"><div><div class="ex-jp" lang="ja">'+esc(ex.jp)+'</div><div class="romaji" style="font-size:.95rem">'+esc(ex.ro)+'</div>'+
      '<div>'+esc(ex.ta)+'</div></div>'+
      '<div class="ex-side"><button class="icon-btn" data-speak="'+esc(ex.jp)+'" aria-label="Listen"><svg><use href="#i-sound"/></svg></button></div></div>';
    }).join("")+
  '</div></article>';
  if(scroll)box.scrollIntoView({behavior:"smooth",block:"start"});
}
function renderParticleTable(){
  var tb=$("#particleTableBody");if(!tb)return;
  tb.innerHTML=D.particles.map(function(p){
    var tamilShort=String(p.tamil).split(".")[0]+".";
    return '<tr data-particle-row="'+esc(p.id)+'" style="cursor:pointer" tabindex="0"><td class="t-jp" lang="ja">'+esc(p.jp)+'</td><td><strong>'+esc(p.ro)+'</strong></td><td class="t-tamil">'+esc(truncate(tamilShort,120))+'</td><td><span lang="ja" style="font-weight:700">'+esc(p.examples[0].jp)+'</span><div class="muted" style="font-size:.85rem">'+esc(p.examples[0].ro)+'</div><div style="font-size:.9rem">'+esc(p.examples[0].ta)+'</div></td></tr>';
  }).join("");
  $$("[data-particle-row]",tb).forEach(function(r){
    function go(){selectParticle(r.getAttribute("data-particle-row"));$("#particleDetail").scrollIntoView({behavior:"smooth"});}
    r.addEventListener("click",go);
    r.addEventListener("keydown",function(e){if(e.key==="Enter")go();});
  });
}
function renderBuilder(){
  var row=$("#builderScenes");if(!row)return;
  row.innerHTML=D.builders.map(function(s,i){return '<button data-builder="'+i+'" class="'+(i===0?"active":"")+'">'+esc(s.title)+'</button>';}).join("");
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
    (b.ta&&!isTamil?'<div class="muted" style="font-size:.88rem">'+esc(b.ta)+'</div>':'')+'</div>';
  }).join("")+'</div>';
}
function renderBuilderScene(i){
  var s=D.builders[i];var out=$("#builderOutput");if(!s||!out)return;
  var html='<div class="panel" style="margin-bottom:1rem"><div class="panel-head"><h3>'+esc(s.title)+'</h3><span class="pill" style="font-size:.8rem">'+esc(s.focus)+'</span></div>'+
    '<h4 style="margin:.4rem 0 0;color:var(--verm)">Japanese</h4>'+blocksHTML(s.jp,false)+
    '<h4 style="margin:1rem 0 0;color:var(--indigo)">Tamil — same order</h4>'+blocksHTML(s.ta,true)+
    (s.note?'<p class="callout" style="margin-top:1rem">'+esc(s.note)+'</p>':'')+'</div>';
  if(s.jp2){
    html+='<div class="panel"><div class="panel-head"><h3>De version</h3></div>'+
      '<h4 style="margin:.4rem 0 0;color:var(--verm)">Japanese</h4>'+blocksHTML(s.jp2,false)+
      '<h4 style="margin:1rem 0 0;color:var(--indigo)">Tamil</h4>'+blocksHTML(s.ta2,true)+'</div>';
  }
  out.innerHTML=html;
}

/* ---------- sollukkal / flashcards ---------- */
var THEME_LABELS={};
function themeLabel(t){return THEME_LABELS[t]||t;}
var fcTheme="All",fcList=[],fcIndex=0,fcFlipped=false;
function themes(){var seen=[],out=["All"];D.vocab.forEach(function(v){if(seen.indexOf(v.theme)<0){seen.push(v.theme);out.push(v.theme);}});return out;}
function filteredVocab(){return fcTheme==="All"?D.vocab.slice():D.vocab.filter(function(v){return v.theme===fcTheme;});}
function renderThemes(){
  var box=$("#themeChips");if(!box)return;
  box.innerHTML=themes().map(function(t){
    var label=t==="All"?"Ellam":themeLabel(t);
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
  $("#fcTa").textContent=v.ta;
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
    return '<button class="vocab-item'+(known?" known":"")+'" data-vocab-index="'+i+'"><span><span class="v-jp" lang="ja">'+esc(v.jp)+'</span><span class="v-sub">'+esc(v.ro)+'</span></span><span class="v-ta">'+esc(v.ta)+'</span></button>';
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
  "Body":["手","足","目","耳","口","力"],
  "Actions (verbs)":["見","聞","読","書","行","来","帰","食","飲","買","売","働","休","会","話","習"],
  "Places & things":["車","駅","店","家","部屋","会社"],
  "Study & concepts":["学","生","語","国","大","小","中","高","安","新","古","金","字"]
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
    var hay=[k.ch,k.ta,k.en,k.reading,k.exJp,k.exRo].join(" ").toLowerCase();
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
    return '<button class="kanji-tile'+(k.id===currentKanjiId?" active":"")+(seen?" seen":"")+'" data-kanji="'+esc(k.id)+'"><span class="k-ch" lang="ja">'+esc(k.ch)+'</span><span class="k-en">'+esc(truncate(k.ta,22))+'</span></button>';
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
function exampleTamilGloss(k){
  for(var i=0;i<D.vocab.length;i++){if(D.vocab[i].jp===k.exJp)return D.vocab[i].ta;}
  return k.exEn;
}
function loadKanjiMeta(k,cb){
  if(k.ch.length!==1){cb(null);return;}
  if(kanjiMetaCache[k.ch]){cb(kanjiMetaCache[k.ch]);return;}
  try{
    fetch("https://kanjiapi.dev/v1/kanji/"+encodeURIComponent(k.ch))
      .then(function(r){return r.ok?r.json():null;})
      .then(function(j){kanjiMetaCache[k.ch]=j;cb(j);})
      .catch(function(){cb(null);});
  }catch(e){cb(null);}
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
    '<h2>'+esc(k.ta)+'</h2><p class="ke-en">English meaning: '+esc(k.en)+'</p>'+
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
    '<button class="grammar-head" data-gram-head="'+i+'"><span class="g-no">'+(i+1)+'</span><span><strong>'+esc(g.title)+'</strong></span>'+
    (done?'<span class="g-done"><svg><use href="#i-check"/></svg>Done</span>':'')+'</button>'+
    '<div class="grammar-body"><div class="g-pattern" lang="ja">'+esc(g.pattern)+'</div><div class="romaji" style="font-size:.95rem;margin-bottom:.8rem">'+esc(g.patternRo)+'</div>'+
    '<div class="g-box ta"><h4>Explanation — Tanglish</h4><p>'+esc(g.tanglish)+'</p></div>'+
    '<div class="g-examples">'+g.examples.map(function(ex){
      return '<div class="g-ex"><div><span class="ex-jp" lang="ja">'+esc(ex.jp)+'</span><br><span class="ex-ro">'+esc(ex.ro)+'</span> — <span class="ex-ta">'+esc(ex.ta)+'</span></div>'+
      '<button class="icon-btn" style="margin-left:auto" data-speak="'+esc(ex.jp)+'" aria-label="Listen"><svg><use href="#i-sound"/></svg></button></div>';
    }).join("")+'</div>'+
    '<div class="g-box wrong" style="margin-top:.9rem"><h4>Watch out</h4><p>'+esc(g.mistake)+'</p></div>'+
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
var PHRASE_LABELS={};
var currentPhrase=null;
function renderPhraseTabs(){
  var box=$("#phraseTabs");if(!box)return;
  box.innerHTML=D.phrases.map(function(s){return '<button data-phrase="'+esc(s.id)+'" class="'+(s.id===currentPhrase?"active":"")+'">'+esc(PHRASE_LABELS[s.id]||s.title)+'</button>';}).join("");
  $$("[data-phrase]",box).forEach(function(b){b.addEventListener("click",function(){renderPhrases(b.getAttribute("data-phrase"));});});
}
function renderPhrases(id){
  currentPhrase=id||(D.phrases[0]&&D.phrases[0].id);
  if((state.visitedPhrases||[]).indexOf(currentPhrase)<0){state.visitedPhrases.push(currentPhrase);save();}
  renderPhraseTabs();
  var s=null;D.phrases.forEach(function(x){if(x.id===currentPhrase)s=x;});if(!s)return;
  $("#phraseBody").innerHTML='<p class="muted" style="font-weight:700;margin-bottom:.9rem">'+esc(PHRASE_LABELS[s.id]||s.title)+'</p>'+
   s.lines.map(function(l){
     return '<div class="phrase-line'+(l.who==="B"?" b":"")+'"><span class="who">'+esc(l.who)+'</span>'+
     '<div><div class="phrase-jp" lang="ja">'+esc(l.jp)+'</div><div class="phrase-ro">'+esc(l.ro)+'</div><div class="phrase-ta">'+esc(l.ta)+'</div></div>'+
     '<button class="icon-btn" data-speak="'+esc(l.jp)+'" aria-label="Listen"><svg><use href="#i-sound"/></svg></button></div>';
   }).join("");
}

/* ---------- payirchi ---------- */
var MODE_LABELS={kana:"Kana",particle:"Particles",vocab:"Words",kanji:"Kanji",mixed:"Mixed"};
var quiz=null;
function kanaQuestions(n){
  return pick(D.kana,n).map(function(k){
    var others=pick(D.kana.filter(function(x){return x[2]!==k[2];}),3).map(function(x){return x[2];});
    return {prompt:k[0],sub:"Indha kana oda sound enna?",speakText:k[0],choices:shuffle([k[2]].concat(others)).map(function(x){return {label:x,value:x};}),answer:k[2],explain:"<span lang=\"ja\" style=\"font-weight:800\">"+esc(k[0])+"</span> = <strong>"+esc(k[2])+"</strong> — "+esc(k[3])};
  });
}
function vocabQuestions(n){
  return pick(D.vocab,n).map(function(v){
    var others=pick(D.vocab.filter(function(x){return x.ta!==v.ta;}),3).map(function(x){return x.ta;});
    return {prompt:v.jp,sub:v.ro+" — Tamil artham enna?",speakText:v.jp,choices:shuffle([v.ta].concat(others)).map(function(x){return {label:x,value:x};}),answer:v.ta,explain:"<span lang=\"ja\" style=\"font-weight:800\">"+esc(v.jp)+"</span> ("+esc(v.ro)+") = <strong>"+esc(v.ta)+"</strong>"};
  });
}
function kanjiQuestions(n){
  return pick(D.kanji,n).map(function(k){
    var others=pick(D.kanji.filter(function(x){return x.ta!==k.ta;}),3).map(function(x){return x.ta;});
    return {prompt:k.ch,sub:"Indha kanji oda Tamil artham enna?",speakText:k.exJp,choices:shuffle([k.ta].concat(others)).map(function(x){return {label:x,value:x};}),answer:k.ta,explain:"<span lang=\"ja\" style=\"font-weight:800\">"+esc(k.ch)+"</span> = <strong>"+esc(k.ta)+"</strong>. Ucharippu: "+esc(k.reading)+". Example: <span lang=\"ja\">"+esc(k.exJp)+"</span> ("+esc(k.exRo)+")"};
  });
}
function particleQuestions(n){
  return shuffle(D.particleQuiz).slice(0,Math.min(n,D.particleQuiz.length)).map(function(q){
    return {prompt:q.q,sub:q.ro,speakText:q.q.replace(/___/g,""),choices:shuffle(q.choices).map(function(pid){var p=particleById(pid);return {label:'<span lang="ja" style="font-weight:800">'+esc(p.jp)+'</span> '+esc(p.ro),value:pid};}),answer:q.a,explain:esc(q.explain)};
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
{level:"H",tamil:"Tokyo Chennai vida romba kulam.",note:"yori = vida (than). zutto = romba / innum adhigama (much).",tokens:[["とうきょうは","Tokyo wa"],["チェンナイより","Chennai yori"],["ずっと","zutto"],["さむいです","samui desu"]]},
{level:"H",tamil:"Avan book padichadhukku apram thoonguraan.",note:"te-form + kara = apram (after doing...). yomu -> yonde -> yonde kara.",tokens:[["かれは","kare wa"],["ほんを","hon o"],["よんでから","yonde kara"],["ねます","nemasu"]]}
];
var builderGame=null;
function sbShuffleTiles(n){
  var a=[];for(var i=0;i<n;i++)a.push(i);
  var s=shuffle(a),tries=0;
  while(s.join(",")===a.join(",")&&tries++<10)s=shuffle(a);
  return s;
}
function renderBuilderHome(){
  var body=document.getElementById("builderGameBody");if(!body)return;
  body.innerHTML='<p class="muted">Read the Tamil sentence, then tap the Japanese tiles in the correct order. Tap a placed tile to send it back.</p>'+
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
  '<p class="sb-label">Build this sentence in Japanese:</p><p class="sb-prompt">'+esc(s.tamil)+'</p>'+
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
    fb.innerHTML='<div class="q-explain"><strong>Correct.</strong><div style="margin-top:.3rem">'+esc(s.note)+'</div>'+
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

/* ---------- thodakkam init ---------- */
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
var builderCard=document.getElementById("builderModeCard");
if(builderCard)builderCard.addEventListener("click",function(){
  var sg=document.getElementById("sentenceGame");
  if(sg)sg.scrollIntoView({behavior:"smooth",block:"start"});
});
$$("#quizModes button").forEach(function(b){b.addEventListener("click",function(){startQuiz(b.getAttribute("data-quiz-mode"));});});
var hash=(location.hash||"").replace("#","");
if(hash&&VIEWS.indexOf(hash)>=0)showView(hash);else showView("today");
})();
