import {S,cfg,unit,margin,on} from './state.js';
let audio=null,armed=true,passed=false,lastOver=0;
// On iPhone: mix the beep with the music instead of pausing it
try{if(navigator.audioSession)navigator.audioSession.type='ambient'}catch(e){}
// Must be called from a tap: browsers block sound otherwise
export function unlockAudio(){
  try{audio=audio||new (window.AudioContext||window.webkitAudioContext)();audio.resume()}catch(e){}
}
function beep(){
  if(!audio)return;
  try{
    audio.resume();
    const o=audio.createOscillator(),g=audio.createGain(),t=audio.currentTime;
    o.frequency.value=880;g.gain.setValueAtTime(.25,t);g.gain.exponentialRampToValueAtTime(.001,t+.35);
    o.connect(g);g.connect(audio.destination);o.start(t);o.stop(t+.36);
  }catch(e){}
}
// Speed estimated one second ahead. Only for the alert, never for the number
const ahead=()=>S.speed!=null&&S.accel>.5&&S.last&&Date.now()-S.last.seen<2500?S.speed+Math.min(S.accel,4):0;
on('tick',()=>{
  const k=unit().k,v=S.speed==null?null:Math.round(S.speed*k);
  const real=v!=null&&v>cfg.limit,over=cfg.alert&&(real||Math.round(ahead()*k)>cfg.limit);
  document.body.classList.toggle('over',over);
  document.body.classList.toggle('near',cfg.alert&&v!=null&&!over&&v>=cfg.limit-margin());
  // Beeps once per overrun. After a real one it re-arms 3 below the limit, so it does not
  // repeat while hovering at the edge. If it was only anticipated, it re-arms after 5 s, so
  // an early warning never silences the real overrun.
  if(over){
    if(armed){armed=false;passed=false;beep()}
    if(real)passed=true;
    lastOver=Date.now();
  }else if(!cfg.alert||(v!=null&&(passed?v<=cfg.limit-3:Date.now()-lastOver>5000)))armed=true;
});
