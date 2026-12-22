"use strict";
// An original winter folk-inspired motif, synthesized locally; no external recording.
const audioMusic=(()=>{
 let context=null,master=null,musicBus=null,fxBus=null,timer=null,enabled=false,backgroundPaused=false,nextTime=0,step=0,activeNote=null;
 const backgroundVoices=new Set(),finaleVoices=new Set();
 const beat=.60;
 const melody=[
  [62,1],[65,.5],[67,.5],[69,1.5],[67,.5],[65,1],[64,1],[62,2],
  [60,1],[62,.5],[65,.5],[67,1],[65,1],[64,.5],[62,.5],[60,1],[62,1.5],[null,.5],
  [69,1],[72,.5],[74,.5],[72,1],[69,1],[67,.5],[65,.5],[69,1],[67,1],[65,2],
  [64,1],[62,.5],[60,.5],[62,1],[65,1],[67,.5],[65,.5],[64,1],[62,2],[null,1]
 ];
 const hz=m=>440*Math.pow(2,(m-69)/12);
 function voice(midi,when,duration,gain,bus,kind="pluck"){
   if(!context||midi===null)return;
   const osc=context.createOscillator(),env=context.createGain();
   osc.type=kind==="flute"?"sine":"triangle";osc.frequency.value=hz(midi);
   env.gain.setValueAtTime(0.0001,when);
   env.gain.exponentialRampToValueAtTime(Math.max(.0002,gain),when+.022);
   env.gain.exponentialRampToValueAtTime(.0001,when+Math.max(.1,duration));
   osc.connect(env);env.connect(bus);osc.start(when);osc.stop(when+Math.max(.13,duration)+.03);
   if(bus===musicBus)backgroundVoices.add(osc);
   osc.onended=()=>{backgroundVoices.delete(osc);finaleVoices.delete(osc);if(activeNote===osc)activeNote=null;};
   return osc;
 }
 function schedule(){
  if(!enabled||backgroundPaused||!context||context.state!=="running")return;
  if(nextTime<context.currentTime-.3)nextTime=context.currentTime+.04;
  while(nextTime<context.currentTime+.22){
    const [m,d]=melody[step%melody.length];
    if(m!==null){voice(m,nextTime,Math.min(.75,d*beat*.92),.13,musicBus);voice(m+12,nextTime+.015,Math.min(.55,d*beat*.7),.025,musicBus,"flute")}
    if(step%4===0){const root=step%8===0?50:45;voice(root,nextTime,1.05,.095,musicBus);voice(root+7,nextTime+.20,.64,.052,musicBus)}
    nextTime+=d*beat;step++;
  }
 }
 function stopNote(){if(activeNote&&context){try{activeNote.stop(context.currentTime)}catch(e){}activeNote=null}}
 function stopBackground(){
   if(timer!==null){clearInterval(timer);timer=null}
   if(!context||!musicBus)return;
   const now=context.currentTime;musicBus.gain.cancelScheduledValues(now);musicBus.gain.setValueAtTime(0,now);
   for(const osc of backgroundVoices){try{osc.stop(now)}catch(e){}}backgroundVoices.clear();
 }
 function startBackground(){
   if(!enabled||backgroundPaused||!context||context.state!=="running"||timer!==null)return;
   const now=context.currentTime;musicBus.gain.cancelScheduledValues(now);musicBus.gain.setValueAtTime(.36,now);
   nextTime=now+.045;schedule();timer=setInterval(schedule,100);
 }
 function pauseBackground(on){
   backgroundPaused=!!on;if(backgroundPaused)stopBackground();else startBackground();
 }
 function stop(){
   enabled=false;stopNote();stopBackground();stopFinale();
   if(context&&master){master.gain.cancelScheduledValues(context.currentTime);master.gain.setTargetAtTime(.0001,context.currentTime,.025)}
 }
 async function toggle(){
   if(enabled){stop();return false}
   try{
     const Audio=window.AudioContext||window.webkitAudioContext;if(!Audio)return false;
     if(!context){
       context=new Audio();master=context.createGain();musicBus=context.createGain();fxBus=context.createGain();
       master.gain.value=.0001;musicBus.gain.value=0;fxBus.gain.value=.62;
       musicBus.connect(master);fxBus.connect(master);master.connect(context.destination);
     }
     enabled=true;await context.resume();if(!enabled)return false;
     master.gain.cancelScheduledValues(context.currentTime);master.gain.setTargetAtTime(.85,context.currentTime,.03);
     if(backgroundPaused)stopBackground();else startBackground();return true;
   }catch(e){stop();return false}
 }
 function note(index,duration=.48){if(enabled&&context&&context.state==="running"){stopNote();const notes=[62,65,69,72];activeNote=voice(notes[index%4],context.currentTime+.01,duration,.22,fxBus,"pluck")}}
 function cue(ok){if(enabled&&context&&context.state==="running"){const n=context.currentTime+.01;voice(ok?69:50,n,.15,.07,fxBus);if(ok)voice(74,n+.09,.19,.055,fxBus)}}
 function stopFinale(){
   if(context){for(const osc of finaleVoices){try{osc.stop(context.currentTime)}catch(e){}}}
   finaleVoices.clear();
 }
 function finale(){
   stopFinale();if(!enabled||!context||context.state!=="running")return;
   const base=context.currentTime;
   [62,65,69,72,74].forEach((m,i)=>{const osc=voice(m,base+.30+i*.41,.65,.15,fxBus,"flute");if(osc)finaleVoices.add(osc)});
   [50,57,62,66,69,74].forEach((m,i)=>{const osc=voice(m,base+2.85+i*.035,1.5,.047,fxBus,i<2?"pluck":"flute");if(osc)finaleVoices.add(osc)});
 }
 return {toggle,stop,enabled:()=>enabled,pauseBackground,note,stopNote,cue,finale,stopFinale};
})();
