// Orientation, full screen and keeping the screen on
import {$,S,cfg,on} from './state.js';
import {INSTALLED} from './start.js';
const root=document.documentElement,vv=window.visualViewport;
let big=false,swipeT=0;

function measure(){
  // Height that is actually visible, excluding the browser bars
  const ok=vv&&vv.scale===1,w=Math.round(ok?vv.width:innerWidth),h=Math.round(ok?vv.height:innerHeight);
  const wide=w>h,rot=!wide&&!!cfg.rot;
  root.classList.toggle('land',wide||rot);
  root.classList.toggle('rot',rot);
  root.style.setProperty('--w',(rot?h:w)+'px');
  root.style.setProperty('--h',(rot?w:h)+'px');
  // The button sits in the gap at the bottom of the dial; each skin sets its height
  const st=$('stage'),d=$('dial').dataset,s=Math.min(st.clientWidth/(400-2*d.pad),st.clientHeight/(d.h-2*d.pad));
  st.style.setProperty('--fy',st.clientHeight/2+(d.button-d.h/2)*s+'px');
}
// After a rotation Safari settles its bars a moment later, so measure again
const remeasure=()=>{measure();setTimeout(measure,250);setTimeout(measure,800)};
addEventListener('resize',measure);
addEventListener('orientationchange',remeasure);
if(vv)vv.addEventListener('resize',measure);
on('config',measure);

// Real full screen where available. iPhone only allows it for video: there,
// expand the dial and let the page scroll so the bar hides
const ask=root.requestFullscreen||root.webkitRequestFullscreen,leave=document.exitFullscreen||document.webkitExitFullscreen;
const inFull=()=>document.fullscreenElement||document.webkitFullscreenElement;
function setBig(x){
  const slide=x&&!ask&&!INSTALLED;
  big=x;
  root.classList.toggle('big',x);root.classList.toggle('slide',slide);
  $('fullI').setAttribute('d',x?'M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5':'M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5');
  $('full').setAttribute('aria-pressed',x);
  $('full').setAttribute('aria-label',x?'Salir de pantalla completa':'Pantalla completa');
  clearTimeout(swipeT);$('swipe').hidden=!slide;
  if(slide)swipeT=setTimeout(()=>{$('swipe').hidden=true},5000);
  if(!x)scrollTo(0,0);
  remeasure();
}
$('full').onclick=()=>{
  const x=!big;setBig(x);
  try{const q=x?ask&&ask.call(root):inFull()&&leave.call(document);if(q&&q.catch)q.catch(()=>{})}catch(e){}
};
for(const n of ['fullscreenchange','webkitfullscreenchange'])document.addEventListener(n,()=>{if(big&&!inFull())setBig(false);else remeasure()});

async function awake(){try{if(S.running&&!document.hidden&&navigator.wakeLock)await navigator.wakeLock.request('screen')}catch(e){}}
document.addEventListener('visibilitychange',awake);
on('enter',awake);
setBig(false);
