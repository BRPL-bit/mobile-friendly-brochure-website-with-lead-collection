# Codename Monopoly: Project Website

A fast, mobile-friendly static site built with [Astro](https://astro.build). It builds to plain HTML/CSS/JS in `dist/` and needs no server, so it runs on **GitHub + Cloudflare Pages**.

- **One file to edit:** all text, prices, contact details, SEO, GA4 and lead-form settings are in `src/data/content.ts`.
- **Leads go to Google Sheets** through a Google Apps Script web app (`google-apps-script/Code.gs`).
- **SEO:** semantic HTML, meta, Open Graph, Twitter cards, canonical tags, JSON-LD (WebSite, Organization, RealEstateAgent/LocalBusiness, Place, Service, FAQPage), plus `robots.txt` and `sitemap.xml`.
- **GA4:** one Measurement ID. These events are tracked: `generate_lead`, `enquiry_open`, `call_click`, `whatsapp_click`, `email_click`, `directions_click`, `map_load` and `view_image`.

## Folder structure

```
mobile-friendly-brochure-website-with-lead-collection/
├── astro.config.mjs            # build settings (static output → dist/)
├── wrangler.jsonc              # Cloudflare deploy config (serves dist/)
├── package.json
├── tsconfig.json
├── .nvmrc                      # Node 22 (Cloudflare Pages uses it)
├── .env.example                # optional env vars (GA4 ID, leads URL)
├── .gitignore
├── README.md
├── google-apps-script/
│   └── Code.gs                 # paste into Google Sheets → Extensions → Apps Script
├── public/                     # copied as-is into dist/
│   ├── _headers                # Cloudflare caching + security headers
│   ├── robots.txt              # ← swap example.com
│   ├── sitemap.xml             # ← swap example.com
│   ├── favicon.svg
│   ├── apple-touch-icon.png
│   └── images/
│       ├── hero-1920.webp, hero-960.webp, og-image.jpg, location-map.webp, rera-qr.png
│       ├── amenities/   (9 images)
│       ├── gallery/     (6 images)
│       ├── plans/       (9 plans + thumbnails)
│       └── brand/       (project logo SVGs, developer logos)
└── src/
    ├── data/
    │   └── content.ts          # ★ EDIT THIS: all text, prices, contacts, SEO, GA4, form
    ├── layouts/
    │   └── BaseLayout.astro    # <html>, <head>, header/footer wrapper
    ├── components/
    │   ├── SeoHead.astro       # title, meta, OG, Twitter, canonical, JSON-LD
    │   ├── Analytics.astro     # GA4 gtag.js
    │   ├── Header.astro, Footer.astro, StickyCta.astro, CookieBanner.astro
    │   ├── Hero.astro          # 1. Banner (+ enquiry form)
    │   ├── Highlights.astro    # 2. Project highlights + write-up
    │   ├── Amenities.astro     # 3. Amenities
    │   ├── Gallery.astro       # 4. Project gallery
    │   ├── Plans.astro         # 5. Unit plans & master plan (lead-gated)
    │   ├── CostSheet.astro     # 6. Cost sheet
    │   ├── Connectivity.astro  # 7. Connectivity
    │   ├── LocationMap.astro   # 8. Location map (+ click-to-load Google Map)
    │   ├── Rera.astro          # 9. RERA QR
    │   ├── Developer.astro     # 10. About developer
    │   ├── Faq.astro, ContactSection.astro
    │   ├── Disclaimer.astro    # 11. Disclaimer
    │   ├── LeadForm.astro, EnquiryModal.astro, Lightbox.astro, LegalPage.astro, Icon.astro
    ├── pages/
    │   ├── index.astro                 # home (sections in order)
    │   ├── privacy-policy.astro
    │   ├── cookie-policy.astro
    │   ├── terms-and-conditions.astro
    │   ├── thank-you.astro             # post-submit conversion page (noindex)
    │   └── 404.astro
    ├── scripts/main.ts         # forms → Sheets, popup, lightbox, tabs, map, cookies
    └── styles/global.css       # design (colours at the top)
```

## 1. Run locally

```bash
npm install
```

```bash
npm run dev
```

Open http://localhost:4321. Run `npm run build` to create `dist/`.

## 2. Deploy: GitHub + Cloudflare

The repository includes `wrangler.jsonc`, which tells Cloudflare to serve the built `dist/` folder. Either Cloudflare setup works:

**A. Workers (Cloudflare's current default: Workers & Pages → Create → Import a repository)**
- Build command: `npm run build`
- Deploy command: `npx wrangler deploy`
- Root directory: `/`

**B. Pages (Workers & Pages → Create → Pages → Connect to Git)**
- Framework preset: **Astro**
- Build command: `npm run build`
- Build output directory: `dist`

Then:
1. Optional: under **Settings → Variables and Secrets** (build variables), add `PUBLIC_GA4_ID` and `PUBLIC_LEADS_ENDPOINT`. These override `content.ts`.
2. Add your domain under **Domains & Routes** (Workers) or **Custom domains** (Pages).

Every `git push` to `main` redeploys automatically.

## 3. Lead form → Google Sheets (one-time, about 5 minutes)

1. Open the leads spreadsheet (already set in `Code.gs` → `SPREADSHEET_ID`), then go to **Extensions → Apps Script**.
2. Paste in all of `google-apps-script/Code.gs` and save. If you want an email for every lead, set `NOTIFY_EMAIL`.
3. Click **Deploy → New deployment → Web app**. Set *Execute as*: **Me** and *Who has access*: **Anyone**, then click **Deploy** and authorise.
4. Copy the **Web app URL** (it ends in `/exec`) into `src/data/content.ts → leads.endpoint`.
5. Push. Submit a test lead and a row should appear in the **Codename Monopoly** tab (created automatically if it doesn't exist).

The sheet gets these columns: Timestamp, Name, Phone, Email, Interest, Budget, Message, Source (which form or button), Page, Referrer, UTM source/medium/campaign/term/content, GCLID, FBCLID, Consent, Client Time.

> If you change `Code.gs` later, go to **Deploy → Manage deployments → ✏️ → Version: New version → Deploy**. That keeps the same URL.

## 4. GA4

Replace `G-XXXXXXXXXX` once in `src/data/content.ts` (line ~34), or set the `PUBLIC_GA4_ID` env var. While the placeholder is in place, no GA script loads.
In GA4, go to **Admin → Events** and mark `generate_lead` as a **Key event** (conversion).

## 5. Quick edit guide (all in `src/data/content.ts`)

| What to change | Where (line ≈) |
|---|---|
| Live domain (canonical, OG, schema) | `site.url` (20). Also change it in `public/robots.txt` and `public/sitemap.xml` |
| Project logo | `brand` (just below `site`). Files: `public/images/brand/monopoly-logo.svg` (light backgrounds), `monopoly-logo-light.svg` (dark backgrounds) |
| GA4 Measurement ID | `analytics.ga4Id` (34) |
| Google Sheets URL | `leads.endpoint` (43) |
| Pop-up delay / dropdown options / consent text | `leads` (42–57) |
| **Phone, WhatsApp, email, address** | `contact` (63–80) |
| Your company name, agent RERA no. | `operator` (85–93) |
| SEO title / description / keywords | `seo.home` (98–111) |
| Banner text, price teaser, buttons | `hero` (127–144) |
| Highlights, stats, feature list | `highlights` (147–178) |
| Amenities | `amenities` (181–198) |
| Gallery images and captions | `gallery` (201–215) |
| Floor plans and tabs, lock on/off (`gated`) | `plans` (218–252) |
| **Prices / cost sheet rows** | `costSheet.rows` (259) |
| Connectivity times | `connectivity` (277) |
| Google Map embed / directions | `location` (357) |
| **RERA number / QR** | `rera.registrationNo` and `rera.projectUrl`. QR image: `public/images/rera-qr.png` |
| Developer text and stats | `developer` (383) |
| FAQs | `faqs` (405) |
| Disclaimer | `disclaimer` (451) |
| Footer text | `footer` (462) |
| Cookie banner behaviour | `cookieBanner` (475) |
| Privacy / Cookie / Terms text | `legalPages` (489) |

Line numbers shift slightly as you edit. Search for the section name, e.g. `export const costSheet`.

**Images:** put a new file in `public/images/...` and point to it as `'/images/...'` in `content.ts`. WebP around 1600 px wide keeps the site fast.
