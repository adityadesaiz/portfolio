# Publish this portfolio to GitHub Pages

This Vite + React portfolio is built and published by the GitHub Actions workflow in `.github/workflows/deploy.yml` when changes are pushed to the repository's publishing branch.

Live site: https://adityadesaiz.github.io/portfolio/

## Before publishing

1. Confirm every title, employer, credential, metric and date against verified source material.
2. Run `npm ci --ignore-scripts`, `npm run build`, and `npm run lint`.
3. Review the diff, especially contact details and external links.
4. Push through the repository's normal review process; do not publish unverified claims.

## GitHub Pages setup

In the repository, open **Settings → Pages** and set **Build and deployment → Source** to **GitHub Actions**.

The Vite `base: './'` setting allows the built site to work under the `/portfolio/` path.

Updated December 2026.
