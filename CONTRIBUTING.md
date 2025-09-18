# Contribuindo para o Hub Financeiro 🤝

Obrigado pelo seu interesse em contribuir com o Hub Financeiro! Este guia te ajudará a começar.

## 📋 Pré-requisitos

- Node.js 18 ou superior
- npm ou yarn
- Git
- Conhecimento básico de React e TypeScript

## 🚀 Configuração do Ambiente

1. **Fork** o repositório
2. **Clone** seu fork:
   ```bash
   git clone https://github.com/seu-usuario/hub-financeiro.git
   cd hub-financeiro
   ```

3. **Instale** as dependências:
   ```bash
   npm install
   ```

4. **Execute** o projeto em desenvolvimento:
   ```bash
   npm run dev
   ```

## 🔧 Estrutura do Projeto

```
src/
├── App.tsx                 # Componente principal com roteamento
├── main.tsx               # Ponto de entrada da aplicação
├── components/            # Componentes reutilizáveis
│   ├── ui/               # Componentes shadcn/ui
│   └── figma/            # Componentes específicos do Figma
└── styles/
    └── globals.css       # Estilos globais e animações
```

## 📝 Como Contribuir

### 🐛 Reportando Bugs

1. Verifique se o bug já não foi reportado nas [Issues](https://github.com/seu-usuario/hub-financeiro/issues)
2. Crie uma nova issue com:
   - Descrição clara do problema
   - Passos para reproduzir
   - Comportamento esperado vs atual
   - Screenshots se aplicável
   - Informações do ambiente (browser, OS)

### ✨ Sugerindo Melhorias

1. Abra uma issue com o template de feature request
2. Descreva claramente:
   - O problema que a feature resolve
   - A solução proposta
   - Alternativas consideradas
   - Mockups ou exemplos se possível

### 🔄 Enviando Pull Requests

1. **Crie uma branch** para sua feature:
   ```bash
   git checkout -b feature/nome-da-feature
   ```

2. **Faça suas alterações** seguindo os padrões:
   - Use TypeScript
   - Mantenha consistência com o código existente
   - Adicione comentários quando necessário
   - Teste suas alterações

3. **Commit** suas mudanças:
   ```bash
   git commit -m "feat: adiciona nova calculadora de aposentadoria"
   ```

4. **Push** para sua branch:
   ```bash
   git push origin feature/nome-da-feature
   ```

5. **Abra um Pull Request** com:
   - Título claro e descritivo
   - Descrição detalhada das mudanças
   - Screenshots se aplicável
   - Link para issues relacionadas

## 🎨 Padrões de Código

### Componentes
- Use componentes funcionais com hooks
- Mantenha componentes pequenos e focados
- Use TypeScript para tipagem
- Props devem ser tipadas com interfaces

### Estilização
- Use TailwindCSS para estilização
- Mantenha consistência com o design system
- Prefira classes utilitárias
- Use CSS customizado apenas quando necessário

### Nomenclatura
- **Componentes**: PascalCase (`CalculadoraRendaFixa`)
- **Funções**: camelCase (`calcularRendimento`)
- **Arquivos**: kebab-case (`calculadora-renda-fixa.tsx`)
- **CSS Classes**: lowercase com hífen (`bg-gradient-primary`)

## 🧪 Testes

- Execute os lints antes de commitar:
  ```bash
  npm run lint
  ```

- Teste a aplicação em diferentes resoluções
- Verifique se as animações funcionam corretamente
- Teste em diferentes navegadores

## 🚀 Tipos de Contribuição

Aceitamos contribuições em:

### 🔧 Ferramentas Financeiras
- Novos simuladores e calculadoras
- Melhorias em funcionalidades existentes
- Validações e cálculos mais precisos

### 🎨 Interface e UX
- Melhorias no design
- Responsividade
- Acessibilidade
- Animações e transições

### 📊 Dados e APIs
- Integração com APIs reais
- Dados mais precisos
- Cache e performance

### 📚 Educacional
- Novas perguntas para o quiz
- Conteúdo educativo
- Tooltips e ajudas

### 🐛 Correções
- Bugs de cálculo
- Problemas de interface
- Erros de tipagem

## 📋 Checklist do Pull Request

- [ ] O código segue os padrões do projeto
- [ ] Não há erros de lint
- [ ] A funcionalidade foi testada
- [ ] Screenshots foram adicionados (se aplicável)
- [ ] A documentação foi atualizada (se necessário)
- [ ] O commit segue o padrão conventional commits

## 🏷️ Conventional Commits

Use o padrão conventional commits:

- `feat:` - Nova funcionalidade
- `fix:` - Correção de bug
- `docs:` - Mudanças na documentação
- `style:` - Mudanças de formatação
- `refactor:` - Refatoração de código
- `test:` - Adição de testes
- `chore:` - Tarefas de manutenção

## 🎯 Roadmap de Contribuições

### Prioridade Alta
- [ ] Integração com APIs reais (BACEN, B3)
- [ ] Cálculos mais precisos nos simuladores
- [ ] Testes automatizados

### Prioridade Média  
- [ ] Sistema de autenticação
- [ ] Salvamento de simulações
- [ ] Exportação de relatórios PDF

### Prioridade Baixa
- [ ] Modo escuro
- [ ] Múltiplos idiomas
- [ ] PWA (Progressive Web App)

## 🆘 Precisa de Ajuda?

- Abra uma [Discussion](https://github.com/seu-usuario/hub-financeiro/discussions)
- Consulte a [documentação](README.md)
- Entre em contato através das issues

## 📜 Código de Conduta

- Seja respeitoso e inclusivo
- Critique ideias, não pessoas
- Aceite feedback construtivo
- Foque na melhoria do projeto

---

Obrigado por contribuir! 🚀