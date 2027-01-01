// History: lives only on this device
import {$,S,KEY,read,write,unit,dist,clock,say} from './state.js';
import {open,close} from './dialogs.js';
const HKEY=KEY+'-historial',saved=read(HKEY);
let list=Array.isArray(saved)?saved:[];
function save(){if(!S.demo&&!write(HKEY,list))say('No se pudo guardar el historial')}
export function record(r){
  // Same id: resuming a finished trip updates it instead of duplicating it
  list=[r,...list.filter(h=>h.id!==r.id)];save();
}
export function sample(){
  const ago=(d,h,m)=>{const t=new Date();t.setDate(t.getDate()-d);t.setHours(h,m,0,0);return +t};
  list=[[1,18,42,2712,14850,2190,21.4],[2,8,5,1984,11230,1610,19.2],[4,11,20,5460,86400,4980,30.3]]
    .map(([d,h,m,s,dist,moving,max])=>({id:ago(d,h,m),ms:s*1000,dist,moving,max}));
}
function draw(){
  const u=unit(),n=list.length;
  $('list').innerHTML=list.map(h=>{
    const d=new Date(+h.id),f=d.toLocaleDateString('es-MX',{weekday:'short',day:'numeric',month:'short',year:'numeric'}),t=d.toLocaleTimeString('es-MX',{hour:'numeric',minute:'2-digit'});
    return `<li><b>${dist(h.dist)} ${u.dn}</b><b class="r">${clock(h.ms)}</b><small>${f}<br>${t}</small><small class="r">Promedio ${h.moving?Math.round(h.dist/h.moving*u.k):0}<br>Máxima ${Math.round(h.max*u.k)} ${u.name}</small></li>`;
  }).join('');
  $('total').textContent=`${S.demo?'Datos de ejemplo. ':''}${n} ${n===1?'recorrido':'recorridos'}, ${dist(list.reduce((a,h)=>a+h.dist,0))} ${u.dn} en total`;
  $('empty').hidden=n>0;
  for(const i of ['list','total','clear'])$(i).hidden=!n;
}
$('openHist').onclick=()=>{draw();open('hist')};
$('closeHist').onclick=()=>close('hist');
$('clear').onclick=()=>open('ask');
$('no').onclick=()=>close('ask');
$('yes').onclick=()=>{list=[];save();close('ask');draw()};
