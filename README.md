# Fusée Combat — Founders list

Static signup + welcome pages for the Fusée Combat Founders batch.

## Files

- `index.html` — Join the Founders list (Mailchimp form)
- `welcome.html` — Post-signup page (production status, product info)

## Deploy

### Netlify
1. Connect this repo to Netlify, or drag-and-drop the folder.
2. Publish directory: repo root (where `index.html` lives).
3. After signup, users are redirected to `welcome.html` on the same domain.

### GitHub Pages
1. Settings → Pages → Source: Deploy from a branch.
2. Branch: `main` (or `master`), folder: `/ (root)`.

## Notes

- Numbers are chosen by the buyer after payment (first come, first served).
- Form posts to Mailchimp; successful JSONP signup redirects to `welcome.html`.
- Share / copy links on the welcome page use the current site URL.
