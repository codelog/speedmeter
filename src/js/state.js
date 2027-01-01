// Shared state, saved settings and events between modules
export const $=i=>document.getElementById(i);
export const KEY='velocimetro';
export const read=k=>{try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}};
export const write=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v));return true}catch(e){return false}};

export const S={speed:null,accel:0,last:null,running:false,demo:false};

export const UNITS={
  kmh:{k:3.6,name:'km/h',d:1000,dn:'km',top:{200:200,220:220,260:260},step:20,warn:20},
  mph:{k:2.236936,name:'mph',d:1609.344,dn:'mi',top:{200:120,220:140,260:160},step:20,warn:12}
};
export const cfg={v:2,unit:'kmh',limit:80,alert:true,skin:'clasico',rot:false,max:200};
const saved=read(KEY);
if(saved&&typeof saved==='object'){
  Object.assign(cfg,saved);
  // Up to version 4 the alert was off by default: turn it on once, then the user decides
  if(saved.v!==2){cfg.alert=true;cfg.v=2;write(KEY,cfg)}
}
if(!UNITS[cfg.unit])cfg.unit='kmh';
if(!UNITS.kmh.top[cfg.max])cfg.max=200;
if(!(cfg.limit>0))cfg.limit=80;
// Top of the scale, in the selected unit
for(const u of Object.values(UNITS))Object.defineProperty(u,'max',{enumerable:true,get(){return u.top[cfg.max]}});
cfg.limit=Math.min(cfg.limit,UNITS[cfg.unit].max-10);

export const unit=()=>UNITS[cfg.unit];
export const other=()=>UNITS[cfg.unit==='kmh'?'mph':'kmh'];
// Blue warning before the limit; with low limits, from halfway
export const margin=()=>Math.min(unit().warn,cfg.limit/2);

const subs={};
export const on=(n,f)=>{(subs[n]=subs[n]||[]).push(f)};
export const emit=(n,x)=>{for(const f of subs[n]||[])f(x)};
export function setCfg(change){Object.assign(cfg,change);write(KEY,cfg);emit('config');emit('tick')}
export const say=t=>{$('state').textContent=t};

export const dist=m=>(m/unit().d).toFixed(m/unit().d<100?2:1);
export function clock(ms){
  const s=Math.floor(ms/1000),h=Math.floor(s/3600),m=Math.floor(s/60)%60,z=n=>String(n).padStart(2,'0');
  return h?`${h}:${z(m)}:${z(s%60)}`:`${m}:${z(s%60)}`;
}
