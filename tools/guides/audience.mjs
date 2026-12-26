// Problem and audience pages. Careful with health claims: describe what helps many people,
// never promise outcomes, and point to professionals for assessment.

const V = [960, 568];
const S = [960, 542]; // store screenshots, cropped to the browser window
const W = [960, 688];

export default [
  {
    slug: 'text-to-speech-for-dyslexia',
    title: 'Free Text to Speech for Dyslexia in Chrome · Owlet Reader',
    h1: 'Free text to speech for dyslexia in Chrome',
    description: 'Hear and see each word at once, with dyslexia-friendly fonts, tints, line focus and spelling help that understands words spelled by sound. Private and offline.',
    eyebrow: 'Dyslexia',
    lead: 'For many dyslexic readers, hearing the words while seeing them highlighted turns a slog into something manageable. Owlet Reader was built with that in mind, for web pages, PDFs, Google Docs and writing.',
    media: { video: 'reading-aids', size: V, alt: 'A PDF being read aloud while the reader switches to the OpenDyslexic font, wider spacing, a cream tint and line focus' },
    stepsTitle: 'What helps, in short',
    steps: [
      '<strong>Hear and see each word together:</strong> the spoken word is highlighted, and the sentence around it shaded.',
      '<strong>Change how text looks:</strong> OpenDyslexic, Lexend or Atkinson Hyperlegible fonts, wider spacing, a tinted background and line focus.',
      '<strong>Write with less worry:</strong> spelling that understands words spelled by sound, word suggestions, dictation and read back.',
      '<strong>Free:</strong> every feature, with no account and no card.',
    ],
    body: `
<h2>Why listening and following along helps</h2>
<p>Dyslexia mostly affects decoding, turning letters into words, not understanding. When decoding takes most of your effort, there’s little left for the meaning. Text to speech does the decoding for you, so your attention can go to the ideas.</p>
<p>Following the highlighted word while you listen keeps your eyes and ears together, so you don’t lose your place, and you keep seeing how words are spelled. Many dyslexic students and adults use exactly this to get through reading for school and work.</p>

<h2>Reading aids you can try right now</h2>
<p>Everyone’s different, so Owlet Reader lets you change how pages look until they feel right. The <strong>Aa</strong> button on the player has:</p>
<ul>
  <li><strong>Fonts:</strong> OpenDyslexic, Lexend and Atkinson Hyperlegible. Some people love OpenDyslexic’s heavy letters; others read better with Lexend’s wide, simple shapes. Try them all.</li>
  <li><strong>Spacing:</strong> more space between letters, words and lines, which reduces crowding.</li>
  <li><strong>Background tints:</strong> cream, blue, green or rose instead of bright white.</li>
  <li><strong>Line focus:</strong> dims everything except the line you’re on.</li>
</ul>
<p>You can try these without installing anything on <a href="/#reading-aids">our homepage</a>. In Owlet Reader they work in the reader and, if you like, on every web page.</p>

<h2>Help with writing, too</h2>
<ul>
  <li><strong>Spelling that understands you.</strong> Ordinary spell checkers struggle with words spelled by sound. Owlet Reader’s spelling help is built for them: “becos” becomes because, “wensday” becomes Wednesday.</li>
  <li><strong>Word suggestions</strong> as you type, which you can hear before you pick one.</li>
  <li><strong>Gentle grammar fixes</strong> for the mix-ups that trip everyone up: their/there/they’re, its/it’s, your/you’re, then/than, with a one-line reason.</li>
  <li><strong>Dictation:</strong> talk instead of typing, with spoken punctuation. <a href="/guides/dictate-in-chrome-privately/">How dictation works</a>.</li>
  <li><strong>Read back:</strong> hear what you wrote, with highlighting, to catch missing or wrong words.</li>
</ul>
<p>Writing help is off until you turn it on, and never runs in password boxes.</p>

<h2>Built for the things you actually read</h2>
<ul>
  <li><a href="/guides/read-web-page-aloud-chrome/">Web pages</a>, with menus and ads skipped</li>
  <li><a href="/guides/listen-to-pdf-chrome/">PDFs</a>, including two-column papers and scanned pages</li>
  <li><a href="/guides/read-google-docs-aloud/">Google Docs</a>, highlighted on the Doc itself</li>
  <li><a href="/guides/read-scanned-pdf-image-aloud/">Text in pictures</a>, like photos of worksheets</li>
</ul>

<h2>Private by design</h2>
<p>Everything runs in Chrome on your computer: the voices, the text recognition, dictation and writing help. There’s no account and nothing you read or write is sent to us. That’s important for students, whose schoolwork and spelling are nobody else’s business.</p>

<div class="note"><p>Owlet Reader is a reading and writing tool, not a diagnosis or treatment. If you think you or your child might be dyslexic, a teacher, SENCO or educational psychologist can arrange an assessment. Organisations such as the International Dyslexia Association and the British Dyslexia Association have good guides.</p></div>
`,
    faq: [
      ['What is the best font for dyslexia?', 'There isn’t one best font for everyone. Studies on special dyslexia fonts are mixed; spacing and size often matter as much as the font. That’s why Owlet Reader lets you try OpenDyslexic, Lexend and Atkinson Hyperlegible and pick what works for you.'],
      ['Is Owlet Reader free for dyslexic students?', 'Yes. Owlet Reader is free for individuals, with every feature and no account or card. For a whole school, see owletreader.com/schools/.'],
      ['Does it work on school Chromebooks?', 'Yes, if your school lets you add Chrome extensions. Schools can also install it for students from the Google Admin console.'],
      ['Can it help with spelling in Google Docs?', 'Owlet Reader reads Google Docs aloud, which is great for proofreading. Its word suggestions and spelling help work in ordinary text boxes on websites.'],
    ],
    related: ['reading-tools-for-adhd', 'read-web-page-aloud-chrome', 'dictate-in-chrome-privately', 'owlet-reader-vs-read-and-write'],
  },

  {
    slug: 'reading-tools-for-adhd',
    title: 'Reading Tools for Students With ADHD (Chrome) · Owlet Reader',
    h1: 'Reading tools for students with ADHD',
    description: 'Practical reading tools for ADHD in Chrome: listen while you read, line focus, faster speeds, highlighters that keep you active, and saving reading for later.',
    eyebrow: 'ADHD',
    lead: 'Long reading is hard when your attention keeps sliding off the page. These tools won’t fix that on their own, but many students with ADHD find that listening and reading at the same time keeps them on track.',
    media: { video: 'read-page', size: V, alt: 'An article read aloud with the current word and sentence highlighted, guiding the eye along the text' },
    stepsTitle: 'Five things to try',
    steps: [
      '<strong>Listen and read at once,</strong> so two senses are busy instead of one.',
      '<strong>Turn on line focus</strong> to dim everything but the line being read.',
      '<strong>Speed it up</strong> a little: a brisk pace can be easier to stay with than a slow one.',
      '<strong>Highlight as you go</strong> to keep your hands and brain active.',
      '<strong>Break it up:</strong> save long reading for later and listen in short sessions.',
    ],
    body: `
<h2>Why listening while reading helps many people focus</h2>
<p>When you read silently, it’s easy to reach the bottom of a page and realise you took nothing in. A voice keeps moving, and the highlighted word gives your eyes something specific to follow. Your mind can still wander, but you notice sooner, and clicking a word takes you straight back to where you drifted off.</p>

<h2>Tools that help</h2>
<h3>Highlighting that moves</h3>
<p>Owlet Reader lights up each word as it’s spoken and shades the sentence around it. It’s a moving target for your eyes, which many people find easier to stick with than a static page.</p>
<h3>Line focus</h3>
<p>Open the <strong>Aa</strong> menu on the player and turn on line focus. Everything except the line being read is dimmed, so the rest of the page can’t pull your eyes away.</p>
<h3>A speed that keeps you engaged</h3>
<p>Slow speech can be easier to drift away from. Try 1.25× to 1.5×, and work up from there. <a href="/guides/speed-listening/">How to build up your listening speed</a>.</p>
<h3>Less clutter</h3>
<p>Smart reading skips the menus, ads and “you might also like” boxes, so you hear the article and nothing else. The reader view goes further and shows only the text.</p>
<h3>Active reading</h3>
<p>Highlighting main ideas, facts and questions in colour while you listen gives you something to do, and leaves you with notes at the end. <a href="/guides/highlight-study-notes/">How study highlights work</a>.</p>
<h3>Simplify and summarise</h3>
<p>Before a long, dense text, select it and press <strong>Summarize</strong> for the key points. Knowing where a text is going makes it much easier to stay with.</p>

<h2>Study habits that pair well</h2>
<ul>
  <li><strong>Short sessions.</strong> Listen for 15 to 25 minutes, then take a break. Saved items remember where you stopped.</li>
  <li><strong>Move while you listen.</strong> Save reading as an MP3 and listen on a walk. <a href="/guides/article-pdf-to-mp3/">How to make MP3s</a>.</li>
  <li><strong>One tab.</strong> Close other tabs before you press play.</li>
</ul>

<div class="note"><p>Owlet Reader is a study tool, not a treatment for ADHD. If attention is getting in the way of school or work, it’s worth talking to a doctor, school counsellor or learning support team.</p></div>
`,
    faq: [
      ['Is text to speech good for ADHD?', 'Many people with ADHD find listening while reading helps them stay with a text, especially with word highlighting. It’s a matter of trying it and seeing whether it works for you.'],
      ['Does it work for audiobooks?', 'Owlet Reader reads text you can see in Chrome: web pages, PDFs, Google Docs and saved articles. It isn’t an audiobook store.'],
      ['Can I use it in exams?', 'Yes. Exam mode keeps reading aloud and highlighting, and turns off the dictionary, writing help and AI tools.'],
    ],
    related: ['speed-listening', 'highlight-study-notes', 'text-to-speech-for-dyslexia', 'exam-mode-read-aloud'],
  },

  {
    slug: 'proofread-by-listening',
    title: 'Proofreading by Listening: Hear Your Own Writing Read Aloud',
    h1: 'Proofreading by listening to your own writing',
    description: 'Hearing your writing read aloud catches mistakes your eyes skip. How to proofread essays, emails and Google Docs by ear, and what to listen for.',
    eyebrow: 'Writing',
    lead: 'You know what you meant to write, so your eyes see that and skip the mistakes. A voice reads what’s actually there. Listening to your own writing is one of the simplest ways to catch errors before anyone else does.',
    media: { img: 'read-back', size: W, alt: 'A homework form with a Read back button under the text box, reading the student’s sentence aloud' },
    stepsTitle: 'How to proofread by ear',
    steps: [
      'Finish your draft first. Proofreading works best as a separate step.',
      'In a text box, press <strong>Read back</strong> (or <kbd>Alt</kbd>+<kbd>Shift</kbd>+<kbd>B</kbd>). In a Google Doc, press <strong>Listen with Owlet Reader</strong>.',
      'Listen at normal speed with your eyes on the highlighted words.',
      'Pause (<kbd>Alt</kbd>+<kbd>Shift</kbd>+<kbd>P</kbd>) whenever something sounds wrong, and fix it.',
    ],
    body: `
<h2>Why your ears catch what your eyes miss</h2>
<p>When you reread your own writing, your brain fills in what it expects to see. Missing words, doubled words (“the the”), and wrong-but-real words (“form” for “from”) slip straight past. A voice can’t fill anything in. It says exactly what’s written, and the odd bits jump out.</p>

<h2>What to listen for</h2>
<ul>
  <li><strong>Missing and repeated words.</strong> The voice stumbles where a word is missing and repeats where you typed one twice.</li>
  <li><strong>Sentences that run on.</strong> If you run out of breath following one, split it.</li>
  <li><strong>Mixed-up words</strong> like their/there, its/it’s and affect/effect. They sound the same, so watch the highlighted word as it’s read.</li>
  <li><strong>Rhythm and tone.</strong> Does the email sound as friendly as you meant? Does the essay flow from one paragraph to the next?</li>
  <li><strong>Names and numbers.</strong> Listening makes a wrong date or a misspelled name much easier to spot.</li>
</ul>

<h2>Where you can do it</h2>
<ul>
  <li><strong>Any text box on a website:</strong> emails, forms, comments, school portals. Press <strong>Read back</strong> on the strip under the box. Select part of the text first to hear only that part.</li>
  <li><strong>Google Docs:</strong> essays and reports. <a href="/guides/read-google-docs-aloud/">How to read Docs aloud</a>.</li>
  <li><strong>While you write:</strong> turn on “Read each sentence aloud as soon as I finish it” in Settings → Writing to hear each sentence as you complete it.</li>
</ul>

<h2>Grammar help that explains itself</h2>
<p>Turn on grammar help in Settings → Writing and Owlet Reader points out common mix-ups (their/there/they’re, your/you’re, then/than, should of, a/an and more) with a one-line reason, so you learn the rule instead of just clicking “fix”. It all runs on your computer, so your writing isn’t sent to a grammar service.</p>
`,
    faq: [
      ['Is reading aloud really better than rereading?', 'For catching small errors, most writers find it is. Even professional editors read important pieces aloud. A computer voice is even stricter than your own, because it won’t skip or correct as it goes.'],
      ['Does Read back work in exam mode?', 'Yes. Read back is listening, so it stays on in exam mode. Grammar and spelling help are turned off.'],
      ['Is my writing sent anywhere?', 'No. Reading back and grammar help run on your computer.'],
    ],
    related: ['read-google-docs-aloud', 'dictate-in-chrome-privately', 'text-to-speech-for-dyslexia', 'private-text-to-speech'],
  },

  {
    slug: 'learn-a-language-by-listening',
    title: 'Learn a Language by Listening to Native-Sounding Voices',
    h1: 'Learning a language by listening',
    description: 'Use real articles in Spanish, French, German, Italian or Portuguese as listening practice, with natural voices, word highlighting and adjustable speed.',
    eyebrow: 'Language learning',
    lead: 'Textbook dialogues only get you so far. Reading real articles while you hear them read aloud, word by word, builds your ear and your vocabulary at the same time.',
    media: { video: 'voices', size: V, alt: 'Choosing natural voices for French, German, Italian, Portuguese and Spanish in Owlet Reader settings' },
    stepsTitle: 'A simple routine',
    steps: [
      'Pick a short article in your target language on something you care about.',
      'Listen at 0.75× while following the highlighted words.',
      'Double-click a word to look it up (English words) or add it to your notes, and replay sentences you missed.',
      'Listen again at 1×, then save it as an MP3 for the bus.',
    ],
    body: `
<h2>Why reading and listening together works</h2>
<p>When you only read, you guess at pronunciation, and often guess wrong. When you only listen, fast speech blurs into a stream. Doing both at once connects the written word to its sound, sentence after sentence. It also lets you use material that would be too hard as listening alone, because the text is there to catch you.</p>

<h2>Set up voices for your language</h2>
<p>Owlet Reader has natural voices for Spanish, French, Italian and Portuguese (each a tiny download), German and 25 more languages in the world voices pack, and 10 more as light voices. It detects the page’s language and switches voice for you. <a href="/guides/listen-in-other-languages/">How to set up other languages</a>.</p>

<h2>Make the most of it</h2>
<ul>
  <li><strong>Slow down, then speed up.</strong> 0.75× for the first pass, 1× for the second. Speed goes down to 0.5× for tricky passages.</li>
  <li><strong>Replay freely.</strong> Click any word to hear the sentence again from there, or press <kbd>Alt</kbd>+<kbd>Shift</kbd>+<kbd>←</kbd>.</li>
  <li><strong>Shadow.</strong> Pause after each sentence and say it yourself, copying the rhythm.</li>
  <li><strong>Collect phrases.</strong> Highlight useful phrases in blue (“words to learn”); they gather in My notes for review.</li>
  <li><strong>Take it with you.</strong> Save articles as MP3s and listen again on the go. Hearing a text you already understand is great for your ear.</li>
</ul>

<h2>Numbers and abbreviations, said properly</h2>
<p>Numbers, dates, prices and abbreviations are where many voices fall apart. For German, Spanish and French, Owlet Reader turns them into words first, so “1.250,50 €” or “z. B.” sounds like a person would say it.</p>
<div class="note"><p>The double-click dictionary is English only, so for other languages pair Owlet Reader with your favourite dictionary or Chrome’s Translate.</p></div>
`,
    faq: [
      ['Which languages can I practise?', 'Natural voices cover 41 languages, including Spanish, French, German, Italian, Portuguese, Dutch, Polish, Japanese, Korean, Arabic and Hindi.'],
      ['Are the voices native speakers?', 'They’re AI voices trained on native speech. Some sound more natural than others, so listen to the samples and pick the one you like.'],
      ['Can I use it with Duolingo or textbooks?', 'Yes, alongside them. Owlet Reader is for reading real web pages, PDFs and Docs in the language you’re learning.'],
    ],
    related: ['listen-in-other-languages', 'article-pdf-to-mp3', 'speed-listening', 'highlight-study-notes'],
  },

  {
    slug: 'private-text-to-speech',
    title: 'Private Text to Speech: Why On-Device Matters · Owlet Reader',
    h1: 'Private text to speech: why on-device matters',
    description: 'Most natural text-to-speech sends your text to a cloud server. What that means for your privacy, what to look for, and how on-device voices keep reading private.',
    eyebrow: 'Privacy',
    lead: 'To make a natural voice, most read-aloud tools send what you’re reading to their servers. For a news article that may not matter. For your email, medical letters, coursework or work documents, it might.',
    media: { img: 'home', size: S, alt: 'The Owlet Reader home page showing reading stats kept on the computer and synced only through Chrome' },
    stepsTitle: 'What to check in any read-aloud tool',
    steps: [
      '<strong>Where is the speech made?</strong> On your computer, or on a server?',
      '<strong>Does it need an account?</strong> Accounts usually mean your library is stored online.',
      '<strong>What does the Chrome Web Store listing say it collects?</strong> Look for “website content”.',
      '<strong>Does it work offline?</strong> If the natural voices work offline, your text isn’t being sent for them.',
    ],
    body: `
<h2>How cloud text to speech works</h2>
<p>Natural-sounding voices are AI models. Most services run them in data centres. The extension takes the text from your page, sends it to the service, and plays back the audio it returns. Depending on the service, your text may also be kept in your account library, synced to other devices, or processed by other companies that provide the voices.</p>
<p>None of that is necessarily sinister, and good companies are careful with data. But it means that what you read passes through someone else’s computers, under their privacy policy.</p>

<h2>What on-device means</h2>
<p>Owlet Reader downloads the voice models to your computer once and makes all the speech inside Chrome. The same goes for text recognition in images, dictation, the dictionary, word suggestions and spelling help. In practice:</p>
<ul>
  <li><strong>Nothing is sent to us.</strong> With Owlet Reader’s voices, pages, PDFs and Docs are read on your computer. Some system voices are online ones, such as Google’s in Chrome, and send the text to their provider to be spoken.</li>
  <li><strong>Your voice stays with you.</strong> Dictation recordings are turned into text and thrown away.</li>
  <li><strong>No account and no Owlet Reader server.</strong> Settings and your word list travel between your computers through Chrome sync, like your bookmarks.</li>
  <li><strong>Downloads, not uploads.</strong> The only things Owlet Reader fetches are voice and dictation models, from Hugging Face, an open model library.</li>
</ul>

<h2>Who should care</h2>
<ul>
  <li><strong>Students and schools.</strong> Student work and reading difficulties are sensitive information. On-device tools keep them off third-party servers.</li>
  <li><strong>Anyone reading private documents:</strong> medical letters, legal papers, bank statements, HR files.</li>
  <li><strong>Work.</strong> Many employers don’t allow pasting confidential documents into online services. A tool that never sends them anywhere avoids the question.</li>
  <li><strong>Writers.</strong> Unpublished drafts stay unpublished.</li>
</ul>

<h2>The trade-offs</h2>
<p>On-device voices need a one-time download (92 to 326 MB for English) and a reasonably modern computer. Cloud services can offer hundreds of voices and celebrity voices that wouldn’t fit on a laptop. If privacy matters to you, it’s a good trade. Read the full details in our <a href="/privacy.html">privacy policy</a>.</p>
`,
    faq: [
      ['How can I tell if an extension sends my text to a server?', 'Check its Chrome Web Store listing under “Privacy practices” for “Website content”, read its privacy policy, and see whether its natural voices work offline.'],
      ['Does Owlet Reader use analytics?', 'No. No analytics, no ads, no tracking and no Owlet Reader server.'],
      ['Does Chrome sync mean Google sees my settings?', 'Chrome sync stores your settings and word list with your Google account, like your bookmarks. What you read isn’t synced.'],
    ],
    related: ['text-to-speech-offline', 'dictate-in-chrome-privately', 'owlet-reader-vs-speechify', 'read-aloud-for-teachers'],
  },

  {
    slug: 'read-aloud-for-teachers',
    title: 'A Teacher’s Guide to Setting Up Read-Aloud for a Class',
    h1: 'A guide for teachers: setting up read-aloud for a class',
    description: 'How to roll out a read-aloud Chrome extension for a class or school: installing on Chromebooks, first-day setup, exam mode, privacy and getting students to use it.',
    eyebrow: 'For teachers',
    lead: 'A read-aloud tool helps far more students than the ones with a formal plan. Here’s how to set Owlet Reader up for a class, with no accounts to create and no student data sent to us.',
    media: { img: 'home', size: S, alt: 'Owlet Reader’s home page with a practice tour, recent reading and the list of tools' },
    stepsTitle: 'Rollout checklist',
    steps: [
      'Install it: students add it from the Chrome Web Store, or your admin installs it for the class.',
      'First lesson: run the welcome page and the 2-minute practice page together.',
      'Show three things: Read this page aloud, select and Listen, and the Aa reading aids.',
      'For tests, turn on exam mode with a PIN.',
    ],
    body: `
<h2>1. Install it</h2>
<p><strong>Students add it themselves.</strong> If your school allows Chrome extensions, students open <a href="https://owlet.s.gy/chrome" target="_blank" rel="noopener">Owlet Reader in the Chrome Web Store</a> and click Add to Chrome.</p>
<p><strong>Your admin installs it.</strong> On managed Chromebooks, a Google Workspace admin can force-install Owlet Reader for an organisational unit from the Google Admin console (Devices → Chrome → Apps &amp; extensions), using its Chrome Web Store ID <code>cjdmdeaiigjfbfmffophhjemjiiafckj</code>.</p>

<h2>2. First lesson: 15 minutes</h2>
<ol>
  <li><strong>Welcome page (5 minutes).</strong> It opens after installing. Students hear voice samples, pick one, and Owlet Reader downloads it and tests how fast the Chromebook speaks. On older Chromebooks, choose the Compact voice (92 MB). Downloading on school Wi-Fi all at once can be slow, so consider staggering it or doing it at home.</li>
  <li><strong>Practice page (2 minutes).</strong> Six hands-on steps that tick off as students try them.</li>
  <li><strong>Try it on real work (5 minutes).</strong> Open this week’s reading and press play.</li>
</ol>

<h2>3. Three things every student should know</h2>
<ul>
  <li><strong>Read this page aloud</strong> from the owl button, or <kbd>Alt</kbd>+<kbd>Shift</kbd>+<kbd>R</kbd>.</li>
  <li><strong>Select and listen:</strong> highlight a paragraph and press Listen.</li>
  <li><strong>Aa</strong> on the player: fonts, spacing, tints and line focus.</li>
</ul>
<p>Then, when they’re ready: <a href="/guides/look-up-words-double-click/">double-click dictionary</a>, <a href="/guides/highlight-study-notes/">study highlighters</a>, <a href="/guides/dictate-in-chrome-privately/">dictation</a> and <a href="/guides/proofread-by-listening/">read back</a>.</p>

<h2>4. Tests and exams</h2>
<p>Exam mode keeps reading aloud and highlighting, and turns off the dictionary, word suggestions, spelling help, dictation and AI tools. Set a 4 to 8 digit PIN so students can’t turn it off, and look for <strong>EXAM</strong> on the toolbar button. <a href="/guides/exam-mode-read-aloud/">Exam mode in detail</a>.</p>

<h2>5. Privacy, for your data protection lead</h2>
<ul>
  <li>No accounts. Nothing to provision, no student names or emails collected.</li>
  <li>Voices, text recognition, dictation and writing help run on the device. Student work isn’t sent to us. Some system voices are online ones, such as Google’s in Chrome, and send the text to their provider to be spoken. Choose one of Owlet Reader’s own voices to avoid that.</li>
  <li>No analytics, ads or tracking. Settings and word lists sync through the student’s own Chrome profile.</li>
  <li>The only downloads are the voice and dictation models, from Hugging Face. If your network filters sites, allow <code>huggingface.co</code> and its download hosts.</li>
</ul>
<p>Our <a href="/privacy.html">privacy policy</a> has the details.</p>

<h2>Cost</h2>
<p>Owlet Reader is free for teachers and support staff. For students, schools and districts pay $1 per teacher a year, with every student those teachers work with included, and Title I schools get it free. Students who need reading support can get a free licence of their own. <a href="/schools/">School pricing and free licences</a>.</p>
`,
    faq: [
      ['Do students need an account?', 'No. There are no Owlet Reader accounts at all.'],
      ['Will it work on our Chromebooks?', 'It runs on ChromeOS like any Chrome extension. On setup it measures how fast the Chromebook makes speech and picks suitable settings. Older or low-memory models should use the Compact voice.'],
      ['Can I see what students read?', 'No. Owlet Reader has no dashboard and no server, so nothing about student reading is collected, by us or by you.'],
    ],
    related: ['exam-mode-read-aloud', 'text-to-speech-for-dyslexia', 'reading-tools-for-adhd', 'owlet-reader-vs-read-and-write'],
  },
];
