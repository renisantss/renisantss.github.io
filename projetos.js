// =========================================================================
// PAINEL DE CONTROLE DO PORTFÓLIO
// Edite apenas este arquivo para adicionar, esconder ou alterar projetos!
// =========================================================================

const MEUS_PROJETOS = [
  {
    visivel: true,
    titulo: "Catálogo Web & BI Comercial",
    badge: "Em Produção · Extensão",
    categorias: ["bi", "python"],
    imagem: "img/catalogo.jpg",
    placeholder: "",
    descricao:
      "Sistema web em produção (Streamlit + Supabase) integrado a painel Power BI com estudo estatístico de 44 atendimentos, revelando queda de 77,5% no tempo médio de atendimento e R$ 8,93 mil faturados.",
    tecnologias: ["Power BI", "Python", "Streamlit", "Supabase"],
    links: [
      { texto: "Acessar Aplicação ↗", url: "https://catalogo-isabelle.streamlit.app", principal: true },
      { texto: "Repositório ↗", url: "https://github.com/renisantss/Trabalho-extens-o", principal: false }
    ]
  },
  {
    visivel: true,
    titulo: "Dashboard Performance Financeira",
    badge: "Business Intelligence",
    categorias: ["bi"],
    imagem: "img/financeiro.jpg",
    placeholder: "",
    descricao:
      "Painel executivo estruturado em modelagem Star Schema com medidas DAX temporais, análise de desvio orçamentário (-7,72%), ranking por responsável e faturamento por setor (R$ 49,51 Mi).",
    tecnologias: ["Power BI", "DAX", "Star Schema", "Figma"],
    links: [
      { texto: "Ver no GitHub ↗", url: "https://github.com/renisantss", principal: true }
    ]
  },
  {
    visivel: true,
    titulo: "Dashboard Gestão de Pessoas (RH)",
    badge: "People Analytics",
    categorias: ["bi"],
    imagem: "img/rh.jpg",
    placeholder: "",
    descricao:
      "Painel de indicadores de Recursos Humanos com árvore hierárquica interativa, tooltip customizado de horas extras por cargo, análise de desempenho e monitoramento de 234 contratações.",
    tecnologias: ["Power BI", "DAX", "Power Query", "Excel"],
    links: [
      { texto: "Ver no GitHub ↗", url: "https://github.com/renisantss", principal: true }
    ]
  },
  {
    visivel: true,
    titulo: "Dashboard Corinthians · Brasileirão",
    badge: "Análise Esportiva",
    categorias: ["bi"],
    imagem: "img/corinthians.png",
    placeholder: "",
    descricao:
      "Painel analítico personalizado para acompanhamento de desempenho esportivo, aproveitamento percentual (38,1%), saldo de gols, pontuação acumulada e histórico rodada a rodada.",
    tecnologias: ["Power BI", "Excel", "Data Viz"],
    links: [
      { texto: "Ver no GitHub ↗", url: "https://github.com/renisantss", principal: true }
    ]
  },
  {
    visivel: true,
    titulo: "Sistema de Vendas Desktop",
    badge: "Engenharia de Software",
    categorias: ["python"],
    imagem: "",
    placeholder: "Arquitetura Modular · .exe",
    descricao:
      "Aplicação dividida em camadas (main, validações e utilitários) com registros imutáveis via namedtuple, cache com chaves compostas, persistência JSON, testes automatizados e build .exe.",
    tecnologias: ["Python", "Estruturas de Dados", "JSON", "PyInstaller"],
    links: [
      { texto: "Ver Código ↗", url: "https://github.com/renisantss", principal: true }
    ]
  },
  {
    visivel: true,
    titulo: "Mapa de Métricas Integrado",
    badge: "Analytics & Algoritmos",
    categorias: ["bi", "python"],
    imagem: "",
    placeholder: "Séries Temporais · Matplotlib",
    descricao:
      "Protótipo analítico para processamento temporal de indicadores, persistência híbrida (CSV/JSON), análise de complexidade assintótica (Big O) e visualizações estatísticas.",
    tecnologias: ["Python", "Matplotlib", "CSV / JSON", "Big O"],
    links: [
      { texto: "Ver Código ↗", url: "https://github.com/renisantss", principal: true }
    ]
  }
];