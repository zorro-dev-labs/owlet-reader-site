// Comparison pages. Every competitor fact must have a source in the list at the bottom of the
// page, checked on the date in CHECKED. Re-check prices before changing `updated`.

const V = [960, 568];
const S = [960, 542]; // store screenshots, cropped to the browser window
const CHECKED = 'December 2026';

const disclaimer = (names) => `<p>Checked against each company’s own pages and Chrome Web Store listings in ${CHECKED}. Prices are in US dollars for individuals. Products and prices change, so check their sites before you buy. ${names} ${names.includes(' and ') ? 'are trademarks of their owners' : 'is a trademark of its owner'}; Owlet Reader isn’t connected with ${names.includes(' and ') ? 'them' : 'it'}. We make Owlet Reader, so we’ve tried hard to be fair. If something here is wrong or out of date, <a href="mailto:support@owletreader.com">tell us</a> and we’ll fix it.</p>`;

const src = {
  sPricing: ['https://speechify.com/pricing/', 'Speechify pricing'],
  sPrivacy: ['https://speechify.com/privacy/', 'Speechify privacy policy'],
  sStore: ['https://chromewebstore.google.com/detail/speechify-text-to-speech/ljflmlehinmoeknoonhibbjpldiijjmm', 'Speechify, Chrome Web Store listing'],
  nPlans: ['https://www.naturalreaders.com/webapp.html', 'NaturalReader plans'],
  rwPricing: ['https://www.everway.com/products/read-and-write-education/pricing/', 'Read&amp;Write pricing (Everway)'],
  rwStore: ['https://chromewebstore.google.com/detail/readwrite-for-google-chro/inoeonmfapjbbkmdafoankkfajkcphgd', 'Read&amp;Write for Google Chrome, Chrome Web Store listing'],
  edgeRA: ['https://www.microsoft.com/edge/features/read-aloud', 'Microsoft Edge Read aloud'],
  edgeIR: ['https://support.microsoft.com/en-au/education/use-immersive-reader-in-microsoft-edge-1', 'Use Immersive Reader in Microsoft Edge (Microsoft Support)'],
  edgePdf: ['https://techcommunity.microsoft.com/t5/articles/microsoft-edge-read-aloud-now-with-pdf-support/m-p/1951068', 'Microsoft Edge Read aloud: now with PDF support (Microsoft Tech Community)'],
  chromeRM: ['https://support.google.com/chrome/answer/14218344', 'Use Reading mode in Chrome (Google Chrome Help)'],
  raStore: ['https://chromewebstore.google.com/detail/hdhinadidafjejdhmfkjgnolgimiaplp', 'Read Aloud: A Text to Speech Voice Reader, Chrome Web Store listing'],
  raGit: ['https://github.com/ken107/read-aloud', 'Read Aloud source code (GitHub)'],
};
const sources = (keys) => `<div class="sources"><h2 id="sources">Sources</h2><ol>${keys.map((k, i) => `<li id="s${i + 1}"><a href="${src[k][0]}" rel="noopener">${src[k][1]}</a></li>`).join('')}</ol></div>`;
const n = (i) => `<sup><a href="#s${i}">${i}</a></sup>`;

export default [
  {
    slug: 'owlet-reader-vs-speechify',
    title: 'Owlet Reader vs Speechify: Price, Privacy and Features (2026)',
    h1: 'Owlet Reader vs Speechify',
    description: 'Owlet Reader vs Speechify compared: price, free plan limits, voices, privacy and study tools. Which Chrome read-aloud tool suits you, with sources.',
    lead: 'Speechify is the best-known text-to-speech app, with hundreds of voices on every device. Owlet Reader is a Chrome extension that runs entirely on your computer. Here’s how they compare, and who each one is for.',
    media: { video: 'read-page', size: V, alt: 'Owlet Reader reading a web article aloud with word-by-word highlighting' },
    stepsTitle: 'The short answer',
    steps: [
      '<strong>Choose Speechify</strong> if you want hundreds of voices, phone and desktop apps that sync, and AI extras like quizzes and podcasts, and you’re happy paying $139 a year.',
      '<strong>Choose Owlet Reader</strong> if you mostly read in Chrome, want your text to stay on your computer, and want natural voices at full speed without a subscription.',
    ],
    body: `
<h2>Side by side</h2>
<div class="table-scroll"><table>
<thead><tr><th scope="col"></th><th scope="col" class="us">Owlet Reader</th><th scope="col">Speechify</th></tr></thead>
<tbody>
<tr><th scope="row">Price</th><td class="us">Free for 90 days, then pay what you want, from $1</td><td>Free plan; Premium $139 a year or $29 a month${n(1)}</td></tr>
<tr><th scope="row">Free natural voices</th><td class="us">All 43 voices at every speed during the trial</td><td>Free plan: 10 standard voices, up to 1.5×${n(1)}</td></tr>
<tr><th scope="row">Voices and languages</th><td class="us">43 voices, 41 languages</td><td>400+ voices, 60+ languages (Premium)${n(1)}</td></tr>
<tr><th scope="row">Top speed</th><td class="us">4×</td><td>4.5× (Premium)${n(1)}</td></tr>
<tr><th scope="row">Where speech is made</th><td class="us">On your computer, in Chrome</td><td>Speechify’s service; documents and text sync to its servers${n(2)}</td></tr>
<tr><th scope="row">Works offline</th><td class="us">Yes, after a one-time voice download</td><td>Pricing page doesn’t detail offline use${n(1)}</td></tr>
<tr><th scope="row">Account</th><td class="us">None</td><td>Sign-in to sync library across devices${n(1)}</td></tr>
<tr><th scope="row">Where it runs</th><td class="us">Chrome on Windows, Mac, Linux, ChromeOS</td><td>Web, desktop, mobile apps and Chrome${n(1)}</td></tr>
<tr><th scope="row">PDFs and Google Docs</th><td class="us">Yes, two-column PDFs in order; highlights on the Doc</td><td>Yes${n(3)}</td></tr>
<tr><th scope="row">Text in images</th><td class="us">Yes, on your computer</td><td>Screenshot to audio${n(3)}</td></tr>
<tr><th scope="row">Dictation</th><td class="us">Yes, on your computer (English)</td><td>Voice typing; unlimited on Premium${n(1)}</td></tr>
<tr><th scope="row">Study and writing</th><td class="us">Dyslexia fonts, tints, line focus, colour highlighters and notes, picture dictionary, word prediction, phonetic spelling, MP3 export, exam mode</td><td>AI quizzes, AI podcasts, AI summaries, voice companion (Premium)${n(1)}</td></tr>
</tbody></table></div>

<h2>Price</h2>
<p>Speechify’s free plan reads any text with 10 standard voices at up to 1.5× speed, and lets you upload up to 5 files. Premium unlocks the natural AI voices, speeds up to 4.5× and the AI tools, for $139 billed yearly or $29 billed monthly.${n(1)}</p>
<p>Owlet Reader gives you everything, including every natural voice at up to 4×, free for 90 days with no card. After that, you decide what it’s worth to you, from $1. Nothing is locked behind a higher tier.</p>

<h2>Privacy</h2>
<p>This is the biggest difference. Speechify is a cloud service: your documents and text are synced to its servers so your library follows you across devices,${n(2)} and its Chrome Web Store listing says it handles website content and personally identifiable information.${n(3)}</p>
<p>Owlet Reader makes speech inside Chrome on your computer. Pages, PDFs, Docs and what you type aren’t sent anywhere, there’s no account, and natural voices keep working offline. <a href="/guides/private-text-to-speech/">Why on-device matters</a>.</p>

<h2>Voices</h2>
<p>Speechify wins on choice: hundreds of voices in more than 60 languages, including well-known voices.${n(1)} Owlet Reader has 43 natural voices in 41 languages, which run on your own computer. You can <a href="/#voices">hear every Owlet Reader voice</a> before installing.</p>

<h2>Features for students</h2>
<p>Speechify’s Premium extras are AI-led: quizzes, podcasts made from your documents and summaries.${n(1)} Owlet Reader focuses on reading and writing support of the kind dyslexic students often use: reading aids, colour study highlighters that collect into notes, a picture dictionary, spelling help for words spelled by sound, and an exam mode that a teacher can lock with a PIN.</p>

<div class="verdict">
<div><h3>Speechify is better if…</h3><ul><li>you want the widest choice of voices</li><li>you listen on your phone as much as your computer</li><li>you want AI quizzes and podcasts</li></ul></div>
<div><h3>Owlet Reader is better if…</h3><ul><li>you want your reading to stay private</li><li>you want natural voices and full speed without a subscription</li><li>you need dyslexia aids, study highlighters or exam mode</li></ul></div>
</div>
${sources(['sPricing', 'sPrivacy', 'sStore'])}
${disclaimer('Speechify')}
`,
    faq: [
      ['Is there a free alternative to Speechify?', 'Owlet Reader gives you natural voices at every speed, free for 90 days, then pay what you want from $1. Chrome’s Reading mode and the open-source Read Aloud extension are free too, with fewer features.'],
      ['Is Speechify free?', 'Speechify has a free plan with 10 standard voices at up to 1.5× speed. Natural AI voices and faster speeds need Premium.'],
      ['Does Owlet Reader have a phone app?', 'No. Owlet Reader runs in Chrome on computers and Chromebooks. You can save anything as an MP3 to listen on your phone.'],
    ],
    related: ['owlet-reader-vs-naturalreader', 'best-free-text-to-speech-chrome-extensions', 'private-text-to-speech', 'speed-listening'],
  },

  {
    slug: 'owlet-reader-vs-naturalreader',
    title: 'Owlet Reader vs NaturalReader: Which Read-Aloud Tool? (2026)',
    h1: 'Owlet Reader vs NaturalReader',
    description: 'Owlet Reader vs NaturalReader compared: free plan limits, AI voices, MP3 export, OCR, privacy and price. An honest look at which suits you, with sources.',
    lead: 'NaturalReader has been around for years and offers hundreds of cloud voices, including new AI voices from big AI companies. Owlet Reader is a newer Chrome extension that does everything on your computer.',
    media: { img: 'mp3', size: S, alt: 'Owlet Reader saving an article as an MP3 made on the computer' },
    stepsTitle: 'The short answer',
    steps: [
      '<strong>Choose NaturalReader</strong> if you want the most voices, voice cloning and emotion control, and apps beyond Chrome.',
      '<strong>Choose Owlet Reader</strong> if you want natural voices without a daily time limit, MP3s without a character cap, and nothing sent to the cloud.',
    ],
    body: `
<h2>Side by side</h2>
<div class="table-scroll"><table>
<thead><tr><th scope="col"></th><th scope="col" class="us">Owlet Reader</th><th scope="col">NaturalReader</th></tr></thead>
<tbody>
<tr><th scope="row">Price</th><td class="us">Free for 90 days, then pay what you want, from $1</td><td>Free; Plus $119 a year ($20.90 monthly); Pro $159 a year ($25.90 monthly)${n(1)}</td></tr>
<tr><th scope="row">Free natural voices</th><td class="us">All voices, no time limit, during the trial</td><td>Free voices unlimited; AI voices 5 minutes a day${n(1)}</td></tr>
<tr><th scope="row">Voices and languages</th><td class="us">43 voices, 41 languages</td><td>Hundreds of AI voices, 90+ languages${n(1)}</td></tr>
<tr><th scope="row">Where speech is made</th><td class="us">On your computer</td><td>Cloud voices from Azure (Plus) and Gemini and OpenAI (Pro)${n(1)}</td></tr>
<tr><th scope="row">MP3 export</th><td class="us">Yes, no character limit, made on your computer</td><td>Plus: 1 million characters a month${n(1)}</td></tr>
<tr><th scope="row">OCR</th><td class="us">Yes, on your computer</td><td>OCR scanner on Plus${n(1)}</td></tr>
<tr><th scope="row">Works offline</th><td class="us">Yes, after setup</td><td>Not stated for AI voices${n(1)}</td></tr>
<tr><th scope="row">Apps</th><td class="us">Chrome extension</td><td>Web app, Chrome extension and more${n(1)}</td></tr>
<tr><th scope="row">Extras</th><td class="us">Dyslexia aids, study highlighters, picture dictionary, dictation, word prediction, exam mode</td><td>Voice cloning, annotations, ReadAI features, tone and emotion control (Pro)${n(1)}</td></tr>
</tbody></table></div>

<h2>Free plans compared</h2>
<p>NaturalReader’s free plan lets you listen without limit using its free voices, but the natural AI voices are limited to 5 minutes a day.${n(1)} Owlet Reader’s 90-day trial includes every natural voice with no daily limit, plus MP3 export, OCR and dictation.</p>

<h2>Paid plans</h2>
<p>NaturalReader Plus is $119 a year (or $20.90 monthly) and adds AI voices at up to 500,000 characters a day, MP3 downloads up to 1 million characters a month and the OCR scanner. Pro is $159 a year (or $25.90 monthly) and adds HD voices built on Gemini and ChatGPT models, with tone and emotion control.${n(1)} After its trial, Owlet Reader is pay what you want, from $1, with no character limits, because the work happens on your computer.</p>

<h2>Privacy</h2>
<p>NaturalReader says documents are only used to generate audio, are never used to train AI models and aren’t sold.${n(1)} That’s good practice. Its AI voices are still cloud voices from Azure, Gemini and OpenAI,${n(1)} so your text is processed on servers. Owlet Reader’s voices run in Chrome, so your text isn’t sent anywhere at all.</p>

<h2>Voice quality</h2>
<p>NaturalReader’s Pro voices, built on large cloud AI models, can be very expressive. Owlet Reader’s voices are smaller models that fit on a laptop. They sound natural and clear, though they won’t act out emotions. <a href="/#voices">Listen to Owlet Reader’s voices</a> and judge for yourself.</p>

<div class="verdict">
<div><h3>NaturalReader is better if…</h3><ul><li>you want the most expressive cloud voices</li><li>you want voice cloning</li><li>you need 90+ languages</li></ul></div>
<div><h3>Owlet Reader is better if…</h3><ul><li>you want natural voices without a daily limit</li><li>you make lots of MP3s</li><li>you want everything to stay on your computer</li></ul></div>
</div>
${sources(['nPlans'])}
${disclaimer('NaturalReader')}
`,
    faq: [
      ['Is NaturalReader free?', 'NaturalReader has a free plan with unlimited free voices and 5 minutes a day of AI voices.'],
      ['Which is better for MP3s?', 'NaturalReader Plus allows 1 million characters of MP3 a month. Owlet Reader has no character limit, because the MP3 is made on your computer.'],
      ['Does Owlet Reader do voice cloning?', 'No. Owlet Reader focuses on reading and writing support with private, on-device voices.'],
    ],
    related: ['owlet-reader-vs-speechify', 'article-pdf-to-mp3', 'best-free-text-to-speech-chrome-extensions', 'private-text-to-speech'],
  },

  {
    slug: 'owlet-reader-vs-read-and-write',
    title: 'Owlet Reader vs Read&Write for Google Chrome (2026)',
    h1: 'Owlet Reader vs Read&Write',
    description: 'Owlet Reader vs Read&Write for Google Chrome compared for students, dyslexia and schools: features, exam use, privacy and price, with sources.',
    updated: '2026-12-20',
    lead: 'Read&Write by Texthelp (now Everway) is a familiar name in schools, with a long list of literacy tools. Owlet Reader covers many of the same everyday tools, runs on the device, and costs far less.',
    media: { img: 'study-highlighters', size: S, alt: 'Owlet Reader’s selection toolbar with Listen, four highlighter colours, Simplify and Summarize' },
    stepsTitle: 'The short answer',
    steps: [
      '<strong>Choose Read&amp;Write</strong> if your school already licenses it, or you need its full toolkit, like translation, a vocabulary builder, voice notes and the research folder.',
      '<strong>Choose Owlet Reader</strong> if you’re an individual or a school that wants the core read-aloud and writing tools, privately, for a fraction of the price.',
    ],
    body: `
<h2>Side by side</h2>
<div class="table-scroll"><table>
<thead><tr><th scope="col"></th><th scope="col" class="us">Owlet Reader</th><th scope="col">Read&amp;Write</th></tr></thead>
<tbody>
<tr><th scope="row">Price for one person</th><td class="us">Free for 90 days, then pay what you want, from $1</td><td>$184 a year${n(1)}</td></tr>
<tr><th scope="row">Teachers</th><td class="us">Free</td><td>Free premium for K-12 teachers${n(1)}</td></tr>
<tr><th scope="row">Schools</th><td class="us">$1 per teacher a year, all their students included; no accounts to manage</td><td>K-12 district $2.75 per seat a year; school groups $18.30 per seat, minimum 150${n(1)}</td></tr>
<tr><th scope="row">Free licences</th><td class="us">Students who need reading support, Title I schools, libraries</td><td>Not listed${n(1)}</td></tr>
<tr><th scope="row">Trial</th><td class="us">90 days, every feature</td><td>30 days${n(2)}</td></tr>
<tr><th scope="row">Text to speech</th><td class="us">Natural on-device voices, word highlighting</td><td>Text-to-speech, read the web, PDF reader${n(1)}</td></tr>
<tr><th scope="row">Study tools</th><td class="us">Four-colour highlighters into notes, picture dictionary, word list</td><td>Collect highlights, dictionary and picture dictionary, vocabulary list${n(1)}</td></tr>
<tr><th scope="row">Writing tools</th><td class="us">Word prediction, phonetic spelling, grammar mix-ups, dictation, read back</td><td>Prediction, spell check, Check It, Talk&amp;Type, speak as I type${n(1)}</td></tr>
<tr><th scope="row">Reading aids</th><td class="us">Dyslexia fonts, spacing, tints, line focus</td><td>Screen masking${n(1)}</td></tr>
<tr><th scope="row">Text in images</th><td class="us">Yes</td><td>Screenshot reader${n(1)}</td></tr>
<tr><th scope="row">Simplify</th><td class="us">Simplify and summarise, with AI in Chrome</td><td>Simplify, Rewordify, AI tools${n(1)}</td></tr>
<tr><th scope="row">Exams</th><td class="us">Exam mode with optional PIN</td><td>Not covered on the pricing page${n(1)}</td></tr>
<tr><th scope="row">Data, per store listing</th><td class="us">Collects nothing</td><td>Personally identifiable information, user activity, website content${n(2)}</td></tr>
</tbody></table></div>

<h2>Features</h2>
<p>Read&amp;Write has a long feature list, including translation, voice notes, an audio maker, a research folder, a verb checker and practice reading aloud.${n(1)} If you use those, it’s hard to beat. Owlet Reader covers the tools most students reach for every day: reading aloud with highlighting, PDFs and Google Docs, a picture dictionary, colour highlighters that become notes, word prediction, spelling help for words spelled by sound, dictation, simplify and summarise, and reading aids.</p>

<h2>Price</h2>
<p>An individual Read&amp;Write licence is $184 a year, and K-12 teachers can get premium free.${n(1)} Owlet Reader is free for 90 days with every feature, then pay what you want from $1. For a family paying for one student, that’s a big difference.</p>
<p>For schools, Read&amp;Write charges $2.75 per seat a year at district level and $18.30 per seat for school groups of 150 or more.${n(1)} Owlet Reader charges $1 per teacher a year, with all their students included, and is free for teachers, for students who need reading support and for Title I schools. <a href="/schools/">School pricing and free licences</a>.</p>

<h2>Privacy</h2>
<p>Read&amp;Write’s Chrome Web Store listing says it collects personally identifiable information, user activity and website content.${n(2)} Owlet Reader collects none of these. Its voices, text recognition, dictation and writing help run on the device, and there are no accounts. For schools, that means no student data to put in a data-processing agreement.</p>

<h2>Exams</h2>
<p>Owlet Reader’s exam mode keeps reading aloud and highlighting on and turns everything else off, and a teacher can lock it with a PIN. <a href="/guides/exam-mode-read-aloud/">How exam mode works</a>.</p>

<div class="verdict">
<div><h3>Read&amp;Write is better if…</h3><ul><li>your school already provides it</li><li>you need translation, voice notes or the research folder</li></ul></div>
<div><h3>Owlet Reader is better if…</h3><ul><li>you’re paying for it yourself, or your school is counting the cost</li><li>you want student data to stay on the device</li><li>you want natural voices and exam mode built in</li></ul></div>
</div>
${sources(['rwPricing', 'rwStore'])}
${disclaimer('Read&amp;Write')}
`,
    faq: [
      ['Is Read&Write free?', 'Read&Write has a 30-day free trial, and premium is free for K-12 teachers. An individual licence is $184 a year.'],
      ['Can students use both?', 'Yes, but having two toolbars on the same page can be confusing. Try Owlet Reader during its 90-day trial and see which your student prefers.'],
      ['Does Owlet Reader work on school Chromebooks?', 'Yes. Admins can install it for a class from the Google Admin console. There are no accounts to set up.'],
    ],
    related: ['text-to-speech-for-dyslexia', 'read-aloud-for-teachers', 'exam-mode-read-aloud', 'owlet-reader-vs-speechify'],
  },

  {
    slug: 'owlet-reader-vs-edge-read-aloud',
    title: 'Owlet Reader vs Microsoft Edge Read Aloud and Immersive Reader',
    h1: 'Owlet Reader vs Microsoft Immersive Reader and Edge Read Aloud',
    description: 'Edge’s Read Aloud and Immersive Reader are free and good. How they compare with Owlet Reader in Chrome: voices, offline use, PDFs, Google Docs and study tools.',
    lead: 'If you use Microsoft Edge, you already have a good free read-aloud tool built in. Owlet Reader is for Chrome. Here’s what each does well, so you can decide whether you need an extension at all.',
    media: { video: 'reading-aids', size: V, alt: 'Owlet Reader’s reading aids: font, spacing, tint and line focus applied while reading aloud' },
    stepsTitle: 'The short answer',
    steps: [
      '<strong>Already happy in Edge?</strong> Read Aloud and Immersive Reader are free and cover the basics well. You may not need anything else.',
      '<strong>Using Chrome,</strong> or want natural voices that work fully offline, study highlighters, dictation and exam mode? That’s what Owlet Reader is for.',
    ],
    body: `
<h2>Side by side</h2>
<div class="table-scroll"><table>
<thead><tr><th scope="col"></th><th scope="col" class="us">Owlet Reader</th><th scope="col">Edge Read Aloud and Immersive Reader</th></tr></thead>
<tbody>
<tr><th scope="row">Browser</th><td class="us">Chrome (Windows, Mac, Linux, ChromeOS)</td><td>Microsoft Edge, desktop and mobile${n(1)}</td></tr>
<tr><th scope="row">Price</th><td class="us">Free for 90 days, then pay what you want, from $1</td><td>Free, built into Edge</td></tr>
<tr><th scope="row">Natural voices offline</th><td class="us">Yes, all downloaded voices</td><td>Works offline with only a few voice options${n(1)}</td></tr>
<tr><th scope="row">Reads on the page</th><td class="us">Yes, highlights words on the page itself</td><td>Read Aloud on the page; Immersive Reader in its own view${n(2)}</td></tr>
<tr><th scope="row">PDFs</th><td class="us">Yes, two-column papers in order, scanned pages with OCR</td><td>Read Aloud in Edge’s PDF reader${n(3)}</td></tr>
<tr><th scope="row">Google Docs</th><td class="us">Yes, highlighted on the Doc</td><td>Not mentioned on Microsoft’s pages</td></tr>
<tr><th scope="row">Reading aids</th><td class="us">Dyslexia fonts, spacing, tints, line focus</td><td>Text size and spacing, column width, page themes, line focus${n(2)}</td></tr>
<tr><th scope="row">Dictionary</th><td class="us">Definitions, pictures, pronunciation, word list</td><td>Picture dictionary${n(2)}</td></tr>
<tr><th scope="row">Translate</th><td class="us">No</td><td>Yes${n(2)}</td></tr>
<tr><th scope="row">Study and writing</th><td class="us">Colour highlighters into notes, dictation, word prediction, phonetic spelling, MP3 export, exam mode</td><td>Not part of Immersive Reader${n(2)}</td></tr>
</tbody></table></div>

<h2>What Edge does well</h2>
<p>Edge’s Read Aloud offers a range of natural-sounding voices and accents, and works on desktop and in the Edge mobile app.${n(1)} Immersive Reader gives you a clean view with text size and spacing, page themes, line focus of one, three or five lines, a picture dictionary and translation.${n(2)} It’s free and needs no setup. If you use Edge, try it first.</p>

<h2>Where Owlet Reader is different</h2>
<ul>
  <li><strong>It’s for Chrome,</strong> including Chromebooks, where most schools are.</li>
  <li><strong>Natural voices work fully offline.</strong> Microsoft says Read Aloud works offline with only a few voices;${n(1)} Owlet Reader’s natural voices all run on your computer once downloaded, which also means your text isn’t sent to a speech service.</li>
  <li><strong>Google Docs and tricky PDFs.</strong> Owlet Reader highlights on Google Docs and reads two-column papers in order.</li>
  <li><strong>Study and writing tools:</strong> colour highlighters that collect into notes, dictation, word prediction, spelling help for words spelled by sound, MP3 export and a PIN-locked exam mode.</li>
</ul>
${sources(['edgeRA', 'edgeIR', 'edgePdf'])}
${disclaimer('Microsoft Edge and Immersive Reader')}
`,
    faq: [
      ['Can I use Immersive Reader in Chrome?', 'Immersive Reader is built into Edge and Microsoft apps like Word and OneNote. In Chrome, you need an extension such as Owlet Reader, or Chrome’s own Reading mode.'],
      ['Does Owlet Reader work in Edge?', 'Owlet Reader is made and tested for Chrome. Edge can install extensions from the Chrome Web Store, but we don’t support Edge yet.'],
      ['Which has better voices?', 'Both have natural voices. Edge’s best voices are online; Owlet Reader’s run on your computer. Listen to Owlet Reader’s on our homepage and compare.'],
    ],
    related: ['owlet-reader-vs-chrome-reading-mode', 'text-to-speech-offline', 'text-to-speech-for-dyslexia', 'best-free-text-to-speech-chrome-extensions'],
  },

  {
    slug: 'owlet-reader-vs-chrome-reading-mode',
    title: 'Owlet Reader vs Chrome’s Built-In Reading Mode Read Aloud',
    h1: 'Owlet Reader vs Chrome’s built-in Reading mode',
    description: 'Chrome’s Reading mode can read articles aloud for free. When it’s enough, when it isn’t, and what Owlet Reader adds: PDFs, Google Docs, study tools and privacy.',
    lead: 'Chrome now has a Reading mode with a read-aloud button. It’s free and built in, and for simple articles it’s good. Here’s when it’s all you need, and when an extension like Owlet Reader is worth adding.',
    media: { video: 'read-page', size: V, alt: 'Owlet Reader reading aloud on the web page itself, with the floating player' },
    stepsTitle: 'The short answer',
    steps: [
      '<strong>Reading news articles now and then?</strong> Chrome’s Reading mode may be all you need.',
      '<strong>Reading PDFs, Google Docs, scanned pages or study material every day,</strong> or want writing help and exam mode? Add Owlet Reader.',
    ],
    body: `
<h2>Side by side</h2>
<div class="table-scroll"><table>
<thead><tr><th scope="col"></th><th scope="col" class="us">Owlet Reader</th><th scope="col">Chrome Reading mode</th></tr></thead>
<tbody>
<tr><th scope="row">Price</th><td class="us">Free for 90 days, then pay what you want, from $1</td><td>Free, built in</td></tr>
<tr><th scope="row">Where it reads</th><td class="us">On the page itself, or in a reader view</td><td>A separate Reading mode view, full screen or side panel${n(1)}</td></tr>
<tr><th scope="row">Voices</th><td class="us">43 natural voices, 41 languages, chosen per language</td><td>Google natural voices downloaded for your language; system voice as a fallback${n(1)}</td></tr>
<tr><th scope="row">Highlighting</th><td class="us">Word and sentence</td><td>Adaptive, word or sentence${n(1)}</td></tr>
<tr><th scope="row">Reading aids</th><td class="us">Dyslexia fonts, spacing, tints, line focus</td><td>Typeface, line height, letter spacing, colour themes, line focus${n(1)}</td></tr>
<tr><th scope="row">Pages it works on</th><td class="us">Any page, plus selections</td><td>Not every website; not forms, forums or image galleries${n(1)}</td></tr>
<tr><th scope="row">PDFs</th><td class="us">Yes, columns in order, scans with OCR</td><td>Not mentioned in Google’s help${n(1)}</td></tr>
<tr><th scope="row">Google Docs</th><td class="us">Yes, highlighted on the Doc</td><td>Not mentioned in Google’s help${n(1)}</td></tr>
<tr><th scope="row">Text in images</th><td class="us">Yes</td><td>No</td></tr>
<tr><th scope="row">Study and writing</th><td class="us">Highlighters and notes, dictionary, dictation, word prediction, spelling help, read back, MP3, exam mode</td><td>No</td></tr>
</tbody></table></div>

<h2>What Reading mode does well</h2>
<p>Open it from the Reading mode icon in the address bar, or by right-clicking the page. It shows the article in a clean view, and you can change the typeface, line height, letter spacing and colours, and turn on line focus. Read aloud has play, pause, sentence skipping and speed, and highlights words or sentences as it goes. Chrome downloads Google’s natural voices for your language automatically.${n(1)} For a quick listen to an article, that’s a lot for free.</p>

<h2>Where it stops</h2>
<p>Google says Reading mode doesn’t work on every website, and not well on things like forms, forums and image galleries.${n(1)} It reads in its own view, not on the page. Its help page doesn’t mention PDFs or Google Docs, and it has no tools for text in pictures, studying or writing.</p>

<h2>What Owlet Reader adds</h2>
<ul>
  <li><strong>Reads where you are.</strong> On the page itself, with the highlight on the real text, or in a reader view if you prefer.</li>
  <li><strong>PDFs, Google Docs and scans.</strong> <a href="/guides/listen-to-pdf-chrome/">Two-column PDFs in order</a>, <a href="/guides/read-google-docs-aloud/">highlighting on Google Docs</a>, and <a href="/guides/read-scanned-pdf-image-aloud/">text in pictures</a>.</li>
  <li><strong>Study tools:</strong> colour highlighters that collect into notes, a picture dictionary and a word list.</li>
  <li><strong>Writing help:</strong> dictation, word prediction, spelling help for words spelled by sound, and read back.</li>
  <li><strong>Save for later and MP3s,</strong> to listen offline or on your phone.</li>
  <li><strong>Exam mode</strong> with a PIN.</li>
</ul>
${sources(['chromeRM'])}
${disclaimer('Chrome')}
`,
    faq: [
      ['How do I make Chrome read a page aloud without an extension?', 'Open Reading mode (the icon in the address bar, or right-click the page and choose Open in reading mode), then press play.'],
      ['Can I use both?', 'Yes. They don’t get in each other’s way. Many people use Reading mode for quick articles and Owlet Reader for PDFs, Docs and studying.'],
      ['Is Owlet Reader made by Google?', 'No. Owlet Reader is an independent Chrome extension.'],
    ],
    related: ['read-web-page-aloud-chrome', 'owlet-reader-vs-edge-read-aloud', 'best-free-text-to-speech-chrome-extensions', 'listen-to-pdf-chrome'],
  },

  {
    slug: 'best-free-text-to-speech-chrome-extensions',
    title: 'Best Free Text to Speech Chrome Extensions in 2027',
    h1: 'The best free text to speech Chrome extensions in 2027',
    description: 'The best free ways to have Chrome read aloud in 2027, compared honestly: what each free plan includes, voice limits, PDFs, Google Docs and privacy.',
    lead: '“Free” means very different things in read-aloud tools: some are free forever with basic voices, some limit natural voices to a few minutes a day, and some are free trials. Here’s what you actually get from each.',
    media: { video: 'pdf', size: V, alt: 'A two-column PDF being read aloud in order by Owlet Reader' },
    stepsTitle: 'Quick picks',
    steps: [
      '<strong>Best for privacy and studying:</strong> Owlet Reader (free for 90 days, then pay what you want).',
      '<strong>Best built-in option:</strong> Chrome’s Reading mode.',
      '<strong>Best free-forever extension:</strong> Read Aloud by LSD Software (open source).',
      '<strong>Most voices, if you’ll pay later:</strong> Speechify or NaturalReader.',
    ],
    body: `
<p class="note"><strong>Full disclosure:</strong> we make Owlet Reader. We’ve listed it first because this is our site, but we’ve described every tool from its own pages, with sources, and said what each does better.</p>

<h2>At a glance</h2>
<div class="table-scroll"><table>
<thead><tr><th scope="col">Tool</th><th scope="col">What’s free</th><th scope="col">Natural voices free?</th><th scope="col">Where speech is made</th></tr></thead>
<tbody>
<tr><th scope="row" class="us">Owlet Reader</th><td class="us">Everything for 90 days; then pay what you want, from $1</td><td class="us">Yes, all 43</td><td class="us">On your computer</td></tr>
<tr><th scope="row">Chrome Reading mode</th><td>Built in${n(1)}</td><td>Yes, Google voices for your language${n(1)}</td><td>Voices downloaded by Chrome${n(1)}</td></tr>
<tr><th scope="row">Read Aloud (LSD Software)</th><td>Free, open source${n(2)}${n(3)}</td><td>Browser voices; cloud voices need your own API keys${n(2)}</td><td>Your browser, or the cloud provider you connect${n(2)}</td></tr>
<tr><th scope="row">Speechify</th><td>Free plan${n(4)}</td><td>No: 10 standard voices, up to 1.5×${n(4)}</td><td>Cloud; documents sync to Speechify’s servers${n(5)}</td></tr>
<tr><th scope="row">NaturalReader</th><td>Free plan${n(6)}</td><td>AI voices 5 minutes a day${n(6)}</td><td>Cloud (Azure, Gemini, OpenAI)${n(6)}</td></tr>
<tr><th scope="row">Read&amp;Write</th><td>30-day trial; free for K-12 teachers${n(7)}${n(8)}</td><td>During the trial</td><td>Store listing says it collects website content${n(7)}</td></tr>
</tbody></table></div>

<h2>1. Owlet Reader</h2>
<p><strong>Best for:</strong> students, dyslexic readers and anyone who wants reading to stay private.</p>
<p>Natural voices that run on your computer, with word-by-word highlighting on web pages, PDFs (two-column papers in order) and Google Docs. Adds text in pictures, MP3 export, reading aids, study highlighters, a picture dictionary, dictation, writing help and exam mode. Every feature is free for 90 days with no account; after that you pay what you want, from $1.</p>
<p><strong>Downsides:</strong> a one-time voice download (92 to 326 MB for English), fewer voices than cloud services, and Chrome only.</p>

<h2>2. Chrome Reading mode</h2>
<p><strong>Best for:</strong> quick listening to articles with nothing to install.</p>
<p>Built into Chrome. Shows a clean view of the article with read aloud, word or sentence highlighting, speed control, fonts, spacing, colours and line focus, using Google natural voices it downloads for your language.${n(1)}</p>
<p><strong>Downsides:</strong> doesn’t work on every site, reads in its own view rather than on the page, and Google’s help doesn’t mention PDFs or Google Docs.${n(1)} <a href="/compare/owlet-reader-vs-chrome-reading-mode/">Full comparison</a>.</p>

<h2>3. Read Aloud by LSD Software</h2>
<p><strong>Best for:</strong> a free, open-source reader that’s been around for years.</p>
<p>Reads web pages, PDFs and Google Docs with your browser’s voices, and can use cloud voices from Google, Amazon, IBM, Microsoft and OpenAI if you bring your own API keys. It lists about 6 million users, and its code is on GitHub.${n(2)}${n(3)}</p>
<p><strong>Downsides:</strong> the free voices are your browser’s, which vary by computer; the best voices need cloud accounts, which send text to those providers. Its store listing declares personally identifiable information, authentication information and website content.${n(2)}</p>

<h2>4. Speechify</h2>
<p><strong>Best for:</strong> people who’ll pay for hundreds of voices on every device.</p>
<p>The free plan reads any text with 10 standard voices at up to 1.5× and includes voice typing.${n(4)} Premium ($139 a year) adds 400+ AI voices, up to 4.5× speed and AI tools.${n(4)}</p>
<p><strong>Downsides:</strong> the free plan has no natural voices, and documents sync to Speechify’s servers.${n(5)} <a href="/compare/owlet-reader-vs-speechify/">Full comparison</a>.</p>

<h2>5. NaturalReader</h2>
<p><strong>Best for:</strong> trying expressive AI voices.</p>
<p>The free plan has unlimited free voices and 5 minutes a day of AI voices. Plus ($119 a year) and Pro ($159 a year) add more AI voice time, MP3s and OCR.${n(6)}</p>
<p><strong>Downsides:</strong> natural voices are time-limited on the free plan, and all AI voices are cloud voices. <a href="/compare/owlet-reader-vs-naturalreader/">Full comparison</a>.</p>

<h2>6. Read&amp;Write for Google Chrome</h2>
<p><strong>Best for:</strong> students whose school provides it, and K-12 teachers (free).</p>
<p>A broad literacy toolbar with text to speech, dictionaries, prediction, highlights and more. Free for 30 days, then $184 a year for one person.${n(7)}${n(8)}</p>
<p><strong>Downsides:</strong> expensive for individuals, and its store listing declares it collects personally identifiable information, user activity and website content.${n(7)} <a href="/compare/owlet-reader-vs-read-and-write/">Full comparison</a>.</p>

<h2>How to choose</h2>
<ul>
  <li><strong>Just want articles read now and then?</strong> Start with Chrome’s Reading mode.</li>
  <li><strong>Read PDFs, Docs and study material every day?</strong> Try Owlet Reader for 90 days.</li>
  <li><strong>Need every voice under the sun, on your phone too?</strong> Speechify or NaturalReader, on a paid plan.</li>
  <li><strong>Care where your text goes?</strong> Pick a tool whose natural voices run on your computer.</li>
</ul>
${sources(['chromeRM', 'raStore', 'raGit', 'sPricing', 'sPrivacy', 'nPlans', 'rwStore', 'rwPricing'])}
${disclaimer('Chrome, Read Aloud, Speechify, NaturalReader and Read&amp;Write')}
`,
    faq: [
      ['What is the best free text to speech for Chrome?', 'For articles, Chrome’s built-in Reading mode is free and good. For PDFs, Google Docs, studying and privacy, Owlet Reader is free for 90 days and then pay what you want. For a free-forever extension, Read Aloud by LSD Software is open source.'],
      ['Which free text to speech sounds most natural?', 'Tools with AI voices sound most natural. Owlet Reader includes its natural voices in the free trial, Chrome Reading mode uses Google’s natural voices, and Speechify and NaturalReader keep theirs mostly for paid plans.'],
      ['Is there text to speech that doesn’t send my text online?', 'Yes. Owlet Reader makes all its speech on your computer. Your computer’s built-in voices also work offline.'],
    ],
    related: ['owlet-reader-vs-speechify', 'owlet-reader-vs-chrome-reading-mode', 'private-text-to-speech', 'read-web-page-aloud-chrome'],
  },
];
