# Mahesh Shinde — Portfolio Landing Page

A single-page portfolio landing page for [maheshshinde.com](https://www.maheshshinde.com/), built with React, TypeScript, Vite, and Tailwind CSS v4. Ships as a static site with a light/dark mode toggle and vibrant gradient accents.

## Stack

- **Vite + React + TypeScript** — fast dev server, tiny production build
- **Tailwind CSS v4** — utility styling, theme tokens in `src/styles/theme.css`
- **lucide-react** — icons
- No backend, no database, no API calls — everything renders client-side from static content in `src/app/App.tsx`

## Running locally

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # outputs static site to dist/
```

The production build is a handful of static files (`dist/index.html`, one JS bundle, one CSS bundle — currently ~52 KB JS and ~15 KB CSS gzipped). That's what makes the hosting strategy below effectively free.

## Deployment strategy (cost-effective, using your existing domain)

**Recommended: Cloudflare Pages.** Free tier includes unlimited bandwidth, global CDN, automatic HTTPS, and Git-based deploys — there is no paid tier needed for a static portfolio site. The only recurring cost is the domain renewal you're already paying.

1. **Push this repo to GitHub** (already done — this branch is `claude/portfolio-landing-page-ypch4f`).
2. **Connect Cloudflare Pages to the repo:**
   - Cloudflare dashboard → *Workers & Pages* → *Create* → *Pages* → *Connect to Git*
   - Select this repository and branch (`main` for production).
   - Build settings:
     - Framework preset: `Vite`
     - Build command: `npm run build`
     - Build output directory: `dist`
   - Deploy. Cloudflare gives you a free `*.pages.dev` URL immediately.
3. **Point your existing domain at it:**
   - If your domain's nameservers are already on Cloudflare: open the Pages project → *Custom domains* → *Set up a custom domain* → enter `maheshshinde.com` (and `www`). Cloudflare provisions the DNS record and SSL certificate automatically — usually live within minutes.
   - If your domain is registered elsewhere (GoDaddy, Namecheap, etc.) and you don't want to move nameservers: add a `CNAME` record at your registrar pointing `www` (or `@`, if supported) to `<project-name>.pages.dev`, then add the same custom domain in the Pages dashboard so Cloudflare can issue the SSL cert.
4. **Every future push to `main` auto-deploys.** Pushes to other branches/PRs get their own preview URL for free, so you can review changes before merging.

### Why this over alternatives

| Option | Cost | Notes |
|---|---|---|
| **Cloudflare Pages** (recommended) | $0/mo | Unlimited bandwidth, fastest global CDN, easiest DNS if domain moves to Cloudflare (also free) |
| Vercel / Netlify free tier | $0/mo (capped bandwidth, generous for a portfolio) | Equally simple Git-based deploys, great if you already use one of them |
| GitHub Pages | $0/mo | Simplest if you want zero third-party signup beyond GitHub; custom domain via `CNAME` file + DNS record |
| Traditional VPS/server | ~$5+/mo | Unnecessary here — there's no backend or dynamic content to justify running a server |

Since the site is fully static, there is no server to patch, scale, or pay for — CDN hosting is both the cheapest and the most reliable option.

## Content

Copy is based on Mahesh Shinde's public profile (11+ years in UX/product design, 5+ years at Amazon Web Services on AWS Industry Products/Automotive, developer tooling, ADAS simulation, AWS Marketplace trust & safety). Update `src/app/App.tsx` (`PROJECTS`, `EXPERIENCE`, `SKILLS`, `CONTACT_LINKS`) with more specific project details, case studies, or a real contact email as they become available.
