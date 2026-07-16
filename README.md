# SmartSplit Web

Sitio oficial de [SmartSplit](https://smartsplit.app) — Next.js 16, TypeScript, Tailwind CSS, Framer Motion.

## Desarrollo

```bash
npm install
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000). El proxy redirige al locale (`/es` o `/en`).

## Producción

```bash
npm run build
npm start
```

### Variables

| Variable | Descripción |
|----------|-------------|
| `NEXT_PUBLIC_SITE_URL` | URL canónica (SEO, sitemap, OG). Por defecto `https://smartsplit.app` |

### Deploy

- **Vercel**: importar el repo; `output: standalone` es compatible.
- **Coolify**: usar el `Dockerfile` incluido (`output: standalone`).

## Estructura

- `app/[locale]/` — páginas (home, privacy, terms, premium, contact)
- `components/sections/` — secciones de la landing
- `messages/` — traducciones ES/EN (mismo estilo de claves anidadas que la app)
- `content/legal/` — Markdown legal canónico (no duplicar en código)
- `i18n/` — routing next-intl alineado con SmartSplit (`es` default)

## Legales

Los documentos se cargan desde `content/legal/*.md` (copiados desde la app móvil). Editar el Markdown actualiza `/privacy`, `/terms` y el bloque legal de `/premium`.
