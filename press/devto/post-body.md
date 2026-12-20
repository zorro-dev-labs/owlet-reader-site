Most "natural voice" read-aloud tools work the same way: your text goes to a server, an MP3 comes back. That's fine until the text is a student's essay, a medical letter, or an exam paper. I wanted a read-aloud tool where **nothing leaves the computer**, so I built one: [Owlet Reader](https://owletreader.com), a Chrome extension that reads web pages, PDFs and Google Docs aloud in neural voices, highlights each word as it's spoken, and also does dictation. All of it runs on the device.

This post is about the parts that were harder than I expected. If you're thinking about shipping an ML model inside a browser extension, I hope it saves you a few evenings.

## The stack

- **Manifest V3**, built with [WXT](https://wxt.dev) and TypeScript
- **[Kokoro-82M](https://huggingface.co/hexgrad/Kokoro-82M)** (Apache 2.0) through [kokoro-js](https://www.npmjs.com/package/kokoro-js) for English, Spanish, French, Italian and Portuguese
- **Supertonic** for 31 more languages, and a few **Piper** voices for languages nothing else covers (Welsh, Basque, Nepali, Urdu…)
- **Whisper** (base.en / tiny.en) through Transformers.js for dictation
- **pdf.js** and **Tesseract.js** for PDFs and scanned pages
- ONNX Runtime Web underneath, on WebGPU or multi-threaded WebAssembly

The first-run download is 326 MB for the best English voice, or 92 MB for a compact one. After that it works offline.

## 1. A service worker can't play audio, so use an offscreen document

MV3 replaced background pages with service workers. Service workers have no DOM, no `AudioContext`, and Chrome kills them when idle. That's a bad home for a model that takes seconds to load and a reading that can last an hour.

The answer is `chrome.offscreen`: a hidden extension page that can play audio and start workers. The model runs in a Web Worker started from that page.

The gotcha: if `AUDIO_PLAYBACK` is the only reason you give, **Chrome closes the document after 30 seconds of silence**. Pause a reading for a minute, come back, and the model is gone. Adding `WORKERS` keeps it alive:

```ts
await chrome.offscreen.createDocument({
  url: 'offscreen.html',
  // With audio as the only reason, Chrome closes the document
  // after 30 s of silence, which loses a paused reading.
  reasons: [
    chrome.offscreen.Reason.AUDIO_PLAYBACK,
    chrome.offscreen.Reason.WORKERS,
    chrome.offscreen.Reason.USER_MEDIA, // microphone for dictation
  ],
  justification: 'Generate speech on the device in a worker and play it.',
});
```

Inside the worker, synthesis requests go through a simple promise chain, one at a time, because the model can't run two at once. Each queued request has an id, so a "stop" or "jump to this word" can drop stale work instead of waiting for it.

## 2. Word-by-word highlighting from phoneme durations

Following along with a highlighted word is the feature people with dyslexia care about most, so it had to be exact, not guessed.

Kokoro has a timestamped export that returns a **duration for every phoneme token**. Words in the phoneme string are separated by spaces, so you can sum token durations per phoneme word, scale them to the real audio length, and get start/end times per word:

```ts
const scale = audioSeconds / totalDuration;
let t = durations[0] * scale;          // start marker
let k = 1;
groupTokenCounts.forEach((count, gi) => {
  const start = t;
  for (let i = 0; i < count; i++) t += durations[k++] * scale;
  spans.push({ start, end: t });
  if (gi < groupTokenCounts.length - 1) t += durations[k++] * scale; // the space
});
```

The tricky part is mapping phoneme words back to page words. "1,250" is one word on the page and four when spoken. The aligner matches them by length and falls back to a proportional estimate when it can't, so a weird token never breaks the whole sentence.

Two more things made highlighting solid:

- **Drive it from the audio clock**, not `setTimeout`. A 30 ms ticker reads `AudioContext.currentTime` and picks the current word. If the page is busy, the highlight catches up instead of drifting.
- **Use the [CSS Custom Highlight API](https://developer.mozilla.org/en-US/docs/Web/API/CSS_Custom_Highlight_API)**. `CSS.highlights.set('owlet-word', new Highlight(range))` highlights a word without wrapping it in a `<span>`, so you never touch the page's DOM and never break React apps or editors.

For voices without exact timestamps (Supertonic, Piper), timings are estimated from the text and then lined up with pauses detected in the audio. In tests that lands about 0.1 s off on average, which is close enough to read along.

## 3. Slow computers: adapt the chunk size while reading

A lot of students use Chromebooks. On a fast laptop with WebGPU, Kokoro is much faster than real time. On a low-end CPU it can be close to real time or slower, and then you hear gaps.

Reading works in chunks with read-ahead. After each chunk, the session measures **seconds of compute per word**. If the next chunk would take longer to make than the audio already queued, it cuts the chunk shorter, preferably at a comma, so playback never stops to wait:

```ts
const ahead = playAt - ctx.currentTime;
if (keepsUp && secPerWord && (c.to - c.from) * secPerWord > ahead * 0.9) {
  const fit = Math.max(6, Math.floor((ahead * 0.85) / secPerWord));
  // ...cut at the nearest comma before `fit`, push the rest back
}
```

The `keepsUp` check matters: if the computer can't keep up *overall*, smaller chunks just add overhead, so it stops splitting and lets bigger chunks win on total speed.

## 4. WebGPU is not automatically the right choice

I expected "use WebGPU when available" to be a free win. Two surprises:

- **Kokoro quantized (q8) on WebGPU produced garbled audio** in my tests. The fix was to force q8 onto WebAssembly and keep WebGPU for fp32.
- **Whisper's q8 decoder on WebGPU sometimes looped**, producing the same nonsense phrase over and over. The fix was a split: the encoder on WebGPU (where most of the work is), the decoder on WASM, plus a small "this looks broken" check that retries on CPU.

```ts
const asr = await pipeline('automatic-speech-recognition', model, {
  device: hasWebGPU
    ? { encoder_model: 'webgpu', decoder_model_merged: 'wasm' }
    : 'wasm',
  dtype: { encoder_model: 'fp32', decoder_model_merged: 'q8' },
});
```

To reproduce WebGPU bugs in CI-style headless Chrome, `--enable-unsafe-webgpu --use-webgpu-adapter=swiftshader` gives you a software adapter. Slow, but it shows the bug.

## 5. "No remote code" means your libraries' CDN fallbacks too

The Chrome Web Store doesn't allow extensions to load code from outside the package. Model **weights** are data, so fetching them from Hugging Face on first run is fine (they're cached in Cache Storage afterwards). But Transformers.js and Tesseract.js both default to loading their WASM runtimes from jsDelivr.

Pointing them at packaged files is easy (`wasmPaths: chrome.runtime.getURL('/ort/')`). Making sure nothing slips back in after a dependency update is harder. I added a build step that rewrites any remaining CDN defaults to packaged paths and **fails the build** if a code URL to a CDN is still in the bundle. Then an end-to-end test records the network log and checks that only `.onnx`, `.json` and `.bin` files are fetched from outside.

## 6. Pick voices by measuring, not by ear

With 40+ open voices to choose from, my ears weren't a reliable judge, especially in languages I don't speak. So each candidate voice read the same paragraph, Whisper small transcribed it back, and I counted word errors:

| Voice | Word error rate |
|---|---|
| Kokoro Spanish (Dora, Alex), French (Siwis) | 0% |
| Piper fr_FR siwis-medium | 2% |
| Piper es_MX high | 14% |
| Supertonic German, 5 steps | 0–6% |
| Supertonic German, 3 steps | up to 33% |
| Piper German thorsten-high | 14% |

That's how Spanish and French ended up on Kokoro (with espeak-ng for phonemes), German on Supertonic, and why Supertonic starts at 4 quality steps and only drops to 3 when the computer truly can't keep up. It's a crude metric, since a voice can be intelligible and still unpleasant, but it caught the bad ones fast.

## 7. Permissions people don't have to think about

Read-aloud extensions often ask to "read and change all your data on all websites" at install. Owlet ships with **no host permissions**. It uses `activeTab` and injects its script when you click the button or press the shortcut. Google Docs text is fetched from inside the Doc's own tab, same origin, with the user's own sign-in, so even that doesn't need a broad permission. Full-site access is optional, for people who want the Listen button on every page.

## Licences: read them before you ship

Open models don't all have the same terms. Kokoro is Apache 2.0. Supertonic's weights are under OpenRAIL-M (commercial use allowed, with use restrictions you must pass on). espeak-ng, which turns text into phonemes for most non-English voices, is **GPL-3.0**, and its data ships inside the extension. For Piper I only listed voices whose model cards say CC0, CC BY or MIT. Budget an afternoon for this. It's much easier before launch than after.

## What I'd tell someone starting today

1. Run the model in a worker inside an offscreen document, and give it the `WORKERS` reason.
2. Use the audio clock for anything that has to stay in sync with sound.
3. Test on the slowest machine your users have, and make chunking adaptive.
4. Treat WebGPU as an option per model and per precision, not a global switch.
5. Guard the "no remote code" rule in your build, not in your memory.

Owlet Reader is free for 90 days, then pay what you want. If you want to see how it feels, it's [on the Chrome Web Store](https://owlet.s.gy/chrome). I'm happy to answer questions about any of the above in the comments.
