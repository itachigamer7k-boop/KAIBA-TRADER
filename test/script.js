// ============================================
// script.js - EXPORTAÇÕES E FIREBASE
// ============================================

// As variáveis e funções principais estão em dashboard.js
// As funções de avatar estão em avatar.js
// As funções do gráfico estão em chart.js

// ============================================
// FUNÇÕES DE EXPORTAÇÃO
// ============================================
function exportData() {
    if (!initialCapital && trades.length === 0) {
        toast.warning('Não há dados para exportar!');
        return;
    }

    const totalGain = trades.reduce((sum, t) => sum + t.gain, 0);
    const totalLoss = trades.reduce((sum, t) => sum + t.loss, 0);
    const finalCapital = trades.length > 0 ? trades[trades.length - 1].finalCapital : initialCapital;
    const overallLP = initialCapital > 0 ? ((finalCapital - initialCapital) / initialCapital * 100) : 0;

    // Criar conteúdo HTML para o PDF
    const pdfContent = `
        <!DOCTYPE html>
        <html>
        <head>
            <meta charset="UTF-8">
            <title>Nexus Trader - Relatório</title>
            <style>
                * {
                    margin: 0;
                    padding: 0;
                    box-sizing: border-box;
                }
                body {
                    font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
                    padding: 40px;
                    color: #1e293b;
                    background: white;
                }
                .header {
                    text-align: center;
                    margin-bottom: 30px;
                    border-bottom: 2px solid #3b82f6;
                    padding-bottom: 20px;
                }
                .logo {
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    gap: 10px;
                    margin-bottom: 10px;
                }
                .logo-icon {
                    width: 50px;
                    height: 50px;
                    background: linear-gradient(135deg, #3b82f6, #8b5cf6);
                    border-radius: 16px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                }
                .logo-icon i {
                    font-size: 28px;
                    color: white;
                }
                h1 {
                    font-size: 28px;
                    color: #0f172a;
                    margin: 0;
                }
                .subtitle {
                    color: #64748b;
                    font-size: 14px;
                    margin-top: 8px;
                }
                .report-date {
                    background: #f1f5f9;
                    display: inline-block;
                    padding: 6px 16px;
                    border-radius: 20px;
                    font-size: 12px;
                    margin-top: 12px;
                }
                .summary {
                    background: #f8fafc;
                    padding: 24px;
                    border-radius: 20px;
                    margin: 30px 0;
                    border: 1px solid #e2e8f0;
                }
                .summary h2 {
                    font-size: 18px;
                    margin-bottom: 20px;
                    color: #0f172a;
                    display: flex;
                    align-items: center;
                    gap: 8px;
                }
                .summary-grid {
                    display: grid;
                    grid-template-columns: repeat(3, 1fr);
                    gap: 16px;
                }
                .summary-card {
                    background: white;
                    padding: 16px;
                    border-radius: 16px;
                    text-align: center;
                    box-shadow: 0 1px 3px rgba(0,0,0,0.1);
                }
                .summary-card .label {
                    font-size: 12px;
                    color: #64748b;
                    text-transform: uppercase;
                    letter-spacing: 1px;
                    margin-bottom: 8px;
                }
                .summary-card .value {
                    font-size: 24px;
                    font-weight: 700;
                    color: #0f172a;
                }
                .summary-card .value.positive { color: #22c55e; }
                .summary-card .value.negative { color: #ef4444; }
                .stats-grid {
                    display: grid;
                    grid-template-columns: repeat(2, 1fr);
                    gap: 16px;
                    margin-top: 20px;
                }
                .stat-item {
                    display: flex;
                    justify-content: space-between;
                    padding: 12px 0;
                    border-bottom: 1px solid #e2e8f0;
                }
                .stat-item strong {
                    color: #475569;
                }
                .table-container {
                    margin: 30px 0;
                    overflow-x: auto;
                }
                table {
                    width: 100%;
                    border-collapse: collapse;
                    font-size: 13px;
                }
                th {
                    background: #f1f5f9;
                    padding: 12px;
                    text-align: right;
                    font-weight: 600;
                    color: #0f172a;
                    border-bottom: 2px solid #e2e8f0;
                }
                td {
                    padding: 10px 12px;
                    text-align: right;
                    border-bottom: 1px solid #e2e8f0;
                }
                th:first-child, td:first-child {
                    text-align: left;
                }
                .positive-text {
                    color: #22c55e;
                    font-weight: 600;
                }
                .negative-text {
                    color: #ef4444;
                    font-weight: 600;
                }
                .footer {
                    text-align: center;
                    margin-top: 40px;
                    padding-top: 20px;
                    border-top: 1px solid #e2e8f0;
                    font-size: 11px;
                    color: #94a3b8;
                }
                @media print {
                    body {
                        padding: 20px;
                    }
                    .no-print {
                        display: none;
                    }
                }
            </style>
        </head>
        <body>
            <div class="header">
                <div class="logo">
                    <div class="logo-icon">
                        <i class="fas fa-chart-line"></i>
                    </div>
                    <h1>Nexus Trader</h1>
                </div>
                <div class="subtitle">Dashboard Profissional para Day Trade</div>
                <div class="report-date">
                    <i class="far fa-calendar-alt"></i> Relatório gerado em ${new Date().toLocaleString('pt-BR')}
                </div>
            </div>
            
            <div class="summary">
                <h2>📊 Resumo Geral</h2>
                <div class="summary-grid">
                    <div class="summary-card">
                        <div class="label">💰 Capital Inicial</div>
                        <div class="value">R$ ${formatMoney(initialCapital)}</div>
                    </div>
                    <div class="summary-card">
                        <div class="label">🎯 Capital Final</div>
                        <div class="value">R$ ${formatMoney(finalCapital)}</div>
                    </div>
                    <div class="summary-card">
                        <div class="label">📈 L/P Geral</div>
                        <div class="value ${overallLP >= 0 ? 'positive' : 'negative'}">${overallLP >= 0 ? '+' : ''}${overallLP >= 0 ? '+' : ''}${overallLP.toFixed(2)}%</div>
                    </div>
                    <div class="summary-card">
                        <div class="label">📈 Gain Total</div>
                        <div class="value positive">R$ ${formatMoney(totalGain)}</div>
                    </div>
                    <div class="summary-card">
                        <div class="label">📉 Loss Total</div>
                        <div class="value negative">R$ ${formatMoney(totalLoss)}</div>
                    </div>
                    <div class="summary-card">
                        <div class="label">📊 Total de Trades</div>
                        <div class="value">${trades.length}</div>
                    </div>
                </div>
                
                <div class="stats-grid">
                    <div class="stat-item"><strong>✅ Média Gain:</strong> <span>R$ ${formatMoney(trades.filter(t => t.gain > 0).reduce((a, b) => a + b.gain, 0) / (trades.filter(t => t.gain > 0).length || 1))}</span></div>
                    <div class="stat-item"><strong>❌ Média Loss:</strong> <span>R$ ${formatMoney(trades.filter(t => t.loss > 0).reduce((a, b) => a + b.loss, 0) / (trades.filter(t => t.loss > 0).length || 1))}</span></div>
                    <div class="stat-item"><strong>🏆 Fator Lucro:</strong> <span>${(totalGain / (totalLoss || 1)).toFixed(2).replace('.', ',')}</span></div>
                    <div class="stat-item"><strong>📅 Melhor Trade:</strong> <span>${trades.length > 0 ? (trades.reduce((a, b) => a.lp > b.lp ? a : b).lp >= 0 ? '+' : '') + trades.reduce((a, b) => a.lp > b.lp ? a : b).lp.toFixed(2).replace('.', ',') + '%' : '—'}</span></div>
                </div>
            </div>
            
            <h2 style="font-size: 18px; margin-bottom: 16px;">📋 Histórico de Operações</h2>
            <div class="table-container">
                <table>
                    <thead>
                        <tr>
                            <th>Data</th>
                            <th>Capital Inicial</th>
                            <th>Gain</th>
                            <th>Loss</th>
                            <th>Capital Final</th>
                            <th>L/P</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${trades.length > 0 ? trades.map(trade => `
                            <tr>
                                <td>${formatDate(trade.date)}</td>
                                <td>R$ ${formatMoney(trade.initialCapital)}</td>
                                <td class="${trade.gain > 0 ? 'positive-text' : ''}">R$ ${formatMoney(trade.gain)}</td>
                                <td class="${trade.loss > 0 ? 'negative-text' : ''}">R$ ${formatMoney(trade.loss)}</td>
                                <td>R$ ${formatMoney(trade.finalCapital)}</td>
                                <td class="${trade.lp >= 0 ? 'positive-text' : 'negative-text'}">${trade.lp >= 0 ? '+' : ''}${trade.lp.toFixed(2).replace('.', ',')}%</td>
                            </tr>
                        `).join('') : `
                            <tr>
                                <td colspan="6" style="text-align: center; padding: 40px;">
                                    <i class="fas fa-chart-line"></i> Nenhum trade registrado
                                </td>
                            </tr>
                        `}
                    </tbody>
                </table>
            </div>
            
            <div class="footer">
                <p>Nexus Trader Dashboard - Relatório gerado automaticamente</p>
                <p>© 2024 Nexus Trader - Gestão profissional de Day Trade</p>
            </div>
        </body>
        </html>
    `;

    // Criar uma nova janela para impressão (que permite salvar como PDF)
    const printWindow = window.open('', '_blank');
    printWindow.document.write(pdfContent);
    printWindow.document.close();

    // Aguardar o carregamento do conteúdo e abrir o diálogo de impressão
    printWindow.onload = function () {
        printWindow.print();
        toast.success('Relatório PDF gerado com sucesso! 🖨️');
    };
}

function exportAsTXT() {
    if (!initialCapital && trades.length === 0) {
        toast.warning('Não há dados para exportar!');
        return;
    }

    // Calcular métricas
    const totalGain = trades.reduce((sum, t) => sum + (t.gain || 0), 0);
    const totalLoss = trades.reduce((sum, t) => sum + (t.loss || 0), 0);
    const finalCapital = trades.length > 0 ? trades[trades.length - 1].finalCapital : initialCapital;
    const overallLP = initialCapital > 0 ? ((finalCapital - initialCapital) / initialCapital * 100) : 0;
    const netProfit = totalGain - totalLoss;
    
    const winningTrades = trades.filter(t => (t.gain || 0) > (t.loss || 0));
    const losingTrades = trades.filter(t => (t.loss || 0) > (t.gain || 0));
    const winRate = trades.length > 0 ? (winningTrades.length / trades.length) * 100 : 0;
    const totalWins = winningTrades.length;
    const totalLosses = losingTrades.length;
    
    const avgWin = winningTrades.length > 0 ? winningTrades.reduce((sum, t) => sum + (t.gain || 0), 0) / winningTrades.length : 0;
    const avgLoss = losingTrades.length > 0 ? losingTrades.reduce((sum, t) => sum + (t.loss || 0), 0) / losingTrades.length : 0;
    const profitFactor = totalLoss > 0 ? totalGain / totalLoss : totalGain > 0 ? totalGain : 0;
    const avgTradeRatio = avgLoss > 0 ? avgWin / avgLoss : 0;
    
    const maxGain = trades.length > 0 ? Math.max(...trades.map(t => t.gain || 0)) : 0;
    const maxLoss = trades.length > 0 ? Math.max(...trades.map(t => t.loss || 0)) : 0;
    
    // Calcular sequências
    let currentWinStreak = 0, maxWinStreak = 0, currentLossStreak = 0, maxLossStreak = 0;
    trades.forEach(trade => {
        if ((trade.gain || 0) > (trade.loss || 0)) {
            currentWinStreak++;
            currentLossStreak = 0;
            maxWinStreak = Math.max(maxWinStreak, currentWinStreak);
        } else {
            currentLossStreak++;
            currentWinStreak = 0;
            maxLossStreak = Math.max(maxLossStreak, currentLossStreak);
        }
    });
    
    // Calcular drawdown
    let peak = initialCapital;
    let maxDrawdown = 0;
    let maxDrawdownAmount = 0;
    trades.forEach(trade => {
        const finalCap = trade.finalCapital || initialCapital;
        if (finalCap > peak) peak = finalCap;
        const drawdown = peak - finalCap;
        if (drawdown > maxDrawdownAmount) {
            maxDrawdownAmount = drawdown;
            maxDrawdown = peak > 0 ? (drawdown / peak) * 100 : 0;
        }
    });
    
    // Calcular patrimônio máximo
    const maxEquity = Math.max(initialCapital, ...trades.map(t => t.finalCapital || initialCapital));
    
    // Calcular drawdown trade a trade
    let tradeDrawdown = 0;
    let tradePeak = initialCapital;
    let maxTradeDrawdown = 0;
    let maxTradeDrawdownPercent = 0;
    trades.forEach(trade => {
        const tradeResult = (trade.gain || 0) - (trade.loss || 0);
        const newCapital = tradePeak + tradeResult;
        if (newCapital > tradePeak) tradePeak = newCapital;
        const drawdownTrade = tradePeak - newCapital;
        if (drawdownTrade > maxTradeDrawdown) {
            maxTradeDrawdown = drawdownTrade;
            maxTradeDrawdownPercent = tradePeak > 0 ? (drawdownTrade / tradePeak) * 100 : 0;
        }
    });
    
    // Formatar números com cores (V = verde, VO = vermelho)
    function formatWithColor(value, isPositive = null) {
        const num = Math.abs(value).toFixed(2);
        if ((isPositive === true) || (isPositive === null && value > 0)) {
            return `\x1b[32m${num}\x1b[0m`; // Verde
        } else if ((isPositive === false) || (isPositive === null && value < 0)) {
            return `\x1b[31m${num}\x1b[0m`; // Vermelho
        }
        return num;
    }
    
    function formatV(value) {
        return `\x1b[32mV ${Math.abs(value).toFixed(2)}\x1b[0m`;
    }
    
    function formatVO(value) {
        return `\x1b[31mVO ${Math.abs(value).toFixed(2)}\x1b[0m`;
    }
    
    // Texto do relatório (sem cores para compatibilidade com TXT simples)
    let textContent = `====================================================================================
                    NEXUS TRADER DASHBOARD - RELATÓRIO       📅 ${new Date().toLocaleString('pt-BR')}
====================================================================================
    
====================================================================================
                               📊 RESUMO DE PERFORMANCE
====================================================================================    
`;

    textContent += `
Saldo Líquido Total                ${netProfit.toFixed(2).padStart(10)}    Saldo Total                      ${netProfit >= 0 ? 'V ' : 'VO '}${Math.abs(netProfit).toFixed(2)}
Lucro Bruto                        ${totalGain.toFixed(2).padStart(10)}    Prejuízo Bruto                   VO ${totalLoss.toFixed(2).padStart(10)}
Fator de Lucro                     ${profitFactor.toFixed(2).padStart(10)}


Número Total de Operações          ${trades.length.toString().padStart(10)}    Percentual de Operações Vencedoras   ${winRate.toFixed(2)}%
Operações Vencedoras               ${totalWins.toString().padStart(10)}    Operações Perdedoras                    ${totalLosses}


Média de Lucro/Prejuizo            ${avgTradeRatio.toFixed(2).padStart(10)}    Razão Média Lucro/Média Prejuízo      ${avgTradeRatio.toFixed(2)}
Média de Operações Vencedoras      ${avgWin.toFixed(2).padStart(10)}    Média de Operações Perdedoras      VO ${avgLoss.toFixed(2)}
Maior Operação Vencedora           ${maxGain.toFixed(2).padStart(10)}    Maior Operação Perdedora           VO ${maxLoss.toFixed(2)}
Maior Sequência Vencedora          ${maxWinStreak.toString().padStart(10)}    Maior Sequência Perdedora                ${maxLossStreak}
Média de tempo em Op. Vencedoras   ${'.'.padStart(10)}    Média de tempo em Op.Perdedoras          ${'.'.padStart(10)}
Média de tempo em Operações        ${'.'.padStart(10)}`;

    textContent += `

Retorno no Capital Inicial         ${overallLP.toFixed(2)}%    
Patrimônimo Máximo                 ${maxEquity.toFixed(2).padStart(10)}

Declínio Máximo (Topo ao Fundo)            Declínio Máximo (Trade a Trade)
Valor                              ${maxDrawdownAmount.toFixed(2).padStart(10)}    Valor                            VO ${maxTradeDrawdown.toFixed(2)}
Drawdown como % do Saldo Total     ${maxDrawdown.toFixed(2)}%    Drawdown como % do Saldo Total      ${maxTradeDrawdownPercent.toFixed(2)}%


====================================================================================
                               FIM DO RELATÓRIO
                         Nexus Trader Dashboard - v2.0.0
====================================================================================
`;
    
    // Criar arquivo TXT
    const blob = new Blob([textContent], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    
    const now = new Date();
    const dateStr = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
    const timeStr = `${String(now.getHours()).padStart(2, '0')}${String(now.getMinutes()).padStart(2, '0')}`;
    a.download = `nexus-trader-relatorio-${dateStr}_${timeStr}.txt`;
    
    a.click();
    URL.revokeObjectURL(url);
    
    toast.success('Relatório exportado com sucesso! 📄');
}

function exportAsPDF() {
    if (!initialCapital && trades.length === 0) {
        toast.warning('Não há dados para exportar!');
        return;
    }

    const totalGain = trades.reduce((sum, t) => sum + t.gain, 0);
    const totalLoss = trades.reduce((sum, t) => sum + t.loss, 0);
    const finalCapital = trades.length > 0 ? trades[trades.length - 1].finalCapital : initialCapital;
    const overallLP = initialCapital > 0 ? ((finalCapital - initialCapital) / initialCapital * 100) : 0;

    // Criar conteúdo HTML para impressão
    const printContent = `
        <!DOCTYPE html>
        <html>
        <head>
            <meta charset="UTF-8">
            <title>Nexus Trader - Relatório</title>
            <style>
                * {
                    margin: 0;
                    padding: 0;
                    box-sizing: border-box;
                }
                body {
                    font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
                    padding: 40px;
                    color: #1e293b;
                    background: white;
                }
                h1 {
                    color: #3b82f6;
                    border-bottom: 3px solid #3b82f6;
                    padding-bottom: 12px;
                    margin-bottom: 20px;
                }
                .header {
                    text-align: center;
                    margin-bottom: 30px;
                }
                .header p {
                    color: #64748b;
                    margin-top: 8px;
                }
                .summary {
                    background: #f8fafc;
                    padding: 24px;
                    border-radius: 16px;
                    margin-bottom: 30px;
                    border: 1px solid #e2e8f0;
                }
                .summary h3 {
                    margin-bottom: 16px;
                    color: #0f172a;
                }
                .summary-grid {
                    display: grid;
                    grid-template-columns: repeat(2, 1fr);
                    gap: 12px;
                }
                .summary-item {
                    display: flex;
                    justify-content: space-between;
                    padding: 8px 0;
                    border-bottom: 1px solid #e2e8f0;
                }
                .summary-item strong {
                    color: #475569;
                }
                .summary-item span {
                    font-weight: 600;
                    color: #0f172a;
                }
                table {
                    width: 100%;
                    border-collapse: collapse;
                    margin-top: 20px;
                    font-size: 13px;
                }
                th, td {
                    border: 1px solid #e2e8f0;
                    padding: 10px 12px;
                    text-align: right;
                }
                th {
                    background: #f1f5f9;
                    color: #0f172a;
                    font-weight: 600;
                    text-align: center;
                }
                td:first-child, th:first-child {
                    text-align: left;
                }
                .positive {
                    color: #22c55e;
                    font-weight: 600;
                }
                .negative {
                    color: #ef4444;
                    font-weight: 600;
                }
                .footer {
                    text-align: center;
                    margin-top: 40px;
                    padding-top: 20px;
                    border-top: 1px solid #e2e8f0;
                    font-size: 11px;
                    color: #94a3b8;
                }
                @media print {
                    body {
                        padding: 20px;
                    }
                    .no-print {
                        display: none;
                    }
                }
            </style>
        </head>
        <body>
            <div class="header">
                <h1>📊 Nexus Trader Dashboard</h1>
                <p>Relatório de Operações - ${new Date().toLocaleString('pt-BR')}</p>
            </div>
            
            <div class="summary">
                <h3>📈 Resumo Geral</h3>
                <div class="summary-grid">
                    <div class="summary-item"><strong>💰 Capital Inicial:</strong> <span>R$ ${formatMoney(initialCapital)}</span></div>
                    <div class="summary-item"><strong>📈 Gain Total:</strong> <span class="positive">R$ ${formatMoney(totalGain)}</span></div>
                    <div class="summary-item"><strong>📉 Loss Total:</strong> <span class="negative">R$ ${formatMoney(totalLoss)}</span></div>
                    <div class="summary-item"><strong>🎯 Capital Final:</strong> <span>R$ ${formatMoney(finalCapital)}</span></div>
                    <div class="summary-item"><strong>📊 Total de Trades:</strong> <span>${trades.length}</span></div>
                    <div class="summary-item"><strong>📈 L/P Geral:</strong> <span class="${overallLP >= 0 ? 'positive' : 'negative'}">${overallLP >= 0 ? '+' : ''}${overallLP >= 0 ? '+' : ''}${overallLP.toFixed(2)}%</span></div>
                </div>
            </div>
            
            <h3>📋 Histórico de Operações</h3>
            <table>
                <thead>
                    <tr>
                        <th>Data</th>
                        <th>Capital Inicial</th>
                        <th>Gain</th>
                        <th>Loss</th>
                        <th>Capital Final</th>
                        <th>L/P</th>
                    </tr>
                </thead>
                <tbody>
                    ${trades.map(trade => `
                        <tr>
                            <td>${formatDate(trade.date)}</td>
                            <td>R$ ${formatMoney(trade.initialCapital)}</td>
                            <td class="${trade.gain > 0 ? 'positive' : ''}">R$ ${formatMoney(trade.gain)}</td>
                            <td class="${trade.loss > 0 ? 'negative' : ''}">R$ ${formatMoney(trade.loss)}</td>
                            <td>R$ ${formatMoney(trade.finalCapital)}</td>
                            <td class="${trade.lp >= 0 ? 'positive' : 'negative'}">${trade.lp >= 0 ? '+' : ''}${trade.lp.toFixed(2).replace('.', ',')}%</td>
                        </tr>
                    `).join('')}
                </tbody>
            </table>
            
            <div class="footer">
                <p>Nexus Trader Dashboard - Relatório gerado automaticamente em ${new Date().toLocaleString('pt-BR')}</p>
                <p>© Nexus Trader - Gestão profissional de Day Trade</p>
            </div>
        </body>
        </html>
    `;

    // Abrir janela de impressão (permite salvar como PDF)
    const printWindow = window.open('', '_blank');
    printWindow.document.write(printContent);
    printWindow.document.close();
    printWindow.print();

    toast.success('Relatório aberto para impressão/PDF! 🖨️');
}

function importData(file) {
    const reader = new FileReader();
    reader.onload = function (e) {
        try {
            const data = JSON.parse(e.target.result);

            if (!data.hasOwnProperty('trades') || !data.hasOwnProperty('initialCapital')) {
                toast.error('Arquivo inválido!');
                return;
            }

            initialCapital = data.initialCapital;
            currentCapital = data.currentCapital || initialCapital;
            trades = data.trades || [];

            saveToLocalStorage();
            updateDashboard();

            if (initialCapital > 0) {
                document.getElementById('initialCapitalSection').style.display = 'none';
                document.getElementById('tradesSection').style.display = 'block';
            }

            toast.success(`${trades.length} trades importados com sucesso!`);
        } catch (error) {
            toast.error('Erro ao importar arquivo.');
        }
    };
    reader.readAsText(file);
}

// ============================================
// FIREBASE SYNC
// ============================================
async function syncToFirebase() {
    if (typeof database === 'undefined') return;

    const userId = getCurrentUserId();  // Usa a mesma função!
    if (!userId) return;

    try {
        await database.ref(`users/${userId}/data`).set({
            initialCapital: initialCapital,
            currentCapital: currentCapital,
            trades: trades,
            lastUpdated: firebase.database.ServerValue.TIMESTAMP
        });
        console.log(`✅ Dados salvos para usuário: ${userId}`);
    } catch (error) {
        console.error('Erro ao sincronizar:', error);
    }
}

async function loadFromFirebase() {
    if (typeof database === 'undefined') return false;

    const userId = getCurrentUserId();  // Usa a mesma função!
    if (!userId) return false;

    try {
        const snapshot = await database.ref(`users/${userId}/data`).once('value');
        const data = snapshot.val();

        if (data) {
            initialCapital = data.initialCapital || 0;
            currentCapital = data.currentCapital || initialCapital;
            trades = data.trades || [];
            saveToLocalStorage();
            updateDashboard();
            return true;
        }
        return false;
    } catch (error) {
        console.error('Erro ao carregar:', error);
        return false;
    }
}

// ============================================
// INICIALIZAÇÃO
// ============================================

async function init() {
    setCurrentDate();
    setupInputs();
    setupGoals();
    displayUserInfo();
    setupAvatarMenu();

    const hasFirebaseData = await loadFromFirebase();
    if (!hasFirebaseData) loadFromLocalStorage();

    updateDashboard();

    if (initialCapital > 0) {
        document.getElementById('initialCapitalSection').style.display = 'none';
        document.getElementById('registerTradeSection').style.display = 'block';
    }

    const setCapitalBtn = document.getElementById('setCapitalBtn');

    if (setCapitalBtn) {
        setCapitalBtn.addEventListener('click', setInitialCapital);
    }

    const addBtn = document.getElementById('addBtn');

    if (addBtn) {
        addBtn.addEventListener('click', addTrade);
    }

    const resetDataBtn = document.getElementById('resetDataBtn');
    if (resetDataBtn) {
        resetDataBtn.addEventListener('click', resetAllData);
    }

    const exportTxtBtn = document.getElementById('exportTxtBtn');
    if (exportTxtBtn) {
        exportTxtBtn.addEventListener('click', exportAsTXT);
    }

    const exportPdfBtn = document.getElementById('exportPdfBtn');
    if (exportPdfBtn) {
        exportPdfBtn.addEventListener('click', exportAsPDF);
    }


    const syncBtn = document.getElementById('forceSyncBtn');
    if (syncBtn) syncBtn.addEventListener('click', syncToFirebase);

    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            currentPeriod = parseInt(btn.getAttribute('data-period'));
            updateChart();
        });
    });

    setTimeout(() => {
        if (initialCapital > 0) toast.success(`Bem-vindo! Capital: R$ ${formatMoney(currentCapital)}`);
        else toast.info('Bem-vindo! Configure seu Capital Inicial para começar.');
    }, 500);

    // Configurar sistema de metas
    if (typeof setupGoals === 'function') {
        setTimeout(() => {
            setupGoals();
        }, 300);
    }
}

document.addEventListener('DOMContentLoaded', init);