# Glam Nail Bar — audit and implementation

Completed locally on 8 September 2026. No deployment, commit, or external messages were sent.

## Project and initial findings

- React 19, TypeScript, Vite 7, Tailwind CSS 4, Wouter, and an Express production server. Netlify configuration is also present.
- The homepage contains Navbar, Hero, Services, Gallery, About, ReservationForm, and Footer. There is a fallback NotFound route. Shared UI components are mostly template utilities, not additional pages.
- Initial issues: opaque navbar logo and emoji footer logo; placeholder contact details and social links; invented-looking opening hours and unsupported hero statistics; hover-only gallery captions; no mobile-menu label or expanded state; fixed booking slots, placeholder WhatsApp destination, and a misleading success state.
- Technical issues: missing favicon; unresolved analytics environment placeholders; font import after CSS imports; disabled viewport zoom; missing image dimensions; no social metadata or structured data; every unknown production URL returned HTTP 200.

## Changes by file

| Files                                                                        | Changes                                                                                                                                                                                                                                                                                                                                   |
| ---------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `client/src/components/BrandLogo.tsx`, `Navbar.tsx`                          | Shared transparent logo, proportionate sizing, native section links, accessible menu state, Escape/focus handling, mobile menu closes when switching to desktop.                                                                                                                                                                          |
| `client/src/components/Footer.tsx`                                           | Compact three-column desktop grid and vertically stacked mobile layout; requested copy, By Appointment, Maps and Instagram links; removed old hours, address, email, telephone placeholder, Facebook, and empty policy links.                                                                                                             |
| `client/src/components/Hero.tsx`, `About.tsx`, `Services.tsx`, `Gallery.tsx` | Natural English copy, one descriptive H1, consistent spacing, stable square photos, readable mobile captions, working section anchors and gallery filters. The Services area is now a structured 14-item price menu using the supplied treatment names and prices. Removed unsupported client-count, experience, and satisfaction claims. |
| `client/src/components/ReservationForm.tsx`, `shared/booking.ts`             | Official WhatsApp destination, required fields, phone/name validation, past-date protection, preferred time rather than fixed availability, review-before-send wording, preserved inputs, and a fallback link if the new tab is blocked. No false booking confirmation.                                                                   |
| `shared/business.ts`, `shared/services.ts`                                   | One source for verified business details and one shared catalogue for the supplied treatment names, descriptions, and prices. The booking form and price menu consume the same catalogue.                                                                                                                                                 |
| `client/src/index.css`, `client/src/pages/Home.tsx`                          | Focus indicators, skip link, fixed-navbar anchor offsets, readable paragraph spacing, consistent buttons, reduced-motion support, no hover movement on the form.                                                                                                                                                                          |
| `client/src/App.tsx`                                                         | Removed unused toaster and tooltip providers from the rendered application.                                                                                                                                                                                                                                                               |
| `client/index.html`                                                          | Restored zoom; favicon and touch icon; font preconnect and consolidated font request; removed unconfigured analytics script.                                                                                                                                                                                                              |
| `scripts/seo.ts`, `vite.config.ts`, `.env.example`                           | Build-time title, 144-character description, Open Graph/Twitter metadata, BeautySalon JSON-LD, robots.txt, domain-controlled canonical/sitemap, static 404 output. Removed unused template runtime/debug/proxy plugins from the Vite configuration.                                                                                       |
| `client/src/pages/NotFound.tsx`, `server/index.ts`, `netlify.toml`           | Branded 404 page, noindex on the error page, true HTTP 404 for unknown production routes; immutable caching targets actual hashed `/assets/` output.                                                                                                                                                                                      |
| `package.json`                                                               | Windows-compatible production start, expanded TypeScript check covering Vite/SEO configuration, test command. No new dependencies.                                                                                                                                                                                                        |
| `shared/booking.test.ts`, `shared/services.test.ts`, `scripts/seo.test.ts`   | Eleven regression tests covering booking encoding/destination, exact service pricing, optional notes, metadata consistency, conditional sitemap, and unsuitable canonical URLs.                                                                                                                                                           |
| `client/public/glam-wordmark.webp`, `favicon.png`, `images/*.webp`           | Transparent wordmark, working favicon, optimized photos. Original uploaded logo and source JPGs retained. Hero JPG remains the social preview source.                                                                                                                                                                                     |

## Verification

- `corepack pnpm check`: passed for application and build configuration.
- `corepack pnpm build`: passed. The missing-domain warning is intentional until a domain is confirmed.
- `node node_modules/vitest/vitest.mjs run --root . scripts/seo.test.ts shared/booking.test.ts shared/services.test.ts`: 11 tests passed.
- No lint script exists in the project. Changed code was formatted with the installed Prettier; TypeScript and build checks were used rather than claiming an ESLint result.
- Browser layout checks at 320, 375, 390, 430, 768, 1024, 1280, and 1440 px: no horizontal overflow or out-of-bounds content; one H1. Visual checks included desktop hero/footer, tablet layout, and 320 px mobile menu/gallery/footer.
- Mobile menu: opens, Escape closes and restores focus, section navigation closes the menu and moves focus to the target. Gallery filter switches to the expected image and exposes its selected state.
- Form: valid data accepted by browser constraints; whitespace-only name, invalid phone text, and past date rejected. URL generation tested without sending a WhatsApp message or submitting a real booking.
- All seven rendered images have dimensions and loaded successfully. Below-fold photos are lazy-loaded. Wordmark has a genuine alpha channel and is shared by navbar/footer.
- No error or warning console entries during the tested homepage flows on development and production builds.
- All internal hash links resolve to existing targets. Maps, Instagram and WhatsApp use the expected destinations and `target="_blank" rel="noopener noreferrer"`.
- Maps link was opened and resolved to **Glam Nail Bar Dalung**; its phone listing matches the user-supplied number. Instagram source was verified earlier when importing the five photos.
- Production HTTP checks on port 4173: homepage, robots, favicon, wordmark and all WebP photos returned 200 with appropriate content types; an unknown route returned 404 and the branded error document.
- Production metadata contains one title and one description; JSON-LD parses correctly, includes the official phone/social/Maps details, and omits email and fixed opening hours. The homepage has no noindex tag.

## Performance

- Five served photos reduced from 178,241 bytes (JPG) to 146,768 bytes (WebP), about 18% smaller, without increasing source resolution.
- Removing unused global UI providers reduced the generated JavaScript from 333.61 kB to 255.88 kB (104.15 to 79.54 kB gzip) during this implementation.
- Image dimensions/aspect ratios reserve space; hero uses high fetch priority; below-fold photos use lazy loading and asynchronous decoding.
- Fonts use `display=swap`, preconnect, and only the weights used by the page.
- These are code and local-browser improvements. No field Core Web Vitals or Lighthouse score is claimed; those should be measured after deployment under representative network conditions.

## Remaining before public launch

1. **Production domain:** `glamnailbar.web.id` is a plan, not a confirmed live domain. Set `VITE_SITE_URL` to the final HTTPS origin in the deployment environment and rebuild. For example, use `https://glamnailbar.web.id` only after that domain is ready. This generates an absolute canonical URL, `og:url`, absolute image URLs, the schema URL, and `sitemap.xml`. No fabricated canonical or sitemap is emitted while it is unset.
2. **Menu maintenance:** prices now match the supplied price-list image. Update `shared/services.ts` when the salon changes its menu so the website and booking form remain synchronized.
3. **Search eligibility:** JSON-LD contains the data presented by the page. The supplied footer uses a Maps link rather than a postal address, so no postal address has been added to its schema. Validate the final live URL with Google's Rich Results Test/Search Console; no LocalBusiness rich-result eligibility or ranking is promised. Google documents additional required address data at https://developers.google.com/search/docs/appearance/structured-data/local-business.
4. **Production verification:** domain-dependent social previews, Google indexing, Netlify deployment behavior, and real-world performance cannot be verified on localhost. The Express production server and generated Netlify configuration were checked locally.

## Transparent logo provenance

- Source: user-supplied `client/public/glam-nail-bar-logo.png`.
- Mode: built-in imagegen, background-extraction edit. The generated PNG was inspected and converted to a 600 × 338 lossless WebP with alpha preserved at `client/public/glam-wordmark.webp`.
- Prompt: “Use case: background-extraction. Edit target: provided Glam Nail Bar logo. Remove ALL white outer background AND beige circle, retain ONLY exact original dark brown wordmark lettering 'glam.' with 'NAIL BAR' beneath in its original arrangement and exact letter shapes, proportions, and color #5E2A11. Genuine transparent alpha PNG background everywhere outside letter strokes, including counters. No white/beige pixels, no circle, no shadow, no redesign or extra text. Clean sharp high resolution edges. Tightly frame the horizontal wordmark with small even transparent padding; landscape canvas. This is a precision logo background removal for an existing brand website. Keep original logo identity unchanged.”
