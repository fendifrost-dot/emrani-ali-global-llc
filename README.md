# Emrani Ali Global — static landing

Single-page HTML/CSS/JS site for **Emrani Ali Global LLC** (logistics consulting).

## Stack

- Vanilla HTML, CSS, and JavaScript — no build step.
- Served as static files; open `index.html` locally or deploy to any static host.

## Placeholders

Gold-highlighted `[data-placeholder]` spans in `index.html` are for client copy (stats, testimonial, founder bio). Replace when ready.

## Contact form (Formspree)

1. Create a form at [Formspree](https://formspree.io).
2. In `index.html`, set the form `action` to your endpoint, e.g. `https://formspree.io/f/xxxxxxxx`.
3. `script.js` submits via `fetch`; until the placeholder ID is replaced, the script shows a configuration message instead of posting.

Live inquiries email: **info@emranialiglobal.com**

## Assets

Put founder and OG images in `assets/` and reference them from CSS or `<meta>` tags as you add them.

## Deployment

Works on **Cloudflare Pages**, **Vercel**, **Netlify**, **GitHub Pages**, or Lovable’s static hosting — upload the repo root (where `index.html` lives).

Domain: **EmraniAliGlobal.com** (DNS as applicable).
