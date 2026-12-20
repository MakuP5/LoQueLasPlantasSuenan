export function controls(engine,mapping,palettes){
 const $=id=>document.getElementById(id),audio=$('audio'),status=$('status'),play=$('playAudio');
 let scene=null,filename='',starting=false;
 function report(err){status.textContent='No se pudo iniciar: '+(err.message||err)+'. Pulsa Reproducir o prueba otro MP3/WAV.';}
 async function start(){
  if(!audio.src||starting)return;
  starting=true;
  try{
   // Both calls occur within the same user gesture, before any await.
   const resume=engine.init();
   const playback=audio.play();
   await Promise.all([resume,playback]);
   status.textContent='Reproduciendo · '+filename;
  }catch(err){report(err);}finally{starting=false;}
 }
 $('file').addEventListener('change',e=>{
  const file=e.target.files[0];if(!file)return;
  try{engine.load(file);filename=file.name;mapping.reset();play.disabled=false;status.textContent='Archivo cargado · '+filename+' · pulsa Reproducir';}catch(err){report(err);}
 });
 play.onclick=()=>{if(audio.paused)start();else audio.pause();};
 audio.addEventListener('play',()=>{engine.init().catch(report);play.textContent='❚❚ Pausar canción';});
 audio.addEventListener('playing',()=>{status.textContent='Reproduciendo · '+filename;});
 audio.addEventListener('pause',()=>{play.textContent='▶ Reproducir canción';if(filename)status.textContent='En pausa · '+filename;});
 audio.addEventListener('ended',()=>{play.textContent='▶ Reproducir canción';status.textContent='Canción finalizada · '+filename;});
 audio.addEventListener('error',()=>{status.textContent='Error de audio ('+(audio.error?.code||'?')+'). Prueba un MP3 o WAV compatible.';});
 $('palette').onchange=e=>scene?.palette(palettes[e.target.value]);
 $('reset').onclick=()=>mapping.reset();
 async function exit(){document.body.classList.remove('present');if(document.fullscreenElement)await document.exitFullscreen().catch(()=>{});}
 $('present').onclick=async()=>{document.body.classList.add('present');try{await document.documentElement.requestFullscreen();}catch{}};
 $('exit').onclick=exit;addEventListener('keydown',e=>{if(e.key==='Escape')exit();});
 document.addEventListener('fullscreenchange',()=>{if(!document.fullscreenElement)document.body.classList.remove('present');});
 return {attachScene:s=>{scene=s;scene.palette(palettes[$('palette').value]);},settings:()=>({s:+$('sensitivity').value,c:+$('complexity').value,b:+$('bloom').value}),meters:f=>['bass','mid','treble'].forEach(k=>$(k).value=f[k])};
}
