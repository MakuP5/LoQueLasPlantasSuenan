// Dynamic import also reports CDN/module loading failures.
import('./main.js').then(({startExperiment})=>startExperiment()).catch(error=>{
 console.error(error);const status=document.querySelector('#status');status.hidden=false;
 status.textContent=`No se pudo iniciar el mundo 3D: ${error.message}. Usa Chrome/Edge actualizado, HTTPS y WebGPU activo.`;
});
