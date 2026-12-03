# AB Spare Parts

Responsive automotive catalogue and quotation website for AB Spare Parts, Dubai, UAE.

React, TypeScript, Vite, Tailwind CSS, React Router and Lucide icons. GitHub Pages deployment is automated from main.

## Run

Use Node.js 22 or newer, then run `npm ci`, `npm test`, `npm run build`, and `npm run dev`. If the Windows sandbox blocks Vite dependency optimization, use `npm run build` then `npx vite preview --configLoader runner`.

## Business configuration

Edit `src/data/catalogue.ts` to supply verified contact details and catalogue records. The initial 168 component records are demonstrations with sample identifiers, no prices, no confirmed availability and no verified compatibility. Component images are illustrations. Hero photograph: [Unsplash](https://unsplash.com/photos/1486262715619-67b85e0b08d3).

Enquiries prepare downloadable text drafts until a secure endpoint is configured. No backend, permanent enquiry storage, payments, admin authentication or photo uploads are enabled. To enable the endpoint, implement server-side validation, spam protection, consent handling and a retention policy. Uploads require private storage, validated file types and sizes, malware scanning and access controls. Never put secrets in this frontend.

WhatsApp links become available with a configured international business number. Real product photographs, OEM references, specifications, brands, compatibility, retail and wholesale prices, MOQ, policies and shipping arrangements must be verified by the business.

## Deployment

Vite base: `/ab-spare-parts/`. Hash routing supports static hosting. Enable Settings → Pages → Source: GitHub Actions. The workflow uses official checkout, setup-node, configure-pages, upload-pages-artifact and deploy-pages actions. GitHub's workflow token may not have permission to enable Pages automatically; a repository administrator must enable it once if needed.

Hash routes work in browsers but have limited search-engine indexing; full per-product SEO would require pre-rendered clean URLs or server hosting. The sitemap lists the canonical root only.
