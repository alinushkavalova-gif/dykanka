"use strict";
const questCopy={
 en:{
 musicEnable:"Turn music on",musicDisable:"Turn music off",musicUnavailable:"Music is unavailable in this browser.",
 stages:["Solokha’s cottage","Village square","Vertep","Night flight","Sviatvechir"],mapDesc:"Find the missing sparks. Follow the Christmas traditions.",mapDone:"Keep following the Christmas traditions to restore the star.",mapAll:"All five sparks are home. Christmas can begin.",nextQuest:"Continue journey",replayQuest:"Replay quest",celebrate:"Celebrate Christmas",ready:"Ready",attempts:"Lives",resultReturn:"Return to the village",retry:"Try again",restored:"Sparks restored",
 carolPlace:"Village square",carolTitle:"Remember the Koliadka",carolIntro:"Koliada is the Christmas tradition of going from house to house and singing carols. Watch the notes, then repeat the melody in the same order.",carolRules:"Three verses: 4 notes, then 5 and 5. Three mistakes end the quest.",carolListen:"Listen & watch",carolAgain:"Listen again",carolNext:"Next verse",carolRepeat:"Your turn — repeat the notes",carolWatch:"Watch the glowing notes",carolVerse:"Verse",carolWrong:"Not quite. Listen again.",carolGood:"Beautiful! Ready for the next verse?",carolKeys:"Tap a note or use keys 1–4.",carolSuccess:"The village is singing!",carolSuccessBody:"Your Koliadka lights the windows, and another spark flies back to the star.",carolFail:"The melody went astray",carolFailBody:"Listen closely and try the three verses again.",verses:"Verses completed",
 vertepPlace:"The Vertep",vertepTitle:"Find the hidden Chort",vertepIntroTitle:"What is a vertep?",vertepIntro:"A vertep is a traditional Ukrainian Christmas puppet theater. It tells the story of the birth of Jesus Christ, often with comical folk characters such as Chort, the mischievous devil.",vertepStory:"Chort has slipped backstage. He is hiding in one of four sacks.",vertepRules:"Watch where he hides, follow the swaps, then choose his sack. A wrong guess costs a life.",vertepStart:"Reveal the Chort",vertepNext:"Next round",vertepRetry:"Try this round again",vertepPeek:"Remember his hiding place!",vertepShuffle:"Watch the sacks swap…",vertepGuess:"Which sack hides Chort?",vertepCaught:"Caught him!",vertepMiss:"Not that sack!",sack:"Sack",chortHere:"Chort is here",vertepSuccess:"Found the trickster!",vertepSuccessBody:"Chort drops another spark and scurries away into the winter sky.",vertepFail:"Chort escaped again",vertepFailBody:"Keep your eye on his sack during the shuffle.",rounds:"Rounds completed",
 flightPlace:"Above Dykanka",flightTitle:"Chase the Chort",flightIntro:"Solokha lends Vakula her flying broom. Catch the sparks as Chort scatters them across the sky, but steer clear of icy clouds.",flightRules:"30 seconds. Collect at least 12 sparks and keep at least one life.",flightStart:"Take flight",flightArrow:"Use the up/down keys or tap a lane.",flightHigh:"High",flightMiddle:"Middle",flightLow:"Low",flightSparks:"Sparks",flightLives:"Lives",flightTime:"Time",flightSuccess:"A spark in the sky!",flightSuccessBody:"Vakula flies past Chort and catches the lost light. The final spark is waiting at the Christmas table.",flightFail:"A bumpy landing",flightFailBody:"Collect 12 sparks in 30 seconds without losing all three lives.",flightCollected:"Sparks collected",flightCrashes:"Cloud collisions",
 feastPlace:"Christmas table",feastTitle:"Restore the Sviatvechir table",feastIntro:"On Sviatvechir, many Ukrainian families prepare twelve festive dishes. Kutia and uzvar are among the traditional favorites. Put the painting of the festive table back together.",feastRules:"There are 12 pieces. Tap two tiles to swap them. Restore the scene in no more than 15 swaps.",feastStart:"Arrange the table",feastMoves:"Swaps",feastReference:"Reference",feastPieces:"Pieces in place",feastTile:"Picture piece",feastFail:"The table is still unfinished",feastFailBody:"Swap the twelve picture pieces into the right places before the moves run out.",feastSuccess:"Christmas has returned!",feastSuccessBody:"All five sparks shine again over Dykanka. The table is ready, the carolers sing, and the first star glows in the winter sky.",endingGreeting:"Christ is born! Glory to Him!",endingSub:"Merry Christmas from Ukraine!",endingPrelude:"Five sparks are returning to the sky…",endingStarBody:"The first star shines again over Dykanka.",endingCelebrationBody:"The table is set, the windows glow, and the carolers sing once more. Thank you for bringing Christmas back to Dykanka.",endingContinue:"Continue to celebration",playAgain:"Play from the beginning",
 },
 uk:{
 musicEnable:"Увімкнути музику",musicDisable:"Вимкнути музику",musicUnavailable:"Музика недоступна в цьому браузері.",
 stages:["Хата Солохи","Площа","Вертеп","Нічний політ","Святвечір"],mapDesc:"Знайди загублені іскри, відкриваючи різдвяні традиції.",mapDone:"Продовжуй різдвяну подорож, щоб повернути зірку.",mapAll:"Усі п’ять іскор повернулися. Різдво може починатися.",nextQuest:"Продовжити подорож",replayQuest:"Зіграти ще раз",celebrate:"Святкувати Різдво",ready:"Готово",attempts:"Життя",resultReturn:"Повернутися до села",retry:"Спробувати ще раз",restored:"Повернуто іскор",
 carolPlace:"Сільська площа",carolTitle:"Запам’ятай колядку",carolIntro:"Колядування — це різдвяна традиція ходити від хати до хати й співати колядки. Уважно стеж за нотами, а потім повтори мелодію в тому самому порядку.",carolRules:"Три куплети: 4 ноти, потім 5 і 5. Три помилки завершують квест.",carolListen:"Слухати й дивитися",carolAgain:"Послухати ще раз",carolNext:"Наступний куплет",carolRepeat:"Твоя черга — повтори ноти",carolWatch:"Стеж за нотами, які засвічуються",carolVerse:"Куплет",carolWrong:"Не зовсім. Послухай ще раз.",carolGood:"Чудово! Готовий до наступного куплету?",carolKeys:"Натискай ноти або клавіші 1–4.",carolSuccess:"Село співає!",carolSuccessBody:"Твоя колядка запалює вікна, й ще одна іскра повертається до зірки.",carolFail:"Мелодія загубилася",carolFailBody:"Прислухайся й спробуй ще раз повторити три куплети.",verses:"Пройдено куплетів",
 vertepPlace:"Вертеп",vertepTitle:"Знайди схованого чорта",vertepIntroTitle:"Що таке вертеп?",vertepIntro:"Вертеп — традиційний український різдвяний ляльковий театр. Він розповідає історію Різдва, часто з кумедними народними персонажами, серед яких бешкетник чорт.",vertepStory:"Чорт пробрався за лаштунки й сховався в одному з чотирьох мішків.",vertepRules:"Запам’ятай схованку, стеж за переміщеннями й вибери потрібний мішок. Помилка коштує одного життя.",vertepStart:"Знайти схованку",vertepNext:"Наступний раунд",vertepRetry:"Повторити раунд",vertepPeek:"Запам’ятай, де він!",vertepShuffle:"Стеж, як мішки міняються місцями…",vertepGuess:"У якому мішку чорт?",vertepCaught:"Упіймали!",vertepMiss:"Не той мішок!",sack:"Мішок",chortHere:"Тут чорт",vertepSuccess:"Бешкетника знайдено!",vertepSuccessBody:"Чорт губить ще одну іскру й тікає в зимове небо.",vertepFail:"Чорт знову втік",vertepFailBody:"Уважно стеж за його мішком під час переміщень.",rounds:"Пройдено раундів",
 flightPlace:"Над Диканькою",flightTitle:"Наздожени чорта",flightIntro:"Солоха позичає Вакулі свою летючу мітлу. Збирай іскри, які чорт розкидає по небу, та оминай крижані хмари.",flightRules:"30 секунд. Збери щонайменше 12 іскор і збережи хоча б одне життя.",flightStart:"Злетіти",flightArrow:"Клавіші вгору/вниз або натискання на смуги.",flightHigh:"Високо",flightMiddle:"Посередині",flightLow:"Низько",flightSparks:"Іскри",flightLives:"Життя",flightTime:"Час",flightSuccess:"Іскра в небі!",flightSuccessBody:"Вакула наздогнав чорта й упіймав загублене світло. Остання іскра чекає за святковим столом.",flightFail:"Нелегка посадка",flightFailBody:"Збери 12 іскор за 30 секунд і не втрать усі три життя.",flightCollected:"Зібрано іскор",flightCrashes:"Зіткнення з хмарами",
 feastPlace:"Святковий стіл",feastTitle:"Віднови стіл Святвечора",feastIntro:"На Святвечір багато українських родин готують дванадцять святкових страв. Кутя й узвар — серед традиційних улюбленців. Склади зображення святкового столу.",feastRules:"Є 12 частин. Натисни на дві, щоб поміняти їх місцями. Віднови зображення не більш як за 15 обмінів.",feastStart:"Накрити стіл",feastMoves:"Обміни",feastReference:"Зразок",feastPieces:"Частин на місці",feastTile:"Частина зображення",feastFail:"Стіл ще не готовий",feastFailBody:"Поміняй дванадцять частин зображення місцями, поки є ходи.",feastSuccess:"Різдво повернулося!",feastSuccessBody:"Усі п’ять іскор знову сяють над Диканькою. Стіл накритий, колядники співають, а перша різдвяна зірка світить у зимовому небі.",endingGreeting:"Христос народився! Славімо Його!",endingSub:"Щасливого Різдва з України!",endingPrelude:"П’ять іскор повертаються на небо…",endingStarBody:"Перша різдвяна зірка знову сяє над Диканькою.",endingCelebrationBody:"Стіл накритий, вікна сяють, а колядники знову співають. Дякуємо, що повернули Різдво до Диканьки.",endingContinue:"Перейти до святкування",playAgain:"Зіграти з початку",
 }
};
let activeQuest=0,questOutcome=null,questEpoch=0;
const questTimers=new Set();
let carol=null,vertep=null,flight=null,feast=null,flightInterval=null;
let endingPhase="restore",endingStartedAt=0,endingTimer=null;
const ENDING_DURATION_MS=6800;
const CAROL_TUNES=[[0,1,2,1],[2,0,1,3,2],[0,2,1,3,0]];
const CAROL_LEAD_MS=650,CAROL_NOTE_MS=1100,CAROL_GLOW_MS=780;
const FLIGHT_MS=30000,FLIGHT_GOAL=12,FEAST_LIMIT=15;
const questScreens=["kitchen","carol","vertep","flight","feast"];
function closeQuestRuntime(){
 questEpoch++;for(const id of questTimers)clearTimeout(id);questTimers.clear();if(flightInterval!==null){clearInterval(flightInterval);flightInterval=null}audioMusic.stopNote()
}
function later(fn,delay){const epoch=questEpoch;let id=setTimeout(()=>{questTimers.delete(id);if(epoch===questEpoch)fn()},delay);questTimers.add(id);return id}
function newCarol(){return {phase:"ready",round:0,input:0,lit:-1,preview:-1,mistakes:0,feedback:""}}
function newVertep(){return {phase:"intro",round:0,mistakes:0,order:[0,1,2,3],hidden:0,feedback:"",swaps:0,lastGuess:-1}}
function newFlight(){return {phase:"ready",lane:1,startAt:0,remaining:FLIGHT_MS,nextSpawn:0,wave:0,objects:[],nextId:1,collected:0,lives:3,crashes:0}}
function newFeast(){return {phase:"ready",board:Array.from({length:12},(_,i)=>i),selected:-1,moves:0}}
function resetOtherQuests(){closeQuestRuntime();carol=newCarol();vertep=newVertep();flight=newFlight();feast=newFeast();questOutcome=null;activeQuest=0}
function startQuest(i){
 if(!isQuestUnlocked(i))return;
 closeQuestRuntime();activeQuest=i;
 if(i===0)resetMix();else if(i===1)carol=newCarol();else if(i===2)vertep=newVertep();else if(i===3)flight=newFlight();else if(i===4)feast=newFeast();
 go(questScreens[i]);
}
function finishQuest(i,passed,stats){
 closeQuestRuntime();activeQuest=i;questOutcome={quest:i,passed,stats};
 if(passed){completeQuest(i);if(i!==4)audioMusic.cue(true)}else audioMusic.cue(false);
 go(i===4&&passed?"ending":"quest-result");
}
function readyPanel(t,place,title,intro,rules,button,action){
 screenEl.innerHTML='<div class="kitchen-layout new-quest-layout"><article class="quest-panel new-quest-panel"><div class="quest-head"><p class="scene-label">'+place+'</p><h2>'+title+'</h2><p>'+intro+'</p></div><p class="quest-rule">'+rules+'</p><div class="quest-actions"><button type="button" class="secondary" id="q-leave">'+t.back+'</button><button type="button" class="primary" id="q-start">'+button+'</button></div></article></div>';
 el("q-start").onclick=action;el("q-leave").onclick=()=>go("map");
}
function lifeText(left){return Array.from({length:3},(_,i)=>i<left?"◆":"◇").join(" ")}
function renderCarol(t){
 carol??=newCarol();
 if(carol.phase==="ready"&&carol.round===0&&!carol.feedback){readyPanel(t,t.carolPlace,t.carolTitle,t.carolIntro,t.carolRules,t.carolListen,startCarolRound);return}
 const tune=CAROL_TUNES[carol.round]||CAROL_TUNES[2], listening=carol.phase==="listen",repeating=carol.phase==="repeat",ready=carol.phase==="ready"||carol.phase==="retry";
 const pads=[0,1,2,3].map(i=>'<button type="button" class="note-pad note-'+i+(carol.lit===i?' playing':'')+'" data-note="'+i+'" aria-label="'+(i+1)+'" '+(!repeating?'disabled':'')+'><span class="note-shape"></span><b>'+(i+1)+'</b></button>').join("");
 const dots=tune.map((_,i)=>'<span class="'+((repeating?i<carol.input:i<=carol.preview)?'filled':'')+'"></span>').join("");
 screenEl.innerHTML='<div class="kitchen-layout new-quest-layout"><article class="quest-panel new-quest-panel quest-play-panel"><div class="quest-meter"><div><span>'+t.carolVerse+'</span><b>'+(carol.round+1)+' / 3</b></div><div><span>'+t.attempts+'</span><b class="life-diamonds">'+lifeText(3-carol.mistakes)+'</b></div></div><h2 class="game-quest-title">'+(listening?t.carolWatch:repeating?t.carolRepeat:t.carolTitle)+'</h2><div class="sequence-pips" aria-hidden="true">'+dots+'</div><div class="note-pads">'+pads+'</div><div class="quest-notice" role="status">'+(carol.feedback?t[carol.feedback]:(listening?t.carolWatch:repeating?t.carolKeys:"&nbsp;"))+'</div><div class="quest-actions"><button class="secondary" id="q-leave" type="button">'+t.back+'</button>'+(ready?'<button class="primary" id="next-carol" type="button">'+(carol.phase==="retry"?t.carolAgain:t.carolNext)+'</button>':'')+'</div></article></div>';
 el("q-leave").onclick=()=>go("map");if(ready)el("next-carol").onclick=startCarolRound;
 screenEl.querySelectorAll(".note-pad").forEach(btn=>btn.onclick=()=>pickCarol(Number(btn.dataset.note)));
}
function startCarolRound(){
 if(current!=="carol"||!["ready","retry"].includes(carol.phase))return;
 carol.phase="listen";carol.input=0;carol.lit=-1;carol.preview=-1;carol.feedback="";renderCarol(T());
 const tune=CAROL_TUNES[carol.round],delay=CAROL_NOTE_MS;
 tune.forEach((note,i)=>{
  later(()=>{if(carol.phase!=="listen")return;carol.lit=note;carol.preview=i;audioMusic.note(note,.76);renderCarol(T())},CAROL_LEAD_MS+i*delay);
  later(()=>{if(carol.phase!=="listen")return;carol.lit=-1;renderCarol(T())},CAROL_LEAD_MS+i*delay+CAROL_GLOW_MS);
 });
 later(()=>{if(carol.phase!=="listen")return;carol.phase="repeat";carol.lit=-1;renderCarol(T());announce(T().carolRepeat)},CAROL_LEAD_MS+tune.length*delay);
}
function pickCarol(i){
 if(current!=="carol"||carol.phase!=="repeat"||i<0||i>3)return;
 audioMusic.note(i);
 const tune=CAROL_TUNES[carol.round];
 if(i!==tune[carol.input]){carol.mistakes++;carol.feedback="carolWrong";carol.lit=-1;if(carol.mistakes>=3){finishQuest(1,false,{rounds:carol.round,mistakes:carol.mistakes});return}
  carol.phase="retry";renderCarol(T());announce(T().carolWrong);return}
 carol.input++;carol.lit=i;renderCarol(T());later(()=>{if(current==="carol"&&carol.phase==="repeat"){carol.lit=-1;renderCarol(T())}},160);
 if(carol.input===tune.length){
  carol.round++;carol.lit=-1;carol.input=0;carol.preview=-1;
  if(carol.round===CAROL_TUNES.length){finishQuest(1,true,{rounds:3,mistakes:carol.mistakes});return}
  carol.phase="ready";carol.feedback="carolGood";renderCarol(T());announce(T().carolGood);
 }
}
function renderVertep(t){
 vertep??=newVertep();game.dataset.vertep=vertep.phase;
 if(vertep.phase==="intro"){
   screenEl.innerHTML='<div class="kitchen-layout vertep-intro-layout"><article class="quest-panel vertep-intro-panel"><div class="quest-head"><p class="scene-label">'+t.vertepPlace+'</p><h2>'+t.vertepIntroTitle+'</h2><p>'+t.vertepIntro+'</p></div><div class="quest-actions"><button class="secondary" id="q-leave" type="button">'+t.back+'</button><button class="primary" id="vertep-continue" type="button">'+t.next+'</button></div></article></div>';
   el("q-leave").onclick=()=>go("map");el("vertep-continue").onclick=()=>{vertep.phase="ready";render(true)};preloadAsset("flight-sprites.png");return;
 }
 const first=vertep.phase==="ready"&&vertep.round===0&&!vertep.feedback,ready=vertep.phase==="ready"||vertep.phase==="retry",guess=vertep.phase==="guess",showChort=vertep.phase==="peek"||(ready&&!!vertep.feedback);
 const sacks=[0,1,2,3].map(token=>{
   const slot=vertep.order.indexOf(token),peek=showChort&&token===vertep.hidden,wrong=vertep.phase==="retry"&&token===vertep.lastGuess;
   return '<button type="button" class="sack-button'+(peek?' reveal':'')+(wrong?' missed-sack':'')+'" id="sack-'+token+'" data-sack="'+token+'" style="left:'+(slot*25)+'%" aria-label="'+(peek?t.chortHere:t.sack+' '+(slot+1))+'" '+(guess?'':'disabled')+'><span class="sack-shadow" aria-hidden="true"></span><span class="chort-peek" aria-hidden="true"></span><span class="sack-figure"><span class="sack-tie"></span><span class="sack-stitch"></span></span></button>';
 }).join("");
 const instruction=first?t.vertepTitle:vertep.phase==="peek"?t.vertepPeek:vertep.phase==="shuffle"?t.vertepShuffle:guess?t.vertepGuess:t[vertep.feedback];
 const start=first?'<button class="primary" id="q-start" type="button">'+t.vertepStart+'</button>':ready?'<button class="primary" id="next-vertep" type="button">'+(vertep.phase==="retry"?t.vertepRetry:t.vertepNext)+'</button>':'';
 screenEl.innerHTML='<div class="vertep-layout"><div class="vertep-theater"><div class="vertep-heading"><div class="vertep-counter"><span>'+t.round+'</span><b>'+Math.min(vertep.round+1,3)+' / 3</b></div><h2 class="vertep-instruction" role="status">'+instruction+'</h2><div class="vertep-counter vertep-lives"><span>'+t.attempts+'</span><b>'+lifeText(3-vertep.mistakes)+'</b></div></div>'+(first?'<div class="vertep-rules"><p>'+t.vertepStory+' '+t.vertepRules+'</p></div>':'')+'<div class="vertep-playfield"><div class="vertep-curtain left" aria-hidden="true"></div><div class="vertep-curtain right" aria-hidden="true"></div><div class="sack-stage" data-phase="'+vertep.phase+'" style="--swap-duration:'+(650-65*vertep.round)+'ms">'+sacks+'</div></div><div class="vertep-footer"><button class="secondary" id="q-leave" type="button">'+t.back+'</button>'+start+'</div></div></div>';
 el("q-leave").onclick=()=>{if(first){vertep.phase="intro";render(true)}else go("map")};
 if(first)el("q-start").onclick=startVertepRound;else if(ready)el("next-vertep").onclick=startVertepRound;
 screenEl.querySelectorAll(".sack-button").forEach(btn=>btn.onclick=()=>pickSack(Number(btn.dataset.sack)));
}
function startVertepRound(){
 if(current!=="vertep"||!["ready","retry"].includes(vertep.phase))return;
 vertep.order=[0,1,2,3];vertep.hidden=Math.floor(Math.random()*4);vertep.swaps=0;vertep.lastGuess=-1;vertep.phase="peek";vertep.feedback="";renderVertep(T());
 later(()=>{vertep.phase="shuffle";renderVertep(T());later(swapSacks,220)},1800);
}
function swapSacks(){
 if(current!=="vertep"||vertep.phase!=="shuffle")return;
 const target=3+vertep.round,delay=850-65*vertep.round;
 if(vertep.swaps>=target){vertep.phase="guess";renderVertep(T());announce(T().vertepGuess);return}
 let a=vertep.swaps===0?vertep.order.indexOf(vertep.hidden):Math.floor(Math.random()*4),b=Math.floor(Math.random()*3);if(b>=a)b++;
 const ta=vertep.order[a],tb=vertep.order[b];[vertep.order[a],vertep.order[b]]=[tb,ta];vertep.swaps++;
 const A=el("sack-"+ta),B=el("sack-"+tb);
 if(A&&B){A.style.transform="translateY(-15px)";B.style.transform="translateY(12px)";A.style.left=(b*25)+"%";B.style.left=(a*25)+"%";A.style.zIndex="3";B.style.zIndex="2"}
 later(()=>{if(A&&B){A.style.transform="translateY(0)";B.style.transform="translateY(0)"}},Math.floor(delay*.65));
 later(swapSacks,delay);
}
function pickSack(token){
 if(current!=="vertep"||vertep.phase!=="guess")return;
 vertep.lastGuess=token;
 if(token===vertep.hidden){audioMusic.cue(true);vertep.round++;if(vertep.round===3){finishQuest(2,true,{rounds:3,mistakes:vertep.mistakes});return}vertep.phase="ready";vertep.feedback="vertepCaught"}
 else{audioMusic.cue(false);vertep.mistakes++;if(vertep.mistakes>=3){finishQuest(2,false,{rounds:vertep.round,mistakes:vertep.mistakes});return}vertep.phase="retry";vertep.feedback="vertepMiss"}
 renderVertep(T());announce(T()[vertep.feedback]);
}
function spawnFlightWave(at){
 const lane=Math.floor(Math.random()*3);
 flight.objects.push({id:flight.nextId++,type:"spark",lane,born:at,x:106});
 if(flight.wave%2===1){let cloudLane=Math.floor(Math.random()*2);if(cloudLane>=lane)cloudLane++;flight.objects.push({id:flight.nextId++,type:"cloud",lane:cloudLane,born:at,x:106})}
 flight.wave++;
}
function startFlight(){
 if(current!=="flight"||flight.phase!=="ready")return;
 flight.phase="active";flight.startAt=Date.now();flight.nextSpawn=0;flight.remaining=FLIGHT_MS;renderFlight(T());flightTick();flightInterval=setInterval(flightTick,32);
}
function flightTick(){
 if(current!=="flight"||flight.phase!=="active")return;
 const elapsed=Math.max(0,Date.now()-flight.startAt);
 flight.remaining=Math.max(0,FLIGHT_MS-elapsed);
 if(elapsed>=FLIGHT_MS){flight.phase="finished";finishQuest(3,flight.collected>=FLIGHT_GOAL&&flight.lives>0,{collected:flight.collected,crashes:flight.crashes});return}
 while(flight.nextSpawn<=elapsed){spawnFlightWave(flight.nextSpawn);flight.nextSpawn+=850}
 const keep=[];
 for(const obj of flight.objects){
  obj.x=106-(elapsed-obj.born)*.033;
  if(obj.x<=18){if(obj.lane===flight.lane){if(obj.type==="spark"){flight.collected++;audioMusic.cue(true)}else{flight.lives--;flight.crashes++;audioMusic.cue(false)}}}
  else keep.push(obj);
 }
 flight.objects=keep;
 if(flight.lives<=0){flight.phase="finished";finishQuest(3,false,{collected:flight.collected,crashes:flight.crashes});return}
 updateFlightHUD();
}
function moveFlight(lane){if(current!=="flight"||flight.phase!=="active")return;flight.lane=Math.max(0,Math.min(2,lane));updateFlightHUD()}
function updateFlightHUD(){
 if(current!=="flight"||flight.phase!=="active")return;
 const time=el("flight-time"),score=el("flight-score"),lives=el("flight-lives"),objects=el("flight-objects"),player=el("flight-player");
 if(time)time.textContent=Math.ceil(flight.remaining/1000)+T().seconds;if(score)score.textContent=flight.collected+" / "+FLIGHT_GOAL;if(lives)lives.textContent=lifeText(flight.lives);
 if(player)player.style.top=((flight.lane+.5)/3*100)+"%";
 if(objects)objects.innerHTML=flight.objects.map(o=>'<span class="flight-object '+(o.type==="spark"?'flying-spark':'icy-cloud')+'" aria-hidden="true" style="left:'+o.x+'%;top:'+((o.lane+.5)/3*100)+'%"></span>').join("");
 screenEl.querySelectorAll("[data-lane]").forEach(btn=>btn.setAttribute("aria-pressed",Number(btn.dataset.lane)===flight.lane))
}
function renderFlight(t){
 flight??=newFlight();
 if(flight.phase==="ready"){readyPanel(t,t.flightPlace,t.flightTitle,t.flightIntro,t.flightRules,t.flightStart,startFlight);return}
 const options=[t.flightHigh,t.flightMiddle,t.flightLow].map((label,i)=>'<button class="lane-button" type="button" data-lane="'+i+'" aria-pressed="'+(i===flight.lane)+'">'+label+'</button>').join("");
 screenEl.innerHTML='<div class="flight-layout"><div class="flight-hud"><div><span>'+t.flightTime+'</span><b id="flight-time">'+Math.ceil(flight.remaining/1000)+t.seconds+'</b></div><div><span>'+t.flightSparks+'</span><b id="flight-score">'+flight.collected+' / '+FLIGHT_GOAL+'</b></div><div><span>'+t.flightLives+'</span><b id="flight-lives" class="life-diamonds">'+lifeText(flight.lives)+'</b></div></div><div class="flight-stage" id="flight-stage"><div class="flight-player" id="flight-player" aria-hidden="true"></div><div class="flight-chort" aria-hidden="true"></div><div id="flight-objects" aria-hidden="true"></div></div><div class="flight-controls"><div class="lane-buttons">'+options+'</div><p>'+t.flightArrow+'</p><button type="button" class="mix-leave" id="q-leave">'+t.resultReturn+'</button></div></div>';
 el("q-leave").onclick=()=>go("map");
 screenEl.querySelectorAll("[data-lane]").forEach(btn=>btn.onclick=()=>moveFlight(Number(btn.dataset.lane)));
 el("flight-stage").onclick=(event)=>{const rect=event.currentTarget.getBoundingClientRect();moveFlight(Math.floor((event.clientY-rect.top)/rect.height*3))};
 updateFlightHUD();
}
function feastCorrect(){return feast.board.reduce((sum,n,i)=>sum+(n===i?1:0),0)}
function startFeast(){
 if(current!=="feast"||feast.phase!=="ready")return;
 feast.phase="active";feast.board=shuffle(Array.from({length:12},(_,i)=>i));if(feastCorrect()===12)[feast.board[0],feast.board[11]]=[feast.board[11],feast.board[0]];feast.moves=0;feast.selected=-1;renderFeast(T());
}
function pickFeast(slot){
 if(current!=="feast"||feast.phase!=="active"||!Number.isInteger(slot)||slot<0||slot>11)return;
 if(feast.selected===slot){feast.selected=-1;renderFeast(T());return}
 if(feast.selected<0){feast.selected=slot;renderFeast(T());return}
 [feast.board[slot],feast.board[feast.selected]]=[feast.board[feast.selected],feast.board[slot]];feast.selected=-1;feast.moves++;
 if(feastCorrect()===12){finishQuest(4,true,{moves:feast.moves,pieces:12});return}
 if(feast.moves>=FEAST_LIMIT){finishQuest(4,false,{moves:feast.moves,pieces:feastCorrect()});return}
 renderFeast(T());
}
function renderFeast(t){
 feast??=newFeast();
 if(feast.phase==="ready"){readyPanel(t,t.feastPlace,t.feastTitle,t.feastIntro,t.feastRules,t.feastStart,startFeast);return}
 const tiles=feast.board.map((piece,slot)=>'<button type="button" class="feast-tile'+(slot===feast.selected?' selected':'')+'" data-piece="'+slot+'" aria-label="'+t.feastTile+' '+(slot+1)+'" aria-pressed="'+(slot===feast.selected)+'" style="background-position:'+((piece%4)/3*100)+'% '+(Math.floor(piece/4)/2*100)+'%"></button>').join("");
 screenEl.innerHTML='<div class="feast-layout"><div class="feast-header"><div><h2>'+t.feastTitle+'</h2><p>'+t.feastRules+'</p></div><div class="feast-stats"><span>'+t.feastMoves+' <b>'+feast.moves+' / '+FEAST_LIMIT+'</b></span><span>'+t.feastPieces+' <b>'+feastCorrect()+' / 12</b></span></div></div><div class="feast-game"><div class="feast-grid">'+tiles+'</div><div class="feast-reference"><span>'+t.feastReference+'</span><img src="assets/feast.png" alt="'+t.feastReference+'"></div></div><button type="button" class="mix-leave" id="q-leave">'+t.resultReturn+'</button></div>';
 el("q-leave").onclick=()=>go("map");screenEl.querySelectorAll(".feast-tile").forEach(btn=>btn.onclick=()=>pickFeast(Number(btn.dataset.piece)));
}
function renderQuestResult(t){
 const o=questOutcome;if(!o){go("map");return}
 const prefix=["","carol","vertep","flight","feast"][o.quest],title=t[prefix+(o.passed?"Success":"Fail")],body=t[prefix+(o.passed?"SuccessBody":"FailBody")];
 let stats=[];
 if(o.quest===1)stats=[[t.verses,o.stats.rounds+" / 3"],[t.mistakes,o.stats.mistakes]];
 if(o.quest===2)stats=[[t.rounds,o.stats.rounds+" / 3"],[t.mistakes,o.stats.mistakes]];
 if(o.quest===3)stats=[[t.flightCollected,o.stats.collected+" / "+FLIGHT_GOAL],[t.flightCrashes,o.stats.crashes]];
 if(o.quest===4)stats=[[t.feastMoves,o.stats.moves+" / "+FEAST_LIMIT],[t.feastPieces,o.stats.pieces+" / 12"]];
 const panels=stats.map(([label,value])=>'<div><span>'+label+'</span><b>'+value+'</b></div>').join("");
 backdrop.style.backgroundImage="url('assets/"+(["","carolers.png","vertep.png","flight-sky.png","feast.png"][o.quest])+"')";
 screenEl.innerHTML='<div class="success-wrap"><article class="success-card other-result"><span class="big-star '+(o.passed?'':'lost-star')+'" aria-hidden="true">'+(o.passed?'✷':'✧')+'</span><h2>'+title+'</h2><p>'+body+'</p><div class="result-metrics">'+panels+'</div>'+(o.passed?'<p class="spark-count">'+t.restored+': '+completed.size+' / 5</p>':'')+'<button class="primary" id="result-main" type="button">'+(o.passed?t.resultReturn:t.retry)+'</button><button class="secondary" id="result-secondary" type="button">'+(o.passed?t.replayQuest:t.resultReturn)+'</button></article></div>';
 el("result-main").onclick=()=>o.passed?go("map"):startQuest(o.quest);el("result-secondary").onclick=()=>o.passed?startQuest(o.quest):go("map");
}
function stopEnding(){
 if(endingTimer!==null){clearTimeout(endingTimer);questTimers.delete(endingTimer);endingTimer=null}
 audioMusic.stopFinale();
}
function prepareEnding(){
 stopEnding();endingStartedAt=Date.now();
 endingPhase=window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches?"celebrate":"restore";
 preloadAsset("carolers.png");
 audioMusic.pauseBackground(endingPhase==="restore");
 if(endingPhase==="restore"){
  audioMusic.finale();
  endingTimer=later(celebrateEnding,ENDING_DURATION_MS);
 }
}
function celebrateEnding(){
 if(current!=="ending"||endingPhase==="celebrate")return;
 stopEnding();endingPhase="celebrate";audioMusic.pauseBackground(false);render(true);announce(T().endingSub);
}
const endingOrigins=[[-40,17,-46],[-29,-25,37],[0,25,15],[29,-25,-37],[40,17,46]];
function renderEnding(t){
 game.dataset.ending=endingPhase;
 if(endingPhase==="restore"){
  backdrop.style.backgroundImage="url('assets/flight-sky.png')";
  const elapsed=Math.max(0,Math.min(Date.now()-endingStartedAt,ENDING_DURATION_MS));
  const sparks=endingOrigins.map(([x,y,rot],i)=>'<span class="ending-spark" style="--x:'+x+'vw;--y:'+y+'vh;--r:'+rot+'deg;--i:'+i+'"></span>').join("");
  const rays=Array.from({length:8},(_,i)=>'<span class="ending-ray" style="--angle:'+(i*45)+'deg"></span>').join("");
  const glitter=Array.from({length:20},(_,i)=>{const angle=i*137.5*Math.PI/180;const radius=105+(i%5)*26;return '<span class="ending-glitter" style="--px:'+Math.round(Math.cos(angle)*radius)+'px;--py:'+Math.round(Math.sin(angle)*radius)+'px;--size:'+(4+(i%4)*3)+'px;--i:'+i+'"></span>'}).join("");
  screenEl.innerHTML='<div class="ending-cinematic" style="--elapsed:-'+elapsed+'ms"><div class="ending-sky" aria-hidden="true"><div class="ending-light"></div>'+sparks+'<div class="ending-burst">'+rays+glitter+'</div><div class="restored-star"><div class="restored-star-shape"><span class="star-face"></span><span class="star-inlay"></span></div></div></div><p class="ending-prelude">'+t.endingPrelude+'</p><section class="ending-reveal"><h2>'+t.feastSuccess+'</h2><p>'+t.endingStarBody+'</p></section><button class="ending-skip" id="ending-continue" type="button">'+t.endingContinue+'</button></div>';
  el("ending-continue").onclick=celebrateEnding;return;
 }
 backdrop.style.backgroundImage="url('assets/carolers.png')";
 screenEl.innerHTML='<div class="ending-celebration"><div class="ending-celebration-copy"><p class="ending-traditional">'+t.endingGreeting+'</p><h2>'+t.endingSub+'</h2><p class="ending-message">'+t.endingCelebrationBody+'</p><div class="ending-actions"><button type="button" class="primary" id="ending-replay">'+t.playAgain+'</button><button type="button" class="secondary" id="ending-map">'+t.resultReturn+'</button></div></div></div>';
 el("ending-replay").onclick=()=>{resetProgress();go("title")};el("ending-map").onclick=()=>go("map");
}
