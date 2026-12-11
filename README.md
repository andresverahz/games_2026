# Juegos terminados · 2026

Sitio estático (HTML, CSS y JS sin dependencias) con los videojuegos que terminé este año.

## Publicar en GitHub Pages

1. Crea un repositorio y sube estos archivos a la rama `main`.
2. En el repositorio ve a **Settings → Pages**.
3. En **Source** elige **Deploy from a branch**, rama `main`, carpeta `/ (root)`.
4. El sitio queda en `https://<tu-usuario>.github.io/<repositorio>/`.

## Añadir o editar juegos

Edita el arreglo `GAMES` al inicio de `app.js` y coloca la carátula en `covers/`.

Cada juego tiene un `id`, que también es el nombre de su carpeta de capturas en `shots/<id>/`:

- `1.jpg`, `2.jpg`… son las capturas grandes (1280 px de ancho).
- `1-t.jpg`, `2-t.jpg`… son las miniaturas (360 px de ancho).
- `shots` en `GAMES` indica cuántas capturas hay.

El detalle de un juego se puede enlazar directamente con `#<id>`, por ejemplo `index.html#hades`.

## Créditos de imágenes

Las carátulas y capturas son propiedad de sus respectivos editores. Las carátulas se obtuvieron de Wikipedia e IGDB. Las capturas se obtuvieron de las páginas de Steam y, para los juegos de Nintendo, de IGDB.
