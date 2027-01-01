import {angle,tick,label,zones} from './geometry.js';
export default {
  id:'clasico',name:'Clásico',
  draw(c){
    let s='';
    for(let v=0;v<=c.max;v+=c.step/4){
      const big=v%c.step===0,a=angle(v,c.max);
      s+=tick(a,182,big?162:172,big?'big':'small',big?4:2);
      if(big)s+=label(a,140,v,'',18,6);
    }
    return s+zones(c,192,8)+`<path class="needle" d="M192 8 L208 8 L202 47 L198 47 Z"/>
      <text class="num" x="200" y="234"></text><text class="unit" x="200" y="268">${c.name}</text>`;
  },
  frame(svg,v,c){svg.querySelector('.needle').setAttribute('transform',`rotate(${angle(v,c.max)} 200 200)`)}
};
