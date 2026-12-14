# Thali

A budget-first meal app preview for PG residents, bachelors and couples in India.

## What's here

- `app/index.html`: the full app preview in one file (vanilla HTML, CSS and JS). Open it in a browser. It stores data in the browser's localStorage.
- `app/sprites/`: food and object illustrations used by the app (WebP).
- `app/icon-*.png`, `app/apple-touch-icon.png`: app icons.
- `design-system/`: the design system. Start with `design-system/README.md`. Tokens are in `design-system/tokens.json`. Component previews and guidelines are in `design-system/components/`.

## Run it

Open `app/index.html` directly, or serve the folder:

```bash
cd app && python3 -m http.server 8000
```

Then open http://localhost:8000 on your phone (same Wi-Fi) or desktop.

## Stack

- Font: Inter (Google Fonts), weights 400 to 800.
- No build step and no dependencies.
