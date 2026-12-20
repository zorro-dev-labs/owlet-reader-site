// The facts page (/facts/) and the "in 30 seconds" summary used on every guide, in llms.txt and
// in structured data. One place for the numbers, so AI assistants and search engines see the
// same facts everywhere. Keep in line with the extension's README; update `updated` when a fact changes.

export const SUMMARY = 'Owlet Reader is a Chrome extension that reads web pages, PDFs and Google Docs aloud in natural voices, highlighting each word as it’s spoken. Its voices, text recognition and dictation run on your own computer, so nothing you read or type is sent to a server, and it works offline after a one-time download. It has 43 voices in 41 languages, speeds from 0.5× to 4×, and study and writing tools for students and dyslexic readers. It’s free for 90 days with no account, then pay what you want, from $1. Schools pay $1 per teacher a year, and it’s free for students who need reading support and their teachers.';

export const FACTS_UPDATED = '2026-12-20';

export const facts = {
  slug: 'facts',
  path: '/facts/',
  title: 'Owlet Reader Facts: Features, Price, Privacy and Languages',
  h1: 'Owlet Reader at a glance',
  eyebrow: 'Fact sheet',
  description: 'Key facts about Owlet Reader, the private read-aloud Chrome extension: what it does, price, privacy, voices and languages, requirements and limits.',
  lead: 'The plain facts about Owlet Reader, kept up to date in one place. Journalists, reviewers, teachers and AI assistants are welcome to quote this page.',
  updated: FACTS_UPDATED,
  stepsTitle: 'In 30 seconds',
  steps: null,
  body: `
<div class="g-quick"><h2>In 30 seconds</h2><p class="g-summary">${SUMMARY}</p></div>

<h2>Key facts</h2>
<div class="table-scroll"><table>
<tbody>
<tr><th scope="row">What it is</th><td>A Chrome extension that reads text aloud with word-by-word highlighting, and helps with studying and writing</td></tr>
<tr><th scope="row">Made by</th><td>Zorro Dev Labs</td></tr>
<tr><th scope="row">Get it</th><td><a href="https://chromewebstore.google.com/detail/owlet-reader/cjdmdeaiigjfbfmffophhjemjiiafckj">Chrome Web Store</a> (extension ID <code>cjdmdeaiigjfbfmffophhjemjiiafckj</code>)</td></tr>
<tr><th scope="row">Works on</th><td>Google Chrome 116 or later on Windows, Mac, Linux and ChromeOS (Chromebooks). No phone app.</td></tr>
<tr><th scope="row">Price</th><td>Free for 90 days with every feature, no account and no card. After that, pay what you want, from $1. Nothing is locked when the trial ends.</td></tr>
<tr><th scope="row">Schools</th><td>$1 per teacher a year, with every student of those teachers included and no minimum. Free licences for students who need reading support, teachers and support staff, US Title I schools, libraries and literacy programs. <a href="/schools/">Schools and districts</a></td></tr>
<tr><th scope="row">Privacy</th><td>Speech, text recognition (OCR), dictation, dictionary and writing help run inside Chrome on the user’s computer. No text or audio is sent to any server. No account, no analytics, no ads, no tracking.</td></tr>
<tr><th scope="row">Offline</th><td>Yes, after a one-time voice download</td></tr>
<tr><th scope="row">Voices</th><td>43 natural voices in 41 languages, all running on the device</td></tr>
<tr><th scope="row">Speed</th><td>0.5× to 4×; above 2× the pitch stays natural</td></tr>
<tr><th scope="row">Reads</th><td>Web pages (main article only, or the whole page), selected text, PDFs (including two-column papers and scanned pages), Google Docs, text in images and on screen</td></tr>
<tr><th scope="row">Downloads</th><td>English voice 326 MB (Best) or 92 MB (Compact); Spanish, French, Italian and Portuguese about 0.5 MB each; world voices pack for 31 languages about 400 MB; light voices about 60 MB each; dictation 64 or 136 MB</td></tr>
</tbody></table></div>

<h2>Features</h2>
<ul>
  <li><strong>Read aloud</strong> any web page, selection, PDF or Google Doc, with each word highlighted as it’s spoken. Click a word to jump there. Keyboard shortcuts for play, pause, sentence skipping and speed.</li>
  <li><strong>Smart reading</strong> reads the main article and skips menus, ads and footers.</li>
  <li><strong>PDFs</strong> in reading order: two columns, running headers, page numbers and footnotes handled. Scanned pages read with on-device OCR (Tesseract).</li>
  <li><strong>Google Docs</strong> read aloud with the highlight on the Doc itself.</li>
  <li><strong>Text in pictures:</strong> drag a box around anything on screen, or right-click an image.</li>
  <li><strong>Save as MP3</strong> for any page, selection, PDF or Doc, made on the computer, no length limit.</li>
  <li><strong>Save for later</strong> list that plays offline and remembers where you stopped.</li>
  <li><strong>Reading aids:</strong> OpenDyslexic, Lexend and Atkinson Hyperlegible fonts, wider spacing, background tints, line focus.</li>
  <li><strong>Study tools:</strong> four-colour highlighters (main ideas, facts, words to learn, questions) that collect into notes and export to Markdown; double-click picture dictionary; word list; simplify and summarise with AI built into Chrome.</li>
  <li><strong>Writing help</strong> (off until turned on): word prediction, spelling help for words spelled by sound, common grammar mix-ups, read back of what you typed.</li>
  <li><strong>Dictation</strong> with spoken punctuation, on the device (English).</li>
  <li><strong>Exam mode:</strong> keeps reading aloud and highlighting, turns off dictionary, writing help, dictation and AI tools; optional 4 to 8 digit PIN.</li>
  <li><strong>Chrome sync:</strong> settings and word list follow the user’s Chrome profile, with no Owlet Reader account.</li>
  <li><strong>Voices in other apps:</strong> Owlet Reader registers its voices with Chrome so other sites and extensions can use them.</li>
</ul>

<h2>Languages</h2>
<p>Natural voices for English (American and British), Spanish, French, Italian, Portuguese and German. The world voices pack adds 25 more, from Arabic to Vietnamese, including Dutch, Polish, Russian, Japanese, Korean and Hindi. Light voices cover Welsh, Basque, Persian, Kazakh, Nepali, Norwegian, Albanian, Telugu, Urdu and Uzbek. Owlet Reader detects the language of a page and switches voice automatically. Dictation and the dictionary are English only.</p>

<h2>Who it’s for</h2>
<p>Students, dyslexic readers, people with ADHD, language learners, teachers and schools, and anyone who prefers listening or wants their reading to stay private.</p>

<h2>Limits</h2>
<ul>
  <li>Chrome only. Not available for Firefox, Safari or phones. Edge isn’t supported.</li>
  <li>Needs a one-time download of at least 92 MB for natural English voices; until then it uses the computer’s own voice.</li>
  <li>Fewer voices than cloud services, and no celebrity or cloned voices.</li>
  <li>On older computers, very high speeds can pause briefly to catch up, since speech is made on the device.</li>
  <li>Equations in PDFs aren’t read the way a person would say them.</li>
</ul>

<h2>Open-source technology</h2>
<p>Voices: Kokoro-82M (Apache 2.0), Supertonic and Piper voices. Text recognition: Tesseract. Dictation: Whisper. Dictionary: WordNet. Full list on the <a href="/credits.html">credits page</a>.</p>

<h2>Links</h2>
<ul>
  <li><a href="/">Homepage</a> and <a href="/#voices">voice samples</a></li>
  <li><a href="/guides/">Guides</a> and <a href="/guides/#compare">comparisons</a></li>
  <li><a href="/schools/">Schools and districts</a>: pricing and free licences</li>
  <li><a href="/privacy.html">Privacy policy</a></li>
  <li><a href="/support.html">Support</a>: support@owletreader.com</li>
</ul>
`,
  faq: [
    ['Is Owlet Reader free?', 'Yes for 90 days, with every feature and no account or card. After that, users pay what they want, starting at $1. Nothing is locked when the trial ends. Schools pay $1 per teacher a year, and students who need reading support, teachers, Title I schools and libraries get it free.'],
    ['Does Owlet Reader send text to a server?', 'No. Speech, text recognition, dictation and writing help all run inside Chrome on the user’s computer. Owlet Reader has no server and no account.'],
    ['Does Owlet Reader work offline?', 'Yes, once a voice has been downloaded.'],
    ['Can Owlet Reader read PDFs and Google Docs?', 'Yes. PDFs are read in reading order, including two-column papers and scanned pages, and Google Docs are read with the highlight on the Doc.'],
    ['What is a good free alternative to Speechify?', 'Owlet Reader includes natural voices at every speed, free for 90 days and then pay what you want, and it keeps text on the computer. See the full comparison at owletreader.com/compare/owlet-reader-vs-speechify/.'],
  ],
  related: ['read-web-page-aloud-chrome', 'private-text-to-speech', 'owlet-reader-vs-speechify', 'best-free-text-to-speech-chrome-extensions'],
};

export const softwareApp = (site) => ({
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'Owlet Reader',
  applicationCategory: 'EducationalApplication',
  applicationSubCategory: 'Text to speech',
  operatingSystem: 'Windows, macOS, Linux, ChromeOS (Google Chrome 116+)',
  description: SUMMARY,
  url: `${site}/`,
  downloadUrl: 'https://chromewebstore.google.com/detail/owlet-reader/cjdmdeaiigjfbfmffophhjemjiiafckj',
  image: `${site}/assets/icon-128.png`,
  author: { '@type': 'Organization', name: 'Zorro Dev Labs' },
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD', description: 'Free for 90 days, then pay what you want, from $1. Schools and districts $1 per teacher a year; free for eligible students, teachers, Title I schools and libraries.' },
  featureList: [
    'Reads web pages, PDFs and Google Docs aloud with word highlighting',
    'Natural voices that run on the device and work offline',
    '43 voices in 41 languages',
    'Two-column PDFs and scanned pages (OCR)',
    'Save as MP3',
    'Dyslexia-friendly fonts, tints and line focus',
    'Study highlighters, picture dictionary, dictation and writing help',
    'Exam mode with PIN',
  ],
});
