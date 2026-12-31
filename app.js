// Makes the page behave like an app on a phone.
const APP = (() => {
  // Chrome's "Desktop site" setting makes a phone pretend to be a wide screen, so everything comes out tiny.
  // If that happens, run the game in a phone-sized frame and enlarge it to fill the screen.
  const real = () => Math.min(screen.width, screen.height) < 600 ? (innerWidth > innerHeight ? Math.max(screen.width, screen.height) : Math.min(screen.width, screen.height)) : 0;
  const zoomed = () => { const w = real(), v = window.visualViewport ? visualViewport.scale : 1; return !!w && matchMedia('(any-pointer: coarse)').matches && (innerWidth > w * 1.35 || v < .75); };
  let prompt = null, framed = false;
  let done = false;
  addEventListener('beforeinstallprompt', e => { e.preventDefault(); prompt = e; });
  addEventListener('appinstalled', () => { done = true; prompt = null; });
  // The outer page, when the game is running in our own phone-sized frame. Null inside somebody else's page.
  const outer = () => { if (self === top) return api; try { return top.eval('typeof APP') === 'object' ? top.eval('APP') : null; } catch (e) { return null; } };
  if ('serviceWorker' in navigator && self === top) navigator.serviceWorker.register('sw.js').catch(() => {});
  const api = {
    frame() {
      if (self !== top || !zoomed()) return false;
      framed = true; document.body.innerHTML = ''; document.body.style.display = 'block';
      const f = document.createElement('iframe'); f.title = 'Wingman'; f.allow = 'autoplay'; f.src = 'index.html'; f.style.cssText = 'position:fixed;left:0;top:0;border:0;transform-origin:0 0'; document.body.append(f);
      const fit = () => { const w = real(), k = innerWidth / w; f.style.width = w + 'px'; f.style.height = innerHeight / k + 'px'; f.style.transform = `scale(${k})`; if (!zoomed()) location.reload(); };
      const w = real(), k = innerWidth / w; f.style.width = w + 'px'; f.style.height = innerHeight / k + 'px'; f.style.transform = `scale(${k})`;
      addEventListener('resize', fit); return true;
    },
    get done() { return done; },
    // Offer the app on phones, and on computers whose browser can install it, unless it's already installed.
    can() { const a = outer(); return !!a && !a.done && !navigator.standalone && !['fullscreen', 'standalone'].some(m => top.matchMedia(`(display-mode: ${m})`).matches) && (!!a.prompt || matchMedia('(any-pointer: coarse)').matches); },
    get prompt() { return prompt; },
    // Chrome can show its own install box. Elsewhere we explain where the button is.
    async install() {
      const a = outer(); if (!a) return '';
      if (a.prompt) { a.prompt.prompt(); return ''; }
      return /iPhone|iPad/.test(navigator.userAgent) ? 'Tap the Share button, then “Add to Home Screen”.' : 'Tap the ⋮ menu at the top of Chrome, then “Add to Home screen” or “Install app”.';
    }
  };
  return api;
})();
