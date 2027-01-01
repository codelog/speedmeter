import {$,S,KEY,read,write,unit,dist,clock,emit,on} from './state.js';
import {record} from './history.js';
// st: idle, run, pause, done. acc = ms already counted, since = start of the current stretch
const TKEY=KEY+'-recorrido';
const fresh=st=>({st,id:Date.now(),dist:0,max:0,moving:0,acc:0,since:Date.now()});
let trip=fresh('idle'),linked=false; // linked: the previous reading belongs to the current stretch

const t=read(TKEY);
// If the page was closed mid-trip, restore the trip as paused
if(t&&['run','pause','done'].includes(t.st)){
  if(t.st==='run'){t.acc+=Math.max(0,(t.saved||t.since)-t.since);t.st='pause'}
  t.id=t.id||t.saved||Date.now();trip=t;
}
const elapsed=()=>trip.acc+(trip.st==='run'?Date.now()-trip.since:0);
function save(){if(S.demo)return;trip.saved=Date.now();write(TKEY,trip)}
export const keep=()=>{if(trip.st==='run')save()};
export const unlink=()=>{linked=false};
export function resetTrip(extra){trip=Object.assign(fresh('idle'),extra);buttons()}

export function setTrip(st){
  if(trip.st==='run')trip.acc=elapsed();
  if(st==='done')record({id:trip.id,ms:trip.acc,dist:trip.dist,max:trip.max,moving:trip.moving});
  trip.since=Date.now();trip.st=st;linked=false;save();buttons();emit('tick');
}
// v in m/s, dt in s, gap = straight-line meters since the previous reading
export function addFix(v,dt,gap,accuracy){
  if(trip.st!=='run')return;
  trip.max=Math.max(trip.max,v);
  if(linked&&dt<10){if(v>0){trip.dist+=v*dt;trip.moving+=dt}}
  // Signal gap (tunnel): add the straight line between both readings
  else if(linked&&gap>accuracy*2&&gap/dt<100){trip.dist+=gap;trip.moving+=dt}
  linked=true;
}
export const odometer=()=>`${dist(trip.dist)} ${unit().dn}`;
function buttons(){
  const a=$('tripA'),b=$('tripB');
  const [ta,tb]={idle:['Comenzar recorrido'],run:['Pausar','Terminar'],pause:['Reanudar','Terminar'],done:['Nuevo recorrido','Continuar']}[trip.st];
  a.textContent=ta;b.hidden=!tb;b.textContent=tb||'';
  a.className=trip.st==='run'?'pause':'go';
  b.className=trip.st==='done'?'plain':'stop';
}
on('tick',()=>{
  const k=unit().k;
  $('max').textContent=Math.round(trip.max*k);
  $('avg').textContent=trip.moving?Math.round(trip.dist/trip.moving*k):0;
  $('dist').textContent=dist(trip.dist);
  $('time').textContent=clock(elapsed());
});
on('config',()=>{$('distL').textContent='Distancia '+unit().dn});
$('tripA').onclick=()=>{
  if(trip.st==='idle'||trip.st==='done'){resetTrip();setTrip('run')}
  else setTrip(trip.st==='run'?'pause':'run');
};
$('tripB').onclick=()=>setTrip(trip.st==='done'?'run':'done');
buttons();
