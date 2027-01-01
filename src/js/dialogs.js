import {$} from './state.js';
// Opens and closes sheets, also on iOS before 15.4, which lacks <dialog>
export function open(id){const d=$(id);if(d.showModal)d.showModal();else{d.classList.add('poly');d.setAttribute('open','')}}
export function close(id){const d=$(id);if(d.close)d.close();else d.removeAttribute('open')}
for(const id of ['hist','ask'])$(id).addEventListener('click',e=>{if(e.target===$(id))close(id)});
