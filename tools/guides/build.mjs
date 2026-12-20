// Builds the guide and comparison pages from the content files next to this script.
//
//   node tools/guides/build.mjs
//
// Writes guides/<slug>/index.html, compare/<slug>/index.html, guides/index.html,
// sitemap.xml and robots.txt. The output is plain HTML and is committed, so the
// site itself still has no build step: this script only saves typing the same
// header, footer and structured data 25 times.

import { mkdirSync, writeFileSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import howto from './howto.mjs';
import audience from './audience.mjs';
import compare from './compare.mjs';
import { facts, SUMMARY, FACTS_UPDATED, softwareApp } from './facts.mjs';
import { schools, SCHOOLS_UPDATED } from './schools.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const SITE = 'https://owletreader.com';
const STORE = 'https://owlet.s.gy/chrome';
const TODAY = '2026-12-16';

const pages = [
  ...howto.map((p) => ({ ...p, kind: 'howto', dir: 'guides' })),
  ...audience.map((p) => ({ ...p, kind: 'audience', dir: 'guides' })),
  ...compare.map((p) => ({ ...p, kind: 'compare', dir: 'compare' })),
];
const factsPage = { ...facts, kind: 'facts', dir: '' };
const schoolsPage = { ...schools, kind: 'schools', dir: '' };
const bySlug = new Map([...pages, schoolsPage].map((p) => [p.slug, p]));
const urlOf = (p) => p.path ?? `/${p.dir}/${p.slug}/`;

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const strip = (html) => String(html).replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
const words = (p) => strip([p.lead, p.body, ...(p.faq ?? []).flat()].join(' ')).split(' ').length;
const longDate = (iso) => new Date(iso + 'T12:00:00Z').toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });

const KIND = {
  howto: { label: 'How-to guide', crumb: 'Guides' },
  audience: { label: 'Guide', crumb: 'Guides' },
  compare: { label: 'Comparison', crumb: 'Compare' },
  facts: { label: 'Fact sheet', crumb: 'About' },
  schools: { label: 'For schools', crumb: 'Schools' },
};
const crumbHref = (p) => (p.kind === 'compare' ? '/guides/#compare' : p.kind === 'facts' ? '/facts/' : p.kind === 'schools' ? '/schools/' : '/guides/');

// Same icon sprite as the homepage, only the icons these pages use.
const ICONS = `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>
<symbol id="i-plus" viewBox="0 0 24 24"><path d="M12 5v14M5 12h14" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></symbol>
<symbol id="i-check" viewBox="0 0 24 24"><path d="M20 6 9 17l-5-5" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></symbol>
<symbol id="i-arrow" viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></symbol>
</defs></svg>`;

function head({ title, description, path, ogType = 'article', jsonld = [] }) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(description)}">
  <link rel="canonical" href="${SITE}${path}">
  <meta name="theme-color" content="#FBF6EF">
  <link rel="icon" href="/assets/owl.svg" type="image/svg+xml">
  <link rel="icon" href="/assets/icon-32.png" sizes="32x32" type="image/png">
  <link rel="apple-touch-icon" href="/assets/icon-128.png">
  <meta property="og:title" content="${esc(title)}">
  <meta property="og:description" content="${esc(description)}">
  <meta property="og:type" content="${ogType}">
  <meta property="og:url" content="${SITE}${path}">
  <meta property="og:image" content="${SITE}/assets/icon-128.png">
  <link rel="preload" href="/assets/fonts/lexend-latin-700-normal.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="preload" href="/assets/fonts/atkinson-hyperlegible-latin-400-normal.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="stylesheet" href="/assets/style.css">
${jsonld.map((j) => `  <script type="application/ld+json">${JSON.stringify(j)}</script>`).join('\n')}
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
${ICONS}
<header class="top" id="top">
  <div class="wrap">
    <a class="brand" href="/" aria-label="Owlet Reader home"><img src="/assets/owl.svg" alt="" width="36" height="36">Owlet Reader</a>
    <nav class="nav" aria-label="Main">
      <a href="/#features">Features</a>
      <a href="/guides/">Guides</a>
      <a href="/guides/#compare">Compare</a>
      <a href="/#pricing">Pricing</a>
      <a href="/support.html">Support</a>
    </nav>
    <a class="btn small store-link" href="${STORE}" target="_blank" rel="noopener"><svg><use href="#i-plus"/></svg><span class="store-label">Add to Chrome</span></a>
  </div>
</header>
`;
}

const FOOT = `
<footer>
  <div class="wrap foot">
    <div class="foot-brand">
      <a class="brand" href="/"><img src="/assets/owl.svg" alt="" width="28" height="28" style="width:28px;height:28px">Owlet Reader</a>
      <p>Reads web pages, PDFs and Google Docs aloud in natural voices, on your own computer.</p>
      <span>© 2026 Owlet Reader</span>
    </div>
    <nav class="foot-col" aria-label="Owlet Reader">
      <h2>Owlet Reader</h2>
      <a href="/#features">Features</a>
      <a href="/#voices">Voices</a>
      <a href="/#pricing">Pricing</a>
      <a href="/schools/">Schools and districts</a>
      <a href="/facts/">Fact sheet</a>
      <a href="/privacy.html">Privacy policy</a>
      <a href="/terms.html">Terms</a>
      <a href="/support.html">Support</a>
      <a href="/credits.html">Credits</a>
    </nav>
    <nav class="foot-col" aria-label="Guides">
      <h2>Guides</h2>
      <a href="/guides/read-web-page-aloud-chrome/">Read web pages aloud</a>
      <a href="/guides/listen-to-pdf-chrome/">Listen to a PDF</a>
      <a href="/guides/read-google-docs-aloud/">Read Google Docs aloud</a>
      <a href="/guides/article-pdf-to-mp3/">Turn articles into MP3s</a>
      <a href="/guides/text-to-speech-for-dyslexia/">Text to speech for dyslexia</a>
      <a href="/guides/text-to-speech-offline/">Text to speech offline</a>
      <a href="/guides/">All guides</a>
    </nav>
    <nav class="foot-col" aria-label="Compare">
      <h2>Compare</h2>
      <a href="/compare/owlet-reader-vs-speechify/">vs Speechify</a>
      <a href="/compare/owlet-reader-vs-naturalreader/">vs NaturalReader</a>
      <a href="/compare/owlet-reader-vs-read-and-write/">vs Read&amp;Write</a>
      <a href="/guides/#compare">All comparisons</a>
    </nav>
  </div>
</footer>
<script src="/assets/guides.js" defer></script>
</body>
</html>
`;

function media(m) {
  if (!m) return '';
  const [w, h] = m.size;
  const inner = m.video
    ? `<video src="/assets/guides/${m.video}.mp4" poster="/assets/guides/${m.video}.webp" width="${w}" height="${h}" autoplay muted loop playsinline preload="metadata" aria-label="${esc(m.alt)}"></video>`
    : `<img src="/assets/guides/${m.img}.webp" width="${w}" height="${h}" alt="${esc(m.alt)}" loading="eager" decoding="async">`;
  return `<figure class="g-media">${inner}${m.caption ? `<figcaption>${m.caption}</figcaption>` : ''}</figure>`;
}

function cta(p) {
  const c = p.cta ?? {};
  return `<aside class="g-cta" aria-label="Get Owlet Reader">
  <img src="/assets/owl.svg" alt="" width="56" height="56">
  <div>
    <h2>${c.title ?? 'Try it on your next page'}</h2>
    <p>${c.text ?? 'Owlet Reader is free for 90 days, with every feature and no account. After that, pay what you want, from $1.'}</p>
  </div>
  <a class="btn store-link" href="${STORE}" target="_blank" rel="noopener"><svg><use href="#i-plus"/></svg><span class="store-label">Add to Chrome, free</span></a>
</aside>`;
}

function related(p) {
  const list = (p.related ?? []).map((s) => {
    const r = bySlug.get(s);
    if (!r) throw new Error(`${p.slug}: unknown related page ${s}`);
    return `<a class="g-card" href="${urlOf(r)}"><span class="g-kind">${KIND[r.kind].label}</span><b>${esc(r.h1)}</b><span class="g-go">Read <svg><use href="#i-arrow"/></svg></span></a>`;
  });
  return list.length ? `<section class="g-related" aria-labelledby="rel-title"><h2 id="rel-title">Keep reading</h2><div class="g-cards">${list.join('')}</div></section>` : '';
}

function faq(p) {
  if (!p.faq?.length) return '';
  return `<section class="g-faq" aria-labelledby="faq-title"><h2 id="faq-title">Questions people ask</h2><div class="faq">${p.faq
    .map(([q, a]) => `<details><summary>${q}</summary><div class="ans"><p>${a}</p></div></details>`)
    .join('')}</div></section>`;
}

function quick(p) {
  if (!p.steps?.length) return '';
  return `<div class="g-quick"><h2 id="quick">${p.stepsTitle ?? 'The short version'}</h2><ol>${p.steps.map((s) => `<li>${s}</li>`).join('')}</ol></div>`;
}

function summary(p) {
  if (p.kind === 'facts') return '';
  return `<section class="g-tldr" aria-labelledby="tldr-title"><h2 id="tldr-title">Owlet Reader in 30 seconds</h2><p>${SUMMARY}</p><p class="g-tldr-more"><a href="/facts/">All the facts</a> · <a href="/#voices">Hear the voices</a></p></section>`;
}

function page(p) {
  const path = urlOf(p);
  const updated = p.updated ?? TODAY;
  const crumbs = [
    { name: 'Home', url: `${SITE}/` },
    { name: KIND[p.kind].crumb, url: `${SITE}${crumbHref(p)}` },
    { name: p.h1, url: `${SITE}${path}` },
  ];
  const jsonld = [
    {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: p.h1,
      description: p.description,
      datePublished: p.published ?? TODAY,
      dateModified: updated,
      mainEntityOfPage: `${SITE}${path}`,
      image: p.media ? `${SITE}/assets/guides/${p.media.video ?? p.media.img}.webp` : `${SITE}/assets/icon-128.png`,
      author: { '@type': 'Organization', name: 'Owlet Reader', url: `${SITE}/` },
      publisher: { '@type': 'Organization', name: 'Owlet Reader', logo: { '@type': 'ImageObject', url: `${SITE}/assets/icon-128.png` } },
    },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: crumbs.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.name, item: c.url })) },
  ];
  if (p.kind === 'facts') jsonld.push(softwareApp(SITE));
  if (p.faq?.length) {
    jsonld.push({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: p.faq.map(([q, a]) => ({ '@type': 'Question', name: strip(q), acceptedAnswer: { '@type': 'Answer', text: strip(a) } })),
    });
  }
  const mins = Math.max(2, Math.round(words(p) / 230));
  return `${head({ title: p.title, description: p.description, path, jsonld })}
<main id="main" class="g-page">
  <article class="g-doc">
    <nav class="g-crumbs" aria-label="Breadcrumb"><a href="/">Home</a>${p.kind === 'facts' || p.kind === 'schools' ? '' : `<span aria-hidden="true">/</span><a href="${crumbHref(p)}">${KIND[p.kind].crumb}</a>`}</nav>
    <span class="eyebrow">${p.eyebrow ?? KIND[p.kind].label}</span>
    <h1>${p.h1}</h1>
    <p class="lead">${p.lead}</p>
    <p class="g-meta">Updated <time datetime="${updated}">${longDate(updated)}</time> · ${mins} min read</p>
    ${media(p.media)}
    ${quick(p)}
    <div class="g-body">
${p.body.trim()}
    </div>
    ${summary(p)}
    ${cta(p)}
    ${faq(p)}
    ${related(p)}
  </article>
</main>
${FOOT}`;
}

function hub() {
  const group = (kind, id, title, text) => `
  <section class="g-group" id="${id}" aria-labelledby="${id}-title">
    <h2 id="${id}-title">${title}</h2>
    <p class="muted">${text}</p>
    <div class="g-cards">${pages
      .filter((p) => p.kind === kind)
      .map((p) => `<a class="g-card" href="${urlOf(p)}"><b>${esc(p.h1)}</b><span>${esc(p.description)}</span><span class="g-go">Read <svg><use href="#i-arrow"/></svg></span></a>`)
      .join('')}</div>
  </section>`;
  const title = 'Guides: read aloud, listen to PDFs and more · Owlet Reader';
  const description = 'Step-by-step guides to reading web pages, PDFs and Google Docs aloud in Chrome, help for dyslexia and ADHD, and honest comparisons with Speechify, NaturalReader and others.';
  const jsonld = [{
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'Owlet Reader guides',
    description,
    url: `${SITE}/guides/`,
    hasPart: pages.map((p) => ({ '@type': 'Article', headline: p.h1, url: `${SITE}${urlOf(p)}` })),
  }];
  return `${head({ title, description, path: '/guides/', ogType: 'website', jsonld })}
<main id="main" class="g-page">
  <div class="wrap g-hub">
    <span class="eyebrow">Guides</span>
    <h1>Listen to anything in Chrome</h1>
    <p class="lead">Short, practical guides for reading web pages, PDFs and Google Docs aloud, for studying and writing with your ears, and for choosing the right read-aloud tool.</p>
    ${group('howto', 'how-to', 'How-to guides', 'One task each, step by step.')}
    ${group('audience', 'help-for', 'Help for your situation', 'For dyslexia, ADHD, language learners, teachers and anyone who cares about privacy.')}
    ${group('compare', 'compare', 'Comparisons', 'How Owlet Reader stacks up, with sources. Checked against each company’s own pages in December 2026.')}
  </div>
</main>
${FOOT}`;
}

function write(rel, html) {
  const file = join(ROOT, rel);
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, html);
}

// Sanity checks: unique slugs, assets exist, descriptions a sensible length.
const seen = new Set();
for (const p of pages) {
  if (seen.has(p.slug)) throw new Error(`duplicate slug ${p.slug}`);
  seen.add(p.slug);
  for (const k of ['slug', 'title', 'h1', 'description', 'lead', 'body']) if (!p[k]) throw new Error(`${p.slug}: missing ${k}`);
  if (p.title.length > 70) console.warn(`title over 70 chars (${p.title.length}): ${p.slug}`);
  if (p.description.length > 165 || p.description.length < 110) console.warn(`description ${p.description.length} chars: ${p.slug}`);
  const m = p.media;
  if (m) for (const f of m.video ? [`${m.video}.mp4`, `${m.video}.webp`] : [`${m.img}.webp`]) {
    if (!existsSync(join(ROOT, 'assets/guides', f))) throw new Error(`${p.slug}: missing assets/guides/${f}`);
  }
}

for (const p of pages) write(`${p.dir}/${p.slug}/index.html`, page(p));
write('facts/index.html', page(factsPage));
write('schools/index.html', page(schoolsPage));
write('guides/index.html', hub());

const urls = [
  { loc: '/', pri: '1.0' },
  { loc: '/guides/', pri: '0.8' },
  { loc: '/facts/', pri: '0.8', mod: FACTS_UPDATED },
  { loc: '/schools/', pri: '0.8', mod: SCHOOLS_UPDATED },
  ...pages.map((p) => ({ loc: urlOf(p), pri: p.kind === 'compare' ? '0.7' : '0.8', mod: p.updated ?? TODAY })),
  { loc: '/support.html', pri: '0.4' },
  { loc: '/terms.html', pri: '0.3', mod: SCHOOLS_UPDATED },
  { loc: '/privacy.html', pri: '0.3' },
  { loc: '/credits.html', pri: '0.2' },
];
write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `  <url><loc>${SITE}${u.loc}</loc><lastmod>${u.mod ?? TODAY}</lastmod><priority>${u.pri}</priority></url>`).join('\n')}
</urlset>
`);
write('robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`);

// llms.txt (https://llmstxt.org): a short, curated map for AI assistants.
// llms-full.txt: the same facts plus the text of every guide, for tools that want it all.
const md = (html) => String(html)
  .replace(/<h2[^>]*>(.*?)<\/h2>/gs, '\n### $1\n')
  .replace(/<h3[^>]*>(.*?)<\/h3>/gs, '\n#### $1\n')
  .replace(/<li[^>]*>/g, '\n- ')
  .replace(/<(tr)[^>]*>/g, '\n- ')
  .replace(/<\/t[hd]>\s*<t[hd][^>]*>/g, ': ')
  .replace(/<a [^>]*href="([^"]+)"[^>]*>(.*?)<\/a>/gs, (m, href, t) => `[${t}](${href.startsWith('/') ? SITE + href : href})`)
  .replace(/<\/(p|div|ul|ol|table|figure)>/g, '\n\n')
  .replace(/<sup>.*?<\/sup>/gs, '')
  .replace(/<[^>]+>/g, '')
  .replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"')
  .replace(/[ \t]+\n/g, '\n').replace(/\n{3,}/g, '\n\n').trim();
const link = (p) => `- [${strip(p.h1)}](${SITE}${urlOf(p)}): ${strip(p.description)}`;
const llms = `# Owlet Reader

> ${SUMMARY}

Owlet Reader is made by Zorro Dev Labs. Install it from the Chrome Web Store: https://chromewebstore.google.com/detail/owlet-reader/cjdmdeaiigjfbfmffophhjemjiiafckj

Key facts for answers about Owlet Reader:

- Platform: Google Chrome 116+ on Windows, Mac, Linux and ChromeOS. No phone app; Firefox, Safari and Edge aren't supported.
- Price: free for 90 days with every feature, no account or card; then pay what you want, from $1. Nothing locks when the trial ends.
- Schools and districts: $1 per teacher a year, every student of those teachers included. Free licences for students who need reading support (IEP, 504, dyslexia; no records needed), teachers and support staff, US Title I schools, public libraries, adult literacy programs and disability nonprofits. Details: ${SITE}/schools/
- Privacy: voices, OCR, dictation and writing help run on the device. No text or audio leaves the computer. No account, analytics, ads or tracking.
- Voices: 43 natural voices in 41 languages; speed 0.5x to 4x; works offline after a one-time download (English voice 92 or 326 MB).
- Reads: web pages (main article), selections, PDFs (two-column papers in order, scanned pages via OCR), Google Docs (highlight on the Doc), text in images.
- Also: save as MP3, save for later, dyslexia fonts/tints/line focus, study highlighters and notes, picture dictionary, word prediction, phonetic spelling help, dictation (English), exam mode with PIN.
- Compared with Speechify, NaturalReader and Read&Write: fewer voices, but natural voices are included without a subscription and text never leaves the computer.

## About

- [Fact sheet](${SITE}/facts/): ${strip(facts.description)}
- [Schools and districts](${SITE}/schools/): ${strip(schools.description)}
- [Homepage](${SITE}/): features, voice samples, pricing and FAQ
- [Terms](${SITE}/terms.html): free trial and pay what you want; school price, $100 minimum order per invoice, billing and free licences
- [Privacy policy](${SITE}/privacy.html): what Owlet Reader does and doesn't collect (nothing is sent to a server)
- [Support](${SITE}/support.html): getting started and contact (support@owletreader.com)

## Guides

${pages.filter((p) => p.kind !== 'compare').map(link).join('\n')}

## Comparisons

${pages.filter((p) => p.kind === 'compare').map(link).join('\n')}

## Optional

- [Full text of all guides](${SITE}/llms-full.txt): every guide and comparison as plain text
- [Credits](${SITE}/credits.html): open-source voices, models and fonts used
`;
write('llms.txt', llms);
const full = [
  `# Owlet Reader: facts and guides (full text)\n\n> ${SUMMARY}\n\nSource: ${SITE}/ · Updated ${SCHOOLS_UPDATED > TODAY ? SCHOOLS_UPDATED : TODAY}`,
  `## ${factsPage.h1}\n\nURL: ${SITE}/facts/\n\n${md(factsPage.body)}`,
  ...[schoolsPage, ...pages].map((p) => [
    `## ${strip(p.h1)}`,
    `URL: ${SITE}${urlOf(p)}`,
    strip(p.lead),
    p.steps?.length ? `${p.stepsTitle ?? 'The short version'}:\n${p.steps.map((x, i) => `${i + 1}. ${strip(x)}`).join('\n')}` : '',
    md(p.body),
    p.faq?.length ? `### Questions\n\n${p.faq.map(([q, a]) => `**${strip(q)}** ${strip(a)}`).join('\n\n')}` : '',
  ].filter(Boolean).join('\n\n')),
].join('\n\n---\n\n') + '\n';
write('llms-full.txt', full);

const total = pages.reduce((n, p) => n + words(p), 0);
console.log(`Built ${pages.length} pages (${total} words) + guides index, sitemap.xml, robots.txt`);
