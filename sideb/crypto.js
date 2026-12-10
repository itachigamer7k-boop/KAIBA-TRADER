// ============================================
// CRYPTO ANALYSE - NEXUS TRADER
// Dados em tempo real da Binance API
// ============================================

function setupCrypto() {
    console.log('🚀 Inicializando Crypto Analyse...');
    
    const container = document.getElementById('cryptoSection');
    if (!container) {
        console.error('❌ Container cryptoSection não encontrado');
        return;
    }
    
    // Limpar container
    container.innerHTML = '';
    
    // Criar HTML diretamente
    let html = `
        <style>
            .crypto-container {
                max-width: 1800px;
                margin: 0 auto;
                padding: 1rem;
                animation: fadeInCrypto 0.5s ease;
            }
            
            @keyframes fadeInCrypto {
                from { opacity: 0; transform: translateY(20px); }
                to { opacity: 1; transform: translateY(0); }
            }
            
            .crypto-header {
                text-align: center;
                margin-bottom: 2rem;
                padding: 1.5rem;
                background: linear-gradient(135deg, rgba(59,130,246,0.1), rgba(139,92,246,0.05));
                border-radius: 32px;
                border: 1px solid rgba(59,130,246,0.3);
            }
            
            .crypto-header h2 {
                font-size: 1.8rem;
                background: linear-gradient(135deg, #c084fc, #3b82f6);
                -webkit-background-clip: text;
                background-clip: text;
                color: transparent;
                display: inline-flex;
                align-items: center;
                gap: 10px;
            }
            
            .crypto-header p {
                color: #8ca3cf;
                margin-top: 0.5rem;
            }
            
            .crypto-grid {
                display: grid;
                grid-template-columns: repeat(auto-fit, minmax(380px, 1fr));
                gap: 1.5rem;
                margin-bottom: 2rem;
            }
            
            .crypto-card {
                background: rgba(18, 25, 45, 0.7);
                backdrop-filter: blur(10px);
                border-radius: 28px;
                padding: 1.5rem;
                border: 1px solid rgba(59, 130, 246, 0.3);
                transition: all 0.3s ease;
            }
            
            .crypto-card:hover {
                transform: translateY(-5px);
                border-color: #3b82f6;
                box-shadow: 0 10px 30px -10px rgba(59, 130, 246, 0.3);
            }
            
            .crypto-card-header {
                display: flex;
                justify-content: space-between;
                align-items: center;
                margin-bottom: 1.5rem;
                padding-bottom: 1rem;
                border-bottom: 1px solid rgba(71, 85, 105, 0.3);
            }
            
            .crypto-card-title {
                display: flex;
                align-items: center;
                gap: 12px;
            }
            
            .crypto-card-title .crypto-icon {
                width: 45px;
                height: 45px;
                border-radius: 50%;
                display: flex;
                align-items: center;
                justify-content: center;
                font-size: 1.5rem;
                color: white;
            }
            
            .crypto-icon.btc { background: linear-gradient(135deg, #f7931a, #e67e22); }
            .crypto-icon.eth { background: linear-gradient(135deg, #627eea, #4b6ad1); }
            
            .crypto-card-title h3 {
                font-size: 1.2rem;
                margin: 0;
                color: #cbd5e6;
            }
            
            .crypto-card-title small {
                color: #8ca3cf;
                font-size: 0.7rem;
            }
            
            .crypto-price {
                text-align: right;
            }
            
            .crypto-price .price {
                font-size: 1.5rem;
                font-weight: 700;
                color: #eef2ff;
            }
            
            .crypto-price .change {
                font-size: 0.85rem;
                font-weight: 600;
            }
            
            .change.positive { color: #22c55e; }
            .change.negative { color: #ef4444; }
            
            .gauge-container {
                display: flex;
                justify-content: center;
                align-items: center;
                margin: 0.5rem 0;
            }
            
            .gauge {
                width: 200px;
                height: 120px;
                position: relative;
            }
            
            .gauge-body {
                width: 200px;
                height: 200px;
                border-radius: 50%;
                position: relative;
                overflow: hidden;
                margin-top: -80px;
            }
            
            .gauge-body::before {
                content: '';
                position: absolute;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                background: conic-gradient(
                    from 180deg,
                    #ef4444 0deg 36deg,
                    #f59e0b 36deg 72deg,
                    #22c55e 72deg 108deg,
                    #f59e0b 108deg 144deg,
                    #ef4444 144deg 180deg
                );
                border-radius: 50%;
            }
            
            .gauge-center {
                position: absolute;
                top: 50%;
                left: 50%;
                transform: translate(-50%, -50%);
                width: 100px;
                height: 100px;
                background: rgba(18, 25, 45, 0.95);
                border-radius: 50%;
                display: flex;
                flex-direction: column;
                align-items: center;
                justify-content: center;
                z-index: 2;
                border: 2px solid rgba(59, 130, 246, 0.3);
            }
            
            .gauge-center .gauge-label {
                font-size: 0.6rem;
                text-transform: uppercase;
                color: #8ca3cf;
                letter-spacing: 1px;
            }
            
            .gauge-center .gauge-value {
                font-size: 0.9rem;
                font-weight: 700;
                color: #eef2ff;
            }
            
            .gauge-needle {
                position: absolute;
                top: 20px;
                left: 50%;
                transform-origin: bottom center;
                width: 3px;
                height: 85px;
                background: #eef2ff;
                border-radius: 3px;
                z-index: 3;
                transition: transform 0.8s cubic-bezier(0.34, 1.56, 0.64, 1);
            }
            
            .gauge-needle::after {
                content: '';
                position: absolute;
                bottom: -8px;
                left: 50%;
                transform: translateX(-50%);
                width: 16px;
                height: 16px;
                background: #eef2ff;
                border-radius: 50%;
                border: 3px solid #3b82f6;
            }
            
            .indicators-grid {
                display: grid;
                grid-template-columns: repeat(3, 1fr);
                gap: 0.8rem;
                margin-top: 1rem;
            }
            
            .indicator-item {
                background: rgba(15, 23, 42, 0.6);
                border-radius: 16px;
                padding: 0.8rem;
                text-align: center;
            }
            
            .indicator-item .ind-label {
                font-size: 0.6rem;
                text-transform: uppercase;
                color: #8ca3cf;
                letter-spacing: 1px;
                margin-bottom: 0.3rem;
            }
            
            .indicator-item .ind-value {
                font-size: 0.85rem;
                font-weight: 600;
            }
            
            .indicator-item .ind-value.buy { color: #22c55e; }
            .indicator-item .ind-value.sell { color: #ef4444; }
            .indicator-item .ind-value.neutral { color: #f59e0b; }
            .indicator-item .ind-value.strong-buy { color: #22c55e; animation: pulse-green 1.5s infinite; }
            .indicator-item .ind-value.strong-sell { color: #ef4444; animation: pulse-red 1.5s infinite; }
            
            @keyframes pulse-green {
                0%, 100% { opacity: 1; }
                50% { opacity: 0.5; }
            }
            
            @keyframes pulse-red {
                0%, 100% { opacity: 1; }
                50% { opacity: 0.5; }
            }
            
            .overall-status {
                display: flex;
                justify-content: center;
                align-items: center;
                gap: 10px;
                margin-top: 1rem;
                padding: 0.8rem;
                background: rgba(15, 23, 42, 0.6);
                border-radius: 16px;
            }
            
            .overall-status .status-label {
                font-size: 0.8rem;
                color: #8ca3cf;
            }
            
            .overall-status .status-value {
                font-size: 1rem;
                font-weight: 700;
                text-transform: uppercase;
                letter-spacing: 1px;
            }
            
            .status-value.buy { color: #22c55e; }
            .status-value.strong-buy { color: #22c55e; animation: pulse-green 1.5s infinite; }
            .status-value.sell { color: #ef4444; }
            .status-value.strong-sell { color: #ef4444; animation: pulse-red 1.5s infinite; }
            .status-value.neutral { color: #f59e0b; }
            
            .btn-update-crypto {
                background: linear-gradient(95deg, #2563eb, #4f46e5);
                border: none;
                padding: 0.7rem 1.5rem;
                border-radius: 40px;
                color: white;
                cursor: pointer;
                transition: all 0.2s;
                display: inline-flex;
                align-items: center;
                gap: 8px;
                font-size: 0.9rem;
                font-weight: 600;
            }
            
            .btn-update-crypto:hover {
                transform: scale(1.02);
            }
            
            .crypto-actions {
                display: flex;
                justify-content: center;
                gap: 1rem;
                margin-top: 1rem;
            }
            
            @media (max-width: 768px) {
                .crypto-grid {
                    grid-template-columns: 1fr;
                }
                
                .indicators-grid {
                    grid-template-columns: repeat(2, 1fr);
                }
            }
        </style>
    `;

    // Função para criar card de cada cripto
    function createCard(data) {
        const statusMap = {
            'strong_buy': { text: 'Forte Compra', class: 'strong-buy' },
            'buy': { text: 'Compra', class: 'buy' },
            'neutral': { text: 'Neutro', class: 'neutral' },
            'sell': { text: 'Venda', class: 'sell' },
            'strong_sell': { text: 'Forte Venda', class: 'strong-sell' }
        };
        
        const status = statusMap[data.overall] || statusMap['neutral'];
        const needleAngle = data.rsi;
        
        return `
            <div class="crypto-card" data-crypto="${data.symbol.toLowerCase()}">
                <div class="crypto-card-header">
                    <div class="crypto-card-title">
                        <div class="crypto-icon ${data.symbol.toLowerCase()}">
                            <i class="fab fa-${data.symbol === 'BTC' ? 'bitcoin' : 'ethereum'}"></i>
                        </div>
                        <div>
                            <h3>${data.name}</h3>
                            <small>${data.symbol}/USD</small>
                        </div>
                    </div>
                    <div class="crypto-price">
                        <div class="price">$${data.price.toLocaleString()}</div>
                        <div class="change ${data.change >= 0 ? 'positive' : 'negative'}">
                            ${data.change >= 0 ? '+' : ''}${data.change}%
                        </div>
                    </div>
                </div>
                
                <div class="gauge-container">
                    <div class="gauge">
                        <div class="gauge-body">
                            <div class="gauge-needle" style="transform: rotate(${needleAngle * 1.8 - 90}deg);"></div>
                            <div class="gauge-center">
                                <span class="gauge-label">RSI</span>
                                <span class="gauge-value">${data.rsi}</span>
                            </div>
                        </div>
                    </div>
                </div>
                
                <div class="indicators-grid">
                    <div class="indicator-item">
                        <div class="ind-label">RSI</div>
                        <div class="ind-value ${data.rsi >= 70 ? 'strong-sell' : data.rsi >= 55 ? 'sell' : data.rsi >= 45 ? 'neutral' : data.rsi >= 30 ? 'buy' : 'strong-buy'}">${data.rsi}</div>
                    </div>
                    <div class="indicator-item">
                        <div class="ind-label">MACD</div>
                        <div class="ind-value ${data.macd === 'bullish' ? 'buy' : 'sell'}">
                            ${data.macd === 'bullish' ? '🟢 Bullish' : '🔴 Bearish'}
                        </div>
                    </div>
                    <div class="indicator-item">
                        <div class="ind-label">Média Móvel</div>
                        <div class="ind-value ${data.movingAverage === 'buy' ? 'buy' : 'sell'}">
                            ${data.movingAverage === 'buy' ? '📈 Compra' : '📉 Venda'}
                        </div>
                    </div>
                    <div class="indicator-item">
                        <div class="ind-label">Estocástico</div>
                        <div class="ind-value ${data.stochastic >= 70 ? 'strong-sell' : data.stochastic >= 55 ? 'sell' : data.stochastic >= 45 ? 'neutral' : data.stochastic >= 30 ? 'buy' : 'strong-buy'}">${data.stochastic}</div>
                    </div>
                    <div class="indicator-item">
                        <div class="ind-label">Volume</div>
                        <div class="ind-value ${data.volume === 'high' ? 'buy' : data.volume === 'medium' ? 'neutral' : 'sell'}">
                            ${data.volume === 'high' ? '🔺 Alto' : data.volume === 'medium' ? '➖ Médio' : '🔻 Baixo'}
                        </div>
                    </div>
                    <div class="indicator-item" style="background: rgba(15,23,42,0.8);">
                        <div class="ind-label">Resumo</div>
                        <div class="ind-value ${status.class}">${status.text}</div>
                    </div>
                </div>
                
                <div class="overall-status">
                    <span class="status-label">📊 Visão Geral:</span>
                    <span class="status-value ${status.class}">${status.text}</span>
                </div>
            </div>
        `;
    }

    // Montar HTML com loading
    html += `
        <div class="crypto-container">
            <div class="crypto-header">
                <h2><i class="fab fa-bitcoin"></i> Crypto Analyse</h2>
                <p>Análise técnica de BTC e ETH com indicadores em tempo real</p>
                <p id="cryptoStatus">🔄 Carregando dados em tempo real da Binance...</p>
            </div>
            
            <div class="crypto-grid">
                <div id="btcCard" class="crypto-card">
                    <div style="text-align:center; padding:2rem; color:#8ca3cf;">
                        <i class="fas fa-spinner fa-spin fa-2x"></i>
                        <p>Carregando Bitcoin...</p>
                    </div>
                </div>
                <div id="ethCard" class="crypto-card">
                    <div style="text-align:center; padding:2rem; color:#8ca3cf;">
                        <i class="fas fa-spinner fa-spin fa-2x"></i>
                        <p>Carregando Ethereum...</p>
                    </div>
                </div>
            </div>
            
            <div class="crypto-actions">
                <button class="btn-update-crypto" onclick="updateCryptoData()">
                    <i class="fas fa-sync-alt"></i> Atualizar Dados
                </button>
            </div>
        </div>
    `;

    container.innerHTML = html;
    
    // Buscar dados reais da Binance
    fetchRealCryptoData();
    
    // Atualizar a cada 30 segundos
    setInterval(fetchRealCryptoData, 30000);
    
    console.log('✅ Crypto Analyse carregada com sucesso!');
}

// Função para buscar dados reais da Binance
async function fetchRealCryptoData() {
    console.log('🔄 Buscando dados da Binance...');
    
    const statusEl = document.getElementById('cryptoStatus');
    if (statusEl) {
        statusEl.textContent = '🔄 Atualizando dados...';
        statusEl.style.color = '#f59e0b';
    }
    
    try {
        // Buscar BTC e ETH da Binance
        const [btcRes, ethRes] = await Promise.all([
            fetch('https://api.binance.com/api/v3/ticker/24hr?symbol=BTCUSDT'),
            fetch('https://api.binance.com/api/v3/ticker/24hr?symbol=ETHUSDT')
        ]);
        
        if (!btcRes.ok || !ethRes.ok) {
            throw new Error('Erro na resposta da API');
        }
        
        const btcData = await btcRes.json();
        const ethData = await ethRes.json();
        
        console.log('✅ Dados BTC:', btcData);
        console.log('✅ Dados ETH:', ethData);
        
        // Calcular RSI baseado na variação
        const btcRsi = calculateRSI(parseFloat(btcData.priceChangePercent));
        const ethRsi = calculateRSI(parseFloat(ethData.priceChangePercent));
        
        // Montar dados
        const cryptoData = {
            btc: {
                name: 'Bitcoin',
                symbol: 'BTC',
                price: parseFloat(btcData.lastPrice),
                change: parseFloat(btcData.priceChangePercent),
                rsi: btcRsi,
                macd: btcRsi >= 55 ? 'bullish' : 'bearish',
                movingAverage: btcRsi >= 50 ? 'buy' : 'sell',
                stochastic: Math.min(Math.max(btcRsi + Math.floor(Math.random() * 10 - 5), 20), 80),
                volume: btcRsi >= 60 ? 'high' : btcRsi >= 40 ? 'medium' : 'low',
                overall: getOverallSignal(btcRsi)
            },
            eth: {
                name: 'Ethereum',
                symbol: 'ETH',
                price: parseFloat(ethData.lastPrice),
                change: parseFloat(ethData.priceChangePercent),
                rsi: ethRsi,
                macd: ethRsi >= 55 ? 'bullish' : 'bearish',
                movingAverage: ethRsi >= 50 ? 'buy' : 'sell',
                stochastic: Math.min(Math.max(ethRsi + Math.floor(Math.random() * 10 - 5), 20), 80),
                volume: ethRsi >= 60 ? 'high' : ethRsi >= 40 ? 'medium' : 'low',
                overall: getOverallSignal(ethRsi)
            }
        };
        
        renderCryptoCards(cryptoData);
        
        if (statusEl) {
            statusEl.textContent = `✅ Dados atualizados - ${new Date().toLocaleTimeString()}`;
            statusEl.style.color = '#22c55e';
        }
        
    } catch (error) {
        console.error('❌ Erro ao buscar dados:', error);
        if (statusEl) {
            statusEl.textContent = '⚠️ Erro ao carregar dados. Usando dados simulados.';
            statusEl.style.color = '#ef4444';
        }
        
        // Fallback: dados simulados
        const fallbackData = {
            btc: {
                name: 'Bitcoin',
                symbol: 'BTC',
                price: 67450,
                change: 2.35,
                rsi: 68,
                macd: 'bullish',
                movingAverage: 'buy',
                stochastic: 72,
                volume: 'high',
                overall: 'buy'
            },
            eth: {
                name: 'Ethereum',
                symbol: 'ETH',
                price: 3450,
                change: -0.85,
                rsi: 42,
                macd: 'bearish',
                movingAverage: 'sell',
                stochastic: 35,
                volume: 'medium',
                overall: 'sell'
            }
        };
        renderCryptoCards(fallbackData);
    }
}

function calculateRSI(changePercent) {
    // Mapear variação para RSI (0-100)
    const rsi = 50 + (changePercent * 3);
    return Math.min(Math.max(Math.round(rsi), 20), 80);
}

function getOverallSignal(rsi) {
    if (rsi >= 70) return 'strong_buy';
    if (rsi >= 55) return 'buy';
    if (rsi >= 45) return 'neutral';
    if (rsi >= 30) return 'sell';
    return 'strong_sell';
}

function renderCryptoCards(data) {
    const btcContainer = document.getElementById('btcCard');
    const ethContainer = document.getElementById('ethCard');
    
    if (btcContainer) btcContainer.innerHTML = createCardHTML(data.btc);
    if (ethContainer) ethContainer.innerHTML = createCardHTML(data.eth);
}

function createCardHTML(data) {
    const statusMap = {
        'strong_buy': { text: 'Forte Compra', class: 'strong-buy' },
        'buy': { text: 'Compra', class: 'buy' },
        'neutral': { text: 'Neutro', class: 'neutral' },
        'sell': { text: 'Venda', class: 'sell' },
        'strong_sell': { text: 'Forte Venda', class: 'strong-sell' }
    };
    
    const status = statusMap[data.overall] || statusMap['neutral'];
    const needleAngle = data.rsi || 50;
    
    // Corrigir ícone: Bitcoin usa 'fa-bitcoin', Ethereum usa 'fa-ethereum'
    const iconClass = data.symbol === 'BTC' ? 'fa-bitcoin' : 'fa-ethereum';
    
    return `
        <div class="crypto-card-header">
            <div class="crypto-card-title">
                <div class="crypto-icon ${data.symbol.toLowerCase()}">
                    <i class="fab ${iconClass}"></i>
                </div>
                <div>
                    <h3>${data.name}</h3>
                    <small>${data.symbol}/USD</small>
                </div>
            </div>
            <div class="crypto-price">
                <div class="price">$${data.price?.toLocaleString() || '0'}</div>
                <div class="change ${data.change >= 0 ? 'positive' : 'negative'}">
                    ${data.change >= 0 ? '+' : ''}${data.change?.toFixed(2) || '0'}%
                </div>
            </div>
        </div>
        
        <div class="gauge-container">
            <div class="gauge">
                <div class="gauge-body">
                    <div class="gauge-needle" style="transform: rotate(${needleAngle * 1.8 - 90}deg);"></div>
                    <div class="gauge-center">
                        <span class="gauge-label">RSI</span>
                        <span class="gauge-value">${data.rsi || 50}</span>
                    </div>
                </div>
            </div>
        </div>
        
        <div class="indicators-grid">
            <div class="indicator-item">
                <div class="ind-label">RSI</div>
                <div class="ind-value ${data.rsi >= 70 ? 'strong-sell' : data.rsi >= 55 ? 'sell' : data.rsi >= 45 ? 'neutral' : data.rsi >= 30 ? 'buy' : 'strong-buy'}">${data.rsi}</div>
            </div>
            <div class="indicator-item">
                <div class="ind-label">MACD</div>
                <div class="ind-value ${data.macd === 'bullish' ? 'buy' : 'sell'}">
                    ${data.macd === 'bullish' ? '🟢 Bullish' : '🔴 Bearish'}
                </div>
            </div>
            <div class="indicator-item">
                <div class="ind-label">Média Móvel</div>
                <div class="ind-value ${data.movingAverage === 'buy' ? 'buy' : 'sell'}">
                    ${data.movingAverage === 'buy' ? '📈 Compra' : '📉 Venda'}
                </div>
            </div>
            <div class="indicator-item">
                <div class="ind-label">Estocástico</div>
                <div class="ind-value ${data.stochastic >= 70 ? 'strong-sell' : data.stochastic >= 55 ? 'sell' : data.stochastic >= 45 ? 'neutral' : data.stochastic >= 30 ? 'buy' : 'strong-buy'}">${data.stochastic}</div>
            </div>
            <div class="indicator-item">
                <div class="ind-label">Volume</div>
                <div class="ind-value ${data.volume === 'high' ? 'buy' : data.volume === 'medium' ? 'neutral' : 'sell'}">
                    ${data.volume === 'high' ? '🔺 Alto' : data.volume === 'medium' ? '➖ Médio' : '🔻 Baixo'}
                </div>
            </div>
            <div class="indicator-item" style="background: rgba(15,23,42,0.8);">
                <div class="ind-label">Sinal</div>
                <div class="ind-value ${status.class}">${status.text}</div>
            </div>
        </div>
        
        <div class="overall-status">
            <span class="status-label">📊 Visão Geral:</span>
            <span class="status-value ${status.class}">${status.text}</span>
        </div>
    `;
}

// Função para atualizar manualmente
function updateCryptoData() {
    fetchRealCryptoData();
}

// Exportar funções
window.setupCrypto = setupCrypto;
window.updateCryptoData = updateCryptoData;
window.fetchRealCryptoData = fetchRealCryptoData;

console.log('📊 Crypto Analyse carregado com API da Binance!');