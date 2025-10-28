# Insight+ - Ferramentas de Autoconhecimento

Um aplicativo React moderno para autoconhecimento com 8 ferramentas interativas, incluindo Roda da Vida, Análise de Forças e Fraquezas, e Inteligência Emocional.

## 🚀 Características

- **8 Ferramentas Interativas**: Roda da Vida, Personalidade, Forças/Fraquezas, Inteligência Emocional, Valores, Aprendizagem, Propósito e Gestão de Tempo
- **Relatórios Personalizados**: Gera relatórios completos com análises baseadas nas respostas do usuário
- **Download em PDF**: Baixe seus relatórios em formato PDF
- **Gráficos Interativos**: Visualizações com Chart.js para melhor compreensão dos resultados
- **Painel Admin**: Gerenciamento de leads com exportação CSV
- **Autenticação Local**: Usa localStorage para persistência de dados
- **Design Responsivo**: Interface moderna com Tailwind CSS
- **Componentes React**: Estrutura modular e reutilizável

## 📋 Pré-requisitos

- Node.js 16+ 
- npm ou yarn

## 🛠️ Instalação

1. Clone o repositório:
```bash
git clone <seu-repositorio>
cd insight-plus
```

2. Instale as dependências:
```bash
npm install
```

3. Inicie o servidor de desenvolvimento:
```bash
npm run dev
```

O aplicativo estará disponível em `http://localhost:5173`

## 🔧 Configuração

### Variáveis de Ambiente

Crie um arquivo `.env` baseado em `.env.example`:

```bash
cp .env.example .env
```

### Email do Administrador

Para acessar o painel de admin, faça login com o email:
```
contato@roneranderson.com.br
```

## 📦 Build para Produção

```bash
npm run build
```

Os arquivos otimizados serão gerados na pasta `dist/`.

## 🚀 Deploy no Vercel

### Opção 1: Via CLI do Vercel

```bash
npm install -g vercel
vercel
```

### Opção 2: Via GitHub

1. Faça push do código para um repositório GitHub
2. Acesse [vercel.com](https://vercel.com)
3. Clique em "New Project"
4. Selecione seu repositório
5. O Vercel detectará automaticamente que é um projeto Vite
6. Clique em "Deploy"

### Opção 3: Via Netlify

```bash
npm install -g netlify-cli
netlify deploy --prod --dir=dist
```

## 📁 Estrutura do Projeto

```
insight-plus/
├── src/
│   ├── components/
│   │   ├── LoginScreen.jsx
│   │   ├── Header.jsx
│   │   ├── ToolsGrid.jsx
│   │   ├── AdminPanel.jsx
│   │   └── tools/
│   │       ├── RodaVidaTool.jsx
│   │       ├── ForcasFraquezasTool.jsx
│   │       ├── InteligenciaEmocionalTool.jsx
│   │       └── ComingSoonTool.jsx
│   ├── context/
│   │   └── AuthContext.jsx
│   ├── constants/
│   │   └── tools.js
│   ├── utils/
│   │   └── pdfDownload.js
│   ├── App.jsx
│   ├── main.jsx
│   ├── App.css
│   └── index.css
├── public/
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
└── vercel.json
```

## 🎯 Ferramentas Disponíveis

### 1. Roda da Vida
Avalie o equilíbrio entre 10 áreas diferentes da sua vida (saúde, carreira, relacionamentos, etc.). Gera um gráfico em radar com análise detalhada.

### 2. Análise de Forças e Fraquezas
Identifique suas competências e áreas de melhoria. Crie um plano de ação para transformar fraquezas em oportunidades.

### 3. Inteligência Emocional
Avalie suas habilidades emocionais em 5 categorias: autoconsciência, autocontrole, motivação, empatia e habilidades sociais.

### 4-8. Outras Ferramentas
Personalidade, Valores, Aprendizagem, Propósito e Gestão de Tempo (em desenvolvimento).

## 💾 Armazenamento de Dados

O aplicativo usa `localStorage` para armazenar:
- Dados do usuário logado (`insight-plus-user`)
- Lista de leads/usuários (`insight-plus-leads`)

**Nota**: Os dados são armazenados localmente no navegador. Para uma solução em produção, considere integrar um backend com banco de dados.

## 🔐 Segurança

- Validação de email no lado do cliente
- Consentimento obrigatório para uso de dados
- Email admin hardcoded para acesso ao painel (considere implementar autenticação real em produção)

## 📊 Painel Admin

Acesse com o email `contato@roneranderson.com.br` para:
- Visualizar lista de leads
- Exportar dados em CSV
- Copiar dados para a área de transferência

## 🤝 Contribuindo

1. Faça um fork do projeto
2. Crie uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

## 📝 Licença

Este projeto está sob a licença MIT. Veja o arquivo `LICENSE` para mais detalhes.

## 👨‍💻 Desenvolvido por

Roner Anderson

## 📞 Suporte

Para suporte, entre em contato através do email: contato@roneranderson.com.br

## 🎨 Customização

### Cores
As cores principais estão definidas no Tailwind CSS. Para mudar, edite `tailwind.config.js`.

### Ferramentas
Para adicionar novas ferramentas:
1. Adicione à lista em `src/constants/tools.js`
2. Crie um novo componente em `src/components/tools/`
3. Importe e adicione ao switch em `src/App.jsx`

### Perguntas de Inteligência Emocional
Edite o array `IE_QUESTIONS` em `src/constants/tools.js`.

## 🐛 Troubleshooting

### Erro: "Cannot find module"
```bash
npm install
```

### Erro: "Port 5173 already in use"
```bash
npm run dev -- --port 3000
```

### Build falha
```bash
rm -rf node_modules package-lock.json
npm install
npm run build
```

---

**Versão**: 1.0.0  
**Última atualização**: Outubro 2025
