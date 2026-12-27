/* Nihongo Atlas Alpha 0.1 — local prototype */
const $ = (s) => document.querySelector(s);
const $$ = (s) => [...document.querySelectorAll(s)];
const state = {
  lang: localStorage.getItem("na_lang") || "es",
  script: "hiragana",
  selectedKana: ["あ","a"],
  deck: [],
  index: 0,
  revealed: false,
  seen: Number(localStorage.getItem("na_seen") || 0),
  known: Number(localStorage.getItem("na_known") || 0),
  streak: Number(localStorage.getItem("na_streak") || 0),
  lastStudy: localStorage.getItem("na_last") || ""
};
const I18N = {
 es:{learn:"APRENDER",home:"Inicio",write:"Escritura",review:"Tarjetas",offline:"Prototipo local · sin cuenta",yourJourney:"TU CAMINO AL JAPONÉS",welcome:"Un paso cada día.<br><em>日本語</em> para siempre.",heroText:"Aprende a leer, escribir y recordar japonés con un método progresivo.",startKana:"Empezar con kana →",overview:"RESUMEN",dailyProgress:"Tu progreso",cardsSeen:"Tarjetas vistas",allTime:"En total",known:"Dominadas",selfRated:"Autoevaluadas",streakDays:"Racha actual",days:"días",studyAreas:"ÁREAS DE ESTUDIO",continueLearning:"Continúa aprendiendo",kanaDesc:"Los dos silabarios japoneses",kanjiDesc:"Significado, lectura y vocabulario",handwriting:"Escritura manual",writeDesc:"Practica con el dedo",smartReview:"Repaso inteligente",reviewDesc:"Recuerda en el momento adecuado",explore:"Explorar →",practice:"Practicar →",reviewNow:"Repasar →",kanaTitle:"Aprende los kana",kanaIntro:"Explora los caracteres, consulta su lectura y practica su forma.",basic:"Básicos",voiced:"Dakuten / Handakuten",combo:"Yōon",kanaFoot:"Selecciona un carácter para abrir su ficha y practicarlo. La evaluación automática de trazos todavía no está incluida.",kanjiTitle:"Primeros kanji",kanjiIntro:"Muestra inicial de contenido. La cobertura JLPT completa se incorporará y validará por etapas.",sampleSet:"Conjunto de muestra",writingStudio:"ESTUDIO DE ESCRITURA",writeTitle:"Practica tu escritura",writeIntro:"Dibuja el carácter con el dedo o el ratón dentro del recuadro.",character:"Carácter",clear:"Borrar",markPractice:"Marcar práctica completada",writeDisclaimer:"Esta versión guarda la práctica, pero no reconoce ni puntúa la corrección de los trazos.",strokeNotice:"La guía de orden y dirección se añadirá con datos vectoriales verificados.",reviewTitle:"Repaso inteligente",reviewIntro:"Practica el reconocimiento de kana. Las respuestas actualizan el intervalo de repaso.",whatSound:"¿Qué sonido representa?",reveal:"Mostrar respuesta",again:"Otra vez",hard:"Difícil",good:"Bien",easy:"Fácil",reviewDone:"¡Sesión terminada! Vuelve más tarde para repasar.",practiceSaved:"Práctica guardada.",cardSaved:"Respuesta guardada.",noCards:"No hay tarjetas pendientes. ¡Buen trabajo!",reviewDue:"Pendientes",kanaCard:"Ficha de kana",sound:"Lectura",practiceThis:"Practicar este carácter",added:"Añadido al repaso.",today:"Hoy"},
 en:{learn:"LEARN",home:"Home",write:"Writing",review:"Flashcards",offline:"Local prototype · no account",yourJourney:"YOUR JAPANESE JOURNEY",welcome:"One step every day.<br><em>日本語</em> for life.",heroText:"Learn to read, write and remember Japanese with a progressive method.",startKana:"Start with kana →",overview:"OVERVIEW",dailyProgress:"Your progress",cardsSeen:"Cards seen",allTime:"All time",known:"Mastered",selfRated:"Self-rated",streakDays:"Current streak",days:"days",studyAreas:"STUDY AREAS",continueLearning:"Continue learning",kanaDesc:"The two Japanese syllabaries",kanjiDesc:"Meaning, reading and vocabulary",handwriting:"Handwriting",writeDesc:"Practice with your finger",smartReview:"Smart review",reviewDesc:"Remember at the right moment",explore:"Explore →",practice:"Practice →",reviewNow:"Review →",kanaTitle:"Learn kana",kanaIntro:"Explore characters, check their readings and practice their forms.",basic:"Basic",voiced:"Dakuten / Handakuten",combo:"Yōon",kanaFoot:"Select a character to open its study card. Automatic stroke evaluation is not included yet.",kanjiTitle:"First kanji",kanjiIntro:"Initial content sample. Full JLPT coverage will be added and validated in stages.",sampleSet:"Sample set",writingStudio:"WRITING STUDIO",writeTitle:"Practice handwriting",writeIntro:"Draw the character with your finger or mouse inside the box.",character:"Character",clear:"Clear",markPractice:"Mark practice complete",writeDisclaimer:"This version saves the practice but does not recognize or score stroke correctness.",strokeNotice:"Stroke order and direction guides will be added using verified vector data.",reviewTitle:"Smart review",reviewIntro:"Practice kana recognition. Answers update the review interval.",whatSound:"Which sound does it represent?",reveal:"Reveal answer",again:"Again",hard:"Hard",good:"Good",easy:"Easy",reviewDone:"Session complete! Come back later for another review.",practiceSaved:"Practice saved.",cardSaved:"Answer saved.",noCards:"No cards due. Great work!",reviewDue:"Due",kanaCard:"Kana card",sound:"Reading",practiceThis:"Practice this character",added:"Added to review.",today:"Today"}
};
function t(key){return I18N[state.lang][key] || key}
function toast(msg){const el=$("#toast");el.textContent=msg;el.classList.add("show");setTimeout(()=>el.classList.remove("show"),1900)}
function persist(){localStorage.setItem("na_seen",state.seen);localStorage.setItem("na_known",state.known);localStorage.setItem("na_streak",state.streak);localStorage.setItem("na_last",state.lastStudy)}
function updateStats(){$("#cardsSeen").textContent=state.seen;$("#knownCount").textContent=state.known;$("#streakStat").textContent=state.streak;$("#streak").textContent="🔥 "+state.streak}
function renderLanguage(){
 document.documentElement.lang=state.lang;
 $$("[data-i18n]").forEach(el=>{const key=el.dataset.i18n;if(I18N[state.lang][key])el.innerHTML=I18N[state.lang][key]});
}
function showView(name){
 $$(".view").forEach(v=>v.classList.add("hidden"));$("#"+name+"View").classList.remove("hidden");
 $$(".nav").forEach(b=>b.classList.toggle("active",b.dataset.view===name));
 if(name==="review")startReview();
}
function renderKana(){
 const list=KANA[state.script];$("#kanaGrid").innerHTML=list.map((item,i)=>`<button class="kana-card ${item[2]||""}" data-kana-index="${i}" aria-label="${item[0]} ${item[1]}"><span class="kana">${item[0]}</span><span class="romaji">${item[1]}</span></button>`).join("");
 $$(".kana-card").forEach(btn=>btn.addEventListener("click",()=>openKana(Number(btn.dataset.kanaIndex))));
 $$(".tab").forEach(b=>b.classList.toggle("selected",b.dataset.script===state.script));
}
function openKana(index){
 const item=KANA[state.script][index];state.selectedKana=item;
 $("#writeChar").value=item[0];updateWritePreview();
 const modalText=`${t("kanaCard")}: ${item[0]} · ${t("sound")}: ${item[1]}`;
 toast(modalText);
}
function renderKanji(){
 $("#kanjiGrid").innerHTML=KANJI_SAMPLE.map(k=>`<article class="kanji-card"><strong>${k[0]}</strong><span>${k[1]}</span><span>${k[2]}</span><small>${k[3]}</small></article>`).join("");
}
function setupCanvas(){
 const canvas=$("#writingCanvas"),ctx=canvas.getContext("2d");let drawing=false,last=null;
 function point(e){const r=canvas.getBoundingClientRect();return {x:(e.clientX-r.left)*canvas.width/r.width,y:(e.clientY-r.top)*canvas.height/r.height}}
 canvas.addEventListener("pointerdown",e=>{drawing=true;last=point(e);canvas.setPointerCapture(e.pointerId)});
 canvas.addEventListener("pointermove",e=>{if(!drawing)return;const p=point(e);ctx.strokeStyle="#263f68";ctx.lineWidth=12;ctx.lineCap="round";ctx.lineJoin="round";ctx.beginPath();ctx.moveTo(last.x,last.y);ctx.lineTo(p.x,p.y);ctx.stroke();last=p});
 const stop=()=>{drawing=false;last=null};canvas.addEventListener("pointerup",stop);canvas.addEventListener("pointercancel",stop);
 $("#clearCanvas").addEventListener("click",()=>ctx.clearRect(0,0,canvas.width,canvas.height));
 $("#savePractice").addEventListener("click",()=>{const key="na_practice_"+$("#writeChar").value;localStorage.setItem(key,String(Date.now()));toast(t("practiceSaved"))});
}
function updateWritePreview(){const val=$("#writeChar").value;$("#previewChar").textContent=val;let found=[...KANA.hiragana,...KANA.katakana].find(x=>x[0]===val);$("#previewRomaji").textContent=found?found[1]:"Kanji";$("#previewMeaning").textContent=found?"Kana":"Kanji practice";}
function initWriteSelect(){
 const all=[...KANA.hiragana,...KANA.katakana].filter((v,i,a)=>a.findIndex(x=>x[0]===v[0])===i);
 $("#writeChar").innerHTML=all.map(x=>`<option value="${x[0]}">${x[0]} — ${x[1]}</option>`).join("");
 $("#writeChar").addEventListener("change",updateWritePreview);updateWritePreview();
}
function buildDeck(){
 const due=JSON.parse(localStorage.getItem("na_due")||"{}");const all=KANA.hiragana.slice(0,46);
 state.deck=all.filter(x=>!due[x[0]]||due[x[0]].next<=Date.now()).map(x=>({char:x[0],reading:x[1]}));
 state.index=0;state.revealed=false;renderReviewCard();
}
function startReview(){buildDeck()}
function renderReviewCard(){
 const card=state.deck[state.index];$("#ratings").classList.add("hidden");$("#flashAnswer").classList.add("hidden");$("#revealCard").classList.remove("hidden");state.revealed=false;
 if(!card){$("#flashChar").textContent="完了";$("#reviewPosition").textContent="0 / 0";$("#reviewEmpty").textContent=t("reviewDone");$("#dueLabel").textContent="";return}
 $("#reviewEmpty").textContent="";$("#flashChar").textContent=card.char;$("#flashAnswer").textContent=card.reading;$("#reviewPosition").textContent=`${state.index+1} / ${state.deck.length}`;$("#dueLabel").textContent=t("reviewDue")+": "+state.deck.length;
}
function reveal(){if(!state.deck[state.index])return;state.revealed=true;$("#flashAnswer").classList.remove("hidden");$("#revealCard").classList.add("hidden");$("#ratings").classList.remove("hidden")}
function rate(rating){
 const card=state.deck[state.index];if(!card||!state.revealed)return;
 const data=JSON.parse(localStorage.getItem("na_due")||"{}");const old=data[card.char]||{interval:0,ease:2.5,reps:0};
 let days=rating==="again"?0:rating==="hard"?Math.max(1,Math.round((old.interval||1)*1.2)):rating==="good"?Math.max(1,Math.round((old.interval||1)*old.ease)):Math.max(3,Math.round((old.interval||1)*old.ease*1.35));
 const ease=rating==="again"?Math.max(1.3,old.ease-.2):rating==="hard"?Math.max(1.3,old.ease-.15):rating==="easy"?old.ease+.15:old.ease;
 data[card.char]={interval:days,ease,reps:old.reps+1,next:Date.now()+days*86400000};localStorage.setItem("na_due",JSON.stringify(data));
 state.seen++;if(rating==="good"||rating==="easy")state.known++;persist();updateStats();toast(t("cardSaved"));state.index++;renderReviewCard();
}
function init(){
 $("#language").value=state.lang;renderLanguage();updateStats();
 const d=new Date();$("#today").textContent=d.toLocaleDateString(state.lang==="es"?"es-ES":"en-US",{weekday:"short",day:"numeric",month:"short"});
 const today=d.toISOString().slice(0,10);if(state.lastStudy!==today){if(state.lastStudy){const prev=new Date(state.lastStudy),diff=(d-new Date(prev.toISOString().slice(0,10)))/86400000;state.streak=diff===1?state.streak+1:1}else state.streak=1;state.lastStudy=today;persist();updateStats()}
 $$(".nav").forEach(b=>b.addEventListener("click",()=>showView(b.dataset.view)));
 $$("[data-go]").forEach(b=>b.addEventListener("click",()=>showView(b.dataset.go)));
 $("#language").addEventListener("change",e=>{state.lang=e.target.value;localStorage.setItem("na_lang",state.lang);renderLanguage();$("#today").textContent=d.toLocaleDateString(state.lang==="es"?"es-ES":"en-US",{weekday:"short",day:"numeric",month:"short"})});
 $$(".tab").forEach(b=>b.addEventListener("click",()=>{state.script=b.dataset.script;renderKana()}));
 $("#revealCard").addEventListener("click",reveal);$$("[data-rating]").forEach(b=>b.addEventListener("click",()=>rate(b.dataset.rating)));
 renderKana();renderKanji();initWriteSelect();setupCanvas();
 if("serviceWorker" in navigator)navigator.serviceWorker.register("./sw.js").catch(()=>{});
}
document.addEventListener("DOMContentLoaded",init);
