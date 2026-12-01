# Joey Yu

My [personal site](https://jyu.dev), with blog posts and Today I Learned notes.

## Build and deployment

Use Node 22.22 or newer, then `npm ci` and `npm run build`.
Cloudflare Pages project `jyu-dev` builds the `main` branch using
`npm run build` and publishes `public/` to `jyu.dev` and `www.jyu.dev`.

The `til.jyu.dev` permanent redirect lives in `deploy/til-redirect/`.
Deploy it separately with `wrangler deploy --config deploy/til-redirect/wrangler.jsonc`.
It preserves each request's path and query string.

## Archive and rollback

The previous Astro site is preserved by the annotated Git tag
`archive/pre-til-2026-12-01` (commit `92c5c12fa684f224fa0b233d3611e2b75cd01529`).
Both the old site history and the imported TIL history remain in this repository.

The last Astro production deployment in Cloudflare Pages was
`276e0363-cd6c-40d1-bf6a-f767ea919726`. For an emergency rollback, restore that
Pages deployment. To resume Astro builds, also restore the tagged tree on `main`
and set the Pages build command to `pnpm run build` and output directory to `dist`.
The TIL Worker version before the redirect was
`b572f288-8233-49b1-ba7f-ba715310b218`.
