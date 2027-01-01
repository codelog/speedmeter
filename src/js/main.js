import {$,emit} from './state.js';
import './start.js';
import {resetTrip,setTrip} from './trip.js';
import './history.js';
import './alert.js';
import {animate} from './dial.js';
import './settings.js';
import './screen.js';
import {begin} from './gps.js';
$('go').onclick=()=>begin(false);
$('demo').onclick=()=>begin(true);
emit('config');emit('tick');animate();
if(PREVIEW){begin(true);resetTrip({dist:8420,moving:1105,max:24.6,acc:1318000});setTrip('run')}
else if('serviceWorker' in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});
