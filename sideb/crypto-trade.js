// ============================================
// BUY & SELL CRYPTO - NEXUS TRADER
// Compra e venda de criptomoedas via PIX
// ============================================

function setupCryptoTrade() {
    console.log('💱 Inicializando Buy & Sell Crypto...');
    
    const container = document.getElementById('cryptoTradeSection');
    if (!container) {
        console.error('❌ Container cryptoTradeSection não encontrado');
        return;
    }
    
    container.innerHTML = '';

    // Cotações simuladas (em produção, viriam de API)
    const prices = {
        BTC: { price: 67450, change: 2.35, icon: 'fa-bitcoin', color: '#f7931a' },
        ETH: { price: 3450, change: -0.85, icon: 'fa-ethereum', color: '#627eea' },
        SOL: { price: 185, change: 5.20, icon: 'fa-solana', color: '#9945ff' },
        ADA: { price: 0.62, change: -1.10, icon: 'fa-cardano', color: '#0033ad' },
        DOT: { price: 7.85, change: 3.40, icon: 'fa-polkadot', color: '#e6007a' }
    };

    const styles = `
        <style>
            .crypto-trade-container {
                max-width: 1200px;
                margin: 0 auto;
                padding: 1rem;
                animation: fadeInTrade 0.5s ease;
            }
            
            @keyframes fadeInTrade {
                from { opacity: 0; transform: translateY(20px); }
                to { opacity: 1; transform: translateY(0); }
            }
            
            .trade-header {
                text-align: center;
                margin-bottom: 2rem;
                padding: 1.5rem;
                background: linear-gradient(135deg, rgba(59,130,246,0.1), rgba(139,92,246,0.05));
                border-radius: 32px;
                border: 1px solid rgba(59,130,246,0.3);
            }
            
            .trade-header h2 {
                font-size: 1.8rem;
                background: linear-gradient(135deg, #c084fc, #3b82f6);
                -webkit-background-clip: text;
                background-clip: text;
                color: transparent;
                display: inline-flex;
                align-items: center;
                gap: 10px;
            }
            
            .trade-header p {
                color: #8ca3cf;
                margin-top: 0.5rem;
            }
            
            /* Saldo do usuário */
            .user-balance {
                background: linear-gradient(135deg, rgba(34,197,94,0.15), rgba(59,130,246,0.1));
                border-radius: 20px;
                padding: 1.2rem 1.5rem;
                border: 1px solid rgba(34,197,94,0.3);
                margin-bottom: 1.5rem;
                display: flex;
                justify-content: space-between;
                align-items: center;
                flex-wrap: wrap;
                gap: 1rem;
            }
            
            .user-balance .balance-label {
                color: #8ca3cf;
                font-size: 0.85rem;
            }
            
            .user-balance .balance-value {
                font-size: 1.8rem;
                font-weight: 700;
                color: #eef2ff;
            }
            
            .user-balance .balance-value small {
                font-size: 0.9rem;
                color: #8ca3cf;
            }
            
            .trade-grid {
                display: grid;
                grid-template-columns: 1fr 1fr;
                gap: 1.5rem;
                margin-bottom: 2rem;
            }
            
            .trade-card {
                background: rgba(18, 25, 45, 0.7);
                backdrop-filter: blur(10px);
                border-radius: 28px;
                padding: 1.5rem;
                border: 1px solid rgba(59, 130, 246, 0.3);
                transition: all 0.3s ease;
            }
            
            .trade-card:hover {
                transform: translateY(-3px);
                border-color: #3b82f6;
                box-shadow: 0 10px 30px -10px rgba(59, 130, 246, 0.3);
            }
            
            .trade-card.buy-card { border-color: rgba(34, 197, 94, 0.3); }
            .trade-card.sell-card { border-color: rgba(239, 68, 68, 0.3); }
            
            .trade-card .card-title {
                display: flex;
                align-items: center;
                gap: 10px;
                font-size: 1.2rem;
                font-weight: 600;
                margin-bottom: 1.2rem;
                padding-bottom: 0.5rem;
                border-bottom: 1px solid rgba(71,85,105,0.3);
            }
            
            .trade-card.buy-card .card-title { color: #22c55e; }
            .trade-card.sell-card .card-title { color: #ef4444; }
            
            .trade-form .form-group {
                margin-bottom: 1rem;
            }
            
            .trade-form .form-group label {
                display: block;
                font-size: 0.7rem;
                text-transform: uppercase;
                color: #8ca3cf;
                letter-spacing: 1px;
                margin-bottom: 0.3rem;
            }
            
            .trade-form .form-group select,
            .trade-form .form-group input {
                width: 100%;
                background: #0f172a;
                border: 1px solid #2d3a5e;
                border-radius: 18px;
                padding: 0.8rem 1rem;
                color: white;
                font-size: 0.9rem;
                outline: none;
            }
            
            .trade-form .form-group select:focus,
            .trade-form .form-group input:focus {
                border-color: #3b82f6;
                box-shadow: 0 0 0 2px rgba(59,130,246,0.3);
            }
            
            .trade-form .price-display {
                display: flex;
                justify-content: space-between;
                align-items: center;
                padding: 0.8rem 1rem;
                background: rgba(15,23,42,0.6);
                border-radius: 16px;
                margin-bottom: 1rem;
            }
            
            .trade-form .price-display .label {
                color: #8ca3cf;
                font-size: 0.8rem;
            }
            
            .trade-form .price-display .value {
                font-weight: 700;
                font-size: 1.1rem;
            }
            
            .trade-form .price-display .value.positive { color: #22c55e; }
            .trade-form .price-display .value.negative { color: #ef4444; }
            
            .btn-trade {
                width: 100%;
                padding: 0.9rem;
                border-radius: 40px;
                font-weight: 700;
                cursor: pointer;
                transition: all 0.2s;
                border: none;
                font-size: 1rem;
                display: flex;
                align-items: center;
                justify-content: center;
                gap: 8px;
            }
            
            .btn-buy {
                background: linear-gradient(95deg, #22c55e, #16a34a);
                color: white;
            }
            
            .btn-buy:hover {
                transform: scale(1.02);
                box-shadow: 0 5px 15px rgba(34,197,94,0.4);
            }
            
            .btn-sell {
                background: linear-gradient(95deg, #ef4444, #dc2626);
                color: white;
            }
            
            .btn-sell:hover {
                transform: scale(1.02);
                box-shadow: 0 5px 15px rgba(239,68,68,0.4);
            }
            
            .btn-trade:disabled {
                opacity: 0.5;
                cursor: not-allowed;
                transform: none !important;
            }
            
            /* Preços em tempo real */
            .prices-grid {
                display: grid;
                grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
                gap: 1rem;
                margin-bottom: 1.5rem;
            }
            
            .price-card {
                background: rgba(15, 23, 42, 0.6);
                border-radius: 20px;
                padding: 1rem;
                text-align: center;
                border: 1px solid rgba(59,130,246,0.2);
                transition: all 0.2s;
            }
            
            .price-card:hover {
                border-color: #3b82f6;
            }
            
            .price-card .crypto-icon {
                font-size: 1.2rem;
                margin-bottom: 0.3rem;
            }
            
            .price-card .crypto-symbol {
                font-weight: 700;
                font-size: 0.9rem;
            }
            
            .price-card .crypto-price {
                font-size: 1rem;
                font-weight: 600;
                margin: 0.3rem 0;
            }
            
            .price-card .crypto-change {
                font-size: 0.8rem;
                font-weight: 600;
            }
            
            .price-card .crypto-change.positive { color: #22c55e; }
            .price-card .crypto-change.negative { color: #ef4444; }
            
            /* Modal de confirmação */
            .trade-modal {
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                background: rgba(0,0,0,0.85);
                backdrop-filter: blur(8px);
                z-index: 10002;
                display: flex;
                align-items: center;
                justify-content: center;
                opacity: 0;
                visibility: hidden;
                transition: all 0.3s ease;
            }
            
            .trade-modal.show {
                opacity: 1;
                visibility: visible;
            }
            
            .trade-modal-content {
                background: linear-gradient(145deg, #1e293b, #0f172a);
                border-radius: 32px;
                max-width: 450px;
                width: 90%;
                padding: 2rem;
                border: 1px solid #f59e0b;
                transform: scale(0.9);
                transition: transform 0.3s ease;
            }
            
            .trade-modal.show .trade-modal-content {
                transform: scale(1);
            }
            
            .trade-modal-header {
                display: flex;
                justify-content: space-between;
                align-items: center;
                margin-bottom: 1.5rem;
            }
            
            .trade-modal-header h3 {
                display: flex;
                align-items: center;
                gap: 10px;
            }
            
            .trade-modal-close {
                background: none;
                border: none;
                color: #94a3b8;
                font-size: 1.5rem;
                cursor: pointer;
            }
            
            .trade-modal-body {
                margin-bottom: 1.5rem;
            }
            
            .trade-modal-body .detail {
                display: flex;
                justify-content: space-between;
                padding: 0.5rem 0;
                border-bottom: 1px solid rgba(71,85,105,0.2);
            }
            
            .trade-modal-body .detail .label {
                color: #8ca3cf;
            }
            
            .trade-modal-body .detail .value {
                font-weight: 600;
            }
            
            .trade-modal-body .detail .value.positive { color: #22c55e; }
            .trade-modal-body .detail .value.negative { color: #ef4444; }
            
            .trade-modal-footer {
                display: flex;
                gap: 1rem;
            }
            
            .trade-modal-footer button {
                flex: 1;
                padding: 0.8rem;
                border-radius: 40px;
                font-weight: 600;
                cursor: pointer;
                border: none;
            }
            
            .btn-modal-cancel {
                background: rgba(100,116,139,0.3);
                color: #94a3b8;
            }
            
            .btn-modal-confirm {
                background: linear-gradient(95deg, #22c55e, #16a34a);
                color: white;
            }
            
            .btn-modal-confirm.sell {
                background: linear-gradient(95deg, #ef4444, #dc2626);
            }
            
            @media (max-width: 900px) {
                .trade-grid {
                    grid-template-columns: 1fr;
                }
            }
            
            @media (max-width: 480px) {
                .user-balance {
                    flex-direction: column;
                    text-align: center;
                }
            }
        </style>
    `;

    // Gerar HTML
    let html = `
        ${styles}
        <div class="crypto-trade-container">
            <div class="trade-header">
                <h2><i class="fas fa-exchange-alt"></i> Buy & Sell Crypto</h2>
                <p>Compre e venda criptomoedas via PIX com segurança</p>
            </div>
            
            <!-- Saldo do Usuário -->
            <div class="user-balance">
                <div>
                    <div class="balance-label">💰 Saldo Disponível</div>
                    <div class="balance-value">R$ <span id="userBalance">10.000,00</span></div>
                </div>
                <div>
                    <div class="balance-label">🪙 Carteira Crypto</div>
                    <div class="balance-value" style="font-size: 1rem;">
                        <span id="cryptoBalance">BTC: 0.0000 | ETH: 0.0000</span>
                    </div>
                </div>
                <div>
                    <button class="btn-trade" style="background: linear-gradient(95deg, #6b7280, #4b5563); padding: 0.5rem 1.5rem; width: auto;" onclick="showDepositModal()">
                        <i class="fas fa-plus"></i> Depositar
                    </button>
                </div>
            </div>
            
            <!-- Preços em Tempo Real -->
            <div class="prices-grid" id="pricesGrid">
                ${Object.entries(prices).map(([symbol, data]) => `
                    <div class="price-card">
                        <div class="crypto-icon"><i class="fab ${data.icon}" style="color: ${data.color};"></i></div>
                        <div class="crypto-symbol">${symbol}</div>
                        <div class="crypto-price">R$ ${data.price.toFixed(2)}</div>
                        <div class="crypto-change ${data.change >= 0 ? 'positive' : 'negative'}">
                            ${data.change >= 0 ? '▲' : '▼'} ${Math.abs(data.change)}%
                        </div>
                    </div>
                `).join('')}
            </div>
            
            <!-- Grid de Compra e Venda -->
            <div class="trade-grid">
                <!-- Card de Compra -->
                <div class="trade-card buy-card">
                    <div class="card-title"><i class="fas fa-arrow-down"></i> Comprar Crypto</div>
                    <form class="trade-form" id="buyForm">
                        <div class="form-group">
                            <label>📈 Criptomoeda</label>
                            <select id="buyCrypto">
                                ${Object.keys(prices).map(s => `<option value="${s}">${s}</option>`).join('')}
                            </select>
                        </div>
                        <div class="price-display">
                            <span class="label">Preço Atual</span>
                            <span class="value" id="buyPrice">R$ 67.450,00</span>
                        </div>
                        <div class="form-group">
                            <label>💰 Valor em R$ (PIX)</label>
                            <input type="number" id="buyAmount" placeholder="Ex: 500" min="10" step="10">
                        </div>
                        <div class="form-group">
                            <label>📊 Você receberá</label>
                            <input type="text" id="buyReceive" value="0.0000" disabled style="opacity: 0.7;">
                        </div>
                        <button type="button" class="btn-trade btn-buy" onclick="confirmBuy()">
                            <i class="fas fa-shopping-cart"></i> Comprar Agora
                        </button>
                    </form>
                </div>
                
                <!-- Card de Venda -->
                <div class="trade-card sell-card">
                    <div class="card-title"><i class="fas fa-arrow-up"></i> Vender Crypto</div>
                    <form class="trade-form" id="sellForm">
                        <div class="form-group">
                            <label>📉 Criptomoeda</label>
                            <select id="sellCrypto">
                                ${Object.keys(prices).map(s => `<option value="${s}">${s}</option>`).join('')}
                            </select>
                        </div>
                        <div class="price-display">
                            <span class="label">Preço Atual</span>
                            <span class="value" id="sellPrice">R$ 67.450,00</span>
                        </div>
                        <div class="form-group">
                            <label>🪙 Quantidade</label>
                            <input type="number" id="sellAmount" placeholder="Ex: 0.01" min="0.0001" step="0.0001">
                        </div>
                        <div class="form-group">
                            <label>💰 Você receberá (PIX)</label>
                            <input type="text" id="sellReceive" value="R$ 0,00" disabled style="opacity: 0.7;">
                        </div>
                        <button type="button" class="btn-trade btn-sell" onclick="confirmSell()">
                            <i class="fas fa-hand-holding-usd"></i> Vender Agora
                        </button>
                    </form>
                </div>
            </div>
            
            <!-- Botão de Saque -->
            <div style="text-align: center; margin-top: 1rem;">
                <button class="btn-trade" style="background: linear-gradient(95deg, #f59e0b, #d97706); padding: 0.8rem 2rem; width: auto; display: inline-flex;" onclick="showWithdrawModal()">
                    <i class="fas fa-arrow-right"></i> Sacar para PIX ou Wallet
                </button>
            </div>
        </div>
    `;

    container.innerHTML = html;
    
    // Adicionar eventos
    document.getElementById('buyCrypto').addEventListener('change', updateBuyPrice);
    document.getElementById('buyAmount').addEventListener('input', updateBuyReceive);
    document.getElementById('sellCrypto').addEventListener('change', updateSellPrice);
    document.getElementById('sellAmount').addEventListener('input', updateSellReceive);
    
    // Inicializar
    updateBuyPrice();
    updateSellPrice();
    
    console.log('✅ Buy & Sell Crypto carregado com sucesso!');
}

// ============================================
// FUNÇÕES DE COMPRA
// ============================================

function getPrice(symbol) {
    const prices = {
        BTC: 67450, ETH: 3450, SOL: 185, ADA: 0.62, DOT: 7.85
    };
    return prices[symbol] || 0;
}

function updateBuyPrice() {
    const symbol = document.getElementById('buyCrypto').value;
    const price = getPrice(symbol);
    document.getElementById('buyPrice').textContent = `R$ ${price.toFixed(2)}`;
    updateBuyReceive();
}

function updateBuyReceive() {
    const symbol = document.getElementById('buyCrypto').value;
    const price = getPrice(symbol);
    const amount = parseFloat(document.getElementById('buyAmount').value) || 0;
    const receive = amount / price;
    document.getElementById('buyReceive').value = receive > 0 ? receive.toFixed(6) : '0.0000';
}

function confirmBuy() {
    const symbol = document.getElementById('buyCrypto').value;
    const amount = parseFloat(document.getElementById('buyAmount').value) || 0;
    const receive = parseFloat(document.getElementById('buyReceive').value) || 0;
    
    if (amount < 10) {
        alert('⚠️ Valor mínimo para compra: R$ 10,00');
        return;
    }
    
    showTradeModal('buy', symbol, amount, receive);
}

// ============================================
// FUNÇÕES DE VENDA
// ============================================

function updateSellPrice() {
    const symbol = document.getElementById('sellCrypto').value;
    const price = getPrice(symbol);
    document.getElementById('sellPrice').textContent = `R$ ${price.toFixed(2)}`;
    updateSellReceive();
}

function updateSellReceive() {
    const symbol = document.getElementById('sellCrypto').value;
    const price = getPrice(symbol);
    const amount = parseFloat(document.getElementById('sellAmount').value) || 0;
    const receive = amount * price;
    document.getElementById('sellReceive').value = receive > 0 ? `R$ ${receive.toFixed(2)}` : 'R$ 0,00';
}

function confirmSell() {
    const symbol = document.getElementById('sellCrypto').value;
    const amount = parseFloat(document.getElementById('sellAmount').value) || 0;
    const receive = parseFloat(document.getElementById('sellReceive').value.replace(/[^0-9,.]/g, '').replace(',', '.')) || 0;
    
    if (amount <= 0) {
        alert('⚠️ Informe uma quantidade válida para vender');
        return;
    }
    
    showTradeModal('sell', symbol, amount, receive);
}

// ============================================
// MODAL DE CONFIRMAÇÃO
// ============================================

function showTradeModal(type, symbol, amount, receive) {
    const isBuy = type === 'buy';
    const price = getPrice(symbol);
    const total = isBuy ? amount : receive;
    const cryptoAmount = isBuy ? receive : amount;
    
    const modal = document.createElement('div');
    modal.className = 'trade-modal';
    modal.innerHTML = `
        <div class="trade-modal-content">
            <div class="trade-modal-header">
                <h3><i class="${isBuy ? 'fas fa-arrow-down' : 'fas fa-arrow-up'}" style="color: ${isBuy ? '#22c55e' : '#ef4444'};"></i> Confirmar ${isBuy ? 'Compra' : 'Venda'}</h3>
                <button class="trade-modal-close" onclick="this.closest('.trade-modal').remove()">&times;</button>
            </div>
            <div class="trade-modal-body">
                <div class="detail"><span class="label">Criptomoeda</span><span class="value">${symbol}</span></div>
                <div class="detail"><span class="label">Preço</span><span class="value">R$ ${price.toFixed(2)}</span></div>
                <div class="detail"><span class="label">${isBuy ? 'Valor (PIX)' : 'Quantidade'}</span><span class="value">${isBuy ? `R$ ${amount.toFixed(2)}` : `${cryptoAmount.toFixed(6)} ${symbol}`}</span></div>
                <div class="detail"><span class="label">${isBuy ? 'Receberá' : 'Receberá (PIX)'}</span><span class="value ${isBuy ? 'positive' : 'positive'}">${isBuy ? `${cryptoAmount.toFixed(6)} ${symbol}` : `R$ ${receive.toFixed(2)}`}</span></div>
                <div class="detail"><span class="label">Método</span><span class="value"><i class="fas fa-qrcode"></i> PIX</span></div>
            </div>
            <div class="trade-modal-footer">
                <button class="btn-modal-cancel" onclick="this.closest('.trade-modal').remove()">Cancelar</button>
                <button class="btn-modal-confirm ${isBuy ? '' : 'sell'}" onclick="executeTrade('${type}', '${symbol}', ${amount}, ${receive})">
                    <i class="fas fa-check"></i> Confirmar
                </button>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    setTimeout(() => modal.classList.add('show'), 10);
}

// ============================================
// EXECUTAR TRADE
// ============================================

function executeTrade(type, symbol, amount, receive) {
    // Fechar modal
    const modal = document.querySelector('.trade-modal');
    if (modal) modal.remove();
    
    // Simular processamento
    const btn = document.querySelector(`.${type === 'buy' ? 'btn-buy' : 'btn-sell'}`);
    const originalText = btn.innerHTML;
    btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Processando...';
    btn.disabled = true;
    
    setTimeout(() => {
        btn.innerHTML = originalText;
        btn.disabled = false;
        
        // Simular sucesso
        const isBuy = type === 'buy';
        const msg = isBuy 
            ? `✅ Compra de ${symbol} realizada com sucesso!<br>Valor: R$ ${amount.toFixed(2)}<br>Recebido: ${receive.toFixed(6)} ${symbol}<br>Método: PIX`
            : `✅ Venda de ${symbol} realizada com sucesso!<br>Quantidade: ${amount.toFixed(6)} ${symbol}<br>Recebido: R$ ${receive.toFixed(2)}<br>Método: PIX`;
        
        showTradeResult(msg, isBuy);
        
        // Atualizar saldo
        updateBalanceAfterTrade(type, amount, receive);
    }, 2000);
}

function showTradeResult(message, isSuccess) {
    const resultModal = document.createElement('div');
    resultModal.className = 'trade-modal';
    resultModal.innerHTML = `
        <div class="trade-modal-content" style="border-color: ${isSuccess ? '#22c55e' : '#ef4444'};">
            <div class="trade-modal-header">
                <h3><i class="fas ${isSuccess ? 'fa-check-circle' : 'fa-exclamation-circle'}" style="color: ${isSuccess ? '#22c55e' : '#ef4444'};"></i> ${isSuccess ? 'Sucesso!' : 'Erro'}</h3>
                <button class="trade-modal-close" onclick="this.closest('.trade-modal').remove()">&times;</button>
            </div>
            <div class="trade-modal-body">
                <p style="color: #cbd5e6; line-height: 1.6;">${message}</p>
            </div>
            <div class="trade-modal-footer">
                <button class="btn-modal-confirm" onclick="this.closest('.trade-modal').remove()" style="flex: 1;">Fechar</button>
            </div>
        </div>
    `;
    
    document.body.appendChild(resultModal);
    setTimeout(() => resultModal.classList.add('show'), 10);
}

function updateBalanceAfterTrade(type, amount, receive) {
    // Simular atualização de saldo
    const balanceEl = document.getElementById('userBalance');
    if (balanceEl) {
        const currentBalance = parseFloat(balanceEl.textContent.replace(/[^0-9,.]/g, '').replace(',', '.')) || 10000;
        const newBalance = type === 'buy' ? currentBalance - amount : currentBalance + receive;
        balanceEl.textContent = newBalance.toFixed(2).replace('.', ',');
    }
}

// ============================================
// FUNÇÕES DE DEPÓSITO E SAQUE
// ============================================

function showDepositModal() {
    const modal = document.createElement('div');
    modal.className = 'trade-modal';
    modal.innerHTML = `
        <div class="trade-modal-content" style="border-color: #f59e0b;">
            <div class="trade-modal-header">
                <h3><i class="fas fa-plus-circle" style="color: #f59e0b;"></i> Depositar</h3>
                <button class="trade-modal-close" onclick="this.closest('.trade-modal').remove()">&times;</button>
            </div>
            <div class="trade-modal-body">
                <div style="text-align: center; padding: 1rem;">
                    <div style="background: white; padding: 1rem; border-radius: 16px; display: inline-block; margin-bottom: 1rem;">
                        <i class="fas fa-qrcode" style="font-size: 4rem; color: #000;"></i>
                    </div>
                    <p style="color: #cbd5e6;">Escaneie o QR Code ou copie a chave PIX</p>
                    <div style="background: #0f172a; padding: 0.8rem; border-radius: 12px; margin: 1rem 0; word-break: break-all;">
                        <span id="pixKey" style="color: #3b82f6; font-family: monospace;">nexus.trader@deposito.com</span>
                    </div>
                    <button onclick="copyPixKey()" style="background: #3b82f6; border: none; padding: 0.5rem 1.5rem; border-radius: 40px; color: white; cursor: pointer;">
                        <i class="fas fa-copy"></i> Copiar Chave PIX
                    </button>
                </div>
            </div>
            <div class="trade-modal-footer">
                <button class="btn-modal-confirm" onclick="this.closest('.trade-modal').remove()" style="flex: 1;">Fechar</button>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    setTimeout(() => modal.classList.add('show'), 10);
}

function showWithdrawModal() {
    const modal = document.createElement('div');
    modal.className = 'trade-modal';
    modal.innerHTML = `
        <div class="trade-modal-content" style="border-color: #f59e0b;">
            <div class="trade-modal-header">
                <h3><i class="fas fa-arrow-right" style="color: #f59e0b;"></i> Sacar</h3>
                <button class="trade-modal-close" onclick="this.closest('.trade-modal').remove()">&times;</button>
            </div>
            <div class="trade-modal-body">
                <div class="form-group" style="margin-bottom: 1rem;">
                    <label style="color: #8ca3cf; font-size: 0.8rem;">💰 Valor (R$)</label>
                    <input type="number" id="withdrawAmount" placeholder="Valor para sacar" min="10" step="10" style="width: 100%; background: #0f172a; border: 1px solid #2d3a5e; border-radius: 18px; padding: 0.8rem 1rem; color: white; outline: none;">
                </div>
                <div class="form-group" style="margin-bottom: 1rem;">
                    <label style="color: #8ca3cf; font-size: 0.8rem;">📱 Método</label>
                    <select id="withdrawMethod" style="width: 100%; background: #0f172a; border: 1px solid #2d3a5e; border-radius: 18px; padding: 0.8rem 1rem; color: white; outline: none;">
                        <option value="pix">PIX (Transferência instantânea)</option>
                        <option value="wallet">Wallet (Carteira Crypto)</option>
                    </select>
                </div>
                <div id="walletField" style="display: none;">
                    <div class="form-group">
                        <label style="color: #8ca3cf; font-size: 0.8rem;">🔗 Endereço da Wallet</label>
                        <input type="text" id="walletAddress" placeholder="0x..." style="width: 100%; background: #0f172a; border: 1px solid #2d3a5e; border-radius: 18px; padding: 0.8rem 1rem; color: white; outline: none;">
                    </div>
                </div>
            </div>
            <div class="trade-modal-footer">
                <button class="btn-modal-cancel" onclick="this.closest('.trade-modal').remove()">Cancelar</button>
                <button class="btn-modal-confirm" onclick="processWithdraw()" style="background: linear-gradient(95deg, #f59e0b, #d97706);">
                    <i class="fas fa-check"></i> Confirmar Saque
                </button>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    setTimeout(() => modal.classList.add('show'), 10);
    
    // Mostrar/Esconder campo de wallet
    document.getElementById('withdrawMethod').addEventListener('change', function() {
        document.getElementById('walletField').style.display = this.value === 'wallet' ? 'block' : 'none';
    });
}

function copyPixKey() {
    const key = document.getElementById('pixKey').textContent;
    navigator.clipboard.writeText(key);
    alert('✅ Chave PIX copiada!');
}

function processWithdraw() {
    const amount = parseFloat(document.getElementById('withdrawAmount').value) || 0;
    const method = document.getElementById('withdrawMethod').value;
    const wallet = document.getElementById('walletAddress')?.value || '';
    
    if (amount <= 0) {
        alert('⚠️ Informe um valor válido para saque');
        return;
    }
    
    if (method === 'wallet' && !wallet) {
        alert('⚠️ Informe o endereço da wallet');
        return;
    }
    
    const modal = document.querySelector('.trade-modal');
    if (modal) modal.remove();
    
    const methodName = method === 'pix' ? 'PIX' : 'Wallet Crypto';
    const msg = `✅ Saque de R$ ${amount.toFixed(2)} realizado com sucesso!<br>Método: ${methodName}${method === 'wallet' ? `<br>Endereço: ${wallet}` : ''}`;
    
    showTradeResult(msg, true);
    
    // Atualizar saldo
    const balanceEl = document.getElementById('userBalance');
    if (balanceEl) {
        const currentBalance = parseFloat(balanceEl.textContent.replace(/[^0-9,.]/g, '').replace(',', '.')) || 10000;
        const newBalance = currentBalance - amount;
        balanceEl.textContent = newBalance.toFixed(2).replace('.', ',');
    }
}

// ============================================
// EXPORTAR FUNÇÕES
// ============================================

window.setupCryptoTrade = setupCryptoTrade;
window.confirmBuy = confirmBuy;
window.confirmSell = confirmSell;
window.executeTrade = executeTrade;
window.showDepositModal = showDepositModal;
window.showWithdrawModal = showWithdrawModal;
window.copyPixKey = copyPixKey;
window.processWithdraw = processWithdraw;

console.log('💱 Buy & Sell Crypto carregado!');