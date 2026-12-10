// ============================================
// SIMULADOR DE INVESTIMENTOS - NEXUS TRADER
// ============================================

function setupSimulator() {
    console.log('🧪 Inicializando Simulador de Investimentos...');
    
    const container = document.getElementById('simulatorSection');
    if (!container) {
        console.error('❌ Container simulatorSection não encontrado');
        return;
    }
    
    container.innerHTML = '';

    // Dados simulados de retorno por criptomoeda
    const cryptoReturns = {
        btc: { name: 'Bitcoin', volatility: 0.25, avgReturn: 0.12 },
        eth: { name: 'Ethereum', volatility: 0.30, avgReturn: 0.15 },
        ada: { name: 'Cardano', volatility: 0.35, avgReturn: 0.10 },
        sol: { name: 'Solana', volatility: 0.40, avgReturn: 0.18 },
        dot: { name: 'Polkadot', volatility: 0.32, avgReturn: 0.13 }
    };

    const styles = `
        <style>
            .simulator-container {
                max-width: 1200px;
                margin: 0 auto;
                padding: 1rem;
                animation: fadeInSimulator 0.5s ease;
            }
            
            @keyframes fadeInSimulator {
                from { opacity: 0; transform: translateY(20px); }
                to { opacity: 1; transform: translateY(0); }
            }
            
            .simulator-header {
                text-align: center;
                margin-bottom: 2rem;
                padding: 1.5rem;
                background: linear-gradient(135deg, rgba(59,130,246,0.1), rgba(139,92,246,0.05));
                border-radius: 32px;
                border: 1px solid rgba(59,130,246,0.3);
            }
            
            .simulator-header h2 {
                font-size: 1.8rem;
                background: linear-gradient(135deg, #c084fc, #3b82f6);
                -webkit-background-clip: text;
                background-clip: text;
                color: transparent;
                display: inline-flex;
                align-items: center;
                gap: 10px;
            }
            
            .simulator-header p {
                color: #8ca3cf;
                margin-top: 0.5rem;
            }
            
            .simulator-card {
                background: rgba(18, 25, 45, 0.7);
                backdrop-filter: blur(10px);
                border-radius: 28px;
                padding: 2rem;
                border: 1px solid rgba(59, 130, 246, 0.3);
                margin-bottom: 2rem;
            }
            
            .simulator-title {
                display: flex;
                align-items: center;
                gap: 12px;
                margin-bottom: 1.5rem;
                padding-bottom: 0.8rem;
                border-bottom: 1px solid rgba(59, 130, 246, 0.3);
            }
            
            .simulator-title i {
                font-size: 1.5rem;
                color: #f59e0b;
            }
            
            .simulator-title h3 {
                color: #cbd5e6;
                margin: 0;
            }
            
            .simulator-controls {
                display: grid;
                grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
                gap: 1.5rem;
                margin-bottom: 1.5rem;
            }
            
            .input-group {
                display: flex;
                flex-direction: column;
            }
            
            .input-group label {
                font-size: 0.7rem;
                text-transform: uppercase;
                color: #8ca3cf;
                letter-spacing: 1px;
                margin-bottom: 0.5rem;
                display: flex;
                align-items: center;
                gap: 6px;
            }
            
            .input-group input,
            .input-group select {
                background: #0f172a;
                border: 1px solid #2d3a5e;
                border-radius: 18px;
                padding: 0.8rem 1rem;
                color: white;
                font-size: 0.9rem;
                outline: none;
                transition: all 0.2s;
                width: 100%;
            }
            
            .input-group input:focus,
            .input-group select:focus {
                border-color: #3b82f6;
                box-shadow: 0 0 0 2px rgba(59,130,246,0.3);
            }
            
            .input-group input::placeholder {
                color: #4a5b83;
            }
            
            .input-group input[type="number"] {
                -moz-appearance: textfield;
            }
            
            .input-group input[type="number"]::-webkit-outer-spin-button,
            .input-group input[type="number"]::-webkit-inner-spin-button {
                -webkit-appearance: none;
                margin: 0;
            }
            
            .btn-simulate {
                background: linear-gradient(95deg, #2563eb, #4f46e5);
                border: none;
                padding: 0.9rem 2rem;
                border-radius: 40px;
                color: white;
                font-weight: 600;
                font-size: 1rem;
                cursor: pointer;
                transition: all 0.2s;
                display: inline-flex;
                align-items: center;
                gap: 10px;
                margin: 0 auto;
            }
            
            .btn-simulate:hover {
                transform: scale(1.02);
                box-shadow: 0 10px 25px -5px rgba(37,99,235,0.4);
            }
            
            .btn-simulate:active {
                transform: scale(0.98);
            }
            
            .simulator-results {
                background: rgba(15, 23, 42, 0.6);
                border-radius: 24px;
                padding: 1.5rem;
                border-left: 3px solid #3b82f6;
                margin-top: 1.5rem;
                display: none;
                animation: fadeInSimulator 0.5s ease;
            }
            
            .simulator-results h3 {
                color: #cbd5e6;
                margin-bottom: 1rem;
                padding-bottom: 0.5rem;
                border-bottom: 1px solid rgba(59,130,246,0.3);
            }
            
            .result-item {
                display: flex;
                justify-content: space-between;
                padding: 0.8rem 0;
                border-bottom: 1px solid rgba(71,85,105,0.2);
            }
            
            .result-item:last-child {
                border-bottom: none;
            }
            
            .result-item span {
                color: #8ca3cf;
            }
            
            .result-item .result-value {
                font-weight: 700;
                font-size: 1.1rem;
                color: #eef2ff;
            }
            
            .result-item .result-value.positive {
                color: #22c55e;
            }
            
            .result-item .result-value.negative {
                color: #ef4444;
            }
            
            /* Gráfico simples dos resultados */
            .result-chart {
                margin-top: 1.5rem;
                padding-top: 1rem;
                border-top: 1px solid rgba(71,85,105,0.3);
            }
            
            .result-chart-bar {
                display: flex;
                align-items: center;
                gap: 1rem;
                margin-bottom: 0.5rem;
            }
            
            .result-chart-bar .bar-label {
                min-width: 80px;
                font-size: 0.8rem;
                color: #8ca3cf;
            }
            
            .result-chart-bar .bar-track {
                flex: 1;
                height: 20px;
                background: rgba(15, 23, 42, 0.6);
                border-radius: 10px;
                overflow: hidden;
                position: relative;
            }
            
            .result-chart-bar .bar-fill {
                height: 100%;
                border-radius: 10px;
                transition: width 0.8s ease;
                width: 0%;
            }
            
            .bar-fill.positive { background: linear-gradient(95deg, #22c55e, #16a34a); }
            .bar-fill.negative { background: linear-gradient(95deg, #ef4444, #dc2626); }
            
            .result-chart-bar .bar-value {
                min-width: 60px;
                font-size: 0.8rem;
                font-weight: 600;
                color: #eef2ff;
                text-align: right;
            }
            
            .simulator-info {
                text-align: center;
                margin-top: 1rem;
                font-size: 0.7rem;
                color: #4a5b83;
            }
            
            @media (max-width: 768px) {
                .simulator-controls {
                    grid-template-columns: 1fr;
                }
                
                .simulator-card {
                    padding: 1rem;
                }
                
                .result-item {
                    flex-direction: column;
                    gap: 0.3rem;
                }
            }
        </style>
    `;

    const html = `
        ${styles}
        <div class="simulator-container">
            <div class="simulator-header">
                <h2><i class="fas fa-flask"></i> Simulador de Investimentos</h2>
                <p>Teste suas estratégias de investimento sem riscos reais. Ideal para iniciantes.</p>
            </div>
            
            <div class="simulator-card">
                <div class="simulator-title">
                    <i class="fas fa-vial"></i>
                    <h3>Laboratório de Trading</h3>
                </div>
                
                <div class="simulator-controls">
                    <div class="input-group">
                        <label><i class="fas fa-coins"></i> Criptomoeda</label>
                        <select id="simCrypto">
                            <option value="btc">Bitcoin (BTC)</option>
                            <option value="eth">Ethereum (ETH)</option>
                            <option value="ada">Cardano (ADA)</option>
                            <option value="sol">Solana (SOL)</option>
                            <option value="dot">Polkadot (DOT)</option>
                        </select>
                    </div>
                    
                    <div class="input-group">
                        <label><i class="fas fa-money-bill-wave"></i> Capital Inicial (R$)</label>
                        <input type="number" id="simInvestment" min="100" max="1000000" value="5000" step="100">
                    </div>
                    
                    <div class="input-group">
                        <label><i class="fas fa-calendar-alt"></i> Período (meses)</label>
                        <input type="number" id="simPeriod" min="1" max="60" value="6">
                    </div>
                    
                    <div class="input-group">
                        <label><i class="fas fa-plus-circle"></i> Aporte Mensal (R$)</label>
                        <input type="number" id="simMonthlyAdd" min="0" max="10000" value="500" step="100">
                    </div>
                </div>
                
                <div style="text-align: center; margin-top: 0.5rem;">
                    <button class="btn-simulate" id="simulateBtn">
                        <i class="fas fa-play-circle"></i> Executar Simulação
                    </button>
                </div>
                
                <div class="simulator-results" id="simResults">
                    <h3>📊 Resultados da Simulação</h3>
                    <div class="result-item">
                        <span>💰 Capital Total Investido</span>
                        <span class="result-value" id="simTotalInvested">R$ 0,00</span>
                    </div>
                    <div class="result-item">
                        <span>📈 Valor Final do Portfólio</span>
                        <span class="result-value" id="simFinalValue">R$ 0,00</span>
                    </div>
                    <div class="result-item">
                        <span>📊 Lucro/Prejuízo</span>
                        <span class="result-value" id="simProfitLoss">R$ 0,00</span>
                    </div>
                    <div class="result-item">
                        <span>🎯 Retorno Percentual</span>
                        <span class="result-value" id="simReturnPercent">0%</span>
                    </div>
                    
                    <div class="result-chart" id="simChart">
                        <div class="result-chart-bar">
                            <span class="bar-label">Capital</span>
                            <div class="bar-track">
                                <div class="bar-fill positive" id="simCapitalBar" style="width: 0%;"></div>
                            </div>
                            <span class="bar-value" id="simCapitalBarValue">R$ 0</span>
                        </div>
                        <div class="result-chart-bar">
                            <span class="bar-label">Ganho</span>
                            <div class="bar-track">
                                <div class="bar-fill positive" id="simGainBar" style="width: 0%;"></div>
                            </div>
                            <span class="bar-value" id="simGainBarValue">R$ 0</span>
                        </div>
                        <div class="result-chart-bar">
                            <span class="bar-label">Perda</span>
                            <div class="bar-track">
                                <div class="bar-fill negative" id="simLossBar" style="width: 0%;"></div>
                            </div>
                            <span class="bar-value" id="simLossBarValue">R$ 0</span>
                        </div>
                    </div>
                </div>
                
                <div class="simulator-info">
                    <i class="fas fa-info-circle"></i> 
                    Simulação baseada em dados históricos. Resultados passados não garantem retornos futuros.
                </div>
            </div>
        </div>
    `;

    container.innerHTML = html;
    
    // Adicionar evento ao botão
    document.getElementById('simulateBtn').addEventListener('click', runSimulation);
    
    console.log('✅ Simulador de Investimentos carregado com sucesso!');
}

function runSimulation() {
    const crypto = document.getElementById('simCrypto').value;
    const investment = parseFloat(document.getElementById('simInvestment').value) || 0;
    const period = parseInt(document.getElementById('simPeriod').value) || 0;
    const monthlyAdd = parseFloat(document.getElementById('simMonthlyAdd').value) || 0;
    
    if (investment <= 0) {
        alert('Por favor, informe um capital inicial válido!');
        return;
    }
    
    if (period <= 0) {
        alert('Por favor, informe um período válido!');
        return;
    }
    
    // Dados de retorno por criptomoeda
    const returns = {
        btc: { name: 'Bitcoin', volatility: 0.25, avgReturn: 0.12 },
        eth: { name: 'Ethereum', volatility: 0.30, avgReturn: 0.15 },
        ada: { name: 'Cardano', volatility: 0.35, avgReturn: 0.10 },
        sol: { name: 'Solana', volatility: 0.40, avgReturn: 0.18 },
        dot: { name: 'Polkadot', volatility: 0.32, avgReturn: 0.13 }
    };
    
    const data = returns[crypto];
    const totalInvested = investment + (monthlyAdd * period);
    
    // Simular crescimento com volatilidade
    let finalValue = investment;
    let monthlyReturns = [];
    
    for (let i = 0; i < period; i++) {
        // Simular variação mensal com média do ativo
        const randomFactor = 1 + (Math.random() - 0.5) * data.volatility * 2;
        const monthlyReturn = data.avgReturn / 12 * randomFactor;
        finalValue *= (1 + monthlyReturn);
        finalValue += monthlyAdd;
        monthlyReturns.push(finalValue);
    }
    
    const profit = finalValue - totalInvested;
    const percentReturn = totalInvested > 0 ? (profit / totalInvested) * 100 : 0;
    const isPositive = profit >= 0;
    
    // Atualizar resultados
    document.getElementById('simTotalInvested').textContent = `R$ ${totalInvested.toFixed(2)}`;
    document.getElementById('simTotalInvested').className = 'result-value';
    document.getElementById('simFinalValue').textContent = `R$ ${finalValue.toFixed(2)}`;
    document.getElementById('simFinalValue').className = 'result-value';
    document.getElementById('simProfitLoss').textContent = `${isPositive ? '+' : ''}R$ ${profit.toFixed(2)}`;
    document.getElementById('simProfitLoss').className = `result-value ${isPositive ? 'positive' : 'negative'}`;
    document.getElementById('simReturnPercent').textContent = `${isPositive ? '+' : ''}${percentReturn.toFixed(2)}%`;
    document.getElementById('simReturnPercent').className = `result-value ${isPositive ? 'positive' : 'negative'}`;
    
    // Atualizar gráfico de barras
    const maxValue = Math.max(finalValue, totalInvested);
    const capitalPercent = (totalInvested / maxValue) * 100;
    const gainPercent = Math.max(0, (profit / maxValue) * 100);
    const lossPercent = Math.max(0, (Math.abs(profit) / maxValue) * 100);
    
    document.getElementById('simCapitalBar').style.width = `${Math.min(capitalPercent, 100)}%`;
    document.getElementById('simCapitalBarValue').textContent = `R$ ${totalInvested.toFixed(0)}`;
    document.getElementById('simGainBar').style.width = `${Math.min(gainPercent, 100)}%`;
    document.getElementById('simGainBarValue').textContent = `R$ ${Math.max(0, profit).toFixed(0)}`;
    document.getElementById('simLossBar').style.width = `${Math.min(lossPercent, 100)}%`;
    document.getElementById('simLossBarValue').textContent = `R$ ${Math.max(0, -profit).toFixed(0)}`;
    
    // Mostrar resultados
    const resultsContainer = document.getElementById('simResults');
    resultsContainer.style.display = 'block';
    resultsContainer.scrollIntoView({ behavior: 'smooth', block: 'center' });
    
    console.log('✅ Simulação concluída!', { crypto, investment, period, monthlyAdd, finalValue, profit, percentReturn });
}

// Exportar funções
window.setupSimulator = setupSimulator;
window.runSimulation = runSimulation;

console.log('🧪 Simulador de Investimentos carregado!');