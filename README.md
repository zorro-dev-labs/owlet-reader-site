# Owlet Reader website

The public homepage and privacy policy for Owlet Reader, served with GitHub Pages from the `main` branch.

- `index.html`: homepage (features, reading-aids playground, voice samples, FAQ)
- `privacy.html`: privacy policy (linked from the Chrome Web Store listing)
- `credits.html`: open-source voices, models and fonts
- `assets/`: styles, script, fonts (SIL OFL) and the voice samples from the extension

Plain HTML, CSS and JavaScript: no build step, no cookies, no analytics, no third-party requests.

## Once Owlet is in the Chrome Web Store

Set `STORE_URL` at the top of `assets/main.js` to the listing address. Every "Add to Chrome" button then links there.

## Preview locally

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000.
