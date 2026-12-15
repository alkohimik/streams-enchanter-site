// Store links. While a link is empty its button says "Coming soon" and is not clickable.
// The Firefox link has no locale in the path: addons.mozilla.org opens it in the visitor's language.
const STORE_LINKS = {
  chrome: 'https://chromewebstore.google.com/detail/streams-enchanter/idmnghgkcmlidekefklpejcebodcella',
  firefox: 'https://addons.mozilla.org/firefox/addon/streams-enchanter/',
};

(function () {
  const root = document.documentElement;

  // ---------- language: saved choice, else the browser language ----------
  const saved = localStorage.getItem('lang');
  const initial = saved || (/^(ru|uk|be|kk)\b/i.test(navigator.language || '') ? 'ru' : 'en');
  const toggle = document.querySelector('[data-lang-toggle]');

  function setLang(lang) {
    root.dataset.lang = lang;
    root.lang = lang;
    if (toggle) toggle.textContent = lang === 'ru' ? 'EN' : 'RU';
    document.querySelectorAll('.store.is-soon .soon').forEach((el) => {
      el.textContent = lang === 'ru' ? 'Скоро' : 'Coming soon';
    });
  }
  toggle?.addEventListener('click', () => {
    const next = root.dataset.lang === 'ru' ? 'en' : 'ru';
    localStorage.setItem('lang', next);
    setLang(next);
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
      a.appendChild(soon);
    }
    // The visitor's own browser goes first and is highlighted.
    if ((store === 'firefox') === isFirefox) {
      a.classList.add('is-primary');
      a.parentElement.prepend(a);
    }
  });

  document.querySelectorAll('[data-year]').forEach((el) => { el.textContent = new Date().getFullYear(); });
  setLang(initial);
})();
