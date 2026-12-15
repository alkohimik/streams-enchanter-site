// Store links. While a link is empty its button says "Coming soon" and is not clickable.
// The Firefox link has no locale in the path: addons.mozilla.org opens it in the visitor's language.
const STORE_LINKS = {
  chrome: 'https://chromewebstore.google.com/detail/streams-enchanter/idmnghgkcmlidekefklpejcebodcella',
  firefox: 'https://addons.mozilla.org/firefox/addon/streams-enchanter/',
};

// Each language has its own page (English at the root, Russian under ru/).
// The RU / EN link in the header leads to the other one; the choice is kept so
// that English pages stop sending a Russian-language browser to ru/.
(function () {
  const ru = document.documentElement.lang === 'ru';

  document.querySelectorAll('[data-lang-switch]').forEach((a) => {
    a.addEventListener('click', () => {
      try { localStorage.setItem('lang', a.dataset.langSwitch); } catch { /* storage off */ }
    });
  });

  // ---------- store buttons ----------
  const isFirefox = /firefox/i.test(navigator.userAgent);
  document.querySelectorAll('[data-store]').forEach((a) => {
    const store = a.dataset.store;
    const url = STORE_LINKS[store];
    if (url) {
      a.href = url;
      a.target = '_blank';
      a.rel = 'noopener';
    } else {
      a.classList.add('is-soon');
      a.removeAttribute('href');
      a.setAttribute('aria-disabled', 'true');
      const soon = document.createElement('span');
      soon.className = 'soon';
      soon.textContent = ru ? 'Скоро' : 'Coming soon';
      a.appendChild(soon);
    }
    // The visitor's own browser goes first and is highlighted.
    if ((store === 'firefox') === isFirefox) {
      a.classList.add('is-primary');
      a.parentElement.prepend(a);
    }
  });

  document.querySelectorAll('[data-year]').forEach((el) => { el.textContent = new Date().getFullYear(); });
})();
