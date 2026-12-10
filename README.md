# Regalo de cumpleaños

## Personalizar
- Textos, fechas y fotos: `config.js`.
- Fotos: cópialas a `assets/` y pon su ruta en `config.js` (JPG de ~1200 px para que carguen rápido; HEIC de iPhone no sirve).
- Audio: reemplaza `assets/audio.mp3` (el actual es un sonido de ejemplo).
- Las mayúsculas cuentan: `Foto1.JPG` no es lo mismo que `foto1.jpg`.

## Probar
Abre `index.html` en el navegador. Con `index.html?preview=1` se ve la carta antes de tiempo.

## Publicar en GitHub Pages
1. Crea un repositorio y sube todos estos archivos (incluido `.nojekyll`).
2. En el repo: Settings → Pages → Deploy from a branch → `main` / `(root)`.
3. En un par de minutos queda en `https://TU_USUARIO.github.io/NOMBRE_DEL_REPO/`.

## Privacidad
La página es pública para quien tenga el enlace, y el repositorio también si es público.
El candado de la carta es solo visual: su texto está en `config.js`.
No pongas nada que no quieras que otros puedan ver.
