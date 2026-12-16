// Owlet Reader guide pages: header shadow, and "Added to Chrome" when the extension is installed
// (same check as main.js on the homepage; the extension lists owletreader.com in externally_connectable).
{
  const EXTENSION_ID = 'cjdmdeaiigjfbfmffophhjemjiiafckj';
  try {
    globalThis.chrome?.runtime?.sendMessage?.(EXTENSION_ID, { type: 'owlet-installed?' }, (reply) => {
      void chrome.runtime.lastError;
      if (!reply?.installed) return;
      for (const a of document.querySelectorAll('.store-link')) {
        a.classList.add('installed');
        a.querySelector('use')?.setAttribute('href', '#i-check');
        a.querySelector('.store-label').textContent = 'Added to Chrome';
        a.title = 'Owlet Reader is in your Chrome. Click to open its store page.';
      }
    });
  } catch { /* not Chrome, or not installed */ }

  const header = document.getElementById('top');
  const onScroll = () => header.classList.toggle('scrolled', scrollY > 8);
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Respect reduced motion: show the still picture instead of the looping clip.
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
    for (const v of document.querySelectorAll('.g-media video')) { v.removeAttribute('autoplay'); v.pause(); v.controls = true; }
  }
}
