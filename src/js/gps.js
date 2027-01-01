import {S,say,emit} from './state.js';
import {addFix,keep,unlink,resetTrip} from './trip.js';
import {sample} from './history.js';
import {unlockAudio} from './alert.js';
import {problem,denied,silent,asking,enter} from './start.js';
let watch=null,timer=0,waiting=0;

function metres(a,b){
  const r=Math.PI/180,s=Math.pow(Math.sin((b.lat-a.lat)*r/2),2)+Math.cos(a.lat*r)*Math.cos(b.lat*r)*Math.pow(Math.sin((b.lon-a.lon)*r/2),2);
  return 12742000*Math.asin(Math.sqrt(s));
}
function fix(p){
  clearTimeout(waiting);enter();
  const c=p.coords,last=S.last,n={lat:c.latitude,lon:c.longitude,t:p.timestamp,seen:Date.now()};
  const dt=last?(n.t-last.t)/1000:0;
  if(last&&dt<=0)return;
  // An inaccurate reading (Wi-Fi or cell tower) is useless for measuring speed
  if(c.accuracy>50){say(`Buscando GPS… precisión ±${Math.round(c.accuracy)} m`);return}
  const gap=last?metres(last,n):0;
  let v=Number.isFinite(c.speed)&&c.speed>=0?c.speed:null;
  if(v==null&&last&&dt<10)v=gap>c.accuracy/2?gap/dt:0;
  if(v!=null&&v<.6)v=0;
  if(v!=null&&v<100){
    S.accel=S.speed!=null&&last&&dt>.3&&dt<3?(S.accel+(v-S.speed)/dt)/2:0;
    S.speed=v;addFix(v,dt,gap,c.accuracy);
  }
  S.last=n;
  say(S.demo?'Velocidad simulada, no es la real':`GPS activo, ±${Math.round(c.accuracy)} m`);
  emit('tick');
}
function stop(){if(watch!=null){navigator.geolocation.clearWatch(watch);watch=null}clearTimeout(waiting);clearInterval(timer)}
function fail(e){
  clearTimeout(waiting);
  if(e.code===1){stop();return denied(`${e.code} ${e.message||''}`)}
  enter();say('Sin señal GPS. Busca cielo abierto.');
}
export function begin(sim){
  unlockAudio();
  if(!sim&&(!window.isSecureContext||!navigator.geolocation))
    return problem('Esta dirección no puede usar el GPS',['Ábrela con https:// al inicio, desde Safari o Chrome, no dentro de otra app.'],`${location.protocol} ${window.isSecureContext?'sin geolocalización':'no segura'}`);
  stop();
  S.demo=sim;S.last=null;S.speed=null;S.accel=0;S.running=false;unlink();
  say('Buscando GPS…');
  if(sim){
    let i=0;resetTrip();sample();enter();
    timer=setInterval(()=>{i++;fix({timestamp:Date.now(),coords:{latitude:0,longitude:0,accuracy:5,speed:Math.max(0,14-14*Math.cos(i/9))}})},1000);
  }else{
    asking();
    // If the phone neither asks nor answers, say so instead of staying silent
    waiting=setTimeout(()=>{if(!S.running)silent()},20000);
    try{watch=navigator.geolocation.watchPosition(fix,fail,{enableHighAccuracy:true,maximumAge:0,timeout:15000})}
    catch(e){stop();return problem('No se pudo iniciar el GPS',['Cierra la app por completo y vuelve a abrirla.'],e.message)}
  }
  emit('tick');
}
setInterval(()=>{
  if(!S.running)return;
  // Never leave a stale speed on screen
  if(S.last&&Date.now()-S.last.seen>5000&&S.speed!=null){S.speed=null;say('Señal GPS perdida')}
  keep();emit('tick');
},1000);
