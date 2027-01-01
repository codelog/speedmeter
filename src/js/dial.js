// Main dial: mounts the selected skin and animates the needle
import {$,S,cfg,unit,on} from './state.js';
import {mount} from './skins/index.js';
import {odometer} from './trip.js';
let skin=null,shown=0,painted=-1;
on('config',()=>{document.body.dataset.skin=cfg.skin;skin=mount($('dial'),cfg.skin);painted=-1});
on('tick',()=>{skin.number(S.speed);skin.odo(odometer())});
export function animate(){
  const goal=(S.speed||0)*unit().k;
  shown+=(goal-shown)*.12;
  if(Math.abs(goal-shown)<.05)shown=goal;
  if(shown!==painted){skin.frame(shown);painted=shown}
  requestAnimationFrame(animate);
}
