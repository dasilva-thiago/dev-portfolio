# services-site

Freelance services page served at <https://services.dasilva-thiago.dev>, written in Portuguese for
Brazilian clients (small businesses and freelance platforms). Like `cv-site`, it is deployed as its own
Vercel project from this repository, so editing it never rebuilds the portfolio.

- **Root Directory:** `services-site` · **Framework:** Other · **Output Directory:** `public` · no build step.
- **Domain:** `services.dasilva-thiago.dev`, attached to this project only.

It shares the portfolio's visual identity: `public/assets/site.css`, `site.js`, `theme.js` and the fonts are
copies of the `cv-site` files (tokens, nav, buttons, light/dark/high-contrast themes). Page-specific styles
live in `public/assets/services.css`. Project images are copies of `src/shared/assets/img/*.webp`.

Unlike `cv-site`, this page **is indexed** (no `noindex`), because it should be found by clients. It keeps
the same strict Content-Security-Policy: every script, style, font and image is served from the site itself.

See `CONTEXT.md` for the goal, design decisions and open items.

## Editing the page

`public/index.html` is generated. Edit `src/index.template.html` (and `public/assets/services.css`), then run from the repo root:

```sh
node services-site/tools/build.mjs
```

The build inlines Font Awesome icons (from the repo's dependencies), copies the nav and social links from `cv-site/public/index.html`, and renders the contact buttons. Set `WHATSAPP` in `tools/build.mjs` (digits only, e.g. `5512999999999`) to switch every button from email to WhatsApp. Commit the regenerated `public/index.html`; Vercel serves it as-is with no build step.

Each service card shows a small interface drawn as inline SVG in `src/art/<name>.svg` (a stock table, a CSV turning into a report, a menu with a QR code, and so on). The build inlines them, and their classes in `services.css` read the page tokens, so they repaint in light, dark and high contrast. The hero is a real photo of eduAssets in use at the school (`public/assets/img/eduassets-escola.webp`, a copy of the portfolio's `seduc-system.webp`).

Prices are "starting at" references; the final price is always stated in each proposal. If `cv-site/public/assets/site.css` changes, copy it here too.
