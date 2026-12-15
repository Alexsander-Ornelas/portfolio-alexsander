/* Efeito de digitação: escreve, espera, apaga e passa para o próximo texto.
   Para mudar as frases ou os cargos, edite as listas abaixo. */
(() => {
  const texts = {
    pt: {
      phrases: ['Eu transformo dados em decisões', 'Eu construo pipelines de dados', 'Eu crio dashboards em Power BI', 'Eu administro bancos de dados'],
      roles: ['Engenheiro de Dados', 'Analista de Dados Pleno', 'DBA Pleno']
    },
    en: {
      phrases: ['I turn data into decisions', 'I build data pipelines', 'I create Power BI dashboards', 'I manage databases'],
      roles: ['Data Engineer', 'Mid-level Data Analyst', 'Mid-level DBA']
    }
  };

  // Quem desativou animações no sistema vê os textos fixos.
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const language = () => (document.documentElement.lang === 'en' ? 'en' : 'pt');

  const typewriter = (key, write, { type, erase, hold }) => {
    let index = 0;
    let length = 0;
    let erasing = false;
    let timer;

    const tick = () => {
      const list = texts[language()][key];
      const text = list[index];
      length += erasing ? -1 : 1;
      write(text.slice(0, length));

      let delay = erasing ? erase : type;
      if (!erasing && length >= text.length) {
        erasing = true;
        delay = hold;
      } else if (erasing && length <= 0) {
        erasing = false;
        index = (index + 1) % list.length;
        delay = 350;
      }
      timer = setTimeout(tick, delay);
    };

    const restart = () => {
      clearTimeout(timer);
      index = 0;
      length = 0;
      erasing = false;
      write('');
      timer = setTimeout(tick, 300);
    };

    restart();
    return restart;
  };

  const start = () => {
    const phrase = document.querySelector('.typing');
    const role = document.querySelector('.profile figcaption span');
    document.documentElement.classList.add('typing-on');

    const restarts = [
      typewriter('phrases', (text) => { phrase.childNodes[0].textContent = text; }, { type: 65, erase: 32, hold: 2200 }),
      typewriter('roles', (text) => { role.textContent = text; }, { type: 75, erase: 38, hold: 1900 })
    ];

    new MutationObserver(() => restarts.forEach((restart) => restart()))
      .observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
  };

  // Espera os outros scripts aplicarem os textos iniciais.
  if (document.readyState === 'complete') start();
  else window.addEventListener('load', start);
})();
