// Start screen, and diagnostics when location is unavailable
import {$,S,emit} from './state.js';
const IOS=/iPhone|iPad|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
export const INSTALLED=navigator.standalone===true||matchMedia('(display-mode: standalone)').matches;
for(const e of document.querySelectorAll('.ver'))e.textContent='Versión '+VERSION;

const STEPS=IOS?INSTALLED?[
  // iOS 26 may deny location to the installed app without asking
  'Borra este ícono de la pantalla de inicio.',
  'Abre la página en Safari y toca Compartir → Añadir a pantalla de inicio.',
  'Antes de tocar Añadir, apaga “Abrir como app web”.',
  'El ícono nuevo la abre en Safari. Toca Iniciar y elige Permitir.'
]:[
  'En la barra de Safari, toca el botón a la izquierda de la dirección → Ajustes del sitio web → Ubicación → Permitir.',
  'En Ajustes → Apps → Safari → Ubicación, elige Preguntar o Permitir. En iOS anteriores: Ajustes → Safari → Ubicación.',
  'En Ajustes → Privacidad y seguridad → Localización → Sitios web de Safari, elige “Al usar la app”.',
  'Cierra Safari por completo y vuelve a abrir la página.'
]:[
  'Activa la ubicación del teléfono.',
  'En Ajustes → Aplicaciones, permite la ubicación precisa a tu navegador y a esta app.',
  'En el navegador, abre los permisos de este sitio y permite Ubicación.',
  'Cierra esta app por completo, ábrela otra vez y toca Iniciar.'
];
export function problem(title,steps,code){
  S.running=false;S.speed=null;
  $('msg').hidden=true;$('err').hidden=false;
  $('errT').textContent=title;$('errL').textContent='';
  for(const t of steps){const li=document.createElement('li');li.textContent=t;$('errL').appendChild(li)}
  $('errC').textContent=`Detalle: ${code} · ${INSTALLED?'instalada':'navegador'} · Versión ${VERSION}`;
  $('go').disabled=false;$('go').textContent='Reintentar';$('start').hidden=false;$('start').scrollTop=0;
  emit('tick');
}
export const denied=code=>problem(IOS&&INSTALLED?'iOS le negó la ubicación a la app instalada':'El teléfono no dio permiso de ubicación',STEPS,code);
export const silent=()=>problem('El teléfono no respondió a la ubicación',STEPS,'sin respuesta en 20 s');
export function asking(){$('go').disabled=true;$('go').textContent='Pidiendo ubicación…'}
export function enter(){
  if(S.running)return;
  S.running=true;
  $('go').disabled=false;$('go').textContent='Iniciar';$('err').hidden=true;$('msg').hidden=false;$('start').hidden=true;
  emit('enter');
}
addEventListener('error',e=>{if(!S.running)problem('La app tuvo un error',['Cierra la app por completo y vuelve a abrirla.','Si sigue igual, manda una captura de esta pantalla.'],e.message)});
