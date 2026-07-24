# Aracely Moreno Countertops — Website

A modern, animation-rich **multi-page** marketing site for **Aracely Moreno Countertops** (Fort Worth, TX). Built as a fast, self-contained static site — no build step, deploy anywhere.

## Pages

| File | Page | Purpose |
|------|------|---------|
| `index.html` | **Home** | Hero + before/after slider, why-us, stats, materials, gallery & reviews teasers, CTA |
| `about.html` | **About** | Story, values, team (Aracely, Maynor, crew), stats |
| `services.html` | **Services** | Residential & commercial, material showcase, 4-step process |
| `gallery.html` | **Gallery** | Filterable portfolio grid + lightbox |
| `reviews.html` | **Reviews** | Social-proof grid (9 reviews) + stats banner |
| `contact.html` | **Contact** | Quote form, contact info, Google map, hours |

All pages share `assets/css/styles.css` and `assets/js/main.js`, with a consistent header/footer and active-page nav state. *(Their original Bestmate site had Home / About / Services / Team / Gallery / Contact — Team is folded into About here, and a dedicated Reviews page was added since the brief emphasizes social proof. Easy to split Team back out if preferred.)*

---

## Quick start

Any static file server works. From this folder:

```bash
python -m http.server 5533
# then open http://127.0.0.1:5533
```

or

```bash
npx serve .
```

Just double-clicking `index.html` also works, though a local server is recommended (some browsers restrict `iframe`/fonts on `file://`).

---

## Tech & structure

```
index.html · about.html · services.html · gallery.html · reviews.html · contact.html
assets/css/styles.css # design system, procedural stone, responsive, reduced-motion
assets/js/main.js      # Lenis smooth scroll, GSAP reveals, widgets (vanilla, no framework)
robots.txt · sitemap.xml
```

Each page carries its own `<title>`, meta description, canonical URL and Open Graph tags; Home and Services also include JSON-LD structured data (LocalBusiness / Service).

- **Animation:** [GSAP + ScrollTrigger](https://greensock.com/) for reveals, [Lenis](https://lenis.darkroom.engineering/) for inertial smooth scroll — both via CDN.
- **Graceful degradation:** if the CDNs or JS fail to load, reveals fall back to IntersectionObserver + CSS, and every element stays visible and usable. Nothing is ever trapped invisible.
- **Accessibility:** keyboard-operable nav, slider, lightbox and carousel; visible focus rings; `prefers-reduced-motion` fully respected; form labels tied to inputs; skip link.
- **Fonts:** Playfair Display (display), Inter (body), IBM Plex Mono (spec labels) via Google Fonts.

### About the imagery — please read
The stone surfaces (hero, materials, gallery, cards) are **rendered procedurally in CSS/SVG**, not photos. That keeps the site instant-loading and fully self-contained, and every stone slot is built to accept a real photo drop-in. To use real photography:

1. Drop optimized images (WebP + JPG fallback, hero < 300 KB) into `assets/img/`.
2. Replace a `<div class="stone-surface stone-surface--granite"></div>` with, e.g.
   `<img src="assets/img/gallery-kitchen-1.webp" alt="…" loading="lazy" />` — the containers already crop/scale correctly.
3. For the hero before/after, swap the `.reveal-slider__before` and `.reveal-slider__after` inner surfaces for two `<img>` of the *same* kitchen.

> AI image generation was attempted during the build but the Gemini API key hit a hard `limit: 0` quota (billing not enabled). Enable billing on the key (or hand over real project photos) and the same slots can be filled with generated/real imagery.

---

## Before you go live — wire these up

1. **Contact form (required).** The form currently shows a success message locally but does **not** send email yet.
   - Create a free form at [formspree.io](https://formspree.io) using **aracelymorenoncountertops@gmail.com**.
   - In `contact.html`, replace `action="https://formspree.io/f/your-form-id"` with your real endpoint.
   - The JS auto-detects the placeholder; once a real endpoint is set it POSTs for real. A honeypot field is already included for spam.
2. **Google Map / address** — confirm the embed in the Contact section points to the exact location.
3. **Social links** — replace the placeholder `facebook.com` / `instagram.com` hrefs in the Contact card and footer with the real profiles.
4. **Reviews link** — the "Read all 52 reviews" link points to a Google search; swap for the direct Google Business review URL.
5. **Domain** — update the canonical URL, `og:url`, `sitemap.xml`, and schema `url`/`image` from `aracelymorenocountertops.com` to the final domain.
6. **Analytics** — add your Google Analytics / Plausible snippet before `</head>`.
7. **Legal** — Privacy / Terms footer links are placeholders (`#`); point them at real pages.

---

## Content reference (verify before launch)

- **Phone:** (817) 298-1743 · `tel:+18172981743`
- **Email:** aracelymorenoncountertops@gmail.com
- **Address:** 1000 NW 28th St, Fort Worth, TX 76164
- **Hours:** 9:00 AM – 5:00 PM, 7 days a week
- **Rating:** 4.7★ (52 reviews)

> Testimonial names/cities beyond the two verbatim quotes from the brief are illustrative placeholders — replace with real, permissioned Google/Yelp reviews before launch.

---

## Deploy

Drag the folder onto **Netlify**, **Vercel**, **Cloudflare Pages**, or any static host. No environment or build config needed. Enable HTTPS at the host (all of the above do this automatically).
