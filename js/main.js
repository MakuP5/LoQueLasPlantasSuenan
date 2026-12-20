import {AudioEngine} from './core/audio.js';
import {DreamMapping} from './core/mapping.js';
import {controls} from './ui/controls.js';
import {palettes} from '../config/palettes.js';
import {FallbackScene} from './scenes/fallback.js';
const stage=document.querySelector('#stage'), status=document.querySelector('#visualStatus');
const audio=new AudioEngine(document.querySelector('#audio')),mapping=new DreamMapping(),ui=controls(audio,mapping,palettes);
let scene,last=performance.now(),start=last,mode='2D',loading=false;
function fallback(message){stage.replaceChildren();scene=new FallbackScene(stage);ui.attachScene(scene);mode='2D';status.textContent=message;}
fallback('Canvas 2D activo · cargando Three.js…');
async function three(){if(loading||mode==='3D')return;loading=true;let candidate;const holder=document.createElement('div');try{const {SeedScene}=await import('./scenes/seed.js');candidate=new SeedScene(holder);candidate.update(0,{bass:0,mid:0,treble:0,energy:0,growth:.18},.75,.7);scene.dispose?.();stage.replaceChildren(...holder.childNodes);scene=candidate;ui.attachScene(scene);mode='3D';status.textContent='Three.js / WebGL activo';}catch(e){console.error(e);status.textContent='Canvas 2D activo · Three.js: '+e.message;}finally{loading=false;}}
function frame(now){requestAnimationFrame(frame);const dt=Math.min(.05,(now-last)/1000);last=now;try{const raw=audio.read(),{s,c,b}=ui.settings();const f=mapping.update(raw,dt,s,!audio.el.paused&&!audio.el.ended);ui.meters(f);document.querySelector('#diagnostic').textContent=`${mode} · AudioContext: ${audio.ctx?.state||'sin iniciar'} · RMS: ${raw.energy.toFixed(3)} · ${audio.el.currentTime.toFixed(1)} s`;try{scene.update((now-start)/1000,f,c,b);}catch(e){console.error(e);if(mode==='3D')fallback('Error WebGL: '+e.message+' · Canvas 2D activo');}}catch(e){status.textContent='Error de análisis: '+e.message;console.error(e);}}
requestAnimationFrame(frame);three();
document.querySelector('#retry3d').onclick=three;
