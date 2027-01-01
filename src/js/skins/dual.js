// Round analog gauge: main scale outside, the other unit inside, and a digital display
import {angle,tick,label,zones} from './geometry.js';
export default {
  id:'dual',name:'Dual',height:400,pad:13,button:359,
  draw(c){
    const g=n=>`url(#${c.uid}${n})`,stop=(o,k)=>`<stop offset="${o}" stop-color="${k}"/>`;
    let s=`<defs>
      <radialGradient id="${c.uid}face" cx=".5" cy=".42" r=".62">${stop(0,'#33363b')}${stop(.6,'#1a1c1f')}${stop(1,'#0c0d0e')}</radialGradient>
      <radialGradient id="${c.uid}cap" cx=".38" cy=".32" r=".8">${stop(0,'#7b8088')}${stop(.5,'#33363b')}${stop(1,'#121315')}</radialGradient>
    </defs>
    <circle class="face" cx="200" cy="200" r="185.5" fill="${g('face')}"/>`;
    s+=zones(c,180,6);
    for(let v=0;v<=c.max;v+=c.step/4){
      const big=v%c.step===0,a=angle(v,c.max);
      s+=tick(a,173,big?151:161,big?'big':'small',big?5:2.5);
      if(big)s+=label(a,128,v,'',20,7);
    }
    // Inner scale: the same speed in the other unit
    const f=c.other.k/c.k,step=c.other.name==='mph'?20:40;
    for(let v=0;v<=c.max*f;v+=step/4){
      const big=v%step===0,a=angle(v/f,c.max);
      s+=tick(a,96,big?85:90,'inner',big?3:1.8);
      if(big)s+=label(a,72,v,'it',0,4.5);
    }
    return s+`<text class="iu" x="200" y="164">${c.other.name}</text>
      <rect class="lcd" x="129" y="264" width="137" height="48" rx="6"/>
      <text class="num" x="180" y="304"></text><text class="unit" x="245.5" y="303">${c.name}</text>
      <rect class="lcd" x="146" y="316" width="108" height="19" rx="4"/><text class="odo" x="200" y="330.5"></text>
      <g class="needle-g"><path class="needle" d="M193 228 L198.4 48 L200 42 L201.6 48 L207 228 Z"/><path class="shade" d="M200 228 L200 42 L201.6 48 L207 228 Z"/></g>
      <circle cx="200" cy="200" r="19" fill="${g('cap')}" stroke="#0a0a0b" stroke-width="2"/>`;
  },
  frame(svg,v,c){svg.querySelector('.needle-g').setAttribute('transform',`rotate(${angle(v,c.max)} 200 200)`)},
  // Trip odometer
  odo(svg,t){const e=svg.querySelector('.odo');if(e.textContent!==t)e.textContent=t}
};
