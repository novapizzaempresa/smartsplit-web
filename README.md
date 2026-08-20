# SmartSplit Web

Sitio oficial de [SmartSplit](https://smartsplit.es) — Next.js 16, TypeScript, Tailwind CSS, Framer Motion.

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
| `NEXT_PUBLIC_SITE_URL` | URL canónica (SEO, sitemap, OG). Por defecto `https://smartsplit.es` |
| `NEXT_PUBLIC_SUPABASE_URL` | URL del proyecto Supabase (mismo que la app móvil) |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Anon key pública de Supabase |

No uses `SUPABASE_SERVICE_ROLE_KEY` en este proyecto. El borrado de cuentas lo realiza la Edge Function `delete-account`.

### Supabase Auth (eliminar cuenta)

En el dashboard de Supabase → Authentication → URL Configuration, añade:

- Site URL: `https://smartsplit.es`
- Redirect URLs:
  - `https://smartsplit.es/**`
  - `https://smartsplit.es/eliminar-cuenta`
  - `http://localhost:3000/**`
  - `http://localhost:3000/eliminar-cuenta`

### Deploy

- **Vercel**: importar el repo; `output: standalone` es compatible.
- **Coolify**: usar el `Dockerfile` incluido (`output: standalone`). Pasa las `NEXT_PUBLIC_*` como build args/env en el build.

## Estructura

- `app/[locale]/` — páginas (home, privacy, terms, premium, contact, eliminar-cuenta)
- `components/sections/` — secciones de la landing
- `messages/` — traducciones ES/EN (mismo estilo de claves anidadas que la app)
- `content/legal/` — Markdown legal canónico (no duplicar en código)
- `i18n/` — routing next-intl alineado con SmartSplit (`es` default)

## Legales

Los documentos se cargan desde `content/legal/*.md` (copiados desde la app móvil). Editar el Markdown actualiza `/privacy`, `/terms` y el bloque legal de `/premium`.
