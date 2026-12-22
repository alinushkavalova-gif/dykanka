"use strict";
const game=document.getElementById("game"), screenEl=document.getElementById("screen"), backdrop=document.getElementById("backdrop"), snow=document.getElementById("snow"), progressEl=document.getElementById("progress"), restartEl=document.getElementById("restart"), statusEl=document.getElementById("sr-status");
const strings={
 en:{
 title:"Dykanka",subtitle:"Night Before Christmas",begin:"Start game",pressEnter:"Press Enter to begin",
 home:"Return to title",restart:"Start over",language:"Language",progress:"Christmas star",next:"Continue",back:"Back",map:"Explore Dykanka",mapTitle:"The village",mapDesc:"Find the missing sparks. First, visit Solokha.",mapDone:"The first spark is back. The rest of the village is still waiting.",firstQuest:"Enter the cottage",revisit:"Revisit the cottage",locked:"Not yet available",stages:["Solokha’s cottage","The smithy","Village square","Vertep","Christmas dinner"],
 story:[
 {speaker:"Narrator",title:"Ukraine, Christmas Eve",body:"Beyond the snowy hills lies Dykanka. Smoke curls from the chimneys, carolers gather, and families prepare for Sviatvechir — the traditional Christmas Eve supper. Everyone is watching the sky for the first star.",bg:"village-lane.png"},
 {speaker:"Narrator",title:"Something moves above the village…",body:"That little creature is Chort — a devil from Ukrainian folklore. He is a supernatural trickster, always looking for a bit of mischief. Tonight, he has his eyes on the Christmas star.",bg:"chort-sky.png"},
 {speaker:"Chort",title:"No star, no supper!",body:"With one quick swipe, Chort steals the star. It shatters into five sparks that fall across Dykanka. The village grows quiet. Without the first star, the festive meal cannot begin.",bg:"village-square.png"},
 {speaker:"Oksana",title:"Vakula! We have to find them.",body:"Each spark is hidden in a Christmas tradition. Let’s start at Solokha’s cottage: she’s preparing kutia, the traditional first dish of the Christmas Eve supper. Help her bring the first spark back!",bg:"oksana-village.png"}],
 questLabel:"Solokha’s cottage",questTitle:"Kutia against the clock",grandma:"Solokha",grandmaNote:"Listen carefully, Vakula. I’ll call out an ingredient. Add as much of it as you can before I change my mind!",ingredients:["Wheat","Poppy seeds","Honey","Walnuts","Garlic","Cheese"],
 kutiaHeading:"What is kutia?",kutiaExplanation:"Kutia is a sweet Ukrainian Christmas dish made with cooked wheat, poppy seeds, honey and nuts. Traditionally served first at Sviatvechir, it symbolizes family unity and remembrance of ancestors.",
 readyText:"Find the ingredient Solokha calls out. The table reshuffles after every correct pick.",
 readyRules:"60 seconds · 4 rounds of 15 seconds",goalRule:"Earn 24 points and collect at least 3 of each ingredient to restore the spark.",penaltyRule:"Correct pick +1 · Wrong pick −2",
 startMix:"Start mixing",getReady:"Get ready",add:"Add",round:"Round",time:"Time left",roundTime:"Next ingredient in",seconds:"s",score:"Score",goal:"Goal",bowl:"In the bowl",correctPick:"Good! +1",wrongPick:"Wrong ingredient! −2",switchPick:"New ingredient!",leave:"Back to village",resultScore:"Your score",correctTotal:"Correct picks",mistakes:"Mistakes",best:"Best score",successTitle:"A spark restored!",successBody:"Your kutia is ready! The first spark of the Christmas star returns to the sky.",failTitle:"The spark slipped away…",failBody:"Try again: earn at least 24 points and collect at least 3 of every required ingredient.",return:"Return to Dykanka",replay:"Try again",successCount:"1 of 5 sparks restored",allDone:"Quest completed",
 countLabel:"ingredients collected",gridLabel:"Find the matching ingredient",timeUp:"Time is up!"
 },
 uk:{
 title:"Диканька",subtitle:"Ніч перед Різдвом",begin:"Почати гру",pressEnter:"Натисни Enter, щоб почати",
 home:"Повернутися на початок",restart:"Почати заново",language:"Мова",progress:"Різдвяна зірка",next:"Далі",back:"Назад",map:"Дослідити Диканьку",mapTitle:"Диканька",mapDesc:"Знайди загублені іскри. Спочатку завітай до Солохи.",mapDone:"Перша іскра повернулася. Решта села ще чекає.",firstQuest:"Увійти до хати",revisit:"Повернутися до хати",locked:"Поки недоступно",stages:["Хата Солохи","Кузня","Площа","Вертеп","Святвечір"],
 story:[
 {speaker:"Оповідач",title:"Україна, Святвечір",body:"За засніженими пагорбами лежить Диканька. Дим в’ється з димарів, збираються колядники, а родини готуються до Святвечора. Усі дивляться в небо, чекаючи на першу різдвяну зірку.",bg:"village-lane.png"},
 {speaker:"Оповідач",title:"Щось рухається над селом…",body:"Це чорт — біс з українського фольклору. Хитрий надприродний бешкетник, який завжди шукає пригод. Сьогодні він зазіхнув на різдвяну зірку.",bg:"chort-sky.png"},
 {speaker:"Чорт",title:"Немає зірки — немає вечері!",body:"Одним рухом чорт викрадає зірку. Вона розсипається на п’ять іскор, які падають у різних куточках Диканьки. Село завмирає. Без першої зірки не можна розпочати святкову вечерю.",bg:"village-square.png"},
 {speaker:"Оксана",title:"Вакуло! Треба їх знайти.",body:"Кожна іскра захована в одній із різдвяних традицій. Почнемо з хати Солохи: вона готує кутю — традиційну першу страву Святвечора. Допоможемо їй повернути першу іскру!",bg:"oksana-village.png"}],
 questLabel:"Хата Солохи",questTitle:"Кутя на швидкість",grandma:"Солоха",grandmaNote:"Слухай уважно, Вакуло. Я називатиму інгредієнт, а ти додавай його якнайшвидше, поки я не передумала!",ingredients:["Пшениця","Мак","Мед","Горіхи","Часник","Сир"],
 kutiaHeading:"Що таке кутя?",kutiaExplanation:"Кутя — солодка обрядова українська страва з вареної пшениці, маку, меду та горіхів. Традиційно її подають першою на Святвечір. Вона символізує єдність родини та пам’ять про предків.",
 readyText:"Знаходь інгредієнт, який називає Солоха. Після кожного правильного вибору предмети перемішуються.",
 readyRules:"60 секунд · 4 раунди по 15 секунд",goalRule:"Набери 24 бали та збери щонайменше 3 порції кожного інгредієнта, щоб повернути іскру.",penaltyRule:"Правильний вибір +1 · Помилка −2",
 startMix:"Почати змішувати",getReady:"Приготуйся",add:"Додавай",round:"Раунд",time:"Залишилось",roundTime:"Наступний інгредієнт за",seconds:"с",score:"Бали",goal:"Ціль",bowl:"У мисці",correctPick:"Чудово! +1",wrongPick:"Не той інгредієнт! −2",switchPick:"Новий інгредієнт!",leave:"Назад до села",resultScore:"Твій результат",correctTotal:"Правильні вибори",mistakes:"Помилки",best:"Найкращий результат",successTitle:"Іскру повернуто!",successBody:"Кутя готова! Перша іскра різдвяної зірки повертається на небо.",failTitle:"Іскра вислизнула…",failBody:"Спробуй ще раз: набери щонайменше 24 бали та збери по 3 порції кожного потрібного інгредієнта.",return:"Повернутися в Диканьку",replay:"Спробувати ще раз",successCount:"Повернуто 1 з 5 іскор",allDone:"Квест пройдено",
 countLabel:"зібрано порцій",gridLabel:"Знайди потрібний інгредієнт",timeUp:"Час вийшов!"
 }
};
Object.assign(strings.en,questCopy.en);Object.assign(strings.uk,questCopy.uk);
let lang="en";try{const saved=localStorage.getItem("dykanka-language")||localStorage.getItem("dikanka-language");if(saved==="uk"||saved==="en")lang=saved}catch(e){}
let completed=new Set();try{const saved=JSON.parse(localStorage.getItem("dykanka-completed")||"[]");if(Array.isArray(saved)){for(let i=0;i<5;i++){if(saved.includes(i)&&(i===0||completed.has(i-1)))completed.add(i);else break}}}catch(e){}
let current="title",storyIndex=0,complete=completed.has(0),clockTimer=null,bestScore=0;
try{bestScore=Math.max(0,Number(localStorage.getItem("dykanka-kutia-best"))||0)}catch(e){}
const T=()=>strings[lang], el=(id)=>document.getElementById(id);
const ingredients=[{id:"wheat",x:0,y:0},{id:"poppy",x:50,y:0},{id:"honey",x:100,y:0},{id:"walnuts",x:0,y:100},{id:"garlic",x:50,y:100},{id:"cheese",x:100,y:100}];
const targets=[3,0,1,2], ROUND_MS=15000, TOTAL_MS=60000, GOAL=24, MIN_EACH=3;
function freshMix(){return {phase:"intro",score:0,hits:0,misses:0,counts:[0,0,0,0],round:0,board:[],revision:0,startAt:0,remainingMs:TOTAL_MS,roundLeftMs:ROUND_MS,countdown:3,feedback:"",badSlot:-1,hitSlot:-1,passed:false}}
let mix=freshMix();
const imageCache=new Map();function preloadAsset(name){if(typeof Image==="undefined"||imageCache.has(name))return;const picture=new Image();picture.src="assets/"+name;imageCache.set(name,picture)}
const star=(lit)=>'<span class="'+(lit?'lit':'')+'" aria-hidden="true">'+(lit?'✷':'✧')+'</span>';
function setLang(next){lang=next;try{localStorage.setItem("dykanka-language",lang)}catch(e){}render(false)}
el("en").addEventListener("click",()=>setLang("en"));el("uk").addEventListener("click",()=>setLang("uk"));
el("home").addEventListener("click",()=>go("title"));restartEl.addEventListener("click",()=>{resetProgress();go("title")});
function renderMusicButton(){const button=el("music-toggle"),on=audioMusic.enabled();if(!button)return;button.setAttribute("aria-pressed",on);button.setAttribute("aria-label",on?T().musicDisable:T().musicEnable);button.setAttribute("title",on?T().musicDisable:T().musicEnable)}
el("music-toggle").addEventListener("click",async()=>{const was=audioMusic.enabled(),on=await audioMusic.toggle();renderMusicButton();if(!was&&!on)announce(T().musicUnavailable)});
function isQuestUnlocked(i){return Number.isInteger(i)&&i>=0&&i<5&&(i===0||completed.has(i-1))}
function completeQuest(i){completed.add(i);complete=completed.has(0);try{localStorage.setItem("dykanka-completed",JSON.stringify([...completed].sort((a,b)=>a-b)))}catch(e){}}
function resetProgress(){storyIndex=0;completed.clear();complete=false;resetMix();resetOtherQuests();try{localStorage.removeItem("dykanka-completed")}catch(e){}}
function stopClock(){if(clockTimer!==null){clearInterval(clockTimer);clockTimer=null}}
function resetMix(){stopClock();mix=freshMix()}
function go(next){const previous=current;if(previous==="kitchen"&&next!=="kitchen")stopClock();if(previous==="ending"&&next!=="ending")stopEnding();if(previous!==next&&["carol","vertep","flight","feast","ending"].includes(previous))closeQuestRuntime();current=next;if(next==="ending"&&previous!==next)prepareEnding();else audioMusic.pauseBackground(next==="carol"||(next==="ending"&&endingPhase==="restore"));render(true)}
function announce(message){statusEl.textContent="";requestAnimationFrame(()=>{statusEl.textContent=message})}
function render(animate=false){
 const t=T();document.documentElement.lang=lang;document.title=lang==="en"?"Dykanka — Night Before Christmas":"Диканька — Ніч перед Різдвом";
 game.dataset.screen=current;game.dataset.mix=current==="kitchen"?mix.phase:"";el("home").lastElementChild.textContent=t.title.toUpperCase();el("home").setAttribute("aria-label",t.home);el("en").setAttribute("aria-pressed",lang==="en");el("uk").setAttribute("aria-pressed",lang==="uk");el("en").parentElement.setAttribute("aria-label",t.language);
 restartEl.hidden=current==="title";restartEl.textContent=t.restart;renderMusicButton();
 progressEl.hidden=current==="title";progressEl.innerHTML='<span class="progress-label">'+t.progress+'</span><span class="progress-stars" aria-label="'+completed.size+' / 5">'+Array.from({length:5},(_,i)=>star(completed.has(i))).join("")+'</span>';
 screenEl.className="screen "+(current==="map"?"map-screen":current==="kitchen"?"kitchen-screen":"");backdrop.style.backgroundImage="";
 if(current==="title")renderTitle(t);else if(current==="story")renderStory(t);else if(current==="map")renderMap(t);else if(current==="kitchen")renderKitchen(t);else if(current==="success")renderSuccess(t);else if(current==="carol")renderCarol(t);else if(current==="vertep")renderVertep(t);else if(current==="flight")renderFlight(t);else if(current==="feast")renderFeast(t);else if(current==="quest-result")renderQuestResult(t);else if(current==="ending")renderEnding(t);
 if(animate){screenEl.classList.add("enter");screenEl.focus({preventScroll:true});window.scrollTo({top:0,behavior:"instant"})}
}
function startJourney(){storyIndex=0;go("story")}
function nextStory(){if(storyIndex<T().story.length-1){storyIndex++;render(true)}else go("map")}
document.onkeydown=(event)=>{if(current==="carol"&&/^[1-4]$/.test(event.key)&&!event.repeat){event.preventDefault();pickCarol(Number(event.key)-1);return}if(current==="flight"&&flight?.phase==="active"&&["ArrowUp","ArrowDown","w","s","W","S"].includes(event.key)){event.preventDefault();moveFlight(flight.lane+(["ArrowUp","w","W"].includes(event.key)?-1:1));return}if(event.key==="Enter"&&!event.repeat&&!["BUTTON","A","INPUT","TEXTAREA","SELECT"].includes(event.target?.tagName)){if(current==="title"){event.preventDefault();startJourney()}else if(current==="story"){event.preventDefault();nextStory()}}};
function renderTitle(t){
 backdrop.style.backgroundImage="url('assets/village-lane.png')";
 screenEl.innerHTML='<div class="title-content"><div class="title-star" aria-hidden="true"><span></span></div><h1>'+t.title+'<span class="subline">'+t.subtitle+'</span></h1><button class="primary title-start" id="begin" type="button">'+t.begin+'</button><p class="keyboard-hint">'+t.pressEnter+'</p></div>';
 el("begin").onclick=startJourney;preloadAsset("chort-sky.png");
}
function renderStory(t){
 const s=t.story[storyIndex];game.dataset.story=String(storyIndex);backdrop.style.backgroundImage="url('assets/"+s.bg+"')";
 screenEl.innerHTML='<div class="story-wrap cinematic-story"><article class="cinematic-dialogue"><div class="story-copy"><div class="speaker">'+s.speaker+'</div><h2>'+s.title+'</h2><p>'+s.body+'</p><div class="story-actions"><div class="story-pips" aria-label="'+(storyIndex+1)+' / '+t.story.length+'">'+t.story.map((_,i)=>'<span class="'+(i===storyIndex?'active':'')+'"></span>').join("")+'</div>'+(storyIndex>0?'<button class="story-back" id="story-back" type="button">'+t.back+'</button>':'')+'<button class="primary" id="story-next" type="button">'+(storyIndex===t.story.length-1?t.map:t.next)+'</button></div></div></article></div>';
 if(storyIndex>0)el("story-back").onclick=()=>{storyIndex--;render(true)}
 el("story-next").onclick=nextStory;if(storyIndex<t.story.length-1)preloadAsset(t.story[storyIndex+1].bg);else{preloadAsset("village-map.png");preloadAsset("kitchen.png");preloadAsset("ingredients.png")}
}
const locations=[{x:21,y:31},{x:53,y:55},{x:21,y:78},{x:78,y:28},{x:78,y:77}];
function renderMap(t){
 const next=Array.from({length:5},(_,i)=>i).find(i=>!completed.has(i));
 const points=t.stages.map((name,i)=>{
  const done=completed.has(i),open=isQuestUnlocked(i);
  return '<button class="map-point '+(done?'completed':open?'open':'')+'" style="left:'+locations[i].x+'%;top:'+locations[i].y+'%" id="'+(i===0?'first-location':'location-'+i)+'" '+(open?'data-quest="'+i+'"':'disabled aria-label="'+name+' — '+t.locked+'"')+' type="button">'+(open?'✷':'<span class="lock" aria-hidden="true"></span>')+'<span>'+name+'</span></button>';
 }).join("");
 screenEl.innerHTML='<div class="map-board">'+points+'</div><div class="map-footer"><div><h2>'+t.mapTitle+'</h2><p>'+(next===undefined?t.mapAll:completed.size?t.mapDone:t.mapDesc)+'</p></div><button class="primary" id="enter-quest" type="button">'+(next===undefined?t.celebrate:next===0?t.firstQuest:t.nextQuest+' · '+t.stages[next])+'</button></div>';
 for(let i=0;i<5;i++){if(isQuestUnlocked(i)){el(i===0?"first-location":"location-"+i).onclick=()=>startQuest(i)}}
 el("enter-quest").onclick=()=>next===undefined?go("ending"):startQuest(next);
 if(next!==undefined){preloadAsset(["kitchen.png","carolers.png","vertep.png","flight-sky.png","feast.png"][next]);if(next===3)preloadAsset("flight-sprites.png")}
}
function art(index,extra=""){const item=ingredients[index];return '<span class="ingredient-art '+extra+'" aria-hidden="true" style="background-position:'+item.x+'% '+item.y+'%"></span>'}
function shuffle(list){for(let i=list.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[list[i],list[j]]=[list[j],list[i]]}return list}
function makeBoard(avoid=-1){
 const target=targets[mix.round],others=ingredients.map((_,i)=>i).filter(i=>i!==target);
 const items=others.slice();while(items.length<8)items.push(others[Math.floor(Math.random()*others.length)]);
 shuffle(items);const slots=Array.from({length:9},(_,i)=>i).filter(i=>i!==avoid),place=slots[Math.floor(Math.random()*slots.length)];
 items.splice(place,0,target);mix.board=items;mix.revision++;
}
function formatTime(ms){const s=Math.max(0,Math.ceil(ms/1000));return Math.floor(s/60)+":"+String(s%60).padStart(2,"0")}
function updateHUD(){
 if(current!=="kitchen"||!["countdown","active"].includes(mix.phase))return;
 const total=el("total-time"),round=el("round-time"),bar=el("time-fill"),countdown=el("countdown-number");
 if(total)total.textContent=formatTime(mix.remainingMs);
 if(round)round.textContent=Math.ceil(mix.roundLeftMs/1000)+T().seconds;
 if(bar)bar.style.width=(mix.remainingMs/TOTAL_MS*100)+"%";
 if(countdown)countdown.textContent=mix.countdown;
}
function startMix(){
 if(mix.phase!=="ready")return;
 mix.phase="countdown";mix.startAt=Date.now()+3000;mix.countdown=3;makeBoard();
 renderKitchen(T());clockTimer=setInterval(updateClock,100);
}
function updateClock(){
 if(current!=="kitchen"||!["countdown","active"].includes(mix.phase)){stopClock();return}
 const now=Date.now(),elapsed=now-mix.startAt;
 if(mix.phase==="countdown"){
   if(elapsed<0){mix.countdown=Math.max(1,Math.ceil(-elapsed/1000));updateHUD();return}
   mix.phase="active";mix.remainingMs=Math.max(0,TOTAL_MS-elapsed);mix.roundLeftMs=ROUND_MS;
   renderKitchen(T());announce(T().add+" "+T().ingredients[targets[0]]);
 }
 if(elapsed>=TOTAL_MS){finishMix();return}
 const round=Math.min(3,Math.floor(Math.max(0,elapsed)/ROUND_MS));
 mix.remainingMs=Math.max(0,TOTAL_MS-elapsed);mix.roundLeftMs=Math.max(0,(round+1)*ROUND_MS-elapsed);
 if(round!==mix.round){mix.round=round;mix.badSlot=-1;mix.hitSlot=-1;mix.feedback="switchPick";makeBoard();renderKitchen(T());announce(T().add+" "+T().ingredients[targets[round]])}
 updateHUD();
}
function pickIngredient(slot,revision,keyboard=false){
 if(mix.phase!=="active")return;
 updateClock();if(mix.phase!=="active"||revision!==mix.revision||slot<0||slot>=mix.board.length)return;
 const correct=mix.board[slot]===targets[mix.round];
 if(correct){mix.hits++;mix.counts[mix.round]++;mix.feedback="correctPick";mix.badSlot=-1;mix.hitSlot=slot;makeBoard(slot)}
 else{mix.misses++;mix.feedback="wrongPick";mix.badSlot=slot;mix.hitSlot=-1}
 mix.score=mix.hits-2*mix.misses;renderKitchen(T());
 if(keyboard)screenEl.querySelector('[data-slot="'+slot+'"]')?.focus({preventScroll:true});
 announce(T()[mix.feedback]);
}
function finishMix(){
 stopClock();mix.phase="finished";mix.remainingMs=0;mix.roundLeftMs=0;
 mix.passed=mix.score>=GOAL&&mix.counts.every(n=>n>=MIN_EACH);
 if(mix.passed)completeQuest(0);
 if(mix.score>bestScore){bestScore=mix.score;try{localStorage.setItem("dykanka-kutia-best",String(bestScore))}catch(e){}}
 go("success");announce(T().timeUp+" "+(mix.passed?T().successTitle:T().failTitle));
}
function bowlCounts(t){
 return '<div class="bowl-counts">'+targets.map((item,i)=>'<div class="bowl-count" aria-label="'+t.ingredients[item]+': '+mix.counts[i]+'"><span>'+t.ingredients[item]+'</span><b>'+mix.counts[i]+'</b></div>').join("")+'</div>';
}
function renderKitchen(t){
 game.dataset.mix=mix.phase;
 if(mix.phase==="intro"){
   screenEl.innerHTML='<div class="kitchen-layout mix-intro"><article class="quest-panel mix-intro-panel"><div class="quest-head"><p class="scene-label">'+t.questLabel+'</p><h2>'+t.kutiaHeading+'</h2><p class="kutia-intro-copy">'+t.kutiaExplanation+'</p></div><div class="quest-actions"><button class="secondary" id="intro-back" type="button">'+t.back+'</button><button class="primary" id="continue-kutia" type="button">'+t.next+'</button></div></article></div>';
   el("intro-back").onclick=()=>go("map");el("continue-kutia").onclick=()=>{if(mix.phase!=="intro")return;mix.phase="ready";render(true)};return;
 }
 if(mix.phase==="ready"){
   const preview=targets.map(i=>'<div class="recipe-item">'+art(i)+'<span>'+t.ingredients[i]+'</span></div>').join("");
   screenEl.innerHTML='<div class="kitchen-layout mix-ready"><aside class="kitchen-note"><strong>'+t.grandma+'</strong><p>'+t.grandmaNote+'</p></aside><article class="quest-panel mix-ready-panel"><div class="quest-head"><p class="scene-label">'+t.questLabel+'</p><h2>'+t.questTitle+'</h2><p>'+t.readyText+'</p></div><p class="mix-rule-time">'+t.readyRules+'</p><div class="recipe-strip">'+preview+'</div><div class="mix-rules"><p>'+t.goalRule+'</p><p>'+t.penaltyRule+'</p></div><div class="quest-actions"><button class="secondary" id="leave" type="button">'+t.back+'</button><button class="primary" id="start-mix" type="button">'+t.startMix+'</button></div></article></div>';
   el("start-mix").onclick=startMix;el("leave").onclick=()=>{mix.phase="intro";render(true)};return;
 }
 const countDown=mix.phase==="countdown",target=targets[mix.round],revision=mix.revision;
 const cards=mix.board.map((idx,slot)=>'<button type="button" class="mix-tile'+(mix.badSlot===slot?' wrong':'')+(mix.hitSlot===slot?' hit':'')+'" data-slot="'+slot+'" aria-label="'+t.ingredients[idx]+'" '+(countDown?'disabled':'')+'>'+art(idx)+'</button>').join("");
 const fb=mix.feedback?t[mix.feedback]:"";
 screenEl.innerHTML='<div class="kitchen-layout mix-active"><article class="quest-panel mix-game"><div class="mix-top"><div><span>'+t.round+'</span><b>'+(mix.round+1)+' / 4</b></div><div class="mix-timer"><span>'+t.time+'</span><b id="total-time">'+formatTime(mix.remainingMs)+'</b></div><div class="mix-score"><span>'+t.score+' / '+GOAL+'</span><b>'+mix.score+'</b></div></div><div class="timer-track"><div id="time-fill"></div><i></i><i></i><i></i></div><div class="target-call"><div><span>'+t.add+'</span><h2>'+t.ingredients[target]+'</h2></div><div class="round-time"><span>'+t.roundTime+'</span><b id="round-time">'+Math.ceil(mix.roundLeftMs/1000)+t.seconds+'</b></div></div><div class="mix-board-wrap"><div class="mix-grid" role="group" aria-label="'+t.gridLabel+'">'+cards+'</div>'+(countDown?'<div class="countdown-overlay"><p>'+t.getReady+'</p><strong id="countdown-number">'+mix.countdown+'</strong></div>':'')+'</div><div class="mix-live-feedback '+(mix.feedback==="wrongPick"?"error":"")+'" role="status">'+(fb||'&nbsp;')+'</div><div class="bowl-heading"><span>'+t.bowl+'</span><span>'+mix.hits+' '+t.countLabel+'</span></div>'+bowlCounts(t)+'<button type="button" class="mix-leave" id="leave">'+t.leave+'</button></article></div>';
 screenEl.querySelectorAll(".mix-tile").forEach(btn=>btn.onclick=(event)=>pickIngredient(Number(btn.dataset.slot),revision,event?.detail===0));
 el("leave").onclick=()=>go("map");updateHUD();
}
function renderSuccess(t){
 const passed=mix.passed;
 screenEl.innerHTML='<div class="success-wrap"><article class="success-card mix-results"><span class="big-star '+(passed?'':'lost-star')+'" aria-hidden="true">'+(passed?'✷':'✧')+'</span><h2>'+(passed?t.successTitle:t.failTitle)+'</h2><p>'+(passed?t.successBody:t.failBody)+'</p><div class="result-score"><span class="score-label">'+t.resultScore+'</span><strong class="score-value">'+mix.score+'</strong><span class="best-score">'+t.best+': '+bestScore+'</span></div><div class="result-metrics"><div><span>'+t.correctTotal+'</span><b>'+mix.hits+'</b></div><div><span>'+t.mistakes+'</span><b>'+mix.misses+'</b></div></div>'+bowlCounts(t)+(passed?'<p class="spark-count">'+t.restored+': '+completed.size+' / 5</p>':'')+(passed?'<button class="primary" id="return-map" type="button">'+t.nextQuest+'</button><button class="secondary" id="replay" type="button">'+t.replayQuest+'</button>':'<button class="primary" id="replay" type="button">'+t.replay+'</button><button class="secondary" id="return-map" type="button">'+t.return+'</button>')+'</article></div>';
 el("return-map").onclick=()=>go("map");el("replay").onclick=()=>startQuest(0);
}
for(let i=0;i<24;i++){const flake=document.createElement("i");flake.style.setProperty("--x",(i*37.7%100)+"%");flake.style.setProperty("--size",(2+(i%4))+"px");flake.style.setProperty("--dur",(9+(i%8))+"s");flake.style.setProperty("--delay",(-i*.72)+"s");flake.style.setProperty("--drift",((i%2?1:-1)*(10+(i*13)%55))+"px");snow.appendChild(flake)}
render();
