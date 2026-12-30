# PortalMe marketing site

A static [Next.js](https://nextjs.org) site, hosted on GitHub Pages.

## Local development

```bash
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

`pnpm build` writes the static site to `out/`, and `pnpm start` serves that folder locally.

## Deployment

Every push to `main` runs `.github/workflows/deploy-pages.yml`, which builds the site and publishes `out/` to GitHub Pages.

### One-time setup

1. GitHub Pages must be available for the repo: make it public, or use a paid GitHub plan if it stays private.
2. In **Settings > Pages**, set **Source** to **GitHub Actions**.
3. In **Settings > Secrets and variables > Actions > Variables**, add the two required variables below.

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_APP_URL` | PortalMe app origin used by the sign-up and sign-in links, no trailing slash |
| `NEXT_PUBLIC_PRIVACY_CONTACT_EMAIL` | Contact address on the legal pages |

These values are public and are baked in at build time, so re-run the workflow after changing one.

### Custom domain

Set the domain in **Settings > Pages**, add the DNS records GitHub asks for, then re-run the workflow. The base path and share image URLs are read from the Pages settings, so no code change is needed.

## Static hosting limits

There is no server, so server actions, cookies, redirects, rewrites, and `next/image` optimization are unavailable. Use `next/link` for internal links, and wrap `public/` files used in `<img>` with `assetPath()` from `app/lib/site.ts`.
