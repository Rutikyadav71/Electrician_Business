# Rutik Yadav Electrician

## Run (Node 20.19+ or 22.12+)
    npm install
    npm run dev       # local development
    npm run build     # output in dist/
    npm run preview   # test the build

## Configure
Edit `src/config/business.ts`, then rebuild.
- Set `siteUrl` after the first deploy and redeploy. This enables the canonical URL and sitemap.xml.
- Set `googleUrl` to show your Google Business Profile link.
- Photo: put a compressed square image you own (or are licensed to use) in `public/` and set `heroImage`.
- The About paragraph and FAQs are in `src/App.tsx`.

## Deploy free
Push to GitHub, then either:
- **Vercel:** Add New Project, import the repo, keep the Vite preset, Deploy. (Check current plan terms: the free Hobby plan is for non-commercial use.)
- **Cloudflare Pages:** connect the repo, build command `npm run build`, output directory `dist`.

## Before going live
Match name, phone, hours and areas with your Google Business Profile, test call and WhatsApp on a phone, and remove services you are not authorised to provide.
