import {cfg,unit,other,margin} from '../state.js';
import clasico from './clasico.js';
import dual from './dual.js';
import futurista from './futurista.js';
export const SKINS=[clasico,dual,futurista];
// Draws a skin into an <svg>. frame(v) moves the needle (in the selected unit) and number(m/s) updates the number
export function mount(svg,id){
  const s=SKINS.find(x=>x.id===id)||clasico;
  const c=Object.assign({},unit(),{other:other(),limit:cfg.limit,margin:margin(),alert:cfg.alert,uid:(svg.id||'mini-'+s.id)+'-'});
  // Drawing height (width is 400), margin to crop, and vertical position of the full screen button
  const h=s.height||350,p=s.pad||0;
  svg.setAttribute('viewBox',`${p} ${p} ${400-2*p} ${h-2*p}`);svg.dataset.h=h;svg.dataset.pad=p;svg.dataset.button=s.button||315;
  svg.setAttribute('class','dial '+s.id);
  svg._n=-1;svg.innerHTML=s.draw(c);
  const num=svg.querySelector('.num');
  return {
    frame:v=>s.frame(svg,v,c),
    odo:t=>{if(s.odo)s.odo(svg,t)},
    number(speed){
      const t=speed==null?'--':String(Math.round(speed*c.k));
      if(num.textContent!==t){num.textContent=t;num.setAttribute('class',t.length>2?'num tres':'num')}
      if(s.number)s.number(svg,speed,c);
    }
  };
}
