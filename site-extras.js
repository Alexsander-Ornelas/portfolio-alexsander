/* Menu no celular e link direto por idioma (?lang=en). */
(() => {
  const root = document.documentElement;
  const button = document.querySelector('#menu-toggle');
  const menu = document.querySelector('#main-menu');
  const contact = document.querySelector('.nav-cta');
  const isEnglish = () => root.lang === 'en';

  const setMenu = (open) => {
    root.classList.toggle('menu-open', open);
    button.setAttribute('aria-expanded', String(open));
    button.setAttribute('aria-label', isEnglish()
      ? (open ? 'Close menu' : 'Open menu')
      : (open ? 'Fechar menu' : 'Abrir menu'));
  };
  const isOpen = () => root.classList.contains('menu-open');

  button.addEventListener('click', () => setMenu(!isOpen()));
  menu.addEventListener('click', (event) => { if (event.target.closest('a')) setMenu(false); });
  document.addEventListener('click', (event) => { if (isOpen() && !event.target.closest('.topbar')) setMenu(false); });
  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape' || !isOpen()) return;
    setMenu(false);
    button.focus();
  });
  window.matchMedia('(min-width: 801px)').addEventListener('change', () => setMenu(false));

  const syncLanguage = () => {
    contact.textContent = isEnglish() ? 'CONTACT' : 'CONTATO';
    setMenu(isOpen());
    const url = new URL(window.location.href);
    if (isEnglish()) url.searchParams.set('lang', 'en');
    else url.searchParams.delete('lang');
    if (url.href !== window.location.href) window.history.replaceState(null, '', url);
  };

  const startInEnglish = new URLSearchParams(window.location.search).get('lang')?.toLowerCase().startsWith('en');
  const start = () => setTimeout(() => {
    if (startInEnglish && typeof setPortfolioLanguage === 'function') setPortfolioLanguage('en');
    syncLanguage();
    new MutationObserver(syncLanguage).observe(root, { attributes: true, attributeFilter: ['lang'] });
  }, 0);
  if (document.readyState === 'complete') start();
  else window.addEventListener('load', start);
})();
