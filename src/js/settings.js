import {$,cfg,unit,UNITS,setCfg,on} from './state.js';
import {open,close} from './dialogs.js';
import {SKINS,mount} from './skins/index.js';
const sw=(id,x)=>$(id).setAttribute('aria-checked',!!x);

$('skins').innerHTML=SKINS.map(s=>`<button id="skin-${s.id}" role="radio"><svg viewBox="0 0 400 350" aria-hidden="true"></svg>${s.name}</button>`).join('');
for(const s of SKINS)$('skin-'+s.id).onclick=()=>setCfg({skin:s.id});

function draw(){
  const u=unit();
  for(const s of SKINS){
    const b=$('skin-'+s.id);
    b.setAttribute('aria-checked',cfg.skin===s.id);
    const m=mount(b.querySelector('svg'),s.id);m.frame(56/3.6*u.k);m.number(56/3.6);m.odo(`12.40 ${u.dn}`);
  }
  sw('alert',cfg.alert);sw('turn',cfg.rot);
  $('limTxt').textContent=`${cfg.limit} ${u.name}`;
  $('limRow').toggleAttribute('data-off',!cfg.alert);
  $('less').disabled=!cfg.alert||cfg.limit<=10;$('more').disabled=!cfg.alert||cfg.limit>=u.max-10;
  $('tip').textContent=`Pon la alerta ${cfg.unit==='kmh'?'3 a 5 km/h':'2 a 3 mph'} por debajo del límite real.`;
  for(const k in UNITS)$(k).setAttribute('aria-pressed',cfg.unit===k);
  for(const m in u.top){const b=$('max-'+m);b.textContent=`${u.top[m]}`;b.setAttribute('aria-pressed',cfg.max===+m)}
}
const limit=d=>setCfg({limit:Math.max(10,Math.min(unit().max-10,cfg.limit+d))});
$('less').onclick=()=>limit(-5);
$('more').onclick=()=>limit(5);
$('alert').onclick=()=>setCfg({alert:!cfg.alert});
for(const k in UNITS)$(k).onclick=()=>{
  if(cfg.unit!==k)setCfg({limit:Math.min(UNITS[k].max-10,Math.round(cfg.limit/unit().k*UNITS[k].k/5)*5),unit:k});
};
for(const m in UNITS.kmh.top)$('max-'+m).onclick=()=>setCfg({max:+m,limit:Math.min(cfg.limit,unit().top[m]-10)});
$('turn').onclick=()=>setCfg({rot:!cfg.rot});
$('hud').onclick=()=>sw('hud',document.body.classList.toggle('hud'));
$('openCfg').onclick=()=>{
  // With the phone already in landscape, rotating is not needed
  $('turnRow').hidden=innerWidth>innerHeight;
  draw();open('cfg');
};
$('closeCfg').onclick=()=>close('cfg');
on('config',()=>{if($('cfg').hasAttribute('open'))draw()});
