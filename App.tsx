import { useState } from 'react';
import { Calculator, PieChart, TrendingUp, Receipt, GitCompare, Brain, DollarSign } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

type Page = 'home' | 'renda-fixa' | 'alocacao' | 'indicadores' | 'impostos' | 'fundos' | 'quiz' | 'emprestimos';

interface ButtonData {
  id: Page;
  title: string;
  description: string;
  icon: React.ReactNode;
}

const buttons: ButtonData[] = [
  {
    id: 'renda-fixa',
    title: 'Simulador de Renda Fixa',
    description: 'Calcula rendimento líquido de CDB, LCI/LCA, Tesouro Selic/IPCA. Considera IOF regressivo, IR regressivo e inflação. Útil: mostra conhecimento prático de produtos abordados na CPA-20.',
    icon: <Calculator className="w-6 h-6" />
  },
  {
    id: 'alocacao',
    title: 'Calculadora de Alocação de Ativos',
    description: 'Usuário responde a um questionário (idade, horizonte, tolerância a risco). Retorna uma sugestão de carteira (Conservador, Moderado, Agressivo). Pode incluir gráficos de pizza com % sugerida em Renda Fixa, Ações, Fundos.',
    icon: <PieChart className="w-6 h-6" />
  },
  {
    id: 'indicadores',
    title: 'Dashboard de Indicadores Econômicos',
    description: 'Exibe Selic, CDI, IPCA, Ibovespa e dólar em tempo real (via API do BACEN/B3). Gráficos interativos com histórico dos últimos meses. Ótimo para mostrar consumo de APIs e visualização de dados.',
    icon: <TrendingUp className="w-6 h-6" />
  },
  {
    id: 'impostos',
    title: 'Calculadora de Imposto sobre Investimentos',
    description: 'Para ações: calcula IR sobre day trade, swing trade e compensação de prejuízos. Para renda fixa: simula imposto regressivo. Exporta relatório em PDF/CSV.',
    icon: <Receipt className="w-6 h-6" />
  },
  {
    id: 'fundos',
    title: 'Comparador de Fundos e ETFs',
    description: 'Usuário pesquisa por fundos/ETFs (dados básicos: taxa de administração, benchmark, retorno histórico). Exibe ranking simples e comparações gráficas. Mostra domínio sobre produtos mais complexos (relevante na CPA-20).',
    icon: <GitCompare className="w-6 h-6" />
  },
  {
    id: 'quiz',
    title: 'Quiz de Educação Financeira (CPA-20 Gamificado)',
    description: 'Mini-jogo estilo perguntas e respostas. Aborda temas: Risco x Retorno, Compliance, Produtos de Investimento. Gera pontuação e ranking de usuários (gamificação).',
    icon: <Brain className="w-6 h-6" />
  },
  {
    id: 'emprestimos',
    title: 'Simulador de Empréstimos e Financiamentos',
    description: 'Calcula parcelas, juros e custos totais de empréstimos pessoais, financiamentos imobiliários e veiculares. Compara diferentes condições de crédito e simula cenários para tomada de decisão.',
    icon: <DollarSign className="w-6 h-6" />
  }
];

function HomePage() {
  const [hoveredButton, setHoveredButton] = useState<Page | null>(null);
  const [currentPage, setCurrentPage] = useState<Page>('home');

  const navigateToPage = (page: Page) => {
    setCurrentPage(page);
  };

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Background gradiente verde esmeralda animado */}
      <div 
        className="absolute inset-0 w-full h-full"
        style={{
          background: `
            radial-gradient(circle at 50% 50%, 
              #00674F 0%, 
              rgb(0, 103, 79) 25%, 
              rgb(0, 85, 65) 50%, 
              rgb(75, 85, 99) 75%, 
              rgb(55, 65, 81) 100%
            )
          `,
          animation: 'pulseGradient 4s ease-in-out infinite'
        }}
      />
      <style jsx>{`
        @keyframes pulseGradient {
          0%, 100% {
            background: radial-gradient(circle at 50% 50%, 
              #00674F 0%, 
              rgb(0, 103, 79) 25%, 
              rgb(0, 85, 65) 50%, 
              rgb(75, 85, 99) 75%, 
              rgb(55, 65, 81) 100%
            );
            transform: scale(1);
          }
          50% {
            background: radial-gradient(circle at 50% 50%, 
              #008660 0%, 
              rgb(0, 120, 90) 25%, 
              rgb(0, 100, 75) 50%, 
              rgb(75, 85, 99) 75%, 
              rgb(55, 65, 81) 100%
            );
            transform: scale(1.02);
          }
        }
      `}</style>
      
      {/* Overlay para suavizar */}
      <div className="absolute inset-0 bg-black/20" />
      
      {/* Conteúdo */}
      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen p-8">
        <div className="w-full max-w-3xl text-center">
          <h1 className="text-4xl text-white mb-12">
            Hub Financeiro
          </h1>
          
          <div className="space-y-4">
            {buttons.map((button) => (
              <div key={button.id} className="w-full">
                <div 
                  className="bg-white/90 backdrop-blur-sm rounded-lg shadow-lg border border-white/20 overflow-hidden transition-all duration-300 hover:bg-white/95"
                  onMouseEnter={() => setHoveredButton(button.id)}
                  onMouseLeave={() => setHoveredButton(null)}
                >
                  <button
                    onClick={() => navigateToPage(button.id)}
                    className="flex items-center justify-center gap-3 w-full p-4 hover:bg-gray-50/50 transition-colors"
                  >
                    <div className="text-emerald-600">
                      {button.icon}
                    </div>
                    <span className="text-gray-800">{button.title}</span>
                  </button>
                  
                  <AnimatePresence>
                    {hoveredButton === button.id && (
                      <motion.div
                        initial={{ 
                          height: 0,
                          opacity: 0
                        }}
                        animate={{ 
                          height: "auto",
                          opacity: 1
                        }}
                        exit={{ 
                          height: 0,
                          opacity: 0
                        }}
                        transition={{ 
                          duration: 0.25,
                          ease: "easeInOut"
                        }}
                        className="overflow-hidden border-t border-gray-200/50"
                      >
                        <motion.div
                          initial={{ y: -10 }}
                          animate={{ y: 0 }}
                          exit={{ y: -10 }}
                          transition={{ 
                            duration: 0.2,
                            delay: 0.05
                          }}
                          className="px-4 pb-4"
                        >
                          <p className="text-gray-600 text-sm mt-3">
                            {button.description}
                          </p>
                        </motion.div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function PageContent({ page }: { page: Page }) {
  const buttonData = buttons.find(b => b.id === page);
  
  const goHome = () => {
    window.location.reload();
  };

  const renderPageContent = () => {
    switch (page) {
      case 'renda-fixa':
        return (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-gray-50 p-4 rounded-lg">
                <h3 className="mb-2 text-gray-800">Valor do Investimento</h3>
                <input type="number" placeholder="R$ 10.000" className="w-full p-2 border rounded" />
              </div>
              <div className="bg-gray-50 p-4 rounded-lg">
                <h3 className="mb-2 text-gray-800">Prazo (meses)</h3>
                <input type="number" placeholder="12" className="w-full p-2 border rounded" />
              </div>
              <div className="bg-gray-50 p-4 rounded-lg">
                <h3 className="mb-2 text-gray-800">Taxa (% a.a.)</h3>
                <input type="number" placeholder="12.5" className="w-full p-2 border rounded" />
              </div>
              <div className="bg-gray-50 p-4 rounded-lg">
                <h3 className="mb-2 text-gray-800">Tipo de Produto</h3>
                <select className="w-full p-2 border rounded">
                  <option>CDB</option>
                  <option>LCI/LCA</option>
                  <option>Tesouro Selic</option>
                  <option>Tesouro IPCA</option>
                </select>
              </div>
            </div>
            <button className="w-full bg-blue-600 text-white p-3 rounded-lg hover:bg-blue-700 transition-colors">
              Calcular Rendimento
            </button>
            <div className="bg-green-50 p-4 rounded-lg">
              <h3 className="text-green-800 mb-2">Resultado da Simulação</h3>
              <p className="text-green-700">Valor Bruto: R$ 11.250,00</p>
              <p className="text-green-700">IR: R$ 187,50</p>
              <p className="text-green-700">Valor Líquido: R$ 11.062,50</p>
            </div>
          </div>
        );
      
      case 'alocacao':
        return (
          <div className="space-y-6">
            <div className="bg-gray-50 p-4 rounded-lg">
              <h3 className="mb-4 text-gray-800">Questionário de Perfil de Investidor</h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-gray-700 mb-2">Qual sua idade?</label>
                  <select className="w-full p-2 border rounded">
                    <option>18-30 anos</option>
                    <option>31-45 anos</option>
                    <option>46-60 anos</option>
                    <option>Acima de 60 anos</option>
                  </select>
                </div>
                <div>
                  <label className="block text-gray-700 mb-2">Qual seu horizonte de investimento?</label>
                  <select className="w-full p-2 border rounded">
                    <option>Curto prazo (até 1 ano)</option>
                    <option>Médio prazo (1-5 anos)</option>
                    <option>Longo prazo (acima de 5 anos)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-gray-700 mb-2">Qual sua tolerância a risco?</label>
                  <select className="w-full p-2 border rounded">
                    <option>Baixa - Prefiro segurança</option>
                    <option>Média - Aceito algum risco</option>
                    <option>Alta - Busco maiores retornos</option>
                  </select>
                </div>
              </div>
            </div>
            <button className="w-full bg-blue-600 text-white p-3 rounded-lg hover:bg-blue-700 transition-colors">
              Calcular Perfil e Alocação
            </button>
            <div className="bg-blue-50 p-4 rounded-lg">
              <h3 className="text-blue-800 mb-2">Perfil: Moderado</h3>
              <div className="space-y-2">
                <p className="text-blue-700">Renda Fixa: 60%</p>
                <p className="text-blue-700">Ações: 30%</p>
                <p className="text-blue-700">Fundos: 10%</p>
              </div>
            </div>
          </div>
        );
        
      case 'indicadores':
        return (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              <div className="bg-gray-50 p-4 rounded-lg text-center">
                <h3 className="text-gray-800 mb-2">Taxa Selic</h3>
                <p className="text-2xl text-blue-600">10.75%</p>
                <p className="text-sm text-gray-600">a.a.</p>
              </div>
              <div className="bg-gray-50 p-4 rounded-lg text-center">
                <h3 className="text-gray-800 mb-2">CDI</h3>
                <p className="text-2xl text-green-600">10.65%</p>
                <p className="text-sm text-gray-600">a.a.</p>
              </div>
              <div className="bg-gray-50 p-4 rounded-lg text-center">
                <h3 className="text-gray-800 mb-2">IPCA</h3>
                <p className="text-2xl text-orange-600">4.23%</p>
                <p className="text-sm text-gray-600">a.a.</p>
              </div>
              <div className="bg-gray-50 p-4 rounded-lg text-center">
                <h3 className="text-gray-800 mb-2">Ibovespa</h3>
                <p className="text-2xl text-purple-600">124.856</p>
                <p className="text-sm text-green-600">+1.2%</p>
              </div>
              <div className="bg-gray-50 p-4 rounded-lg text-center">
                <h3 className="text-gray-800 mb-2">USD/BRL</h3>
                <p className="text-2xl text-red-600">R$ 5.42</p>
                <p className="text-sm text-red-600">+0.8%</p>
              </div>
            </div>
            <div className="bg-gray-50 p-4 rounded-lg">
              <h3 className="text-gray-800 mb-2">Gráfico de Tendências</h3>
              <div className="h-32 bg-gray-200 rounded flex items-center justify-center">
                <p className="text-gray-600">Gráfico interativo será implementado aqui</p>
              </div>
            </div>
          </div>
        );
        
      case 'impostos':
        return (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-gray-50 p-4 rounded-lg">
                <h3 className="mb-2 text-gray-800">Tipo de Operação</h3>
                <select className="w-full p-2 border rounded">
                  <option>Ações - Swing Trade</option>
                  <option>Ações - Day Trade</option>
                  <option>Renda Fixa</option>
                  <option>Fundos de Investimento</option>
                </select>
              </div>
              <div className="bg-gray-50 p-4 rounded-lg">
                <h3 className="mb-2 text-gray-800">Valor da Operação</h3>
                <input type="number" placeholder="R$ 50.000" className="w-full p-2 border rounded" />
              </div>
              <div className="bg-gray-50 p-4 rounded-lg">
                <h3 className="mb-2 text-gray-800">Lucro/Prejuízo</h3>
                <input type="number" placeholder="R$ 5.000" className="w-full p-2 border rounded" />
              </div>
              <div className="bg-gray-50 p-4 rounded-lg">
                <h3 className="mb-2 text-gray-800">Prazo (para Renda Fixa)</h3>
                <input type="number" placeholder="24 meses" className="w-full p-2 border rounded" />
              </div>
            </div>
            <button className="w-full bg-blue-600 text-white p-3 rounded-lg hover:bg-blue-700 transition-colors">
              Calcular Imposto
            </button>
            <div className="bg-yellow-50 p-4 rounded-lg">
              <h3 className="text-yellow-800 mb-2">Cálculo do IR</h3>
              <p className="text-yellow-700">Base de Cálculo: R$ 5.000,00</p>
              <p className="text-yellow-700">Alíquota: 15%</p>
              <p className="text-yellow-700">Imposto a Pagar: R$ 750,00</p>
            </div>
          </div>
        );
        
      case 'fundos':
        return (
          <div className="space-y-6">
            <div className="bg-gray-50 p-4 rounded-lg">
              <h3 className="mb-2 text-gray-800">Pesquisar Fundos/ETFs</h3>
              <input type="text" placeholder="Digite o nome do fundo..." className="w-full p-2 border rounded" />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-white border rounded-lg p-4">
                <h4 className="text-gray-800 mb-2">HASH11 - Hashdex NASDAQ 100</h4>
                <p className="text-sm text-gray-600">Taxa de Administração: 0.60%</p>
                <p className="text-sm text-gray-600">Benchmark: NASDAQ 100</p>
                <p className="text-sm text-green-600">Retorno 12m: +15.4%</p>
              </div>
              <div className="bg-white border rounded-lg p-4">
                <h4 className="text-gray-800 mb-2">IVVB11 - iShares S&P 500</h4>
                <p className="text-sm text-gray-600">Taxa de Administração: 0.04%</p>
                <p className="text-sm text-gray-600">Benchmark: S&P 500</p>
                <p className="text-sm text-green-600">Retorno 12m: +22.1%</p>
              </div>
              <div className="bg-white border rounded-lg p-4">
                <h4 className="text-gray-800 mb-2">BOVA11 - iShares Ibovespa</h4>
                <p className="text-sm text-gray-600">Taxa de Administração: 0.50%</p>
                <p className="text-sm text-gray-600">Benchmark: Ibovespa</p>
                <p className="text-sm text-red-600">Retorno 12m: -5.2%</p>
              </div>
              <div className="bg-white border rounded-lg p-4">
                <h4 className="text-gray-800 mb-2">SMAL11 - iShares Small Cap</h4>
                <p className="text-sm text-gray-600">Taxa de Administração: 0.55%</p>
                <p className="text-sm text-gray-600">Benchmark: Small Cap</p>
                <p className="text-sm text-green-600">Retorno 12m: +8.7%</p>
              </div>
            </div>
          </div>
        );
        
      case 'quiz':
        return (
          <div className="space-y-6">
            <div className="bg-blue-50 p-4 rounded-lg text-center">
              <h3 className="text-blue-800 mb-2">Quiz CPA-20</h3>
              <p className="text-blue-600">Pergunta 1 de 10</p>
              <div className="w-full bg-blue-200 rounded-full h-2 mt-2">
                <div className="bg-blue-600 h-2 rounded-full" style={{ width: '10%' }}></div>
              </div>
            </div>
            <div className="bg-white border rounded-lg p-6">
              <h4 className="text-gray-800 mb-4">Qual é a principal diferença entre LCI e CDB?</h4>
              <div className="space-y-3">
                <button className="w-full p-3 text-left border rounded hover:bg-gray-50 transition-colors">
                  A) LCI tem isenção de IR, CDB não
                </button>
                <button className="w-full p-3 text-left border rounded hover:bg-gray-50 transition-colors">
                  B) CDB tem isenção de IR, LCI não
                </button>
                <button className="w-full p-3 text-left border rounded hover:bg-gray-50 transition-colors">
                  C) Ambos têm a mesma tributação
                </button>
                <button className="w-full p-3 text-left border rounded hover:bg-gray-50 transition-colors">
                  D) LCI não tem garantia do FGC
                </button>
              </div>
            </div>
            <div className="bg-green-50 p-4 rounded-lg text-center">
              <h3 className="text-green-800 mb-2">Pontuação Atual</h3>
              <p className="text-2xl text-green-600">0 pontos</p>
              <p className="text-green-600">Acertos: 0/0</p>
            </div>
          </div>
        );
        
      case 'emprestimos':
        return (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-gray-50 p-4 rounded-lg">
                <h3 className="mb-2 text-gray-800">Valor do Empréstimo/Financiamento</h3>
                <input type="number" placeholder="R$ 100.000" className="w-full p-2 border rounded" />
              </div>
              <div className="bg-gray-50 p-4 rounded-lg">
                <h3 className="mb-2 text-gray-800">Taxa de Juros (% a.a.)</h3>
                <input type="number" placeholder="10.0" className="w-full p-2 border rounded" />
              </div>
              <div className="bg-gray-50 p-4 rounded-lg">
                <h3 className="mb-2 text-gray-800">Prazo (meses)</h3>
                <input type="number" placeholder="60" className="w-full p-2 border rounded" />
              </div>
              <div className="bg-gray-50 p-4 rounded-lg">
                <h3 className="mb-2 text-gray-800">Tipo de Crédito</h3>
                <select className="w-full p-2 border rounded">
                  <option>Empréstimo Pessoal</option>
                  <option>Financiamento Imobiliário</option>
                  <option>Financiamento Veicular</option>
                  <option>Crediário/CDC</option>
                </select>
              </div>
            </div>
            <button className="w-full bg-blue-600 text-white p-3 rounded-lg hover:bg-blue-700 transition-colors">
              Calcular Simulação
            </button>
            <div className="bg-orange-50 p-4 rounded-lg">
              <h3 className="text-orange-800 mb-2">Resultado da Simulação</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <p className="text-orange-700">Valor Solicitado: R$ 100.000,00</p>
                  <p className="text-orange-700">Taxa de Juros: 10,0% a.a.</p>
                  <p className="text-orange-700">Prazo: 60 meses</p>
                </div>
                <div>
                  <p className="text-orange-700">Parcela Mensal: R$ 2.124,70</p>
                  <p className="text-orange-700">Total de Juros: R$ 27.482,00</p>
                  <p className="text-orange-700">Valor Total: R$ 127.482,00</p>
                </div>
              </div>
            </div>
            <div className="bg-blue-50 p-4 rounded-lg">
              <h3 className="text-blue-800 mb-2">Comparação de Cenários</h3>
              <div className="space-y-2">
                <p className="text-blue-700">Taxa 8%: Parcela R$ 2.027,64 | Total R$ 121.658,40</p>
                <p className="text-blue-700">Taxa 12%: Parcela R$ 2.224,44 | Total R$ 133.466,40</p>
                <p className="text-blue-700">Prazo 48m: Parcela R$ 2.537,02 | Total R$ 121.777,00</p>
              </div>
            </div>
          </div>
        );
        
      default:
        return (
          <div className="text-gray-500">
            <p>Conteúdo da ferramenta {buttonData?.title} será implementado aqui.</p>
          </div>
        );
    }
  };
  
  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Mesmo background gradiente verde esmeralda animado */}
      <div 
        className="absolute inset-0 w-full h-full"
        style={{
          background: `
            radial-gradient(circle at 50% 50%, 
              #00674F 0%, 
              rgb(0, 103, 79) 25%, 
              rgb(0, 85, 65) 50%, 
              rgb(75, 85, 99) 75%, 
              rgb(55, 65, 81) 100%
            )
          `,
          animation: 'pulseGradient 4s ease-in-out infinite'
        }}
      />
      <style jsx>{`
        @keyframes pulseGradient {
          0%, 100% {
            background: radial-gradient(circle at 50% 50%, 
              #00674F 0%, 
              rgb(0, 103, 79) 25%, 
              rgb(0, 85, 65) 50%, 
              rgb(75, 85, 99) 75%, 
              rgb(55, 65, 81) 100%
            );
            transform: scale(1);
          }
          50% {
            background: radial-gradient(circle at 50% 50%, 
              #008660 0%, 
              rgb(0, 120, 90) 25%, 
              rgb(0, 100, 75) 50%, 
              rgb(75, 85, 99) 75%, 
              rgb(55, 65, 81) 100%
            );
            transform: scale(1.02);
          }
        }
      `}</style>
      
      <div className="absolute inset-0 bg-black/20" />
      
      <div className="relative z-10 flex flex-col items-center justify-start min-h-screen p-8">
        <div className="w-full max-w-4xl">
          <div className="bg-white/90 backdrop-blur-sm rounded-lg shadow-lg border border-white/20 p-8">
            <div className="flex items-center justify-center gap-3 mb-6">
              <div className="text-emerald-600">
                {buttonData?.icon}
              </div>
              <h1 className="text-3xl text-gray-800">
                {buttonData?.title}
              </h1>
            </div>
            
            <p className="text-gray-600 mb-8 text-center">
              {buttonData?.description}
            </p>
            
            {renderPageContent()}
            
            <button
              onClick={goHome}
              className="mt-8 w-full bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg transition-colors"
            >
              Voltar ao Hub Financeiro
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  
  if (currentPage === 'home') {
    return <HomePage />;
  }
  
  return <PageContent page={currentPage} />;
}