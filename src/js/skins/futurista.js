import {angle,sector,arc,label} from './geometry.js';
const N=55;
export default {
  id:'futurista',name:'Futurista',
  draw(c){
    let s=`<path class="ring" stroke-width="1.5" opacity=".7" d="${arc(-135,-95,195)}${arc(-90,-4,195)}${arc(4,90,195)}${arc(95,135,195)}"/>`;
    for(let i=0;i<N;i++){
      const a=-135+270*i/N,v=c.max*(i+.5)/N;
      const z=!c.alert?'':v>c.limit?' l':v>=c.limit-c.margin?' w':'';
      s+=`<path class="s${z}" d="${sector(a+.7,a+270/N-.7,162,186)}"/>`;
    }
    for(let v=0;v<=c.max;v+=c.step)s+=label(angle(v,c.max),143,v,'lab',0,5);
    return s+`<circle class="ring" cx="200" cy="200" r="120" stroke-width="5" opacity=".3" stroke-dasharray="1.4 6.14"/>
      <path class="ring" stroke-width="2.5" opacity=".9" d="${arc(-116,-64,112)}${arc(64,116,112)}"/>
      <g class="needle-g"><path class="glow" d="${sector(-4,4,152,196)}"/><path fill="#fff" d="${sector(-.9,.9,154,193)}"/></g>
      <text class="num" x="200" y="226"></text><text class="unit" x="202" y="262">${c.name.toUpperCase()}</text>`;
  },
  frame(svg,v,c){
    const n=Math.round(Math.min(v,c.max)/c.max*N);
    if(svg._n!==n){svg._n=n;svg.querySelectorAll('.s').forEach((e,i)=>e.classList.toggle('on',i<n))}
    svg.querySelector('.needle-g').setAttribute('transform',`rotate(${angle(v,c.max)} 200 200)`);
  }
};
