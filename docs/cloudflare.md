# Despliegue en Cloudflare Workers

La web se publica en Cloudflare Workers con el adaptador
[OpenNext](https://opennext.js.org/cloudflare) (`@opennextjs/cloudflare`).

## Worker

- Nombre: `wonlyspain` (debe coincidir con `name` en `wrangler.jsonc`).
- Repositorio conectado con Workers Builds: cada push a la rama de producción
  compila y despliega; las demás ramas suben una versión de vista previa.
- Comando de build: `npx opennextjs-cloudflare build`
- Comando de deploy: `npx wrangler deploy`
- Comando de versión (previews): `npx wrangler versions upload`

## Variables

Las `NEXT_PUBLIC_*` se graban en el código al compilar, así que tienen que
estar en **Builds → Variables and secrets**. Las de servidor van en
**Runtime variables and secrets**.

| Variable | Build | Runtime |
| --- | --- | --- |
| `NEXT_PUBLIC_SUPABASE_URL` | Sí | Sí |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Sí | Sí |
| `NEXT_PUBLIC_SITE_URL` | Sí | Opcional |
| `SUPABASE_SERVICE_ROLE_KEY` | — | Sí (secreto) |
| `ADMIN_PASSWORD` | — | Solo para `/wonly-panel` (secreto) |
| `ADMIN_SESSION_SECRET` | — | Solo para `/wonly-panel` (secreto) |

Sin `ADMIN_PASSWORD` el panel rechaza cualquier inicio de sesión.

## Comandos locales

- `pnpm dev`: desarrollo con Next.js.
- `pnpm preview`: compila y ejecuta la web con el runtime de Workers
  (variables en `.dev.vars`, que no se sube al repositorio).
- `pnpm deploy`: compila y despliega desde tu equipo (requiere `wrangler login`).

## Límites a tener en cuenta (plan gratuito de Workers)

- Cada archivo estático debe pesar menos de 25 MiB. Los vídeos grandes hay que
  recomprimirlos o servirlos desde R2.
- Máximo 20.000 archivos estáticos por versión.
- El Worker comprimido debe ocupar menos de 3 MB.
- `images.unoptimized` está activado: las imágenes de `public/` ya son WebP
  optimizadas y se sirven tal cual.
