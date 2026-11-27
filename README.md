# Portafolio · Johanne Arriaga

Portafolio personal estático, listo para publicar en GitHub Pages. Construido con HTML, CSS y JavaScript sin dependencias de build.

**Demo local:** abre `index.html` o ejecuta `python3 -m http.server 8000` y visita `http://localhost:8000`.

## Contenido

- Hero animado con retrato, chips flotantes y tarjeta de código.
- Sobre mí, trayectoria y formación.
- 8 proyectos filtrables con modal de detalles.
- Skills organizadas por área.
- Sección del laboratorio 3D (Ctrl + J Studios).
- Contacto, copia de correo y descarga del CV.
- Tema oscuro/claro persistente, animaciones al hacer scroll, cursor glow y navegación responsive.

## Estructura

```text
.
├── index.html
├── assets/
│   ├── css/styles.css
│   ├── js/main.js
│   ├── img/avatar.jpg
│   ├── img/og-image.png
│   ├── favicon.svg
│   └── Johanne-Arriaga-CV.pdf
├── .github/workflows/pages.yml
├── .nojekyll
└── README.md
```

## Publicar en GitHub Pages

### Opción A — GitHub Actions (recomendada)

1. Crea un repositorio en GitHub llamado `pageCv` (o ajusta la URL canónica en `index.html`).
2. Desde esta carpeta:

```bash
git init
git add .
git commit -m "Portafolio Johanne Arriaga"
git branch -M main
git remote add origin https://github.com/Johanne2000/pageCv.git
git push -u origin main
```

3. En GitHub ve a **Settings → Pages** y selecciona **Source: GitHub Actions**.
4. El workflow `.github/workflows/pages.yml` publicará el sitio en cada push a `main`.
5. Tu sitio quedará en `https://johanne2000.github.io/pageCv/`.

### Opción B — Deploy desde rama

En **Settings → Pages**, elige **Deploy from a branch**, rama `main` y carpeta `/ (root)`. El archivo `.nojekyll` ya está incluido para que GitHub Pages no procese el sitio con Jekyll.

## Personalización

- **Textos, proyectos y enlaces:** `index.html`.
- **Datos de los modales de proyecto:** objeto `PROJECTS` en `assets/js/main.js`.
- **Colores y estilos:** variables CSS al inicio de `assets/css/styles.css`.
- **CV:** reemplaza `assets/Johanne-Arriaga-CV.pdf`.
- **Retrato:** reemplaza `assets/img/avatar.jpg` (idealmente vertical, 4:5).
- **Imagen para redes:** reemplaza `assets/img/og-image.png` (1200 × 630).
- **URL canónica y Open Graph:** actualiza las etiquetas `canonical`, `og:url`, `og:image` y `twitter:image` en `index.html` si cambia el nombre del repositorio o el dominio.

## Notas

- El sitio usa Google Fonts; si no hay conexión, cae en fuentes del sistema.
- Respeta `prefers-reduced-motion` y es navegable con teclado.
- No requiere `npm install` ni proceso de compilación.
