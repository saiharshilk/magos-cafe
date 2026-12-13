# Mago's Cafe — website

**Live site:** https://saiharshilk.github.io/magos-cafe/
**Repo:** https://github.com/saiharshilk/magos-cafe

A bilingual (English / Español) one-page site for **Mago's Cafe**, a Mexican breakfast & lunch spot at
511 Gilpin Ave, Dallas, TX 75211. Built with Vite + React + TypeScript, Tailwind CSS, three.js
(@react-three/fiber) and Framer Motion. Hosted on GitHub Pages.

> **Status: concept / preview.** The owner has not approved this site yet. While
> `isApprovedByOwner` is `false`, the footer says so and every page carries
> `<meta name="robots" content="noindex">`.

## Lighthouse (mobile, live URL)

Measured 13 Dec 2026 against the live URL, Lighthouse mobile preset, two runs:

| Category | Score | Target |
|---|---|---|
| Performance | **93 / 94** (LCP 1.8–1.9 s, TBT 250–280 ms, CLS 0) | ≥ 90 |
| Accessibility | **100** | ≥ 95 |
| Best Practices | **100** | — |
| SEO (noindex flag **off**) | **100** | 100 |
| SEO (live, noindex **on**) | 66. The only failing audit is "Page is blocked from indexing", which is intended while `isApprovedByOwner` is `false` | — |

---

## Local development

```bash
npm install
npm run dev          # http://localhost:5173/magos-cafe/
npm run build        # production build → dist/
npm run preview      # serve dist/ locally
npm run test:hours   # sanity-check the open/closed logic (America/Chicago)
```

## Deploy

Push to `main` and you're done: `.github/workflows/deploy.yml` builds the site and publishes it to GitHub Pages.
Watch it with `gh run watch`.

## Where everything lives

| What | File |
|---|---|
| **All business facts** (address, phone, hours, menu, reviews, photos, flags) | `src/content/business.ts` |
| All UI text, English + Spanish | `src/content/i18n.ts` |
| Colors, fonts, spacing tokens | `src/theme/tokens.css` |
| Design system & 3D plan | `DESIGN.md` |
| 3D scenes (procedural) | `src/three/` |
| Static posters shown before / instead of 3D | `public/posters/` |
| SEO head, JSON-LD | `seo.ts` (built from business.ts) |

## Filling in the TODOs (all in `src/content/business.ts`)

- **Hours** – set `hours` with all seven days, 24-hour `"HH:MM"` in Dallas time:
  ```ts
  hours: {
    mon: [{ open: '07:00', close: '15:00' }],
    // …
    sun: 'closed',
  },
  ```
  When all seven days are filled in, the site shows the hours table, the live "Open now / Closed now"
  badge, and the "Abierto" plaque on the 3D sign. It also adds `openingHoursSpecification` to the JSON-LD.
- **Menu & prices** – add items to any category in `menu` (`desayunos`, `guisos`, `platos`, `caldos`, `bebidas`).
  A category only shows once it has items. `price` is optional.
- **Neighborhood** – set `neighborhood` (until then the site uses "Dallas, TX 75211").
- **Delivery apps** – add `{ label, url }` entries to `deliveryLinks`. That makes the **Order** button appear in the mobile bar.
- **Social links** – add `{ label, url }` entries to `social`. They show in the footer.

## Adding the owner's photos

1. Get the owner's permission, and use **their** files. Don't download them from Google.
2. Put them in `public/photos/` (WebP or JPG, about 1600px wide max).
3. Reference them in `business.ts` → `photos` (paths relative to `public/`):
   ```ts
   photos: {
     storefront: 'photos/storefront.webp',
     interior: 'photos/interior.webp',
     dishes: { menudo: 'photos/menudo.webp', 'huevos-rancheros': 'photos/huevos.webp' },
   },
   ```
   Dish keys match the `id`s in `favorites`. Each "Photo coming soon" plate switches to the real photo automatically.

## Going live for real (owner approval)

In `src/content/business.ts` set `isApprovedByOwner: true`, then push. This removes the concept-site footer line and the `noindex` tag.

## Custom domain later

1. Add `public/CNAME` containing just the domain, e.g. `www.magoscafe.com`.
2. At the DNS provider: a `CNAME` record from `www` → `saiharshilk.github.io`. For the bare domain, add
   `A` records to 185.199.108.153, 185.199.109.153, 185.199.110.153 and 185.199.111.153.
3. In `vite.config.ts` change `base: '/magos-cafe/'` to `base: '/'`, and in `business.ts` set `siteUrl` to the new domain.
4. Repo → Settings → Pages: enter the domain and tick **Enforce HTTPS**.

## Regenerating the 3D posters

The posters in `public/posters/` are rendered from the live 3D scenes. After you change a scene:

```bash
npm run dev    # keep running
npm i --no-save puppeteer-core && npm run posters   # needs Google Chrome + cwebp
cp .posters/*.webp public/posters/ && cp .posters/og.png public/
```

## Questions to ask the owner

1. What are your opening hours for each day of the week? (So far we only know that Saturday closes at 3 PM.)
2. Could we get the menu with current prices? Which categories do you use?
3. Which delivery apps are you on (Uber Eats, DoorDash, Grubhub…)? Can you send the links?
4. Do you have Facebook, Instagram or TikTok pages?
5. What do you call the neighborhood?
6. May we use your photos (storefront, dining room, dishes)? Could you send the original files?
7. Is there a story you'd like told about the cafe: who Mago is, how it started, a family recipe? We'll only publish what you tell us.
8. Do you take reservations, catering orders or large group orders?
9. Do you approve this site going live? If yes, we flip `isApprovedByOwner`.

## License

The code is MIT-licensed (see `LICENSE`). The name **Mago's Cafe**, its business information, and any
photos supplied by the owner belong to Mago's Cafe and are **not** covered by that license.
Fonts and other credits are listed in `CREDITS.md`.
