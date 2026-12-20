// Audio stays local to the browser. One MediaElementSource per audio element.
export function bandEnergy(data,sampleRate,fftSize,low,high){
  const start=Math.max(1,Math.ceil(low*fftSize/sampleRate));
  const end=Math.min(data.length-1,Math.floor(high*fftSize/sampleRate));
  let sum=0,n=0;for(let i=start;i<=end;i++){sum+=(data[i]/255)**2;n++;}
  return n?Math.sqrt(sum/n):0;
}
export function createMusic({onFlight}){
  const $=id=>document.getElementById(id),player=$('music-player'),file=$('music-file');
  const state=$('music-state'),gain=$('music-gain'),enabled=$('music-reactive');
  let context,analyser,source,bins,url,hasTrack=false,failed=false;
  const pulse={bass:0,mid:0,treble:0};
  function toggleUI(force){const hidden=typeof force==='boolean'?force:!document.body.classList.contains('ui-hidden');document.body.classList.toggle('ui-hidden',hidden);$('music-show').hidden=!hidden;}
  async function connect(){
    if(!context){context=new (window.AudioContext||window.webkitAudioContext)();analyser=context.createAnalyser();analyser.fftSize=4096;analyser.smoothingTimeConstant=.65;analyser.minDecibels=-85;analyser.maxDecibels=-15;source=context.createMediaElementSource(player);source.connect(analyser);analyser.connect(context.destination);bins=new Uint8Array(analyser.frequencyBinCount);}
    if(context.state!=='running')await context.resume();
  }
  file.addEventListener('change',async()=>{
    const selected=file.files?.[0];if(!selected)return;
    player.pause();if(url)URL.revokeObjectURL(url);url=URL.createObjectURL(selected);player.src=url;hasTrack=true;failed=false;$('track-name').textContent=selected.name;
    state.textContent='Audio listo';
    try{await connect();await player.play();}catch(e){state.textContent='Pulsa ▶ en el reproductor';console.warn(e);}
  });
  player.addEventListener('play',async()=>{try{await connect();state.textContent='En reproducción';}catch(e){failed=true;state.textContent='No se pudo analizar el audio';console.error(e);}});
  player.addEventListener('pause',()=>{if(hasTrack&&!failed)state.textContent='Pausa';});
  player.addEventListener('ended',()=>state.textContent='Fin de la canción');
  player.addEventListener('error',()=>{failed=true;state.textContent='Formato de audio no compatible';});
  gain.addEventListener('input',()=>$('gain-value').value=Number(gain.value).toFixed(1));
  $('music-flight').addEventListener('click',onFlight);
  $('music-hide').addEventListener('click',()=>toggleUI(true));$('music-show').addEventListener('click',()=>toggleUI(false));
  $('music-fullscreen').addEventListener('click',async()=>{try{if(document.fullscreenElement){await document.exitFullscreen();toggleUI(false);}else{await document.documentElement.requestFullscreen();toggleUI(true);}}catch(e){state.textContent='Pantalla completa no disponible';}});
  document.addEventListener('fullscreenchange',()=>{if(!document.fullscreenElement)toggleUI(false);});
  window.addEventListener('pagehide',e=>{if(!e.persisted){if(url)URL.revokeObjectURL(url);context?.close();}});
  let meterTime=0;
  return {get hasTrack(){return hasTrack;},toggleUI,ready(){$('music-flight').disabled=false;},update(dt){
    const active=analyser&&context.state==='running'&&!player.paused&&!player.ended&&!failed;
    if(active)analyser.getByteFrequencyData(bins);
    const ranges={bass:[35,180],mid:[180,2200],treble:[2200,12000]};
    const smoothing=1-Math.exp(-Math.max(0,dt)*5);
    for(const [key,[low,high]] of Object.entries(ranges)){
      const level=active?Math.min(1,bandEnergy(bins,context.sampleRate,analyser.fftSize,low,high)*Number(gain.value)):0;
      pulse[key]+=(level-pulse[key])*smoothing;
    }
    meterTime+=dt;if(meterTime>.08){meterTime=0;for(const key of Object.keys(pulse))$(key).value=pulse[key];}
    return enabled.checked?pulse:{bass:0,mid:0,treble:0};
  }};
}
