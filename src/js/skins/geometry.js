// Every dial is 400 wide, centered at 200,200, with a 270° sweep
export const angle=(v,max)=>-135+270*Math.max(0,Math.min(v,max))/max;
export const pt=(a,r)=>{const t=(a-90)*Math.PI/180;return [+(200+r*Math.cos(t)).toFixed(2),+(200+r*Math.sin(t)).toFixed(2)]};
export const arc=(a,b,r)=>`M${pt(a,r)}A${r} ${r} 0 ${b-a>180?1:0} 1 ${pt(b,r)}`;
export const sector=(a,b,r,R)=>`M${pt(a,r)}L${pt(a,R)}A${R} ${R} 0 0 1 ${pt(b,R)}L${pt(b,r)}A${r} ${r} 0 0 0 ${pt(a,r)}Z`;
export const tick=(a,r,R,cls,w)=>{const [x,y]=pt(a,r),[p,q]=pt(a,R);return `<line x1="${x}" y1="${y}" x2="${p}" y2="${q}" class="${cls}" stroke-width="${w}"/>`};
export const label=(a,r,t,cls,size,dy)=>{const [x,y]=pt(a,r);return `<text x="${x}" y="${y+dy}" class="${cls}"${size?` font-size="${size}" font-weight="600"`:''}>${t}</text>`};
// Warning and limit zones on the scale
export const zones=(c,r,w)=>c.alert?`<path class="warn" fill="none" stroke-width="${w}" d="${arc(angle(c.limit-c.margin,c.max),angle(c.limit,c.max),r)}"/><path class="lim" fill="none" stroke-width="${w}" d="${arc(angle(c.limit,c.max),135,r)}"/>`:'';
