// How-to guides: one task each. Body HTML is written by hand; keep claims in line with
// the extension's README (zorro-dev-labs/owlet-reader) and the homepage.

const V = [960, 568]; // clips cut from the store promo video (real extension, headless Chrome)
const S = [960, 542]; // store screenshots, cropped to the browser window
const W = [960, 688]; // reader and settings screenshots

export default [
  {
    slug: 'read-web-page-aloud-chrome',
    title: 'How to Read Any Web Page Aloud in Chrome (Free, Natural Voices)',
    h1: 'How to read any web page aloud in Chrome',
    description: 'Have Chrome read any web page aloud in a natural voice, with each word highlighted as it’s spoken. Three ways to start, plus shortcuts and tips.',
    lead: 'Chrome can read web pages out loud with the right extension. Here’s how to do it with Owlet Reader, which reads in natural voices, highlights each word as it goes and runs entirely on your computer.',
    media: { video: 'read-page', size: V, alt: 'Owlet Reader reading a science article aloud in Chrome, highlighting each word as it is spoken', caption: 'The highlight follows the voice word by word. The floating player sits at the bottom of the page.' },
    steps: [
      'Add <a href="https://owlet.s.gy/chrome" target="_blank" rel="noopener">Owlet Reader</a> to Chrome and pick a voice on the welcome page.',
      'Open the page you want to hear.',
      'Click the owl in Chrome’s toolbar and choose <strong>Read this page aloud</strong>, or press <kbd>Alt</kbd>+<kbd>Shift</kbd>+<kbd>R</kbd>.',
      'Follow the highlighted words. Click any word to jump there, and press <kbd>Esc</kbd> to stop.',
    ],
    body: `
<h2>Step 1: Add Owlet Reader to Chrome</h2>
<p>Open <a href="https://owlet.s.gy/chrome" target="_blank" rel="noopener">Owlet Reader in the Chrome Web Store</a> and click <strong>Add to Chrome</strong>. A welcome page opens. It plays a few voice samples so you can choose one you like, then downloads that voice once. The English voice is 326 MB (“Best”) or 92 MB (“Compact”, for older computers).</p>
<p>You can start listening straight away: until the download finishes, Owlet Reader uses your computer’s own voice.</p>
<div class="tip"><p><strong>Can’t see the owl?</strong> Click the puzzle piece at the top right of Chrome, then the pin next to Owlet Reader. Now it stays in your toolbar.</p></div>

<h2>Step 2: Start reading</h2>
<p>There are three ways to start, and they all do the same thing:</p>
<ul>
  <li><strong>The toolbar button.</strong> Click the owl and choose <strong>Read this page aloud</strong>. To hear just a part, select it first and choose <strong>Read only what I selected</strong>.</li>
  <li><strong>The keyboard.</strong> Press <kbd>Alt</kbd>+<kbd>Shift</kbd>+<kbd>R</kbd>. With text selected, it reads the selection. Without, it starts at the first paragraph you can see.</li>
  <li><strong>Right-click.</strong> Right-click the page and choose <strong>Listen to this page</strong>, or select some text, right-click and choose <strong>Listen with Owlet Reader</strong>.</li>
</ul>
<figure><img src="/assets/guides/listen-page-popup.webp" width="960" height="513" alt="The Owlet Reader popup with a big Read this page aloud button next to a web article" loading="lazy"><figcaption>The popup has one big button for the whole page, and one for what you selected.</figcaption></figure>

<h2>Step 3: Follow along and take control</h2>
<p>Each word lights up as it’s spoken, and the sentence around it is shaded, so your eyes always know where to be. The page scrolls by itself. While it reads you can:</p>
<ul>
  <li><strong>Jump around:</strong> click any word to continue from there, or use the arrows on the player to go back or forward a sentence (<kbd>Alt</kbd>+<kbd>Shift</kbd>+<kbd>←</kbd> and <kbd>→</kbd>).</li>
  <li><strong>Change the speed:</strong> click <strong>1×</strong> on the player, or press <kbd>Alt</kbd>+<kbd>Shift</kbd>+<kbd>↑</kbd> and <kbd>↓</kbd>. Anything from 0.5× to 4× works.</li>
  <li><strong>Pause:</strong> <kbd>Alt</kbd>+<kbd>Shift</kbd>+<kbd>P</kbd>. <strong>Stop:</strong> <kbd>Esc</kbd>.</li>
  <li><strong>Make the page easier to read:</strong> the <strong>Aa</strong> button on the player changes the font, spacing and background colour.</li>
</ul>

<h2>Why it skips the menus</h2>
<p>Most read-aloud tools read everything on the page: the menu, the cookie banner, the “related stories” and the footer. Owlet Reader’s smart reading finds the main article and reads that, the way a reader view would. If it ever leaves out something you wanted, choose <strong>Read the whole page</strong>, or turn smart reading off in Settings → Reading.</p>

<h2>Is my page sent anywhere?</h2>
<p>No. Many read-aloud extensions send the text to a cloud service to make the speech. Owlet Reader’s voices run inside Chrome on your computer, so the page you’re reading never leaves it. That matters for school portals, work documents, email and anything else you’d rather keep to yourself. <a href="/guides/private-text-to-speech/">More on why on-device matters</a>.</p>
`,
    faq: [
      ['Does Chrome have a built-in read aloud?', 'Chrome’s Reading mode has a read aloud button on computers. It works well for simple articles. An extension like Owlet Reader reads on the page itself, handles PDFs and Google Docs, and adds study and writing tools. <a href="/compare/owlet-reader-vs-chrome-reading-mode/">See the comparison</a>.'],
      ['Is it free?', 'Owlet Reader is free for 90 days with every feature, and needs no account or card. After that you pay what you want, starting at $1.'],
      ['Does it work on Chromebooks, Windows and Mac?', 'Yes. Owlet Reader runs in Chrome on Windows, Mac, Linux and ChromeOS. On setup it tests how fast your computer speaks and picks the right settings.'],
      ['Can it read pages in other languages?', 'Yes. Owlet Reader notices the language of the page and switches to a matching voice. It has voices for 41 languages. <a href="/guides/listen-in-other-languages/">How to set them up</a>.'],
    ],
    related: ['listen-to-pdf-chrome', 'read-google-docs-aloud', 'speed-listening', 'text-to-speech-for-dyslexia'],
  },

  {
    slug: 'listen-to-pdf-chrome',
    title: 'How to Listen to a PDF in Chrome (Read PDFs Aloud for Free)',
    h1: 'How to listen to a PDF in Chrome',
    description: 'Have a PDF read aloud in Chrome with natural voices and word-by-word highlighting, including PDFs on your computer, two-column papers and scanned pages.',
    lead: 'PDFs are where most read-aloud tools struggle: columns get mixed up, page numbers get read out, and scanned pages are silent. Here’s how to listen to any PDF in Chrome with Owlet Reader.',
    media: { video: 'pdf', size: V, alt: 'A PDF research paper opening in the Owlet Reader reader view and being read aloud with the current word highlighted', caption: 'Owlet Reader opens the PDF in its own reader, in reading order, and starts reading.' },
    steps: [
      'Open the PDF in Chrome, or click the owl and choose <strong>Open a PDF or photo</strong> for a file on your computer.',
      'Owlet Reader opens it in its reader, with the text in reading order.',
      'Press <strong>Listen</strong>, or <kbd>Alt</kbd>+<kbd>Shift</kbd>+<kbd>R</kbd>.',
      'Click any word to jump there. Save it for later or as an MP3 if you want to finish it elsewhere.',
    ],
    body: `
<h2>PDFs on the web</h2>
<p>When you open a PDF link in Chrome, click the owl in the toolbar and choose <strong>Read this page aloud</strong>. Owlet Reader opens the PDF in its own reader page and reads it with your chosen voice, highlighting each word. The reader shows the text in a clean, single column that’s easy to follow, and you can change the font, spacing and background with the <strong>Aa</strong> button.</p>

<h2>PDFs on your computer</h2>
<p>Click the owl and choose <strong>Open a PDF or photo</strong>, then pick the file. That’s it. The file is opened on your computer and never uploaded.</p>
<div class="note"><p>Prefer to drag PDFs straight into Chrome? Then let Owlet Reader see local files: go to <code>chrome://extensions</code>, click <strong>Details</strong> under Owlet Reader and turn on <strong>Allow access to file URLs</strong>.</p></div>

<h2>What Owlet Reader does to make PDFs listenable</h2>
<ul>
  <li><strong>Columns in the right order.</strong> Two-column papers and newsletters are read down the first column, then the second, not straight across. <a href="/guides/read-two-column-papers-aloud/">More on research papers</a>.</li>
  <li><strong>No running headers or page numbers.</strong> The journal name at the top of every page and the number at the bottom are left out, so sentences that cross a page break stay in one piece.</li>
  <li><strong>Footnotes out of the way.</strong> Footnotes are moved after the text, instead of interrupting a sentence halfway.</li>
  <li><strong>Scanned pages too.</strong> If a page is a picture of text, Owlet Reader recognises the words on your computer and reads them. <a href="/guides/read-scanned-pdf-image-aloud/">How scanned PDFs work</a>.</li>
</ul>

<h2>Take it with you</h2>
<p>Long PDF? Press <strong>Save for later</strong> in the reader and it waits in your list, remembering where you stopped. Or press <strong>Save as MP3</strong> to listen on your phone, on a walk or in the car. <a href="/guides/article-pdf-to-mp3/">How to turn a PDF into an MP3</a>.</p>
`,
    faq: [
      ['Can Chrome read PDFs aloud without an extension?', 'Chrome’s own PDF viewer doesn’t read aloud. You need an extension like Owlet Reader, or to copy the text into something that speaks.'],
      ['Are my PDFs uploaded?', 'No. Owlet Reader opens, reads and recognises PDFs inside Chrome on your computer. Nothing is uploaded, which matters for contracts, medical letters and coursework.'],
      ['Can it read a PDF that is just a scan?', 'Yes. Pages without real text are run through text recognition (OCR) on your computer first. Clear, straight scans work best.'],
      ['Does it work with password-protected PDFs?', 'Open the PDF in Chrome with its password first. If Chrome can show the text, Owlet Reader can usually read it.'],
    ],
    related: ['read-two-column-papers-aloud', 'read-scanned-pdf-image-aloud', 'article-pdf-to-mp3', 'read-web-page-aloud-chrome'],
  },

  {
    slug: 'read-google-docs-aloud',
    title: 'How to Read Google Docs Aloud (With Word Highlighting)',
    h1: 'How to read Google Docs aloud',
    description: 'Hear any Google Doc read aloud in a natural voice, with the highlight following along on the Doc itself. Great for proofreading essays and long readings.',
    lead: 'Google Docs is where a lot of school and work reading happens, and where many read-aloud tools stop working. Owlet Reader adds a Listen button right on the Doc.',
    media: { img: 'google-doc', size: W, alt: 'A Google Doc called Field trip plan open in the Owlet Reader reader, ready to be read aloud' },
    steps: [
      'Open the Google Doc in Chrome, signed in as usual.',
      'Click <strong>Listen with Owlet Reader</strong> at the bottom right of the Doc, or press <kbd>Alt</kbd>+<kbd>Shift</kbd>+<kbd>R</kbd>.',
      'The voice starts and the highlight follows along on the Doc.',
      'Use the player to pause, skip sentences or change speed.',
    ],
    body: `
<h2>How to listen to a Doc</h2>
<p>Open any Google Doc you can see. Owlet Reader puts a <strong>Listen with Owlet Reader</strong> button at the bottom right. Press it and the Doc is read aloud with your chosen voice. The highlight moves word by word on the Doc itself, and the Doc scrolls so the spoken words stay in view.</p>
<div class="tip"><p>To highlight on the Doc itself, Owlet Reader needs to see the page. Start it with <kbd>Alt</kbd>+<kbd>Shift</kbd>+<kbd>R</kbd> or from the owl menu, or turn on <strong>Use Owlet Reader on every website</strong> in Settings → Writing. Otherwise it opens the reader view instead.</p></div>
<p>You can also press <strong>Reader view</strong> to open the Doc in Owlet Reader’s reader, which shows the text in a clean column with your preferred font, spacing and background. That’s handy for long readings, and from there you can <strong>Save for later</strong> or <strong>Save as MP3</strong>.</p>

<h2>Why Docs are tricky (and how Owlet Reader handles it)</h2>
<p>Google Docs draws its pages in a way that ordinary read-aloud tools can’t see, which is why many of them read nothing, or only what’s on screen. Owlet Reader asks Google for the Doc’s text the same way “Download” does, using your own sign-in, and it does this from your computer. Nothing goes to an Owlet Reader server, because there isn’t one.</p>

<h2>Proofread your own writing</h2>
<p>Hearing your essay read back is one of the best ways to catch missing words, repeated words and sentences that run on. Your eyes skip over mistakes because they know what you meant. Your ears don’t. <a href="/guides/proofread-by-listening/">Tips for proofreading by listening</a>.</p>

<h2>If a Doc won’t open</h2>
<ul>
  <li>Make sure you’re signed in to Google in Chrome and can open the Doc yourself.</li>
  <li>If the owner turned off downloading and copying, Owlet Reader reads only what’s on screen. Such Docs are never saved or copied.</li>
</ul>
`,
    faq: [
      ['Does Google Docs have text to speech?', 'Google Docs has a screen reader mode meant for blind users with a screen reader. For everyday listening with highlighting, a read-aloud extension is easier.'],
      ['Can Owlet Reader read Google Slides or Sheets?', 'Owlet Reader is made for Docs. For Slides and Sheets, select the text you want and press Alt+Shift+R, or use Read text on screen to read what’s visible.'],
      ['Is my Doc sent to anyone?', 'No. The Doc’s text goes from Google to your Chrome, as it does when you open it, and the voice is made on your computer.'],
    ],
    related: ['proofread-by-listening', 'read-web-page-aloud-chrome', 'article-pdf-to-mp3', 'text-to-speech-for-dyslexia'],
  },

  {
    slug: 'read-two-column-papers-aloud',
    title: 'How to Read Two-Column Research Papers Aloud (in the Right Order)',
    h1: 'How to read two-column research papers aloud',
    description: 'Most text-to-speech tools read academic PDFs straight across both columns. Here’s how to listen to papers in reading order, without headers or footnotes.',
    lead: 'Academic papers are built for printing, not listening. Two columns, running headers, page numbers and footnotes turn most read-aloud tools into word salad. Here’s how to listen to a paper the way you’d read it.',
    media: { video: 'pdf', size: V, alt: 'A two-column journal article being read aloud in order by Owlet Reader' },
    steps: [
      'Open the paper’s PDF in Chrome, or use <strong>Open a PDF or photo</strong> for a downloaded file.',
      'Owlet Reader puts the text in reading order: column one, then column two.',
      'Press <strong>Listen</strong>. Headers, page numbers and footnotes stay out of the way.',
      'Speed up to 1.5× or 2× once you’re used to the voice.',
    ],
    body: `
<h2>The problem with papers</h2>
<p>A PDF doesn’t know what a column is. It stores bits of text with positions on the page. Simple tools read those bits from left to right, so you hear the first line of column one, then the first line of column two, and so on. Add a journal name at the top of every page and a footnote in the middle of a sentence, and the paper becomes impossible to follow by ear.</p>

<h2>How Owlet Reader reads a paper</h2>
<ul>
  <li><strong>Finds the columns</strong> on each page and reads down the first, then the second. Full-width parts like the title and abstract are read first.</li>
  <li><strong>Drops repeated headers and footers</strong>, such as the journal name and page numbers, so a sentence that crosses a page carries on smoothly.</li>
  <li><strong>Moves footnotes</strong> to after the main text instead of reading them mid-sentence.</li>
  <li><strong>Joins hyphenated words</strong> that were split across lines, so “photo-synthesis” is said as one word.</li>
</ul>

<h2>Tips for listening to research</h2>
<ul>
  <li><strong>Skim by ear first.</strong> Listen to the abstract and introduction at 1.5× to decide whether the paper is worth a closer read.</li>
  <li><strong>Highlight as you go.</strong> Select a sentence and pick a colour: yellow for main ideas, green for facts and evidence, blue for words to learn, pink for questions. They collect in My notes. <a href="/guides/highlight-study-notes/">How study highlights work</a>.</li>
  <li><strong>Skip what you don’t need.</strong> Click the first word of the next section to jump there.</li>
  <li><strong>Make it a podcast.</strong> Save the paper as an MP3 and listen on your commute.</li>
</ul>
<div class="note"><p>Papers with complicated layouts, like three columns, tables that span pages or text wrapped around figures, are harder. If a part comes out in an odd order, select the part you want and press <kbd>Alt</kbd>+<kbd>Shift</kbd>+<kbd>R</kbd> to read just that.</p></div>

<h2>What about equations?</h2>
<p>Maths in PDFs is usually stored as positioned symbols, not as something a voice can say. Owlet Reader reads the words around equations well, but it won’t read an equation the way a person would. For maths-heavy papers, listening works best for the introduction, discussion and conclusions.</p>
`,
    faq: [
      ['Why does my text-to-speech read across both columns?', 'Because PDFs store text by position, not by reading order. A tool has to work out the columns itself, which Owlet Reader does on each page.'],
      ['Does it work with arXiv and journal PDFs?', 'Yes. Open the PDF link in Chrome and choose Read this page aloud. Papers you’ve downloaded can be opened with Open a PDF or photo.'],
      ['Are papers uploaded anywhere?', 'No. Everything happens in Chrome on your computer, which also means unpublished drafts and peer-review copies stay private.'],
    ],
    related: ['listen-to-pdf-chrome', 'highlight-study-notes', 'speed-listening', 'article-pdf-to-mp3'],
  },

  {
    slug: 'article-pdf-to-mp3',
    title: 'How to Turn an Article or PDF Into an MP3 (Free, On Your Computer)',
    h1: 'How to turn an article or PDF into an MP3',
    description: 'Save any web article, PDF, Google Doc or selection as an MP3 in a natural voice, made on your own computer. Listen on your phone, in the car or offline.',
    lead: 'Sometimes you want to listen away from the screen: on a walk, in the car or on the bus. Owlet Reader can save any page, PDF or Doc as an MP3 file in the voice you like.',
    media: { img: 'mp3', size: S, alt: 'Owlet Reader’s Save as MP3 page showing a finished MP3 of an article, with a Save MP3 button' },
    steps: [
      'Open the article, PDF or Google Doc in Chrome.',
      'Click the owl and choose <strong>Save as MP3</strong>, or right-click and choose <strong>Save this page as an MP3</strong>.',
      'Wait while Owlet Reader makes the audio. It shows the time left.',
      'The MP3 lands in your Downloads folder. Copy it to your phone or play it anywhere.',
    ],
    body: `
<h2>Make an MP3 in four clicks</h2>
<p>Open what you want to hear and click the owl in the toolbar. Choose <strong>Save as MP3</strong>. A page opens showing the title, how long the audio will be and the voice and speed it will use. You can change those with <strong>Change voice or speed</strong>.</p>
<p>Owlet Reader makes the speech on your computer, as fast as your computer can, which is usually much quicker than listening time. When it’s ready, it saves <em>title of the page</em>.mp3 to your Downloads folder and plays it so you can check it.</p>

<h2>What you can turn into an MP3</h2>
<ul>
  <li><strong>Web articles.</strong> Smart reading picks out the article and leaves out menus and ads, just as it does when reading aloud.</li>
  <li><strong>Part of a page.</strong> Select some text, right-click and choose <strong>Save the selection as an MP3</strong>.</li>
  <li><strong>PDFs</strong>, including two-column papers, and <strong>Google Docs</strong>: open them in the Owlet Reader reader and press <strong>Save as MP3</strong>.</li>
  <li><strong>Anything you saved for later.</strong> Open it from your Saved list and press the MP3 button.</li>
</ul>

<h2>Getting it onto your phone</h2>
<ul>
  <li><strong>iPhone:</strong> AirDrop the file from a Mac, or save it to iCloud Drive and open it in the Files app.</li>
  <li><strong>Android:</strong> copy it over USB, or upload it to Google Drive and download it on your phone.</li>
  <li><strong>Podcast apps</strong> that let you add your own files (many do) keep your place for you.</li>
</ul>

<h2>Why “on your computer” matters here</h2>
<p>Most text-to-MP3 services ask you to upload the text and send back audio. That means your document sits on someone’s server, and long files often need a paid plan. Owlet Reader makes the MP3 inside Chrome. Nothing is uploaded, and there’s no limit on characters per month.</p>
<div class="note"><p>MP3s need one of Owlet Reader’s natural voices (your computer’s built-in voice can’t be recorded). If you haven’t downloaded one yet, the MP3 page offers to set it up.</p></div>
`,
    faq: [
      ['How big are the files?', 'About half a megabyte per minute of speech (64 kbit/s mono), which is plenty for a clear voice and small enough to keep hundreds on a phone.'],
      ['How long does it take?', 'It depends on your computer. A typical laptop makes the audio faster than real time. A progress bar shows the time left, and you can cancel at any point.'],
      ['Can I choose the voice and speed?', 'Yes. The MP3 uses your current voice and speed, and you can change them on the MP3 page before you start.'],
      ['Is there a length limit?', 'No character limit. Very long books take a while to make, so a chapter at a time works well.'],
    ],
    related: ['listen-to-pdf-chrome', 'text-to-speech-offline', 'read-web-page-aloud-chrome', 'read-google-docs-aloud'],
  },

  {
    slug: 'read-scanned-pdf-image-aloud',
    title: 'How to Read Scanned PDFs and Images Aloud (OCR in Chrome)',
    h1: 'How to read scanned PDFs and images aloud',
    description: 'Have Chrome read text in pictures, scanned PDFs, worksheets and screenshots aloud. Owlet Reader recognises the words on your computer (OCR) and reads them.',
    lead: 'A photo of a worksheet, a scanned chapter or a chart in a screenshot has no text a voice can read. Owlet Reader can recognise the words first and then read them aloud, all on your computer.',
    media: { img: 'ocr', size: W, alt: 'Owlet Reader reading the text from a photographed note aloud, with the recognised words highlighted' },
    steps: [
      'For something on screen: click the owl, choose <strong>Read text in a picture</strong> and drag a box around it.',
      'For an image on a page: right-click it and choose <strong>Read text in this image</strong>.',
      'For a scanned PDF or a photo on your computer: choose <strong>Open a PDF or photo</strong>.',
      'Owlet Reader finds the words and reads them aloud, highlighting as it goes.',
    ],
    body: `
<h2>Three ways to read text in pictures</h2>
<h3>1. Drag around anything on screen</h3>
<p>Click the owl and choose <strong>Read text in a picture</strong> (it says “Drag around it on screen”). Drag a box around the part you want, like a chart label, a meme, a slide in a video or a worksheet shared as an image. Owlet Reader reads what’s written there. You can also right-click and choose <strong>Read text on screen…</strong>.</p>
<h3>2. Right-click an image</h3>
<p>Right-click any picture on a web page and choose <strong>Read text in this image</strong>.</p>
<h3>3. Open a scan or photo</h3>
<p>Choose <strong>Open a PDF or photo</strong> and pick a scanned PDF, or a photo of a page taken with your phone. PDF pages that are pictures of text are recognised automatically, page by page.</p>

<h2>How it works</h2>
<p>Turning a picture of words into text is called OCR (optical character recognition). Owlet Reader includes Tesseract, a well-known open-source OCR engine, and runs it inside Chrome. Your images aren’t uploaded to a cloud OCR service, so photos of letters, forms or homework stay on your computer.</p>

<h2>Getting good results</h2>
<ul>
  <li><strong>Straight and sharp.</strong> Hold your phone directly above the page, in good light, so lines aren’t curved or blurry.</li>
  <li><strong>Big enough.</strong> Zoom in before you drag a box around small print.</li>
  <li><strong>Printed text works best.</strong> Neat handwriting sometimes works; messy handwriting usually won’t.</li>
  <li><strong>One language at a time.</strong> Recognition is tuned for Latin-alphabet languages such as English, Spanish, French, German, Italian and Portuguese.</li>
</ul>
`,
    faq: [
      ['Can it read handwriting?', 'Sometimes, if it’s very neat. OCR is built for printed text, so typed worksheets and books work much better.'],
      ['Is OCR free?', 'Yes, it’s part of Owlet Reader, with no page limits. It’s free for 90 days and then pay what you want.'],
      ['Does it work offline?', 'Yes. The text recognition runs on your computer, so it works without internet once Owlet Reader is set up.'],
    ],
    related: ['listen-to-pdf-chrome', 'text-to-speech-for-dyslexia', 'reading-tools-for-adhd', 'text-to-speech-offline'],
  },

  {
    slug: 'text-to-speech-offline',
    title: 'How to Use Text to Speech Offline in Chrome (Natural Voices)',
    h1: 'How to use text to speech offline',
    description: 'Most natural-sounding text-to-speech needs the internet. Owlet Reader’s voices run on your computer, so reading aloud works on a plane, a train or bad Wi-Fi.',
    lead: 'The natural-sounding voices in most read-aloud tools live in the cloud, so they stop when your connection does. Here’s how to get natural text to speech that keeps working offline.',
    media: { img: 'voice-setup', size: [960, 656], alt: 'Owlet Reader setup showing a choice between the Best natural voice, the Compact natural voice and the system voice, with download sizes' },
    steps: [
      'Add Owlet Reader to Chrome while you’re online.',
      'On the welcome page, choose a natural voice. It downloads once (92 to 326 MB for English).',
      'Optional: in Settings → Languages, download voices for other languages, and dictation if you want it.',
      'That’s it. Reading aloud, highlighting, PDFs, text in pictures and dictation now work offline.',
    ],
    body: `
<h2>Why most text to speech needs the internet</h2>
<p>High-quality voices are large AI models. Most services keep them on their servers: your text goes up, audio comes back. That’s why “natural” or “premium” voices usually stop working offline, and the tool falls back to a robotic voice or to nothing.</p>
<p>Owlet Reader does it differently. It downloads the voice model to your computer once, and from then on makes all the speech inside Chrome.</p>

<h2>Set it up before you go offline</h2>
<ol>
  <li><strong>Pick your English voice.</strong> “Best” is 326 MB and sounds the most natural. “Compact” is 92 MB and lighter on older computers.</li>
  <li><strong>Add other languages if you need them.</strong> Spanish, French, Italian and Portuguese add only about half a megabyte each. The world voices pack (about 400 MB) covers 31 languages including German, and light voices (about 60 MB each) cover 10 more.</li>
  <li><strong>Add dictation if you want it.</strong> The speech recogniser for dictation is a separate download of 64 or 136 MB.</li>
  <li><strong>Save things to read.</strong> Press <strong>Save for later</strong> on articles, PDFs and Docs before you leave. They’re stored in Chrome and play without a connection.</li>
</ol>

<h2>What works offline</h2>
<ul>
  <li>Reading aloud with word highlighting, at any speed</li>
  <li>PDFs on your computer, scanned pages and text in pictures</li>
  <li>Everything in your Saved list</li>
  <li>Making MP3s</li>
  <li>Dictation, the dictionary, word suggestions and spelling help</li>
</ul>
<p>Of course, you still need a connection to open new web pages and Google Docs.</p>

<h2>Offline is also private</h2>
<p>If something works offline, it isn’t sending your text anywhere. That’s the other half of the point: your reading stays on your computer whether you’re connected or not. <a href="/guides/private-text-to-speech/">Why private text to speech matters</a>.</p>
`,
    faq: [
      ['Is there any free offline text to speech?', 'Your computer’s built-in voices work offline but sound robotic. Owlet Reader’s natural voices also work offline, free for 90 days and then pay what you want.'],
      ['Where are the voices stored?', 'In Chrome’s storage for the extension on your computer. Removing Owlet Reader removes them.'],
      ['Will it work on a Chromebook offline?', 'Yes, once the voice is downloaded. Chromebooks with less memory should pick the Compact voice.'],
    ],
    related: ['private-text-to-speech', 'article-pdf-to-mp3', 'listen-in-other-languages', 'dictate-in-chrome-privately'],
  },

  {
    slug: 'speed-listening',
    title: 'How to Speed-Listen at 2× to 3× and Still Follow Along',
    h1: 'How to speed-listen at 2× to 3× and still follow along',
    description: 'Listening at 2× or 3× can double your reading speed. How to build up to it, which settings help, and why following highlighted words makes fast speech easier.',
    lead: 'Most people can understand speech much faster than anyone talks. With a bit of practice, listening at 2× or more lets you get through reading lists in half the time. Here’s how to build up to it.',
    media: { video: 'read-page', size: V, alt: 'Owlet Reader reading an article with the highlighted word moving along the text' },
    steps: [
      'Start at 1.25×. Click <strong>1×</strong> on the player, or press <kbd>Alt</kbd>+<kbd>Shift</kbd>+<kbd>↑</kbd>.',
      'Follow the highlighted words with your eyes while you listen.',
      'Every few days, go up one step: 1.5×, 1.75×, 2×.',
      'Slow down for hard parts with <kbd>Alt</kbd>+<kbd>Shift</kbd>+<kbd>↓</kbd>, and click a word to hear it again.',
    ],
    body: `
<h2>Why fast listening works</h2>
<p>People speak at around 150 words a minute, but most of us can understand speech at well over that once we’re used to it. Fans of audiobooks and podcasts often listen at 1.5× to 2×. With text you can see at the same time, you can go further, because your eyes fill in the words your ears half-catch.</p>

<h2>Build up one step at a time</h2>
<p>Owlet Reader’s speed goes from 0.5× to 4× in steps: 0.75, 1, 1.25, 1.5, 1.75, 2, 2.5, 3, 3.5 and 4. Jumping straight to 2× usually feels like noise. Going up a step every few days doesn’t.</p>
<ul>
  <li><strong>Week 1:</strong> 1.25× to 1.5× for everything.</li>
  <li><strong>Week 2:</strong> 1.75× to 2× for articles you know something about.</li>
  <li><strong>After that:</strong> 2.5× to 3× for skimming and revision, back to 1.5× for anything new and dense.</li>
</ul>

<h2>Settings that help at high speed</h2>
<ul>
  <li><strong>Keep word highlighting on.</strong> Seeing each word light up as it’s said is what makes 2× and above easy to follow.</li>
  <li><strong>Turn on line focus</strong> (the <strong>Aa</strong> button). It dims everything except the line being read.</li>
  <li><strong>Pick a clear voice.</strong> Some voices stay clearer at speed than others. Try a few at 2× in Settings → Voice.</li>
  <li><strong>Natural pitch.</strong> Above 2×, Owlet Reader speeds up the audio without raising the pitch, so fast speech doesn’t sound like a cartoon.</li>
</ul>
<div class="note"><p>On an older computer, very high speeds can make Owlet Reader stop briefly to catch up, because the voice is made on your computer. The Compact voice is lighter and keeps up better.</p></div>

<h2>When to slow down</h2>
<p>Speed is for reading you understand. Slow down for new ideas, numbers, instructions and anything you’ll be tested on. <kbd>Alt</kbd>+<kbd>Shift</kbd>+<kbd>←</kbd> goes back a sentence, and clicking a word replays from there.</p>
`,
    faq: [
      ['What’s the fastest speed Owlet Reader can read?', '4×, which is roughly 600 words a minute. Most people find 2× to 3× the useful top end.'],
      ['Do I understand less at higher speed?', 'At first, yes. With practice most people keep up well at 1.5× to 2×, especially with highlighted text to follow.'],
      ['Is speed listening free?', 'Yes. Every speed and every voice is included in the 90-day free trial, and stays included afterwards.'],
    ],
    related: ['read-web-page-aloud-chrome', 'reading-tools-for-adhd', 'highlight-study-notes', 'owlet-reader-vs-speechify'],
  },

  {
    slug: 'dictate-in-chrome-privately',
    title: 'How to Dictate Text in Chrome Without Sending Audio Online',
    h1: 'How to dictate text in Chrome without sending audio online',
    description: 'Talk instead of type in any text box in Chrome, with spoken punctuation. Owlet Reader turns speech into text on your computer, so your voice is never uploaded.',
    lead: 'Typing by voice is a huge help when spelling or typing is slow. Most dictation sends your recording to a server. Owlet Reader turns your speech into text on your own computer.',
    media: { video: 'dictation', size: V, alt: 'Dictating into a homework text box: the words appear in the box after speaking' },
    steps: [
      'In Owlet Reader’s Settings → Writing, turn on Owlet Reader on every website and pick a dictation model (64 or 136 MB, downloaded once).',
      'Click in any text box. Press the microphone under it, or <kbd>Alt</kbd>+<kbd>Shift</kbd>+<kbd>D</kbd>.',
      'Speak. Say “comma”, “full stop”, “question mark” or “new paragraph” for punctuation.',
      'Press the microphone again to stop. Press <strong>Read back</strong> to hear what you wrote.',
    ],
    body: `
<h2>Set up dictation once</h2>
<p>Open Owlet Reader’s Settings and go to <strong>Writing</strong>. Turn on <strong>Use Owlet Reader on every website</strong> (dictation needs it to work in text boxes), then choose <strong>Best at understanding</strong> (a 136 MB download) or <strong>Quicker and smaller</strong> (64 MB, better on older computers). Press <strong>Allow microphone</strong>: Chrome asks once.</p>

<h2>Dictate anywhere</h2>
<p>Click into a text box on any website: an email, a school portal, a form, a comment box. A small strip appears underneath with a microphone. Press it (or <kbd>Alt</kbd>+<kbd>Shift</kbd>+<kbd>D</kbd>), wait for “Listening. Speak now.”, and talk. Your words appear in the box when you pause.</p>

<h3>Spoken punctuation</h3>
<p>Say these and Owlet Reader types the mark instead of the word:</p>
<ul>
  <li>“comma” , and “full stop” or “period” .</li>
  <li>“question mark” ? and “exclamation mark” !</li>
  <li>“new line” and “new paragraph”</li>
</ul>

<h2>Where does my voice go?</h2>
<p>Nowhere. Dictation uses Whisper, an open speech-recognition model, running inside Chrome. The recording is turned into text on your computer and then thrown away. It’s never saved or sent, to us or to anyone else. That makes it suitable for private notes, health forms and work email.</p>

<h2>Check your writing by listening</h2>
<p>After dictating, press <strong>Read back</strong> (or <kbd>Alt</kbd>+<kbd>Shift</kbd>+<kbd>B</kbd>) and Owlet Reader reads the text box aloud with highlighting. Dictation sometimes hears a word wrong, and this is the quickest way to catch it. <a href="/guides/proofread-by-listening/">More on proofreading by ear</a>.</p>
<div class="note"><p>Dictation is English only for now. It’s switched off in exam mode, along with the other writing help.</p></div>
`,
    faq: [
      ['Does Chrome have built-in dictation?', 'Chrome on computers doesn’t have dictation for every text box. Windows (Win+H), Mac (press Fn twice) and ChromeOS have system dictation, and some of those use online services.'],
      ['Does it work offline?', 'Yes. After the one-time download, dictation runs entirely on your computer.'],
      ['Which languages can I dictate in?', 'English for now. Reading aloud works in 41 languages.'],
      ['Does it work in Google Docs?', 'Google Docs has its own Voice typing under Tools. Owlet Reader’s dictation is for ordinary text boxes on websites.'],
    ],
    related: ['proofread-by-listening', 'text-to-speech-for-dyslexia', 'private-text-to-speech', 'text-to-speech-offline'],
  },

  {
    slug: 'look-up-words-double-click',
    title: 'How to Look Up Words With a Double-Click in Chrome',
    h1: 'How to look up words with a double-click',
    description: 'Double-click any word on a web page to see a simple definition, a picture and hear how it sounds. Then save it to your own word list to learn later.',
    lead: 'Stopping to search for a word breaks your flow. With Owlet Reader you double-click the word and a small card shows what it means, how to say it and, where it helps, a picture.',
    media: { img: 'dictionary', size: S, alt: 'A dictionary card for the word condenses, showing its meanings and an Add to word list button, over a science article' },
    steps: [
      'Double-click a word on any web page, PDF or Doc in the Owlet Reader reader.',
      'Read the short definition. Press the speaker to hear it said.',
      'Press <strong>Add to word list</strong> to keep it.',
      'Review your words any time in <strong>My notes and words</strong>.',
    ],
    body: `
<h2>What you get</h2>
<ul>
  <li><strong>A plain definition</strong> from WordNet, a large English dictionary, with the most common meaning first and an example sentence.</li>
  <li><strong>How to say it.</strong> Press the speaker and hear the word in your chosen voice.</li>
  <li><strong>A picture</strong> for everyday words where one helps, like animals, food and objects.</li>
  <li><strong>Your own word list.</strong> Words you add follow you between computers through Chrome sync.</li>
</ul>

<h2>Turn it on everywhere</h2>
<p>Looking up words works on pages where Owlet Reader’s tools are on. To have it on every site, go to Settings → Writing and turn on <strong>Use Owlet Reader on every website</strong> (Chrome asks once). Otherwise it turns on for a page after you’ve used Owlet Reader there. You can turn the tools off for any site from the popup.</p>

<h2>Build vocabulary as you read</h2>
<p>Words you look up are the words you’re ready to learn. Adding them to your list as you go gives you a personal vocabulary list for revision, made of words from things you actually read. Your list lives in <strong>My notes and words</strong> and can be exported.</p>

<h2>Private, and offline</h2>
<p>The dictionary is part of the extension, so looking up a word doesn’t send it to a search engine, and works without internet.</p>
<div class="note"><p>The dictionary is English. It’s switched off in exam mode.</p></div>
`,
    faq: [
      ['Does Chrome have a built-in dictionary?', 'On some systems you can right-click a word and search for it, which opens a search page. Owlet Reader shows the meaning on the page without leaving it.'],
      ['Can I export my word list?', 'Yes. My notes and words lets you copy or download your highlights and words.'],
      ['Why didn’t a word show a picture?', 'Pictures only appear when a simple one fits, like “dog” or “apple”. Abstract words just get a definition.'],
    ],
    related: ['highlight-study-notes', 'learn-a-language-by-listening', 'text-to-speech-for-dyslexia', 'exam-mode-read-aloud'],
  },

  {
    slug: 'highlight-study-notes',
    title: 'How to Highlight and Collect Study Notes While Listening',
    h1: 'How to highlight and collect study notes while listening',
    description: 'Highlight web pages and PDFs in four colours while they’re read aloud. Your highlights gather into notes you can review, listen to and export to Markdown.',
    lead: 'Listening gets you through the reading. Highlighting makes it stick. Owlet Reader lets you mark main ideas, facts, words and questions in colour, then gathers them into one page of notes.',
    media: { img: 'study-highlighters', size: S, alt: 'Selected text on a science article with the Owlet Reader toolbar showing Listen, four highlighter colours, Simplify and Summarize' },
    steps: [
      'Select a sentence on a page, PDF or Doc.',
      'In the small toolbar, pick a colour: yellow, green, blue or pink.',
      'Keep going. Highlights come back when you revisit the page.',
      'Open <strong>My notes and words</strong> to review, listen to or export them.',
    ],
    body: `
<h2>Four colours, four jobs</h2>
<ul>
  <li><strong>Yellow, main ideas:</strong> the point of the paragraph.</li>
  <li><strong>Green, facts and evidence:</strong> dates, numbers, examples, quotes.</li>
  <li><strong>Blue, words to learn:</strong> vocabulary and terms you need to know.</li>
  <li><strong>Pink, questions:</strong> anything you don’t get yet, to ask about or look up.</li>
</ul>
<p>Using colours for jobs, rather than just “important”, makes your notes much more useful later. When you review, all your questions, or all your facts, sit together.</p>

<h2>Your notes, in one place</h2>
<p>Every highlight is collected in <strong>My notes and words</strong>, grouped by page, with a link back to where it came from. From there you can:</p>
<ul>
  <li>Press the speaker on any note to hear it read aloud.</li>
  <li>See them grouped by colour, so all your questions are together.</li>
  <li>Copy everything, or download it as a Markdown file for Notion, Obsidian, Google Docs or Word.</li>
</ul>
<figure><img src="/assets/guides/notes.webp" width="960" height="688" alt="The My notes page with highlights filtered by colour and a Download button" loading="lazy"><figcaption>My notes groups highlights by page and colour.</figcaption></figure>

<h2>Listen, then highlight</h2>
<p>A good rhythm: listen to a section at a comfortable speed, pause (<kbd>Alt</kbd>+<kbd>Shift</kbd>+<kbd>P</kbd>), highlight the main idea and any facts, then carry on. Hearing and seeing the words together, then choosing what matters, is active reading, and it’s far more memorable than listening alone.</p>

<h2>Simplify or summarise hard parts</h2>
<p>The same toolbar has <strong>Simplify</strong>, which rewrites a dense paragraph in shorter sentences with a glossary of hard words, and <strong>Summarize</strong>, which picks out the key points. Both use AI that runs inside Chrome, so the text isn’t sent anywhere.</p>
`,
    faq: [
      ['Are my highlights stored online?', 'No. Highlights are stored in Chrome on your computer. Owlet Reader has no server and no account.'],
      ['Do highlights work in PDFs?', 'Yes, in PDFs opened in the Owlet Reader reader, as well as on web pages.'],
      ['Can I use them in exams?', 'Highlighting keeps working in exam mode. Simplify, Summarize and the dictionary are turned off.'],
    ],
    related: ['look-up-words-double-click', 'read-two-column-papers-aloud', 'reading-tools-for-adhd', 'speed-listening'],
  },

  {
    slug: 'listen-in-other-languages',
    title: 'Listen to Web Pages in German, Spanish, French, Italian or Portuguese',
    h1: 'How to listen to web pages in German, Spanish, French, Italian or Portuguese',
    description: 'Have Chrome read pages aloud in German, Spanish, French, Italian, Portuguese and 36 more languages, in natural voices that switch automatically with the page.',
    lead: 'Reading in another language is easier when you can hear it too. Owlet Reader notices the language of the page and reads it with a natural voice for that language, all on your computer.',
    media: { video: 'voices', size: V, alt: 'Owlet Reader’s language settings, choosing a voice for French, German, Italian, Portuguese and Spanish' },
    steps: [
      'Open Owlet Reader’s Settings → <strong>Languages</strong>.',
      'Spanish, French, Italian and Portuguese voices are ready after a tiny download. For German and others, download the world voices.',
      'Open a page in that language and press <strong>Read this page aloud</strong>.',
      'Owlet Reader detects the language and switches voice for you.',
    ],
    body: `
<h2>Which languages, which voices</h2>
<div class="table-scroll"><table>
<thead><tr><th scope="col">Language</th><th scope="col">Voices</th><th scope="col">Download</th></tr></thead>
<tbody>
<tr><th scope="row">Spanish</th><td>Dora, Alex</td><td>About 0.5 MB each</td></tr>
<tr><th scope="row">French</th><td>Siwis</td><td>About 0.5 MB</td></tr>
<tr><th scope="row">Italian</th><td>Sara, Nicola</td><td>About 0.5 MB each</td></tr>
<tr><th scope="row">Portuguese</th><td>Dora, Alex</td><td>About 0.5 MB each</td></tr>
<tr><th scope="row">German</th><td>10 world voices (5 female, 5 male)</td><td>World voices pack, about 400 MB</td></tr>
<tr><th scope="row">25 more</th><td>World voices, from Arabic to Vietnamese</td><td>Same pack</td></tr>
<tr><th scope="row">10 more</th><td>Light voices: Welsh, Basque, Persian, Kazakh, Nepali, Norwegian, Albanian, Telugu, Urdu, Uzbek</td><td>About 60 MB each</td></tr>
</tbody></table></div>
<p>Spanish, French, Italian and Portuguese use the same voice engine as English, so they only need a tiny extra file. German and the rest come from the world voices pack, which you download once in Settings → Languages. You can hear every voice before downloading it, here on <a href="/#voices">the homepage</a> or in Settings.</p>

<h2>Automatic switching</h2>
<p>When you press play, Chrome’s built-in language detector checks the text. English pages use your main voice. Other languages use the voice you picked for that language. If you don’t have a voice for it yet, Owlet Reader uses your computer’s voice for that language and offers the download. You can turn automatic switching off in Settings → Languages.</p>

<h2>Numbers and dates said properly</h2>
<p>“1.250,50 €”, “z. B.” or “p. ej.” should be read as words, not symbols. Owlet Reader turns numbers, dates, times, money and common abbreviations into words for German, Spanish and French before reading, so they sound right and the highlight stays in step.</p>

<h2>Tips for language learners</h2>
<ul>
  <li>Listen at 0.75× while following the highlighted words, then again at 1×.</li>
  <li>Click a sentence you didn’t catch to hear it again.</li>
  <li>Save articles as MP3s to listen to on the go. <a href="/guides/learn-a-language-by-listening/">More on learning by listening</a>.</li>
</ul>
`,
    faq: [
      ['Can it translate pages?', 'No, Owlet Reader reads pages in their own language. Use Chrome’s Translate first if you want to hear a translation; Owlet Reader then reads the translated page.'],
      ['Is the German voice natural?', 'Yes. We tested German voices by having each one read a paragraph and checking how many words a speech recogniser understood. The world voices did best, so they’re the default for German.'],
      ['Do other languages work offline?', 'Yes, once their voices are downloaded.'],
    ],
    related: ['learn-a-language-by-listening', 'text-to-speech-offline', 'read-web-page-aloud-chrome', 'article-pdf-to-mp3'],
  },

  {
    slug: 'exam-mode-read-aloud',
    title: 'How to Set Up a Read-Aloud Tool for Exams (Exam Mode)',
    h1: 'How to set up a read-aloud tool for exams',
    description: 'Exam mode keeps reading aloud and highlighting on, and turns off the dictionary, spelling help, dictation and AI tools. A PIN stops it being switched off mid-test.',
    lead: 'Many students are allowed a reader in exams, but not a spell checker or a dictionary. Owlet Reader’s exam mode gives you exactly that: listening and highlighting, and nothing else.',
    media: { img: 'exam-settings', size: [960, 873], alt: 'Owlet Reader’s Exams settings with the exam mode switch and an optional PIN to turn exam mode off' },
    steps: [
      'Click the owl and turn on <strong>Exam mode</strong>, or go to Settings → Exams.',
      'Optional: set a 4 to 8 digit PIN so it can’t be turned off without it.',
      'Check the toolbar button shows <strong>EXAM</strong>.',
      'After the exam, turn exam mode off (with the PIN if one was set).',
    ],
    body: `
<h2>What exam mode allows</h2>
<div class="verdict">
<div><h3>Stays on</h3><ul>
<li>Reading aloud, at any speed and in any voice</li>
<li>Word highlighting and the floating player</li>
<li>Reading aids: fonts, spacing, tints, line focus</li>
<li>Study highlighters</li>
<li>Read back of what you’ve typed</li>
</ul></div>
<div><h3>Turned off</h3><ul>
<li>Dictionary and picture lookups</li>
<li>Word suggestions and spelling help</li>
<li>Grammar fixes</li>
<li>Dictation</li>
<li>Simplify and Summarize</li>
</ul></div>
</div>
<p>This matches the usual “reader” arrangement in exams: the tool can read the paper and your answers to you, but can’t help you write them. Exam mode applies on every page, including the practice page, and Owlet Reader won’t show its rating request while it’s on.</p>

<h2>Lock it with a PIN</h2>
<p>In Settings → Exams, set a PIN of 4 to 8 digits. Once exam mode is on, it can only be turned off with the PIN, and the PIN can’t be changed while exam mode is on. The PIN is stored as a one-way hash in Chrome, not as plain text.</p>

<h2>For teachers and exam officers</h2>
<ul>
  <li><strong>Check before the exam.</strong> The Owlet Reader button in Chrome’s toolbar shows <strong>EXAM</strong> while exam mode is on, so you can see it at a glance.</li>
  <li><strong>No accounts to manage.</strong> Exam mode is set on each computer, in Chrome. There’s nothing to log in to.</li>
  <li><strong>Practise with it.</strong> Students do best when they’ve used the same tool, in the same mode, in mock exams.</li>
  <li><strong>Check your rules.</strong> Exam boards set their own access arrangements. Exam mode is designed to match a reader-only arrangement, but it’s up to your centre to decide what’s allowed.</li>
</ul>
<p><a href="/guides/read-aloud-for-teachers/">More for teachers setting up a class</a>.</p>
`,
    faq: [
      ['Can students still read PDFs in exam mode?', 'Yes. PDFs, Google Docs and web pages are all read aloud as usual.'],
      ['What if a student forgets the PIN?', 'The PIN is only stored as a hash, so it can’t be recovered. Removing and reinstalling Owlet Reader resets it, which a teacher can check for.'],
      ['Does exam mode work offline?', 'Yes. With voices downloaded, reading aloud in exam mode needs no internet.'],
    ],
    related: ['read-aloud-for-teachers', 'text-to-speech-for-dyslexia', 'read-web-page-aloud-chrome', 'owlet-reader-vs-read-and-write'],
  },
];
