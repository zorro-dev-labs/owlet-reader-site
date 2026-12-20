When a screen reader or a read-aloud tool highlights each word as it's spoken, it looks like the easy part. The voice is the hard part, surely.

I build [Owlet Reader](https://owletreader.com), a Chrome extension that reads text aloud with on-device neural voices, mostly for students and people with dyslexia. For them the highlight isn't decoration. Seeing and hearing the same word at the same moment is what keeps their place on the page. So it has to land on the right word, at the right moment, wherever the text happens to live.

"Wherever the text lives" turned out to be five different problems. Here's how each one works.

## 1. Ordinary web pages: don't touch the DOM

The classic way to highlight a word is to wrap it in a `<span class="current">`. On someone else's page that's a bad idea. You change the DOM under React, break editors, shift layout, and leave junk behind if you crash.

The [CSS Custom Highlight API](https://developer.mozilla.org/en-US/docs/Web/API/CSS_Custom_Highlight_API) fixes this. You build a `Range` over the word's text node and register it by name. The browser paints it, and the DOM is untouched:

```ts
const range = new Range();
range.setStart(textNode, startOffset);
range.setEnd(textNode, endOffset);
CSS.highlights.set('owlet-word', new Highlight(range));
```

```css
::highlight(owlet-word) {
  background: #f6c766;
  color: inherit;
}
```

Moving to the next word is just replacing the range. Clearing it is `CSS.highlights.delete('owlet-word')`. The same API powers the study highlighters (yellow for main ideas, green for facts and so on), each under its own name, so several highlight layers coexist without a single extra element on the page.

The catch is that you need to know which text node and which character offsets belong to word number 412. So before reading starts, the page is walked once and every word gets recorded as `{ node, start, end }`. The voice engine works with a plain array of words, and the highlighter turns an index back into a range.

## 2. Web components: follow the slots

A plain `TreeWalker` stops at shadow roots, so on sites built from web components whole articles were invisible to the reader.

The walker now steps into open shadow roots, and when it meets a `<slot>` it follows `assignedNodes({ flatten: true })` instead of the slot's fallback content. That way the words come out in the order they're rendered, not the order they're written in the light DOM. Ranges work fine inside open shadow roots, and the Highlight API paints them there too.

(Closed shadow roots stay closed. That's the point of them.)

## 3. Textareas: highlight a see-through copy

Read-back is the feature where you hear your own writing, which is the best way to catch the mistakes your eyes skip over. But the text inside a `<textarea>` or `<input>` isn't made of DOM text nodes, so there's nothing for a `Range` to point at.

The trick is a mirror: an invisible `<div>` laid exactly over the field, with the same text and the same box metrics.

```ts
const COPY = [
  'boxSizing', 'width', 'height', 'paddingTop', 'paddingRight',
  'paddingBottom', 'paddingLeft', 'borderTopWidth', /* ...all four borders */
  'fontFamily', 'fontSize', 'fontWeight', 'lineHeight', 'letterSpacing',
  'wordSpacing', 'textTransform', 'textIndent', 'textAlign', 'direction', 'tabSize',
] as const;

const cs = getComputedStyle(field);
for (const k of COPY) mirror.style[k] = cs[k];
Object.assign(mirror.style, {
  position: 'absolute',
  color: 'transparent',
  background: 'transparent',
  borderColor: 'transparent',
  pointerEvents: 'none',
  whiteSpace: field instanceof HTMLTextAreaElement ? 'pre-wrap' : 'pre',
  overflowWrap: 'break-word',
});
mirror.textContent = field.value + '\n';
```

The text in the copy is transparent and the copy ignores the mouse, so the person keeps typing into the real field. The highlight is painted on the copy's text nodes and shows through. Two details matter: the trailing `'\n'` (otherwise a final empty line wraps differently), and keeping the mirror's `scrollTop` in step with the field, so a long essay scrolls with the voice.

## 4. PDFs: get the reading order right first

A PDF has no paragraphs. pdf.js gives you text items with positions, in whatever order the file happened to store them. Highlight in that order and the voice jumps between columns, reads the running header on every page, and drops footnote 3 into the middle of a sentence.

So before anything is spoken, each page goes through a small layout pass (pure functions, which makes them easy to unit test without a PDF):

1. **Group items into lines** by their top position, with a tolerance of about half the font size.
2. **Split lines at wide gaps** into segments. A two-column page shows up as two segments per line.
3. **Find the columns**, then read each column top to bottom, one after the other.
4. **Drop repeated furniture**: lines near the top or bottom that repeat across many pages (running headers and footers), and page numbers.
5. **Move footnotes to the end of the page**: small type below the body text.

The ordered blocks become headings and paragraphs on Owlet's own reader page, so from there highlighting is the same `Range` approach as on any web page. Pages with no text layer at all (scans) are rendered to a canvas and read with on-device OCR first. One fun finding: a PDF printed from Chrome with CSS columns can store its text in an order that defeats this, while a two-column PDF generated with reportlab came out right. PDFs are rarely boring.

## 5. Google Docs: there's no text at all

Google Docs draws its pages on a `<canvas>`. There's no DOM text to range over, and the accessibility layer isn't something you can paint highlights on.

What Owlet does instead takes two halves:

- **The exact words** come from the Doc's own export link, fetched from inside the Doc's tab with the person's existing sign-in. That gives perfect text and order.
- **Where each word is on screen** comes from a screenshot of the visible page, run through on-device OCR (Tesseract compiled to WebAssembly).

Then the two lists are aligned. OCR drops letters, splits words and misreads a few, so the matching is forgiving. Words are compared after normalisation, and words longer than four letters may differ by one edit. To avoid locking onto the wrong "the", the first match needs three screen words in a row that agree with the Doc. After that, it only searches a few words ahead of the cursor:

```ts
const near = (a: string, b: string) =>
  a === b || (a.length > 4 && b.length > 4 && editDistanceAtMostOne(a, b));

// Not anchored yet? Require the next two words to match as well.
if (!map.size) {
  const ok = near(doc[j + 1], s1) && (!s2 || near(doc[j + 2], s2));
  if (!ok) continue;
}
```

The result maps each Doc word to a box in viewport pixels, and a positioned overlay draws the highlight there. When reading reaches the bottom of the screen, the Doc is scrolled, a new screenshot is taken, and the alignment carries on from where it was. If the owner has turned off downloading, Owlet reads only what's visible and never saves or copies the text.

## The part all five share

Each case ends up producing the same two things: an ordered list of words, and a way to turn "word *i*" into something paintable (a `Range`, a mirror range, a pdf.js span, or a box on a canvas). Everything else (the voice, the timing, click-a-word-to-jump, speed changes) is shared.

The timing comes from the voice model itself. Kokoro returns a duration for every phoneme, which adds up to exact start and end times per word, and a ticker reads the `AudioContext` clock to decide which word is current. For voices that don't give timestamps, timings are estimated from the text and lined up with pauses heard in the audio.

If you're building anything that has to point at "this exact word" in a browser, I'd start where I ended up: separate *finding the words* from *painting the word*. Every new surface then only needs those two pieces.

---

*Owlet Reader is on the [Chrome Web Store](https://owlet.s.gy/chrome). It's free for 90 days, then pay what you want. If you've solved any of these differently, especially the Google Docs case, I'd love to hear how in the comments.*
