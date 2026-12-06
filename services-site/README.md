# services-site

Freelance services page served at <https://services.dasilva-thiago.dev> for Brazilian clients (small businesses and
freelance platforms), in Portuguese at `/`, English at `/en` and Spanish at `/es`. Like `cv-site`, it is deployed as its own
Vercel project from this repository, so editing it never rebuilds the portfolio.

- **Root Directory:** `services-site` · **Framework:** Other · **Output Directory:** `public` · no build step.
- **Domain:** `services.dasilva-thiago.dev`, attached to this project only.

It shares the portfolio's visual identity: `public/assets/site.css`, `site.js`, `theme.js` and the fonts are
copies of the `cv-site` files (tokens, nav, buttons, light/dark/high-contrast themes). Page-specific styles
live in `public/assets/services.css`. Project images are copies of `src/shared/assets/img/*.webp`.

Unlike `cv-site`, this page **is indexed** (no `noindex`), because it should be found by clients. It keeps
the same strict Content-Security-Policy: every script, style, font and image is served from the site itself.

It follows the portfolio's design: the same light, dark ("ink-blue night") and high-contrast themes, the 60-30-10
split (paper, ink blue, amber; the WhatsApp green on the contact buttons is the one page-only exception), the same
navigation (an icon pill on wide screens that hides past the hero, a hamburger with an ink-blue panel on phones), a language
menu in the nav, a first-visit redirect from `/` to `/en` or `/es` for English or Spanish browsers (a choice made in
the menu is remembered), the same hover rhythm and scroll reveals that never hide content when JavaScript is off or
motion is reduced. `public/assets/services.js` holds the page behaviour; `theme.js` holds the redirect.

## Editing the page

`public/index.html`, `public/en/index.html` and `public/es/index.html` are generated. Edit `src/index.template.html`,
the copy in `src/i18n/{pt,en,es}.json` (same keys in all three) and `public/assets/services.css`, then run from the repo root:

```sh
node services-site/tools/build.mjs
```

The build inlines Font Awesome icons (from the repo's dependencies), copies the nav and social links from `cv-site/public/index.html` (localized, with the language menu added), writes `hreflang` alternates, and renders the contact buttons with the message in each language. Set `WHATSAPP` in `tools/build.mjs` (digits only, e.g. `5512999999999`) to switch every button from email to WhatsApp. Commit the regenerated `public/index.html`; Vercel serves it as-is with no build step.

Each service card shows a small interface drawn as inline SVG in `src/art/<name>.svg` (a stock table, a CSV turning into a report, a menu with a QR code, and so on). The build inlines them, and their classes in `services.css` read the page tokens, so they repaint in light, dark and high contrast. The hero is a real photo of eduAssets in use at the school (`public/assets/img/eduassets-escola.webp`, a copy of the portfolio's `seduc-system.webp`).

Prices are "starting at" references; the final price is always stated in each proposal. If `cv-site/public/assets/site.css` changes, copy it here too.
