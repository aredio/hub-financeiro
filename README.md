# Hub Financeiro 🏦

Uma plataforma web completa de educação financeira e preparação para CPA-20, desenvolvida com React, TypeScript e TailwindCSS.

## 🌟 Funcionalidades

O Hub Financeiro oferece **7 ferramentas especializadas**:

### 📊 Ferramentas de Investimento
- **Simulador de Renda Fixa**: Calcula rendimento líquido de CDB, LCI/LCA, Tesouro Selic/IPCA com IOF e IR
- **Calculadora de Alocação de Ativos**: Questionário de perfil do investidor com sugestões de carteira
- **Dashboard de Indicadores Econômicos**: Acompanhamento em tempo real de Selic, CDI, IPCA, Ibovespa e USD/BRL
- **Calculadora de Imposto sobre Investimentos**: Cálculo de IR para ações, renda fixa e fundos
- **Comparador de Fundos e ETFs**: Análise e comparação de fundos com dados de performance

### 💰 Ferramentas de Crédito
- **Simulador de Empréstimos e Financiamentos**: Cálculo de parcelas para empréstimos pessoais, imobiliários e veiculares

### 🎓 Educação Financeira
- **Quiz CPA-20 Gamificado**: Sistema de perguntas e respostas sobre educação financeira

## 🎨 Design

- **Background animado** com gradiente radial verde esmeralda pulsante
- **Interface responsiva** adaptável a desktop e mobile
- **Animações suaves** com Framer Motion
- **Design glassmorphism** com blur e transparências

## 🛠️ Tecnologias

- **React 18** - Framework principal
- **TypeScript** - Tipagem estática
- **TailwindCSS v4** - Estilização
- **Framer Motion** - Animações
- **Lucide React** - Ícones
- **Vite** - Build tool

## 🚀 Como executar

### Pré-requisitos
- Node.js 18+ 
- npm ou yarn

### Instalação

```bash
# Clone o repositório
git clone https://github.com/seu-usuario/hub-financeiro.git

# Entre no diretório
cd hub-financeiro

# Instale as dependências
npm install

# Execute o projeto
npm run dev
```

O projeto estará disponível em `http://localhost:5173`

## 📁 Estrutura do Projeto

```
hub-financeiro/
├── src/
│   ├── App.tsx                 # Componente principal
│   ├── components/             # Componentes reutilizáveis
│   │   ├── ui/                # Componentes shadcn/ui
│   │   └── figma/             # Componentes do Figma
│   └── styles/
│       └── globals.css        # Estilos globais
├── public/                    # Arquivos estáticos
├── README.md                 # Documentação
└── package.json              # Dependências
```

## 🎯 Próximas Funcionalidades

- [ ] Integração com APIs reais (BACEN, B3)
- [ ] Sistema de autenticação de usuários
- [ ] Salvamento de simulações
- [ ] Gráficos interativos com Recharts
- [ ] Exportação de relatórios em PDF
- [ ] Sistema de ranking no quiz
- [ ] Calculadora de aposentadoria
- [ ] Simulador de inflação

## 🤝 Contribuindo

1. Faça um fork do projeto
2. Crie uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

## 📝 Licença

Este projeto está sob a licença MIT. Veja o arquivo [LICENSE](LICENSE) para mais detalhes.

## 👨‍💻 Autor

Desenvolvido com ❤️ para auxiliar na educação financeira e preparação para certificações do mercado financeiro brasileiro.

---

⭐ Se este projeto te ajudou, deixe uma estrela no repositório!