export const TOOLS = [
  { 
    id: 'roda-vida', 
    name: 'Roda da Vida', 
    description: 'Avalie o equilíbrio entre diferentes áreas da sua vida', 
    icon: '⭕', 
    color: 'from-purple-500 to-blue-500' 
  },
  { 
    id: 'personalidade', 
    name: 'Análise de Personalidade', 
    description: 'Descubra seu perfil comportamental DISC', 
    icon: '🧠', 
    color: 'from-blue-500 to-cyan-500' 
  },
  { 
    id: 'forcas-fraquezas', 
    name: 'Forças e Fraquezas', 
    description: 'Identifique suas competências', 
    icon: '🎯', 
    color: 'from-indigo-500 to-purple-500' 
  },
  { 
    id: 'inteligencia-emocional', 
    name: 'Inteligência Emocional', 
    description: 'Avalie suas habilidades emocionais', 
    icon: '❤️', 
    color: 'from-purple-500 to-pink-500' 
  },
  { 
    id: 'valores', 
    name: 'Valores Pessoais', 
    description: 'Identifique seus valores fundamentais', 
    icon: '⭐', 
    color: 'from-blue-500 to-indigo-500' 
  },
  { 
    id: 'aprendizagem', 
    name: 'Estilo de Aprendizagem', 
    description: 'Descubra como você aprende melhor', 
    icon: '📚', 
    color: 'from-indigo-500 to-blue-500' 
  },
  { 
    id: 'proposito', 
    name: 'Propósito de Vida', 
    description: 'Reflexões sobre seu propósito', 
    icon: '🧭', 
    color: 'from-purple-600 to-blue-600' 
  },
  { 
    id: 'gestao-tempo', 
    name: 'Gestão de Tempo', 
    description: 'Analise suas prioridades', 
    icon: '⚡', 
    color: 'from-blue-600 to-purple-600' 
  }
];

export const RODA_VIDA_AREAS = [
  { id: 'saude', name: 'Saúde e Bem-estar', question: 'Como está sua saúde física e mental?' },
  { id: 'carreira', name: 'Carreira e Profissão', question: 'Quão satisfeito você está com sua carreira?' },
  { id: 'financas', name: 'Finanças', question: 'Como está sua situação financeira?' },
  { id: 'relacionamentos', name: 'Relacionamentos', question: 'Como estão seus relacionamentos pessoais?' },
  { id: 'familia', name: 'Família', question: 'Como está sua vida familiar?' },
  { id: 'desenvolvimento', name: 'Desenvolvimento Pessoal', question: 'Como está seu crescimento pessoal?' },
  { id: 'lazer', name: 'Lazer e Diversão', question: 'Você se diverte o suficiente?' },
  { id: 'espiritualidade', name: 'Espiritualidade', question: 'Como está sua conexão espiritual?' }
];

export const DISC_QUESTIONS = [
  { text: 'Eu prefiro resultados rápidos a processos longos', type: 'D' },
  { text: 'Eu gosto de trabalhar com pessoas e sou sociável', type: 'I' },
  { text: 'Eu valorizo estabilidade e consistência', type: 'S' },
  { text: 'Eu presto atenção aos detalhes e sigo regras', type: 'C' },
  { text: 'Eu assumo riscos e enfrento desafios diretamente', type: 'D' },
  { text: 'Eu sou otimista e gosto de motivar outros', type: 'I' },
  { text: 'Eu sou paciente e gosto de ajudar os outros', type: 'S' },
  { text: 'Eu analiso situações cuidadosamente antes de agir', type: 'C' },
  { text: 'Eu gosto de estar no controle das situações', type: 'D' },
  { text: 'Eu me expresso facilmente e sou expressivo', type: 'I' },
  { text: 'Eu evito conflitos e busco harmonia', type: 'S' },
  { text: 'Eu valorizo qualidade e precisão', type: 'C' }
];

export const IE_QUESTIONS = [
  { text: 'Reconheço minhas emoções facilmente', category: 'autoconsciencia' },
  { text: 'Consigo controlar meus impulsos', category: 'autocontrole' },
  { text: 'Mantenho-me motivado mesmo diante de obstáculos', category: 'motivacao' },
  { text: 'Percebo as emoções dos outros facilmente', category: 'empatia' },
  { text: 'Construo relacionamentos saudáveis', category: 'habilidades' },
  { text: 'Entendo o que me deixa feliz ou triste', category: 'autoconsciencia' },
  { text: 'Gerencio bem o estresse', category: 'autocontrole' },
  { text: 'Persisto nos meus objetivos', category: 'motivacao' },
  { text: 'Compreendo os sentimentos alheios', category: 'empatia' },
  { text: 'Resolvo conflitos de forma construtiva', category: 'habilidades' }
];

export const VALORES_LIST = [
  'Honestidade', 'Família', 'Liberdade', 'Sucesso', 'Saúde',
  'Conhecimento', 'Amor', 'Respeito', 'Criatividade', 'Justiça',
  'Segurança', 'Aventura', 'Paz', 'Alegria', 'Generosidade',
  'Disciplina', 'Inovação', 'Tradição', 'Independência', 'Harmonia'
];

export const APRENDIZAGEM_QUESTIONS = [
  { text: 'Aprendo melhor quando vejo imagens e gráficos', type: 'visual' },
  { text: 'Prefiro ouvir explicações em áudio', type: 'auditivo' },
  { text: 'Aprendo fazendo e praticando', type: 'cinestesico' },
  { text: 'Gosto de ler textos e fazer anotações', type: 'leitura' },
  { text: 'Uso diagramas e mapas mentais', type: 'visual' },
  { text: 'Participo de discussões e debates', type: 'auditivo' },
  { text: 'Preciso mexer com as mãos para entender', type: 'cinestesico' },
  { text: 'Faço resumos escritos', type: 'leitura' }
];

export const ADMIN_EMAIL = 'contato@roneranderson.com.br';
