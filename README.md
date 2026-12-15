# Owlet Reader website

The public homepage and privacy policy for Owlet Reader, served with GitHub Pages from the `main` branch.

- `index.html`: homepage (features, reading-aids playground, voice samples, FAQ)
- `privacy.html`: privacy policy (linked from the Chrome Web Store listing)
- `credits.html`: open-source voices, models and fonts
- `assets/`: styles, script, fonts (SIL OFL) and the voice samples from the extension

Plain HTML, CSS and JavaScript: no build step, no cookies, no analytics, no third-party requests.

## Add to Chrome buttons

Every `.store-link` button in `index.html` links to the Chrome Web Store listing through the short link https://owlet.s.gy/chrome (it redirects to https://chromewebstore.google.com/detail/owlet-reader/cjdmdeaiigjfbfmffophhjemjiiafckj) in a new tab. Chrome removed installing extensions from other websites in 2018, so the store page is where people click "Add to Chrome".

If Owlet Reader 0.1.1 or later is installed, `assets/main.js` gets a reply from it (the extension lists owletreader.com in `externally_connectable`) and the buttons change to "Added to Chrome". This only works on https://owletreader.com/, not on a local preview.

## Preview locally

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000.
