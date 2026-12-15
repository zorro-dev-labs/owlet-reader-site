// Owlet Reader site: store link, hero demo, reading aids playground and voice samples.

{
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const PLAY = '<svg><use href="#i-play"/></svg>';
const PAUSE = '<svg><use href="#i-pause"/></svg>';

// ---------- Store links ----------
// The "Add to Chrome" buttons link straight to the Chrome Web Store listing (index.html).
// Chrome no longer allows installing from other sites, so the listing is where people add it.
// If Owlet Reader is already installed, it answers this page (its manifest lists
// owletreader.com in externally_connectable) and the buttons say so instead.
const EXTENSION_ID = 'cjdmdeaiigjfbfmffophhjemjiiafckj';
function markInstalled() {
  for (const a of $$('.store-link')) {
    a.classList.add('installed');
    a.querySelector('use')?.setAttribute('href', '#i-check');
    a.querySelector('.store-label').textContent = 'Added to Chrome';
    a.title = 'Owlet Reader is in your Chrome. Click to open its store page.';
  }
}
try {
  globalThis.chrome?.runtime?.sendMessage?.(EXTENSION_ID, { type: 'owlet-installed?' }, (reply) => {
    void chrome.runtime.lastError; // not installed: nothing to do
    if (reply?.installed) markInstalled();
  });
} catch { /* not Chrome, or Owlet Reader isn't installed */ }

// ---------- Header shadow ----------
const header = $('#top');
const onScroll = () => header.classList.toggle('scrolled', scrollY > 8);
addEventListener('scroll', onScroll, { passive: true });
onScroll();

// ---------- One audio player for the whole page ----------
const audio = new Audio();
audio.preload = 'auto';
let stopCurrent = null;
function playClip(src, { onTime, onEnd } = {}) {
  stopCurrent?.();
  audio.src = src;
  audio.currentTime = 0;
  let raf = 0;
  const tick = () => { onTime?.(audio.currentTime, audio.duration || 1); raf = requestAnimationFrame(tick); };
  const finish = () => { cancelAnimationFrame(raf); audio.onended = null; stopCurrent = null; onEnd?.(); };
  audio.onended = finish;
  stopCurrent = () => { audio.pause(); finish(); };
  audio.play().then(() => { raf = requestAnimationFrame(tick); }).catch(finish);
}

// ---------- Hero demo ----------
// Each sample says the same two sentences. Times (seconds) where each sentence starts and ends,
// measured from the audio's silences, so the highlight can follow the voice.
const DEMO_TEXT = ['Hello, I am Owlet.', 'I can read this page aloud for you.'];
const DEMO_VOICES = [
  { id: 'af_heart', name: 'Heart', t: [[0.32, 1.55], [1.88, 3.56]] },
  { id: 'bf_emma', name: 'Emma', t: [[0.28, 1.46], [1.77, 3.45]] },
  { id: 'am_michael', name: 'Michael', t: [[0.41, 1.57], [2.11, 3.93]] },
  { id: 'bm_george', name: 'George', t: [[0.28, 1.61], [1.96, 4.0]] },
  { id: 'af_bella', name: 'Bella', t: [[0.42, 1.66], [2.09, 3.84]] },
  { id: 'bm_fable', name: 'Fable', t: [[0.31, 1.53], [1.74, 3.38]] },
];
const line = $('#demo-line');
const words = []; // { el, start, end }
const sentences = DEMO_TEXT.map((text) => {
  const span = document.createElement('span');
  const ws = text.split(' ').map((w) => {
    const el = document.createElement('span');
    el.className = 'w';
    el.textContent = w;
    return el;
  });
  ws.forEach((el, i) => { span.append(el); if (i < ws.length - 1) span.append(' '); });
  line.append(span, ' ');
  return { span, ws };
});

let demoVoice = DEMO_VOICES[0];
function timeWords(v) {
  words.length = 0;
  sentences.forEach((s, si) => {
    const [a, b] = v.t[si];
    // Longer words take longer to say; punctuation adds a little pause.
    const weight = s.ws.map((el) => el.textContent.replace(/\W/g, '').length + 1.5 + (/[,.]$/.test(el.textContent) ? 1.5 : 0));
    const total = weight.reduce((x, y) => x + y, 0);
    let t = a;
    s.ws.forEach((el, i) => {
      const d = ((b - a) * weight[i]) / total;
      words.push({ el, start: t, end: t + d, sentence: s.span });
      t += d;
    });
  });
}

const playBtn = $('#demo-play');
const status = $('#demo-status');
function clearDemo() {
  $$('.w.on, .sent-on', line).forEach((e) => e.classList.remove('on', 'sent-on'));
}
function setPlaying(on) {
  playBtn.innerHTML = on ? PAUSE : PLAY;
  playBtn.setAttribute('aria-label', on ? 'Stop the demo' : 'Play the demo');
  status.textContent = on ? `Reading · ${demoVoice.name}` : 'Ready to read';
}
let demoOn = false;
function playDemo() {
  $('.pop-tip')?.classList.add('gone');
  timeWords(demoVoice);
  demoOn = true;
  setPlaying(true);
  playClip(`assets/samples/${demoVoice.id}-en.ogg`, {
    onTime(t) {
      const w = words.find((x) => t >= x.start && t < x.end + 0.12) ?? null;
      for (const x of words) {
        x.el.classList.toggle('on', x === w);
      }
      for (const s of sentences) s.span.classList.toggle('sent-on', !!w && w.sentence === s.span);
    },
    onEnd() { demoOn = false; setPlaying(false); setTimeout(() => !demoOn && clearDemo(), 400); },
  });
}
playBtn.addEventListener('click', () => (demoOn ? stopCurrent?.() : playDemo()));
$('#hero-listen').addEventListener('click', () => { if (!demoOn) playDemo(); });

const pick = $('#demo-voices');
for (const v of DEMO_VOICES) {
  const b = document.createElement('button');
  b.type = 'button';
  b.className = 'pill';
  b.textContent = v.name;
  b.setAttribute('aria-pressed', String(v === demoVoice));
  b.addEventListener('click', () => {
    demoVoice = v;
    $$('.pill', pick).forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    playDemo();
  });
  pick.append(b);
}

// ---------- Reading aids playground ----------
const sample = $('#aid-sample');
$$('#aid-font .pill').forEach((b) =>
  b.addEventListener('click', () => {
    $$('#aid-font .pill').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    sample.className = sample.className.replace(/\bf-\w+/, 'f-' + b.dataset.font);
  }),
);
$$('#aid-tint .tint').forEach((b) =>
  b.addEventListener('click', () => {
    $$('#aid-tint .tint').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    sample.style.background = b.dataset.tint;
  }),
);
$('#aid-wide').addEventListener('change', (e) => sample.classList.toggle('wide', e.target.checked));
const focusBar = $('.focus', sample);
const placeFocus = (y) => {
  const r = sample.getBoundingClientRect();
  focusBar.style.top = Math.max(0, Math.min(r.height - 64, y - r.top - 32)) + 'px';
};
$('#aid-focus').addEventListener('change', (e) => {
  sample.classList.toggle('focus-on', e.target.checked);
  const p = $('p', sample).getBoundingClientRect();
  placeFocus(p.top + 30);
});
sample.addEventListener('pointermove', (e) => placeFocus(e.clientY));

// ---------- Voices ----------
const LANGS = {
  en: { label: 'English', line: 'Hello, I am Owlet. I can read this page aloud for you.' },
  es: { label: 'Español', line: 'Hola, soy Owlet. Puedo leerte esta página en voz alta.' },
  fr: { label: 'Français', line: 'Bonjour, je suis Owlet. Je peux vous lire cette page à voix haute.' },
  it: { label: 'Italiano', line: 'Ciao, sono Owlet. Posso leggerti questa pagina ad alta voce.' },
  pt: { label: 'Português', line: 'Olá, eu sou o Owlet. Posso ler esta página em voz alta para você.' },
  de: { label: 'Deutsch', line: 'Hallo, ich bin Owlet. Ich kann dir diese Seite vorlesen.' },
  more: { label: 'More languages' },
};
const V = (file, name, desc, lang) => ({ file, name, desc, lang });
const VOICES = [
  V('af_heart-en', 'Heart', 'American · warm', 'en'),
  V('af_bella-en', 'Bella', 'American · bright', 'en'),
  V('af_nicole-en', 'Nicole', 'American · soft', 'en'),
  V('am_michael-en', 'Michael', 'American · calm', 'en'),
  V('am_fenrir-en', 'Fenrir', 'American · deep', 'en'),
  V('bf_emma-en', 'Emma', 'British · clear', 'en'),
  V('bm_george-en', 'George', 'British · steady', 'en'),
  V('bm_fable-en', 'Fable', 'British · storyteller', 'en'),
  V('ef_dora-es', 'Dora', 'Spanish · female', 'es'),
  V('em_alex-es', 'Alex', 'Spanish · male', 'es'),
  V('ff_siwis-fr', 'Siwis', 'French · female', 'fr'),
  V('if_sara-it', 'Sara', 'Italian · female', 'it'),
  V('im_nicola-it', 'Nicola', 'Italian · male', 'it'),
  V('pf_dora-pt', 'Dora', 'Portuguese · female', 'pt'),
  V('pm_alex-pt', 'Alex', 'Portuguese · male', 'pt'),
  ...[1, 2, 3, 4, 5].map((n) => V(`st_F${n}-de`, `Female ${n}`, 'World voice', 'de')),
  ...[1, 2, 3, 4, 5].map((n) => V(`st_M${n}-de`, `Male ${n}`, 'World voice', 'de')),
  V('pp_de_DE-kerstin-medium-de', 'Kerstin', 'Light voice', 'de'),
  V('pp_de_DE-thorsten-medium-de', 'Thorsten', 'Light voice', 'de'),
  V('pp_cy_GB-bu_tts-medium-cy', 'Benyw', 'Welsh · female', 'more'),
  V('pp_cy_GB-bu_tts-medium_m-cy', 'Gwryw', 'Welsh · male', 'more'),
  V('pp_eu_ES-maider-medium-eu', 'Maider', 'Basque · female', 'more'),
  V('pp_eu_ES-antton-medium-eu', 'Antton', 'Basque · male', 'more'),
  V('pp_fa_IR-ganji-medium-fa', 'Ganji', 'Persian · male', 'more'),
  V('pp_fa_IR-amir-medium-fa', 'Amir', 'Persian · male', 'more'),
  V('pp_kk_KZ-issai-high-kk', 'Aigerim', 'Kazakh · female', 'more'),
  V('pp_kk_KZ-issai-high_m-kk', 'Nurlan', 'Kazakh · male', 'more'),
  V('pp_ne_NP-chitwan-medium-ne', 'Chitwan', 'Nepali · male', 'more'),
  V('pp_no_NO-talesyntese-medium-no', 'Talesyntese', 'Norwegian · male', 'more'),
  V('pp_sq_AL-edon-medium-sq', 'Edon', 'Albanian · male', 'more'),
  V('pp_te_IN-padmavathi-medium-te', 'Padmavathi', 'Telugu · female', 'more'),
  V('pp_te_IN-venkatesh-medium-te', 'Venkatesh', 'Telugu · male', 'more'),
  V('pp_ur_PK-aegis_female-medium-ur', 'Aegis', 'Urdu · female', 'more'),
  V('pp_ur_PK-fasih-medium-ur', 'Fasih', 'Urdu · male', 'more'),
  V('pp_uz_UZ-cv30fd02-medium-uz', 'Dilnoza', 'Uzbek · female', 'more'),
];
const MORE_LINES = {
  cy: 'Helo, Owlet ydw i. Gallaf ddarllen y dudalen hon yn uchel i chi.',
  eu: 'Kaixo, Owlet naiz. Orrialde hau ozen irakur diezazuket.',
  fa: 'سلام، من اولت هستم. می‌توانم این صفحه را برایت با صدای بلند بخوانم.',
  kk: 'Сәлем, мен Оулетпін. Мен бұл бетті сізге дауыстап оқып бере аламын.',
  ne: 'नमस्ते, म आउलेट हुँ। म तपाईंका लागि यो पृष्ठ ठूलो स्वरमा पढ्न सक्छु।',
  no: 'Hei, jeg er Owlet. Jeg kan lese denne siden høyt for deg.',
  sq: 'Përshëndetje, unë jam Owlet. Mund ta lexoj këtë faqe me zë për ty.',
  te: 'నమస్తే, నేను ఔలెట్. ఈ పేజీని మీకు గట్టిగా చదివి వినిపించగలను.',
  ur: 'سلام، میں اولٹ ہوں۔ میں یہ صفحہ آپ کے لیے بلند آواز سے پڑھ سکتا ہوں۔',
  uz: 'Salom, men Owlet. Men bu sahifani siz uchun ovoz chiqarib o‘qib bera olaman.',
};

const tabs = $('#lang-tabs');
const grid = $('#voice-grid');
const voiceLine = $('#voice-line');
let lang = 'en';
let playingCard = null;

function stopCard() {
  if (!playingCard) return;
  playingCard.classList.remove('playing');
  $('.pb', playingCard).firstElementChild.outerHTML = PLAY;
  $('.ring circle', playingCard).style.strokeDashoffset = 151;
  playingCard.setAttribute('aria-pressed', 'false');
  playingCard = null;
}

function renderVoices() {
  stopCurrent?.();
  grid.replaceChildren();
  voiceLine.textContent = '';
  for (const v of VOICES.filter((x) => x.lang === lang)) {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'voice';
    b.setAttribute('aria-pressed', 'false');
    b.setAttribute('aria-label', `Play ${v.name}, ${v.desc}`);
    b.innerHTML = `<span class="pb">${PLAY}<svg class="ring" viewBox="0 0 52 52" aria-hidden="true"><circle cx="26" cy="26" r="24"/></svg></span><span><b></b><small></small></span>`;
    $('b', b).textContent = v.name;
    $('small', b).textContent = v.desc;
    b.addEventListener('click', () => {
      if (playingCard === b) return stopCurrent?.();
      const code = v.file.slice(-2);
      stopCurrent?.();
      playingCard = b;
      b.classList.add('playing');
      b.setAttribute('aria-pressed', 'true');
      $('.pb', b).firstElementChild.outerHTML = PAUSE;
      playClip(`assets/samples/${v.file}.ogg`, {
        onTime(t, d) { $('.ring circle', b).style.strokeDashoffset = 151 * (1 - Math.min(1, t / d)); },
        onEnd: stopCard,
      });
      voiceLine.textContent = `“${(LANGS[v.lang]?.line) ?? MORE_LINES[code] ?? ''}”`;
      voiceLine.dir = /^(fa|ur)$/.test(code) ? 'rtl' : 'auto';
    });
    grid.append(b);
  }
}

for (const [code, l] of Object.entries(LANGS)) {
  const b = document.createElement('button');
  b.type = 'button';
  b.className = 'pill';
  b.textContent = l.label;
  b.setAttribute('aria-pressed', String(code === lang));
  b.addEventListener('click', () => {
    lang = code;
    $$('.pill', tabs).forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    renderVoices();
  });
  tabs.append(b);
}
renderVoices();

// Every language Owlet can read aloud.
const ALL_LANGS = ['en', 'ko', 'ja', 'ar', 'bg', 'cs', 'da', 'de', 'el', 'es', 'et', 'fi', 'fr', 'hi', 'hr', 'hu', 'id', 'it', 'lt', 'lv', 'nl', 'pl', 'pt', 'ro', 'ru', 'sk', 'sl', 'sv', 'tr', 'uk', 'vi', 'cy', 'eu', 'fa', 'kk', 'ne', 'no', 'sq', 'te', 'ur', 'uz'];
let names;
try { names = new Intl.DisplayNames(['en'], { type: 'language' }); } catch { names = { of: (c) => c }; }
const cloud = $('#lang-cloud');
ALL_LANGS.map((c) => names.of(c))
  .sort((a, b) => a.localeCompare(b))
  .forEach((n) => { const s = document.createElement('span'); s.textContent = n; cloud.append(s); });
}
