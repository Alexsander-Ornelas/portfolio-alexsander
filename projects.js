/* Projetos do portfólio. Para editar ou incluir um projeto, altere a lista abaixo. */
(() => {
  const report = (id) => `https://app.powerbi.com/view?r=${id}`;
  const labels = {
    pt: { problem: 'Pergunta', solution: 'Solução', open: 'VER DASHBOARD', code: 'VER NO GITHUB', preview: 'Tela do dashboard' },
    en: { problem: 'Question', solution: 'Solution', open: 'VIEW DASHBOARD', code: 'VIEW ON GITHUB', preview: 'Dashboard screenshot of' }
  };
  const projects = [
    {
      image: 'projetos/vendas.jpg',
      link: report('eyJrIjoiNzM5OGIyNGEtYjkzMi00Y2UxLTlhZmYtNzFlOTExNTgwZmM1IiwidCI6ImVhYjdiZThmLTQ5ZDQtNDg5NC04ZmQ0LWM5ZjE0YzM2ZmY5NCJ9'),
      pt: { title: 'Análise de Vendas', problem: 'As vendas estão batendo a meta, e quem está puxando o resultado?', solution: 'Faturamento, margem e volume comparados à meta e ao ano anterior, com ranking de produtos e vendedores. Uma árvore de decomposição abre o resultado por fornecedor, vendedor e grupo de produto.', tags: ['Metas', 'Ano a ano', 'Árvore de decomposição'] },
      en: { title: 'Sales Analysis', problem: 'Are sales hitting the target, and who is driving the result?', solution: 'Revenue, margin and volume compared with targets and the previous year, with product and salesperson rankings. A decomposition tree breaks the result down by supplier, salesperson and product group.', tags: ['Targets', 'Year over year', 'Decomposition tree'] }
    },
    {
      image: 'projetos/pipeline-voos.jpg',
      kind: 'ENGENHARIA DE DADOS',
      kindEn: 'DATA ENGINEERING',
      repository: true,
      link: 'https://github.com/Alexsander-Ornelas/pipeline-voos-pyspark',
      pt: { title: 'Pipeline de Voos em PySpark', problem: 'Quais companhias e horários concentram os atrasos nos aeroportos de Nova York?', solution: 'Pipeline em camadas bronze, prata e ouro com 336 mil voos reais, quarentena de linhas inválidas, modelo estrela e reprocessamento por mês. Os testes rodam a cada envio de código.', tags: ['PySpark', 'Modelo estrela', 'Testes de qualidade'] },
      en: { title: 'Flight Pipeline in PySpark', problem: 'Which airlines and times of day concentrate delays at New York airports?', solution: 'A bronze, silver and gold pipeline with 336 thousand real flights, quarantine for invalid rows, a star schema and monthly reprocessing. Tests run on every code push.', tags: ['PySpark', 'Star schema', 'Quality tests'] }
    },
    {
      image: 'projetos/sqlserver-dba.jpg',
      kind: 'BANCO DE DADOS',
      kindEn: 'DATABASE',
      repository: true,
      link: 'https://github.com/Alexsander-Ornelas/sqlserver-dba-loja',
      pt: { title: 'Administração de SQL Server', problem: 'Como deixar consultas lentas rápidas e recuperar o banco após um erro?', solution: 'Banco fictício de uma loja com 500 mil pedidos: procedures, permissões, três casos de tuning medidos antes e depois, e restauração até o instante anterior a um DELETE sem WHERE.', tags: ['T-SQL', 'Tuning', 'Backup e restore'] },
      en: { title: 'SQL Server Administration', problem: 'How do you speed up slow queries and recover a database after a mistake?', solution: 'A fictional store database with 500 thousand orders: procedures, permissions, three tuning cases measured before and after, and a restore to the moment before a DELETE without WHERE.', tags: ['T-SQL', 'Tuning', 'Backup and restore'] }
    },
    {
      image: 'projetos/financeiro.jpg',
      link: report('eyJrIjoiMTFhYzk2MTItNDEwZi00ZWNlLWJjNDgtMzI0YzJiMjRhYjBiIiwidCI6ImVhYjdiZThmLTQ5ZDQtNDg5NC04ZmQ0LWM5ZjE0YzM2ZmY5NCJ9'),
      pt: { title: 'Análise Financeira', problem: 'Em que meses a empresa lucrou, e o que pesou no resultado?', solution: 'Receita, custos, despesas e lucro mês a mês, com custos fixos e variáveis, maiores clientes e lucro em cascata. Um texto automático resume o período selecionado.', tags: ['DRE mensal', 'Cascata', 'Narrativa automática'] },
      en: { title: 'Financial Analysis', problem: 'Which months were profitable, and what weighed on the result?', solution: 'Monthly revenue, costs, expenses and profit, with fixed and variable costs, top clients and a profit waterfall. An automatic text summarizes the selected period.', tags: ['Monthly P&L', 'Waterfall', 'Smart narrative'] }
    },
    {
      image: 'projetos/rh.jpg',
      link: report('eyJrIjoiMmQzYzgxMzgtNTFlZC00YTI5LWE2NzUtMTA2OTZiYTY4NzAxIiwidCI6ImVhYjdiZThmLTQ5ZDQtNDg5NC04ZmQ0LWM5ZjE0YzM2ZmY5NCJ9'),
      pt: { title: 'KPIs de Recursos Humanos', problem: 'Como evoluem o quadro, a rotatividade e as ausências?', solution: 'Headcount, turnover, massa salarial e contratações contra demissões ao longo dos anos. Uma segunda página acompanha absenteísmo e horas extras por perfil.', tags: ['Turnover', 'Headcount', 'Absenteísmo'] },
      en: { title: 'Human Resources KPIs', problem: 'How are headcount, turnover and absences evolving?', solution: 'Headcount, turnover, payroll, and hires versus terminations over the years. A second page tracks absenteeism and overtime by profile.', tags: ['Turnover', 'Headcount', 'Absenteeism'] }
    },
    {
      image: 'projetos/fluxo-de-caixa.jpg',
      link: report('eyJrIjoiNDc4Nzc5NTUtMWJlZS00Y2VhLWIxYTMtZmI4OWQxZGQ4NGVkIiwidCI6ImVhYjdiZThmLTQ5ZDQtNDg5NC04ZmQ0LWM5ZjE0YzM2ZmY5NCJ9'),
      pt: { title: 'Fluxo de Caixa com Simulador Financeiro', problem: 'O que acontece com o lucro se preço, volume ou custo mudarem?', solution: 'Receita, custos, margem e lucro por mês, somados a um simulador What-if: ao mover quantidade, preço, custo e despesas, o painel recalcula o resultado.', tags: ['What-if', 'Cenários', 'Margem'] },
      en: { title: 'Cash Flow with Financial Simulator', problem: 'What happens to profit if price, volume or cost changes?', solution: 'Monthly revenue, costs, margin and profit, plus a What-if simulator: adjusting quantity, price, cost and expenses recalculates the result.', tags: ['What-if', 'Scenarios', 'Margin'] }
    },
    {
      image: 'projetos/comercial.jpg',
      link: report('eyJrIjoiYjQyYjU3Y2MtMzE5Ni00MThjLWJkNDEtYzMxNThiNTZhZWE4IiwidCI6ImVhYjdiZThmLTQ5ZDQtNDg5NC04ZmQ0LWM5ZjE0YzM2ZmY5NCJ9'),
      pt: { title: 'Setor Comercial', problem: 'Quais marcas e regiões concentram as vendas?', solution: 'Total vendido, lucro, margem, notas emitidas e cobertura de clientes, com mapa por país, comparação entre marcas e filtros por ano e mês.', tags: ['Mapa', 'Margem', 'Marcas'] },
      en: { title: 'Commercial Sector', problem: 'Which brands and regions concentrate sales?', solution: 'Total sales, profit, margin, invoices issued and client coverage, with a country map, brand comparison and filters by year and month.', tags: ['Map', 'Margin', 'Brands'] }
    },
    {
      image: 'projetos/suporte-ti.jpg',
      link: report('eyJrIjoiOWNkMDllMjEtZTFjNS00MTU3LTk5MTAtMTJmNzcyMThlYTllIiwidCI6ImVhYjdiZThmLTQ5ZDQtNDg5NC04ZmQ0LWM5ZjE0YzM2ZmY5NCJ9'),
      pt: { title: 'Atendimento de Suporte de TI', problem: 'Onde os chamados se acumulam, e o SLA está sendo cumprido?', solution: 'Chamados abertos, fechados e pendentes por mês e por motivo, comparados ao ano anterior. Uma página de SLA separa os atendidos dos que passaram do prazo.', tags: ['SLA', 'Chamados', 'Ano a ano'] },
      en: { title: 'IT Support Service', problem: 'Where do tickets pile up, and is the SLA being met?', solution: 'Opened, closed and pending tickets by month and reason, compared with the previous year. An SLA page separates tickets met from those past the deadline.', tags: ['SLA', 'Tickets', 'Year over year'] }
    },
    {
      image: 'projetos/roupas.jpg',
      link: report('eyJrIjoiMDVjY2VmMTItMmU2Ny00MmQ1LTg4MzUtN2I2ZWE4MDk1N2VhIiwidCI6ImVhYjdiZThmLTQ5ZDQtNDg5NC04ZmQ0LWM5ZjE0YzM2ZmY5NCJ9'),
      pt: { title: 'Empresa de Roupas', problem: 'No ritmo atual, o mês vai fechar dentro da meta?', solution: 'Realizado contra meta por mês, produto, gerente e vendedor. A página de forecast projeta o fechamento do mês e mostra a distância até a meta.', tags: ['Forecast', 'Metas', 'Equipe'] },
      en: { title: 'Clothing Company', problem: 'At the current pace, will the month close on target?', solution: 'Actual versus target by month, product, manager and salesperson. The forecast page projects the month-end result and shows the gap to the target.', tags: ['Forecast', 'Targets', 'Team'] }
    }
  ];

  const grid = document.querySelector('.portfolio-grid');
  const render = () => {
    const language = document.documentElement.lang === 'en' ? 'en' : 'pt';
    const label = labels[language];
    grid.innerHTML = projects.map((project, index) => {
      const text = project[language];
      const kind = (language === 'en' ? project.kindEn : project.kind) || 'POWER BI';
      const action = project.repository ? label.code : label.open;
      return `<article class="case">
        <a class="case-image" href="${project.link}" target="_blank" rel="noreferrer" tabindex="-1" aria-hidden="true"><img src="${project.image}" alt="" width="782" height="440" loading="lazy"></a>
        <div class="case-body">
          <small>${String(index + 1).padStart(2, '0')} · ${kind}</small>
          <h3>${text.title}</h3>
          <p class="case-question"><b>${label.problem}</b>${text.problem}</p>
          <p><b>${label.solution}</b>${text.solution}</p>
          <div class="case-tags">${text.tags.map((tag) => `<span>${tag}</span>`).join('')}</div>
          <a class="case-link" href="${project.link}" target="_blank" rel="noreferrer" aria-label="${action}: ${text.title}">${action} ↗</a>
        </div>
      </article>`;
    }).join('');
  };
  render();
  new MutationObserver(render).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
})();
