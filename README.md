# Calendario de Adviento 🎄

Web con 24 casillas (1–24 de diciembre). Cada día solo se puede abrir la casilla de ese día.

## Editar
- **Textos y ajustes:** `dias.js` (nombre, firma, mensajes, fotos).
- **Fotos:** carpeta `fotos/` → `dia01.jpg` … `dia24.jpg`.
- **Probar otro día en tu PC:** en `dias.js` pon `fechaSimulada: "2026-12-10"`.
  ⚠️ Vuelve a ponerlo en `null` antes de subirlo.

## Temas
Cada día tiene un `tema` en `dias.js` y la web entera cambia de aspecto el día que toca:
`navidad`, `magia` (Harry Potter), `polar` (tren a Navidad) y `acogedor` (chimenea y chocolate).
Cada carta se abre con el aspecto de su propio día.

## Subir a GitHub Pages
1. Crea un repositorio en GitHub y sube todos estos archivos.
2. Settings → Pages → Source: *Deploy from a branch* → rama `main`, carpeta `/ (root)`.
3. En 1–2 minutos estará en `https://TU-USUARIO.github.io/NOMBRE-REPO/`.
