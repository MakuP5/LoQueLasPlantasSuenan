# Lo que las plantas sueñan — Jardín abisal v0.2.0
Adaptación audiovisual del experimento 17 (KELP) de Codevember 2026 por mrdoob. Se conserva el código original de geometría, simulación, iluminación, navegación y renderizado. Licencia MIT en LICENSE; documentación técnica original en README-original.md.

## Arranque
Sube el contenido de esta carpeta a la raíz de un repositorio nuevo de GitHub, activa Pages desde main / root y abre su URL HTTPS. También sirve Live Server en localhost. No abras index.html mediante file://. No requiere npm ni compilación; necesita Internet para los módulos CDN fijados por el autor, un navegador con WebGPU y una GPU compatible. No existe fallback WebGL en esta adaptación.

Selecciona un archivo local de audio compatible con el navegador y pulsa reproducir si no arranca automáticamente. El archivo no se sube a ningún servidor. Graves: corrientes y cáusticas; medios: corrientes y rayos; agudos: brillo de partículas. Los controles originales son el punto de partida de la modulación, que vuelve suavemente a cero al pausar. Desmarca Ecosistema reactivo para comparar. El sonido ambiental original se silencia mientras hay una canción seleccionada. Recorrido reinicia la cámara; H alterna los controles; Proyección solicita pantalla completa; Escape sale. Arrastra para mirar y usa WASD/flechas para nadar.

## Cambios
index.html, style.css, bootstrap.js, main.js, marine-snow.js y music.js. Los scripts y pruebas de desarrollo originales no se incluyen en el paquete de publicación. No reemplaza Planeta Semilla; publicar como experiencia separada o en una subcarpeta jardin-abisal.

## Verificación
Comprobación estática de sintaxis JavaScript y prueba de bandas FFT. La ejecución WebGPU completa, audio real y rendimiento deben verificarse en el navegador destino.
