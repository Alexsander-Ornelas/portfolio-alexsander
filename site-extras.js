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

  const texts = {
    pt: {
      resume: 'Baixar currículo', resumeShort: 'Currículo', file: 'curriculo/Curriculo-Alexsander-Ornelas.pdf', name: 'Currículo Alexsander Ornelas.pdf',
      privacy: 'Privacidade: ao abrir o site, sua cidade e região aproximadas são identificadas pelo endereço IP, por um serviço externo (ipapi.co ou ipwho.is), e enviadas ao autor para acompanhar as visitas. Nome e contato não são coletados.'
    },
    en: {
      resume: 'Download resume', resumeShort: 'Resume', file: 'curriculo/Resume-Alexsander-Ornelas.pdf', name: 'Resume Alexsander Ornelas.pdf',
      privacy: 'Privacy: when you open this site, your approximate city and region are identified from your IP address by an external service (ipapi.co or ipwho.is) and sent to the author to track visits. Names and contact details are not collected.'
    }
  };

  const syncLanguage = () => {
    const text = texts[isEnglish() ? 'en' : 'pt'];
    document.querySelectorAll('.resume-link').forEach((link) => {
      link.href = text.file;
      link.download = text.name;
      link.querySelector('span').textContent = link.classList.contains('button') ? text.resume : text.resumeShort;
    });
    document.querySelector('.privacy').textContent = text.privacy;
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
