// ============================================
// GLOSSÁRIO DO TRADER - NEXUS TRADER
// ============================================

function setupGlossary() {
    console.log('📖 Inicializando Glossário do Trader...');
    
    const container = document.getElementById('glossarySection');
    if (!container) {
        console.error('❌ Container glossarySection não encontrado');
        return;
    }
    
    container.innerHTML = '';

    // Dados do glossário
    const glossaryData = [
        // Termos Básicos
        {
            category: '📊 Termos Básicos',
            terms: [
                { term: 'Day Trade', definition: 'Compra e venda de ativos no mesmo dia, com todas as posições zeradas antes do fechamento do mercado.' },
                { term: 'Swing Trade', definition: 'Operações que duram de alguns dias a semanas, buscando capturar movimentos de médio prazo.' },
                { term: 'Scalping', definition: 'Estratégia de operações ultrarrápidas, com duração de segundos a minutos, buscando pequenos ganhos.' },
                { term: 'Position Trade', definition: 'Operações de longo prazo, com duração de meses ou anos, baseadas em fundamentos.' },
                { term: 'Liquidez', definition: 'Facilidade de comprar ou vender um ativo sem afetar significativamente seu preço.' },
                { term: 'Volatilidade', definition: 'Medida da variação de preço de um ativo em um determinado período. Quanto maior, mais arriscado.' }
            ]
        },
        // Análise Técnica
        {
            category: '📈 Análise Técnica',
            terms: [
                { term: 'Suporte', definition: 'Nível de preço onde a demanda é forte o suficiente para impedir a queda do ativo.' },
                { term: 'Resistência', definition: 'Nível de preço onde a oferta é forte o suficiente para impedir a subida do ativo.' },
                { term: 'RSI (Índice de Força Relativa)', definition: 'Indicador que mede a velocidade e magnitude dos movimentos de preço, variando de 0 a 100.' },
                { term: 'MACD', definition: 'Indicador que mostra a relação entre duas médias móveis, usado para identificar tendências.' },
                { term: 'Média Móvel', definition: 'Indicador que suaviza os preços para identificar a direção da tendência.' },
                { term: 'Gap', definition: 'Abertura de uma vela com preço acima da máxima ou abaixo da mínima anterior.' }
            ]
        },
        // Gestão de Risco
        {
            category: '🛡️ Gestão de Risco',
            terms: [
                { term: 'Stop Loss', definition: 'Ordem que limita a perda máxima em uma operação, fechando a posição automaticamente.' },
                { term: 'Take Profit', definition: 'Ordem que define o ponto de saída com lucro, fechando a posição automaticamente.' },
                { term: 'R:R (Risco/Retorno)', definition: 'Relação entre o risco assumido e o retorno esperado em uma operação.' },
                { term: 'Drawdown', definition: 'Queda máxima do patrimônio desde o pico até o ponto mais baixo.' },
                { term: 'Position Sizing', definition: 'Cálculo do tamanho da posição com base no risco por trade e no capital disponível.' },
                { term: 'Correlação', definition: 'Medida estatística que indica como dois ativos se movem em relação um ao outro.' }
            ]
        },
        // Psicologia
        {
            category: '🧠 Psicologia do Trading',
            terms: [
                { term: 'FOMO (Fear Of Missing Out)', definition: 'Medo de perder uma oportunidade, levando a entradas impulsivas e sem planejamento.' },
                { term: 'Revenge Trading', definition: 'Tentativa de recuperar perdas rapidamente, geralmente aumentando o risco de forma imprudente.' },
                { term: 'Disciplina', definition: 'Capacidade de seguir o plano de trading, mesmo diante de emoções contrárias.' },
                { term: 'Overconfidence', definition: 'Excesso de confiança que pode levar a operações maiores que o planejado.' },
                { term: 'Ancoragem', definition: 'Tendência a fixar-se em preços anteriores, influenciando decisões de entrada e saída.' },
                { term: 'Trading Journal', definition: 'Registro detalhado de todas as operações, emoções e lições aprendidas.' }
            ]
        },
        // Criptomoedas
        {
            category: '🪙 Criptomoedas',
            terms: [
                { term: 'Blockchain', definition: 'Tecnologia de registro distribuído que garante a segurança e transparência das transações.' },
                { term: 'Smart Contract', definition: 'Contrato autoexecutável onde os termos são escritos em código na blockchain.' },
                { term: 'Staking', definition: 'Processo de bloquear criptomoedas para participar da validação de transações e ganhar recompensas.' },
                { term: 'DEX (Exchange Descentralizada)', definition: 'Plataforma de negociação sem intermediários, onde as transações são feitas diretamente entre usuários.' },
                { term: 'Liquidity Pool', definition: 'Conjunto de fundos bloqueados em contratos inteligentes para facilitar negociações descentralizadas.' },
                { term: 'Gas Fee', definition: 'Taxa paga para realizar transações na blockchain, variando conforme a demanda da rede.' }
            ]
        },
        // Indicadores Avançados
        {
            category: '📊 Indicadores Avançados',
            terms: [
                { term: 'Ichimoku Cloud', definition: 'Sistema de indicadores que mostra suporte, resistência, tendência e momentum em um único gráfico.' },
                { term: 'Fibonacci Retracement', definition: 'Níveis horizontais baseados na sequência de Fibonacci, usados para identificar suporte e resistência.' },
                { term: 'Bollinger Bands', definition: 'Bandas que se expandem e contraem com a volatilidade, indicando sobrecompra e sobrevenda.' },
                { term: 'Volume Profile', definition: 'Indicador que mostra o volume negociado em cada nível de preço, identificando áreas de interesse.' },
                { term: 'Order Flow', definition: 'Análise do fluxo de ordens de compra e venda para identificar pressão de mercado.' },
                { term: 'Market Sentiment', definition: 'Indicador que mede o sentimento geral do mercado (otimista ou pessimista).' }
            ]
        }
    ];

    const styles = `
        <style>
            .glossary-container {
                max-width: 1200px;
                margin: 0 auto;
                padding: 1rem;
                animation: fadeInGlossary 0.5s ease;
            }
            
            @keyframes fadeInGlossary {
                from { opacity: 0; transform: translateY(20px); }
                to { opacity: 1; transform: translateY(0); }
            }
            
            .glossary-header {
                text-align: center;
                margin-bottom: 2rem;
                padding: 1.5rem;
                background: linear-gradient(135deg, rgba(59,130,246,0.1), rgba(139,92,246,0.05));
                border-radius: 32px;
                border: 1px solid rgba(59,130,246,0.3);
            }
            
            .glossary-header h2 {
                font-size: 1.8rem;
                background: linear-gradient(135deg, #c084fc, #3b82f6);
                -webkit-background-clip: text;
                background-clip: text;
                color: transparent;
                display: inline-flex;
                align-items: center;
                gap: 10px;
            }
            
            .glossary-header p {
                color: #8ca3cf;
                margin-top: 0.5rem;
            }
            
            .glossary-search {
                display: flex;
                gap: 1rem;
                max-width: 500px;
                margin: 1.5rem auto;
            }
            
            .glossary-search input {
                flex: 1;
                background: #0f172a;
                border: 1px solid #2d3a5e;
                border-radius: 40px;
                padding: 0.8rem 1.2rem;
                color: white;
                outline: none;
                font-size: 0.9rem;
            }
            
            .glossary-search input:focus {
                border-color: #3b82f6;
            }
            
            .glossary-search input::placeholder {
                color: #4a5b83;
            }
            
            .glossary-categories {
                display: flex;
                flex-wrap: wrap;
                gap: 0.5rem;
                justify-content: center;
                margin-bottom: 2rem;
            }
            
            .glossary-cat-btn {
                background: rgba(15, 23, 42, 0.6);
                border: 1px solid #2d3a5e;
                padding: 0.5rem 1rem;
                border-radius: 40px;
                color: #8ca3cf;
                cursor: pointer;
                transition: all 0.2s;
                font-size: 0.8rem;
            }
            
            .glossary-cat-btn:hover {
                background: rgba(59, 130, 246, 0.2);
                border-color: #3b82f6;
                color: #3b82f6;
            }
            
            .glossary-cat-btn.active {
                background: linear-gradient(95deg, #3b82f6, #8b5cf6);
                border-color: transparent;
                color: white;
            }
            
            .glossary-grid {
                display: grid;
                grid-template-columns: 1fr;
                gap: 1.5rem;
            }
            
            .glossary-category {
                background: rgba(18, 25, 45, 0.5);
                border-radius: 24px;
                padding: 1.5rem;
                border: 1px solid rgba(59, 130, 246, 0.2);
            }
            
            .glossary-category-title {
                font-size: 1.2rem;
                font-weight: 600;
                color: #cbd5e6;
                margin-bottom: 1rem;
                padding-bottom: 0.5rem;
                border-bottom: 1px solid rgba(59, 130, 246, 0.3);
                display: flex;
                align-items: center;
                gap: 10px;
            }
            
            .glossary-category-title .badge-count {
                font-size: 0.7rem;
                background: rgba(59, 130, 246, 0.2);
                color: #3b82f6;
                padding: 0.2rem 0.6rem;
                border-radius: 20px;
                margin-left: auto;
            }
            
            .glossary-item {
                display: flex;
                align-items: flex-start;
                gap: 1rem;
                padding: 0.8rem 1rem;
                margin-bottom: 0.5rem;
                background: rgba(15, 23, 42, 0.4);
                border-radius: 16px;
                transition: all 0.2s;
                cursor: pointer;
                border-left: 2px solid transparent;
            }
            
            .glossary-item:hover {
                background: rgba(59, 130, 246, 0.1);
                border-left-color: #3b82f6;
                transform: translateX(5px);
            }
            
            .glossary-item .term-icon {
                font-size: 1.2rem;
                color: #3b82f6;
                min-width: 30px;
            }
            
            .glossary-item .term-content {
                flex: 1;
            }
            
            .glossary-item .term-name {
                font-weight: 600;
                color: #eef2ff;
                margin-bottom: 0.2rem;
            }
            
            .glossary-item .term-definition {
                color: #94a3b8;
                font-size: 0.85rem;
                line-height: 1.5;
            }
            
            .glossary-item .term-tag {
                font-size: 0.6rem;
                padding: 0.2rem 0.6rem;
                border-radius: 20px;
                background: rgba(139, 92, 246, 0.2);
                color: #c084fc;
                margin-left: 0.5rem;
            }
            
            .glossary-empty {
                text-align: center;
                padding: 2rem;
                color: #8ca3cf;
            }
            
            @media (max-width: 768px) {
                .glossary-search {
                    flex-direction: column;
                }
                
                .glossary-item {
                    flex-direction: column;
                    gap: 0.3rem;
                }
                
                .glossary-item .term-icon {
                    min-width: auto;
                }
            }
        </style>
    `;

    // Gerar HTML das categorias
    function renderCategories(filter = '', categoryFilter = 'all') {
        let filteredData = glossaryData;
        
        if (categoryFilter !== 'all') {
            filteredData = glossaryData.filter(cat => cat.category === categoryFilter);
        }
        
        let html = '';
        
        filteredData.forEach(category => {
            let terms = category.terms;
            
            if (filter) {
                const searchLower = filter.toLowerCase();
                terms = terms.filter(t => 
                    t.term.toLowerCase().includes(searchLower) || 
                    t.definition.toLowerCase().includes(searchLower)
                );
            }
            
            if (terms.length === 0) return;
            
            html += `
                <div class="glossary-category">
                    <div class="glossary-category-title">
                        ${category.category}
                        <span class="badge-count">${terms.length} termos</span>
                    </div>
                    ${terms.map(term => `
                        <div class="glossary-item" onclick="showTermDetail('${term.term}', '${term.definition.replace(/'/g, "\\'")}')">
                            <div class="term-icon"><i class="fas fa-circle" style="color: #3b82f6; font-size: 0.6rem;"></i></div>
                            <div class="term-content">
                                <div class="term-name">${term.term} <span class="term-tag">${category.category.replace(/[^\w\s]/g, '').trim()}</span></div>
                                <div class="term-definition">${term.definition}</div>
                            </div>
                        </div>
                    `).join('')}
                </div>
            `;
        });
        
        return html || `<div class="glossary-empty">Nenhum termo encontrado para sua busca.</div>`;
    }

    // HTML completo
    const html = `
        ${styles}
        <div class="glossary-container">
            <div class="glossary-header">
                <h2><i class="fas fa-book-open"></i> Glossário do Trader</h2>
                <p>Termos essenciais para dominar o mercado financeiro</p>
                <div class="glossary-search">
                    <input type="text" id="glossarySearch" placeholder="🔍 Buscar termo ou definição..." oninput="filterGlossary()">
                </div>
                <div class="glossary-categories" id="glossaryCategories">
                    <button class="glossary-cat-btn active" data-category="all" onclick="filterGlossaryByCategory('all')">📚 Todos</button>
                    ${glossaryData.map(cat => `
                        <button class="glossary-cat-btn" data-category="${cat.category}" onclick="filterGlossaryByCategory('${cat.category}')">
                            ${cat.category}
                        </button>
                    `).join('')}
                </div>
            </div>
            
            <div class="glossary-grid" id="glossaryGrid">
                ${renderCategories()}
            </div>
        </div>
    `;

    container.innerHTML = html;
    console.log('✅ Glossário do Trader carregado com sucesso!');
}

// Função para filtrar por texto
function filterGlossary() {
    const searchInput = document.getElementById('glossarySearch');
    const grid = document.getElementById('glossaryGrid');
    const filter = searchInput?.value || '';
    const activeCategory = document.querySelector('.glossary-cat-btn.active');
    const category = activeCategory?.getAttribute('data-category') || 'all';
    
    // Buscar os dados originais
    const glossaryData = getGlossaryData();
    
    let filteredData = glossaryData;
    
    if (category !== 'all') {
        filteredData = glossaryData.filter(cat => cat.category === category);
    }
    
    if (filter) {
        const searchLower = filter.toLowerCase();
        filteredData = filteredData.map(cat => ({
            ...cat,
            terms: cat.terms.filter(t => 
                t.term.toLowerCase().includes(searchLower) || 
                t.definition.toLowerCase().includes(searchLower)
            )
        })).filter(cat => cat.terms.length > 0);
    }
    
    // Renderizar
    let html = '';
    filteredData.forEach(category => {
        html += `
            <div class="glossary-category">
                <div class="glossary-category-title">
                    ${category.category}
                    <span class="badge-count">${category.terms.length} termos</span>
                </div>
                ${category.terms.map(term => `
                    <div class="glossary-item" onclick="showTermDetail('${term.term}', '${term.definition.replace(/'/g, "\\'")}')">
                        <div class="term-icon"><i class="fas fa-circle" style="color: #3b82f6; font-size: 0.6rem;"></i></div>
                        <div class="term-content">
                            <div class="term-name">${term.term} <span class="term-tag">${category.category.replace(/[^\w\s]/g, '').trim()}</span></div>
                            <div class="term-definition">${term.definition}</div>
                        </div>
                    </div>
                `).join('')}
            </div>
        `;
    });
    
    grid.innerHTML = html || `<div class="glossary-empty">Nenhum termo encontrado para sua busca.</div>`;
}

function filterGlossaryByCategory(category) {
    // Atualizar botões
    document.querySelectorAll('.glossary-cat-btn').forEach(btn => {
        btn.classList.remove('active');
        if (btn.getAttribute('data-category') === category) {
            btn.classList.add('active');
        }
    });
    
    // Aplicar filtro
    filterGlossary();
}

function showTermDetail(term, definition) {
    const modal = document.createElement('div');
    modal.className = 'glossary-modal';
    modal.innerHTML = `
        <div class="glossary-modal-content">
            <div class="glossary-modal-header">
                <h3>📖 ${term}</h3>
                <button class="glossary-modal-close" onclick="this.closest('.glossary-modal').remove()">&times;</button>
            </div>
            <div class="glossary-modal-body">
                <p>${definition}</p>
            </div>
            <div class="glossary-modal-footer">
                <button class="glossary-modal-btn" onclick="this.closest('.glossary-modal').remove()">Fechar</button>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    setTimeout(() => modal.classList.add('show'), 10);
    
    // Adicionar estilo do modal
    if (!document.getElementById('glossary-modal-styles')) {
        const style = document.createElement('style');
        style.id = 'glossary-modal-styles';
        style.textContent = `
            .glossary-modal {
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                background: rgba(0,0,0,0.8);
                backdrop-filter: blur(8px);
                z-index: 10002;
                display: flex;
                align-items: center;
                justify-content: center;
                opacity: 0;
                visibility: hidden;
                transition: all 0.3s ease;
            }
            .glossary-modal.show {
                opacity: 1;
                visibility: visible;
            }
            .glossary-modal-content {
                background: linear-gradient(145deg, #1e293b, #0f172a);
                border-radius: 28px;
                max-width: 500px;
                width: 90%;
                padding: 1.5rem;
                border: 1px solid #3b82f6;
                transform: scale(0.9);
                transition: transform 0.3s ease;
            }
            .glossary-modal.show .glossary-modal-content {
                transform: scale(1);
            }
            .glossary-modal-header {
                display: flex;
                justify-content: space-between;
                align-items: center;
                margin-bottom: 1rem;
            }
            .glossary-modal-header h3 {
                color: #cbd5e6;
            }
            .glossary-modal-close {
                background: none;
                border: none;
                color: #94a3b8;
                font-size: 1.5rem;
                cursor: pointer;
            }
            .glossary-modal-body p {
                color: #94a3b8;
                line-height: 1.6;
                margin-bottom: 1rem;
            }
            .glossary-modal-footer {
                text-align: right;
            }
            .glossary-modal-btn {
                background: linear-gradient(95deg, #3b82f6, #8b5cf6);
                border: none;
                padding: 0.5rem 1.5rem;
                border-radius: 40px;
                color: white;
                cursor: pointer;
            }
        `;
        document.head.appendChild(style);
    }
}

function getGlossaryData() {
    return [
        {
            category: '📊 Termos Básicos',
            terms: [
                { term: 'Day Trade', definition: 'Compra e venda de ativos no mesmo dia, com todas as posições zeradas antes do fechamento do mercado.' },
                { term: 'Swing Trade', definition: 'Operações que duram de alguns dias a semanas, buscando capturar movimentos de médio prazo.' },
                { term: 'Scalping', definition: 'Estratégia de operações ultrarrápidas, com duração de segundos a minutos, buscando pequenos ganhos.' },
                { term: 'Position Trade', definition: 'Operações de longo prazo, com duração de meses ou anos, baseadas em fundamentos.' },
                { term: 'Liquidez', definition: 'Facilidade de comprar ou vender um ativo sem afetar significativamente seu preço.' },
                { term: 'Volatilidade', definition: 'Medida da variação de preço de um ativo em um determinado período.' }
            ]
        },
        {
            category: '📈 Análise Técnica',
            terms: [
                { term: 'Suporte', definition: 'Nível de preço onde a demanda é forte o suficiente para impedir a queda do ativo.' },
                { term: 'Resistência', definition: 'Nível de preço onde a oferta é forte o suficiente para impedir a subida do ativo.' },
                { term: 'RSI', definition: 'Indicador que mede a velocidade e magnitude dos movimentos de preço, variando de 0 a 100.' },
                { term: 'MACD', definition: 'Indicador que mostra a relação entre duas médias móveis, usado para identificar tendências.' },
                { term: 'Média Móvel', definition: 'Indicador que suaviza os preços para identificar a direção da tendência.' },
                { term: 'Gap', definition: 'Abertura de uma vela com preço acima da máxima ou abaixo da mínima anterior.' }
            ]
        },
        {
            category: '🛡️ Gestão de Risco',
            terms: [
                { term: 'Stop Loss', definition: 'Ordem que limita a perda máxima em uma operação, fechando a posição automaticamente.' },
                { term: 'Take Profit', definition: 'Ordem que define o ponto de saída com lucro, fechando a posição automaticamente.' },
                { term: 'R:R', definition: 'Relação entre o risco assumido e o retorno esperado em uma operação.' },
                { term: 'Drawdown', definition: 'Queda máxima do patrimônio desde o pico até o ponto mais baixo.' },
                { term: 'Position Sizing', definition: 'Cálculo do tamanho da posição com base no risco por trade e no capital disponível.' },
                { term: 'Correlação', definition: 'Medida estatística que indica como dois ativos se movem em relação um ao outro.' }
            ]
        },
        {
            category: '🧠 Psicologia do Trading',
            terms: [
                { term: 'FOMO', definition: 'Medo de perder uma oportunidade, levando a entradas impulsivas e sem planejamento.' },
                { term: 'Revenge Trading', definition: 'Tentativa de recuperar perdas rapidamente, aumentando o risco de forma imprudente.' },
                { term: 'Disciplina', definition: 'Capacidade de seguir o plano de trading, mesmo diante de emoções contrárias.' },
                { term: 'Overconfidence', definition: 'Excesso de confiança que pode levar a operações maiores que o planejado.' },
                { term: 'Ancoragem', definition: 'Tendência a fixar-se em preços anteriores, influenciando decisões de entrada e saída.' },
                { term: 'Trading Journal', definition: 'Registro detalhado de todas as operações, emoções e lições aprendidas.' }
            ]
        },
        {
            category: '🪙 Criptomoedas',
            terms: [
                { term: 'Blockchain', definition: 'Tecnologia de registro distribuído que garante a segurança e transparência das transações.' },
                { term: 'Smart Contract', definition: 'Contrato autoexecutável onde os termos são escritos em código na blockchain.' },
                { term: 'Staking', definition: 'Processo de bloquear criptomoedas para participar da validação de transações e ganhar recompensas.' },
                { term: 'DEX', definition: 'Plataforma de negociação sem intermediários, onde as transações são feitas diretamente entre usuários.' },
                { term: 'Liquidity Pool', definition: 'Conjunto de fundos bloqueados em contratos inteligentes para facilitar negociações descentralizadas.' },
                { term: 'Gas Fee', definition: 'Taxa paga para realizar transações na blockchain, variando conforme a demanda da rede.' }
            ]
        },
        {
            category: '📊 Indicadores Avançados',
            terms: [
                { term: 'Ichimoku Cloud', definition: 'Sistema de indicadores que mostra suporte, resistência, tendência e momentum em um único gráfico.' },
                { term: 'Fibonacci Retracement', definition: 'Níveis horizontais baseados na sequência de Fibonacci, usados para identificar suporte e resistência.' },
                { term: 'Bollinger Bands', definition: 'Bandas que se expandem e contraem com a volatilidade, indicando sobrecompra e sobrevenda.' },
                { term: 'Volume Profile', definition: 'Indicador que mostra o volume negociado em cada nível de preço, identificando áreas de interesse.' },
                { term: 'Order Flow', definition: 'Análise do fluxo de ordens de compra e venda para identificar pressão de mercado.' },
                { term: 'Market Sentiment', definition: 'Indicador que mede o sentimento geral do mercado (otimista ou pessimista).' }
            ]
        }
    ];
}

// Exportar funções
window.setupGlossary = setupGlossary;
window.filterGlossary = filterGlossary;
window.filterGlossaryByCategory = filterGlossaryByCategory;
window.showTermDetail = showTermDetail;
window.getGlossaryData = getGlossaryData;

console.log('📖 Glossário do Trader carregado!');