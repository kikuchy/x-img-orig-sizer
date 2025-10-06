// Injected on x.com to rewrite image preview URLs when the photo viewer opens.
(() => {
  if (window.__xOrigSizerInjected) {
    return;
  }
  window.__xOrigSizerInjected = true;

  const SELECTOR = 'div[data-testid="swipe-to-dismiss"] img[src^="https://pbs.twimg.com/media/"]';
  const DEBOUNCE_MS = 50;
  let pendingRewrite = 0;

  const scheduleRewrite = () => {
    if (pendingRewrite) {
      clearTimeout(pendingRewrite);
    }
    pendingRewrite = window.setTimeout(() => {
      pendingRewrite = 0;
      rewriteTargetImages();
    }, DEBOUNCE_MS);
  };

  const rewriteTargetImages = () => {
    const images = document.querySelectorAll(SELECTOR);
    if (!images.length) {
      return;
    }

    images.forEach((img) => {
      try {
        rewriteImageSrc(img);
      } catch (error) {
        // Ignore failures to avoid interrupting the viewer; useful during layout changes.
        console.debug('x-orig-sizer: failed to rewrite image', error);
      }
    });
  };

  const rewriteImageSrc = (img) => {
    const currentSrc = img.currentSrc || img.src;
    if (!currentSrc) {
      return;
    }

    const url = new URL(currentSrc, window.location.href);
    if (url.searchParams.get('name') === 'orig') {
      return;
    }

    url.searchParams.set('name', 'orig');
    const newSrc = url.toString();

    if (img.src !== newSrc) {
      img.src = newSrc;
    }

    if (img.srcset) {
      // Replace every candidate in srcset to avoid smaller fallbacks.
      const rewrittenSet = img.srcset
        .split(',')
        .map((entry) => {
          const trimmed = entry.trim();
          if (!trimmed) {
            return trimmed;
          }
          const [candidateUrl, descriptor] = trimmed.split(/\s+/, 2);
          try {
            const candidate = new URL(candidateUrl, window.location.href);
            candidate.searchParams.set('name', 'orig');
            return descriptor ? `${candidate.toString()} ${descriptor}` : candidate.toString();
          } catch (err) {
            return trimmed;
          }
        })
        .join(', ');
      img.srcset = rewrittenSet;
    }
  };

  const originalPushState = history.pushState;
  history.pushState = function pushStateWrapper(...args) {
    const result = originalPushState.apply(this, args);
    scheduleRewrite();
    return result;
  };

  window.addEventListener('popstate', scheduleRewrite, { capture: true });
  window.addEventListener('load', scheduleRewrite, { once: true });

  const observer = new MutationObserver(scheduleRewrite);
  observer.observe(document.documentElement, { childList: true, subtree: true });

  scheduleRewrite();
})();
