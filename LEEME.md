# Mi Historia, Nuestro Legado

Tu web completa, organizada y lista para guardar o enviar como carpeta.

## Abrirla

Haz doble clic en **ABRIR.cmd** o en **index.html**. No hace falta instalar paquetes.
En la portada, pulsa **Reproducir** para entrar al árbol y comenzar la música.

## Crear un enlace temporal

1. Necesitas Node.js instalado y conexión a Internet.
2. Haz doble clic en **COMPARTIR.cmd**.
3. Espera a que aparezca la dirección que termina en **trycloudflare.com** y envíala.
4. Mantén el computador encendido y esa ventana abierta. Al cerrarla, deja de funcionar el enlace.

El enlace usa Cloudflare y no necesita repositorio. Quien tenga la dirección puede ver la web.
La herramienta oficial está incluida en herramientas; no requiere una descarga adicional.
Cada nuevo inicio puede generar otra dirección. El enlace anterior de la conversación no forma parte de estos archivos.

## Dónde está cada cosa

- index.html: portada, regalos, cartas y contenido.
- css/: diseño y adaptación a teléfono.
- js/: botones, galería, música y navegación.
- assets/imagenes/: portada, fondo y fotos usadas; historia y momentos tienen carpetas separadas.
- assets/musica/: la canción de fondo.
- scripts/: inicio del enlace temporal.
- herramientas/: Cloudflare para compartir.
- serve.cjs y public-files.json: servidor y lista de archivos que puede compartir.
- package.json: permite iniciar el servidor con npm start, sin npm install.

No cambies de sitio las carpetas internas: los enlaces usan esas rutas.
La sorpresa de playa es un tiquete simbólico; fecha y destino quedan por acordar.

## Verla mediante servidor local

Abre una terminal en esta carpeta y ejecuta **npm start**. Después entra en **http://127.0.0.1:4180**.
Si ves un mensaje de puerto ocupado y ya abriste COMPARTIR.cmd, ese servidor puede seguir funcionando.
