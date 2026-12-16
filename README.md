# Owlet Reader website

The public homepage and privacy policy for Owlet Reader, served with GitHub Pages from the `main` branch.

- `index.html`: homepage (features, reading-aids playground, voice samples, FAQ)
- `privacy.html`: privacy policy (linked from the Chrome Web Store listing)
- `credits.html`: open-source voices, models and fonts
- Footer: the same four columns on every page (brand, Owlet Reader, Guides, Compare). Change it in the HTML pages and in `tools/guides/build.mjs`, then rebuild.
- `guides/`, `compare/`: 19 guides and 6 comparison pages, plus the `/guides/` index (built by `tools/guides/`, see below)
- `facts/`: a fact sheet about Owlet Reader (features, price, privacy, languages, limits) with SoftwareApplication structured data
- `llms.txt`, `llms-full.txt`: summaries for AI assistants ([llmstxt.org](https://llmstxt.org)); the full file has the text of every guide
- `sitemap.xml`, `robots.txt`: for search engines (all of these are built by `tools/guides/`)
- `assets/`: styles, script, fonts (SIL OFL) and the voice samples from the extension

Plain HTML, CSS and JavaScript: no build step, no cookies, no analytics, no third-party requests.

## Add to Chrome buttons

Every `.store-link` button in `index.html` links to the Chrome Web Store listing through the short link https://owlet.s.gy/chrome (it redirects to https://chromewebstore.google.com/detail/owlet-reader/cjdmdeaiigjfbfmffophhjemjiiafckj) in a new tab. Chrome removed installing extensions from other websites in 2018, so the store page is where people click "Add to Chrome".

If Owlet Reader 0.1.1 or later is installed, `assets/main.js` gets a reply from it (the extension lists owletreader.com in `externally_connectable`) and the buttons change to "Added to Chrome". This only works on https://owletreader.com/, not on a local preview.

## Guides and comparisons

The pages in `guides/` and `compare/` are written in `tools/guides/howto.mjs`, `audience.mjs` and `compare.mjs` (title, description, steps, body HTML, FAQ, related pages) and turned into HTML by:

```bash
node tools/guides/build.mjs
```

It writes each page with the shared header and footer, Article, BreadcrumbList and FAQPage structured data, the guides index, `sitemap.xml` and `robots.txt`. Commit the output: the site is still served as plain files. Add a new page by adding an entry to one of the content files and rebuilding.

The facts live in `tools/guides/facts.mjs`: the one-paragraph summary (`SUMMARY`) is used on the fact sheet, in the "Owlet Reader in 30 seconds" box on every guide, in `llms.txt` and in structured data, so change a number there and rebuild. The homepage's SoftwareApplication JSON-LD is a copy: update it by hand if the facts change.

- Media is in `assets/guides/`: short muted MP4 loops (with a WebP poster) cut from the store promo video, which shows the real extension, and WebP screenshots. Clips stop for people who prefer reduced motion (`assets/guides.js`).
- Comparison pages cite their sources; every competitor price and feature was checked on the company’s own page or Chrome Web Store listing in December 2026. Re-check before changing a page’s `updated` date.
- Keep claims about Owlet Reader in line with the extension’s README.

## Preview locally

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000. Guide pages use root-relative paths (`/assets/...`), so serve from the repo root.
