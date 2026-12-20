# Lo que las plantas sueñan — Planeta Semilla v0.1
Prototipo de arte audiovisual generativo. Carga audio local; no hay servidor de archivos ni MIDI real todavía.

## Ejecutar
Abrir la carpeta en VS Code y usar Live Server, o ejecutar `python3 -m http.server 8000` desde esta carpeta y abrir http://localhost:8000. Se necesita internet para Three.js 0.170.0 (CDN jsDelivr) y navegador con WebGL 2. No abrir index.html mediante file://. Para GitHub Pages, subir el contenido de esta carpeta a la raíz del repositorio y activar Pages.

## Arquitectura
- index.html: estructura e import map (versiones fijas).
- css: estilos.
- js/core: análisis Web Audio y mapeo artístico independiente.
- js/objects: planeta, jardín y esporas procedurales.
- js/scenes: escena Three.js, cámara, lunas, bloom.
- js/ui: carga local, parámetros, presentación.
- config: paletas.
- libs: política de dependencias.
- assets y shaders: reservados para extensiones; esta versión genera toda la geometría por código.

El análisis implementa tres bandas, RMS, centroide y flujo espectral; las tres bandas y RMS controlan la escena. Centroide y flujo quedan disponibles para futuras reglas. El crecimiento acumulado depende de medios y energía; se puede reiniciar. La escena mantiene movimiento ambiental en silencio. La proyección es pantalla completa, no calibración geométrica. Las formas de una sesión no son mediciones biológicas.

## Pruebas pendientes
Comprobar en Chrome/Edge con audio real, verificar respuesta de las bandas, cambio de paleta, pantalla completa, FPS y funcionamiento en GitHub Pages. No se ha realizado una prueba de navegador con GPU en este entorno.

## v0.1.1
Selecciona un archivo y pulsa Reproducir canción. El audio y los medidores se inicializan independientemente de Three.js. Los errores gráficos y de audio se muestran por separado.

## v0.1.2
Canvas 2D inmediato como respaldo si falla CDN/WebGL. Diagnóstico de AudioContext, RMS y tiempo. Three.js se carga de forma independiente. Los medidores usan niveles espectrales en dB normalizados.
