# Catálogo de Pinturas Famosas (Nuxt 3 + @nuxt/content)

Proyecto académico con tres entidades:
- **Pintura** (principal, archivos `.md` con front‑matter YAML)
- **Artista** (secundaria, archivos `.json` individuales)
- **Museo** (secundaria, archivos `.json` individuales)

## Requisitos
- Node.js 18+
- npm

## Desarrollo local
```bash
npm install
npm run dev
```

## Generar y desplegar (Netlify)
- Ejecuta `npm run generate`
- Sube el repositorio a GitHub
- En Netlify, selecciona el repo y usa:
  - Build command: `npm run generate`
  - Publish directory: `.output/public`
- Alternativamente, deja el `netlify.toml` provisto y Netlify lo detectará.

## Estructura de datos
- `content/paintings/*.md`: entidad principal con 6+ campos
- `content/artists/*.json`: entidad secundaria
- `content/museums/*.json`: entidad secundaria

## Navegación
- Desde una **Pintura** puedes ir a su **Artista** y **Museo**.
- Desde un **Artista** o **Museo** puedes ver todas las **Pinturas** asociadas.

## Créditos de imágenes
- Todas las imágenes referencian URLs públicas (Wikimedia o sitios oficiales) con obras en dominio público o uso educativo.
