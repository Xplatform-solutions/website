# XPlatform Solutions — Frontend Website

A responsive React 18 + Vite frontend for XPlatform Solutions.

## Run locally
1. Install Node.js 18+.
2. Extract the project.
3. Run `npm install`.
4. Run `npm run dev`.
5. Open the local URL printed by Vite.

## Production build
Run `npm run build`. Vite creates `dist/`, then `scripts/prerender-services.mjs` writes static, crawlable HTML for the six service landing pages under `dist/services/`.

## Main source locations
- Homepage composition: `src/components/App.jsx`.
- Reusable page sections: `src/components/`.
- Homepage and service SEO metadata/schema: `src/seo/`.
- Service page copy and related-service links: `src/seo/serviceContent.js`.
- Sitemap, robots and 404 document: `public/`.
- Static service-page generation: `scripts/prerender-services.mjs`.
- Optional AWS/Caddy server example: `deployment/Caddyfile.example`.

## Customisation
- Update the company domain and canonical host in `index.html`, `src/seo/metadata.js`, `src/seo/SeoHead.jsx`, `scripts/prerender-services.mjs`, `public/robots.txt`, `public/sitemap.xml` and the Caddy example if the production domain differs.
- Update contact details in `src/components/Contact.jsx`, `src/components/Footer.jsx`, `src/seo/SeoHead.jsx` and the prerender script.
- Update service copy in `src/seo/serviceContent.js`.
- Update portfolio content and screenshots in `src/components/Work.jsx` and `public/projects/`.

## Contact form
The contact form currently posts to a Google Apps Script endpoint. It uses `no-cors`, so the browser cannot confirm whether the remote script stored the enquiry. A verified success response is needed before treating a client-side submit event as a confirmed lead conversion.

## Animation
GSAP + ScrollTrigger power entrance/reveal and ambient animations. Swiper powers the project carousel. Existing reduced-motion styles and touch-device cursor fallback are retained.

## SEO deployment note
Deploy the complete `dist/` folder. Configure the web server to serve nested `index.html` files, redirect `www` to the selected canonical host, enforce HTTPS and return `404.html` with HTTP status 404 for missing paths. Submit `https://xplatformsolutions.com/sitemap.xml` to Google Search Console only after confirming that the canonical domain is correct and deployed.
