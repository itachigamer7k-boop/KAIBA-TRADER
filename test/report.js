// ============================================
// RELATÓRIO PROFISSIONAL - NEXUS TRADER
// Estilo Vector Nelogica
// ============================================

// Funções auxiliares seguras
function safeFormatMoney(value) {
    if (typeof window.formatMoney === 'function') {
        return window.formatMoney(value);
    }
    if (value === undefined || value === null || isNaN(value)) return "0.00";
    return value.toFixed(2);
}

function safeFormatDate(dateStr, short = false) {
    if (typeof window.formatDate === 'function') {
        return window.formatDate(dateStr, short);
    }
    if (!dateStr) return "";
    let parts = dateStr.split("-");
    if (short) return `${parts[2]}/${parts[1]}`;
    return `${parts[2]}/${parts[1]}/${parts[0]}`;
}

function safeToast(message, type = 'info') {
    if (typeof toast !== 'undefined' && toast[type]) {
        toast[type](message);
    } else {
        alert(message);
    }
}

// Buscar trades de todas as fontes possíveis
function getSafeTrades() {

    if (typeof window.trades === 'function') {
        return window.trades();
    }

    if (Array.isArray(window.trades)) {
        return window.trades;
    }

    return [];
}

function loadReportSection() {
    const container = document.getElementById('reportSection');
    if (!container) return;

    // Forçar atualização dos dados mais recentes


    // Garantir que temos um array de trades
    const trades = getSafeTrades();
    const initialCapital =
        typeof window.initialCapital === 'function'
            ? window.initialCapital()
            : (window.initialCapital || 0);

    console.log('📊 Relatório - Trades encontrados:', trades.length);
    console.log('📊 Relatório - Trades:', trades);

    // Se não há trades, mostrar mensagem
    if (trades.length === 0) {
        container.innerHTML = `
            <div style="text-align: center; padding: 3rem; background: rgba(18,25,45,0.5); border-radius: 24px;">
                <i class="fas fa-chart-line" style="font-size: 3rem; color: #3b82f6;"></i>
                <h3 style="margin-top: 1rem;">Nenhum trade registrado</h3>
                <p style="color: #8ca3cf;">Adicione seus trades no Dashboard para gerar relatórios.</p>
                <button onclick="window.navigateTo('dashboard')" class="btn-report" style="margin-top: 1rem; background: linear-gradient(95deg, #2563eb, #4f46e5); border: none; padding: 0.7rem 1.5rem; border-radius: 40px; color: white; cursor: pointer;">
                    <i class="fas fa-arrow-left"></i> Voltar ao Dashboard
                </button>
            </div>
            <style>.btn-report { background: linear-gradient(95deg, #2563eb, #4f46e5); border: none; padding: 0.7rem 1.5rem; border-radius: 40px; color: white; cursor: pointer; }</style>
        `;
        return;
    }

    const currentCapital = typeof window.currentCapital === 'function' ? window.currentCapital() : (trades.length > 0 ? trades[trades.length - 1].finalCapital : initialCapital);
    const totalGain = trades.reduce((sum, t) => sum + (t.gain || 0), 0);
    const totalLoss = trades.reduce((sum, t) => sum + (t.loss || 0), 0);
    const netProfit = totalGain - totalLoss;
    const overallLP = initialCapital > 0 ? (netProfit / initialCapital) * 100 : 0;

    // Calcular métricas avançadas
    const winningTrades = trades.filter(t => (t.gain || 0) > (t.loss || 0));
    const losingTrades = trades.filter(t => (t.loss || 0) > (t.gain || 0));
    const winRate = (winningTrades.length / trades.length) * 100;
    const avgWin = winningTrades.length > 0 ? winningTrades.reduce((sum, t) => sum + (t.gain || 0), 0) / winningTrades.length : 0;
    const avgLoss = losingTrades.length > 0 ? losingTrades.reduce((sum, t) => sum + (t.loss || 0), 0) / losingTrades.length : 0;
    const profitFactor = totalLoss > 0 ? totalGain / totalLoss : totalGain > 0 ? totalGain : 0;

    // Calcular drawdown máximo
    let maxDrawdown = 0;
    let peak = initialCapital;
    let maxDrawdownAmount = 0;
    trades.forEach(trade => {
        const finalCap = trade.finalCapital || initialCapital;
        if (finalCap > peak) peak = finalCap;
        const drawdown = peak > 0 ? ((peak - finalCap) / peak) * 100 : 0;
        if (drawdown > maxDrawdown) {
            maxDrawdown = drawdown;
            maxDrawdownAmount = peak - finalCap;
        }
    });

    // Calcular Sharpe Ratio
    const returns = trades.map(t => ((t.gain || 0) - (t.loss || 0)) / (t.initialCapital || 1));
    const avgReturn = returns.reduce((a, b) => a + b, 0) / (returns.length || 1);
    const variance = returns.map(r => Math.pow(r - avgReturn, 2)).reduce((a, b) => a + b, 0) / (returns.length || 1);
    const stdDev = Math.sqrt(variance);
    const sharpeRatio = stdDev > 0 ? (avgReturn / stdDev) * Math.sqrt(252) : 0;

    // Calcular Recovery Factor
    const recoveryFactor = maxDrawdownAmount > 0 ? netProfit / maxDrawdownAmount : netProfit;

    // Calcular Expectancy
    const expectancy = (winRate / 100 * avgWin) - ((100 - winRate) / 100 * avgLoss);

    // Dados por período
    const now = new Date();
    const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
    const startOfWeek = new Date(now);
    startOfWeek.setDate(now.getDate() - now.getDay());

    const monthlyTrades = trades.filter(t => new Date(t.date) >= startOfMonth);
    const weeklyTrades = trades.filter(t => new Date(t.date) >= startOfWeek);
    const monthlyProfit = monthlyTrades.reduce((sum, t) => sum + (t.gain || 0) - (t.loss || 0), 0);
    const weeklyProfit = weeklyTrades.reduce((sum, t) => sum + (t.gain || 0) - (t.loss || 0), 0);

    // Calcular maior sequência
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

    const uniqueDays = new Set(trades.map(t => t.date)).size;
    const avgTradesPerDay = uniqueDays > 0 ? (trades.length / uniqueDays).toFixed(1) : 0;

    const styles = `
        <style>
            .report-container { max-width: 1200px; margin: 0 auto; animation: fadeInReport 0.5s ease; }
            @keyframes fadeInReport { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
            .report-header { text-align: center; margin-bottom: 2rem; padding: 1.5rem; background: linear-gradient(135deg, rgba(59,130,246,0.1), rgba(139,92,246,0.05)); border-radius: 32px; border: 1px solid rgba(59,130,246,0.3); }
            .report-header h2 { font-size: 1.8rem; background: linear-gradient(135deg, #c084fc, #3b82f6); -webkit-background-clip: text; background-clip: text; color: transparent; display: inline-flex; align-items: center; gap: 10px; }
            .report-date { color: #8ca3cf; font-size: 0.85rem; margin-top: 0.5rem; }
            .summary-cards { display: grid; grid-template-columns: repeat(auto-fit, minmax(165px, 1fr)); gap: 1rem; margin-bottom: 2rem; }
            .summary-card { background: rgba(18,25,45,0.7); backdrop-filter: blur(8px); border-radius: 20px; padding: 1rem; text-align: center; border: 1px solid rgba(59,130,246,0.3); transition: all 0.3s; flex-direction: column;   }
            .summary-card:hover { transform: translateY(-3px); border-color: #3b82f6; }
            .summary-card .card-label { font-size: 0.7rem; text-transform: uppercase; color: #8ca3cf; letter-spacing: 1px; }
            .summary-card .card-value { font-size: 1.5rem; font-weight: 700; margin-top: 0.3rem; }

            .card-value.positive { color: #22c55e; }
            .card-value.negative { color: #ef4444; }
            .report-section { background: rgba(18,25,45,0.5); border-radius: 24px; padding: 1.5rem; margin-bottom: 1.5rem; border: 1px solid rgba(59,130,246,0.2); }
            .report-section h3 { font-size: 1.1rem; margin-bottom: 1rem; padding-bottom: 0.5rem; border-bottom: 1px solid rgba(59,130,246,0.3); display: flex; align-items: center; gap: 8px; color: #cbd5e6; }
            .metrics-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 1rem; }
            .metric-item { display: flex; justify-content: space-between; padding: 0.6rem 0; border-bottom: 1px solid rgba(71,85,105,0.2); }
            .metric-label { color: #8ca3cf; font-size: 0.85rem; }
            .metric-value { font-weight: 600; color: #eef2ff; }
            .metric-value.positive { color: #22c55e; }
            .metric-value.negative { color: #ef4444; }
            .report-table-wrapper { overflow-x: auto; margin-top: 1rem; }
            .report-table { width: 100%; border-collapse: collapse; font-size: 0.8rem; }
            .report-table th { text-align: right; padding: 0.8rem; background: rgba(21,31,52,0.7); color: #b9d0ff; font-weight: 600; border-bottom: 1px solid #2d3a5e; }
            .report-table th:first-child { text-align: left; }
            .report-table td { padding: 0.6rem 0.8rem; border-bottom: 1px solid rgba(45,58,94,0.4); text-align: right; }
            .report-table td:first-child { text-align: left; }
            .gain-cell { color: #22c55e; font-weight: 600; }
            .loss-cell { color: #ef4444; font-weight: 600; }
            .report-actions { display: flex; gap: 1rem; justify-content: flex-end; margin-top: 1.5rem; }
            .btn-report { background: linear-gradient(95deg, #2563eb, #4f46e5); border: none; padding: 0.7rem 1.5rem; border-radius: 40px; color: white; cursor: pointer; transition: all 0.2s; display: inline-flex; align-items: center; gap: 8px; }
            .btn-report:hover { transform: scale(1.02); }
            .btn-print { background: linear-gradient(95deg, #6b7280, #4b5563); }
            @media (max-width: 768px) { .summary-cards { grid-template-columns: repeat(2, 1fr); } .report-table { font-size: 0.7rem; } .report-actions { flex-direction: column; } .btn-report { justify-content: center; } }
        </style>
    `;

    const html = `
        ${styles}
        <div class="report-container">
            <div class="report-header">
                <h2><i class="fas fa-chart-line"></i> Relatório de Performance</h2>
                <div class="report-date">Gerado em: ${new Date().toLocaleString('pt-BR')}</div>
            </div>
            <div class="summary-cards">
                <div class="summary-card"><div class="card-label">💰 Capital Inicial</div><div class="card-value"> ${safeFormatMoney(initialCapital)}</div></div>
                <div class="summary-card"><div class="card-label">🎯 Capital Final</div><div class="card-value"> ${safeFormatMoney(currentCapital)}</div></div>
                <div class="summary-card"><div class="card-label">📈 Resultado Total</div><div class="card-value ${netProfit >= 0 ? 'positive' : 'negative'}">${netProfit >= 0 ? '+' : ''} ${safeFormatMoney(netProfit)}</div></div>
                <div class="summary-card"><div class="card-label">📊 Retorno %</div><div class="card-value ${overallLP >= 0 ? 'positive' : 'negative'}">${overallLP >= 0 ? '+' : ''}${overallLP.toFixed(2)}%</div></div>
                <div class="summary-card"><div class="card-label">✅ Taxa de Acerto</div><div class="card-value positive">${winRate.toFixed(1)}%</div></div>
                <div class="summary-card"><div class="card-label">🏆 Fator Lucro</div><div class="card-value">${profitFactor.toFixed(2)}</div></div>
            </div>
            <div class="report-section">
                <h3><i class="fas fa-chart-bar"></i> Métricas Avançadas</h3>
                <div class="metrics-grid">
                    <div class="metric-item"><span class="metric-label">💰 Média Gain (Win)</span><span class="metric-value positive"> ${safeFormatMoney(avgWin)}</span></div>
                    <div class="metric-item"><span class="metric-label">📉 Média Loss</span><span class="metric-value negative"> ${safeFormatMoney(avgLoss)}</span></div>
                    <div class="metric-item"><span class="metric-label">📊 Expectancy por Trade</span><span class="metric-value ${expectancy >= 0 ? 'positive' : 'negative'}"> ${safeFormatMoney(expectancy)}</span></div>
                    <div class="metric-item"><span class="metric-label">📈 Sharpe Ratio</span><span class="metric-value">${sharpeRatio.toFixed(2)}</span></div>
                    <div class="metric-item"><span class="metric-label">📉 Drawdown Máximo</span><span class="metric-value negative">${maxDrawdown.toFixed(2)}%</span></div>
                    <div class="metric-item"><span class="metric-label">💪 Recovery Factor</span><span class="metric-value">${recoveryFactor.toFixed(2)}</span></div>
                    <div class="metric-item"><span class="metric-label">🏆 Maior Sequência de Wins</span><span class="metric-value positive">${maxWinStreak}</span></div>
                    <div class="metric-item"><span class="metric-label">😓 Maior Sequência de Loss</span><span class="metric-value negative">${maxLossStreak}</span></div>
                    <div class="metric-item"><span class="metric-label">📊 Trades por Dia (médio)</span><span class="metric-value">${avgTradesPerDay}</span></div>
                    <div class="metric-item"><span class="metric-label">🎯 Resultado Mensal</span><span class="metric-value ${monthlyProfit >= 0 ? 'positive' : 'negative'}">${monthlyProfit >= 0 ? '+' : ''} ${safeFormatMoney(monthlyProfit)}</span></div>
                    <div class="metric-item"><span class="metric-label">📅 Resultado Semanal</span><span class="metric-value ${weeklyProfit >= 0 ? 'positive' : 'negative'}">${weeklyProfit >= 0 ? '+' : ''} ${safeFormatMoney(weeklyProfit)}</span></div>
                    <div class="metric-item"><span class="metric-label">📊 Total de Trades</span><span class="metric-value">${trades.length}</span></div>
                </div>
            </div>
            <div class="report-section">
                <h3><i class="fas fa-list-ul"></i> Histórico de Operações</h3>
                <div class="report-table-wrapper">
                    <table class="report-table">
                        <thead><tr><th>Data</th><th>Capital Inicial</th><th>Gain</th><th>Loss</th><th>Capital Final</th><th>L/P</th></td></thead>
                        <tbody>${trades.slice(-20).reverse().map(trade => `
                            <tr>
                                <td>${safeFormatDate(trade.date)}</td>
                                <td> ${safeFormatMoney(trade.initialCapital)}</td>
                                <td class="gain-cell"> ${safeFormatMoney(trade.gain)}</td>
                                <td class="loss-cell"> ${safeFormatMoney(trade.loss)}</td>
                                <td> ${safeFormatMoney(trade.finalCapital)}</td>
                                <td class="${trade.lp >= 0 ? 'gain-cell' : 'loss-cell'}">${trade.lp >= 0 ? '+' : ''}${trade.lp.toFixed(2)}%</td>
                            </tr>
                        `).join('')}</tbody>
                    </table>
                </div>
            </div>
            <div class="report-actions">
                <button class="btn-report btn-print" onclick="window.printReport()"><i class="fas fa-print"></i> Imprimir / Salvar PDF</button>
                <button class="btn-report" onclick="window.exportReportToCSV()"><i class="fas fa-file-excel"></i> Exportar CSV</button>
                <button class="btn-report" onclick="openNelogicaModal()">
                    <i class="fas fa-chart-bar"></i> Relatório Nelogica
                </button>
            </div>
        </div>
    `;

    console.log('Initial Capital:', window.initialCapital());
    console.log('Current Capital:', window.currentCapital());
    console.log('Trades:', getSafeTrades());

    console.log({
        initialCapital,
        currentCapital,
        netProfit,
        overallLP
    });

    container.innerHTML = html;
}

// Função para imprimir o relatório
function printReport() {
    const reportContent = document.getElementById('reportSection').innerHTML;
    const printWindow = window.open('', '_blank');

    printWindow.document.write(`
        <!DOCTYPE html>
        <html>
        <head><title>Relatório Nexus Trader</title><meta charset="UTF-8">
        <style>
            body { font-family: 'Inter', Arial, sans-serif; padding: 40px; color: #1e293b; background: white; }
            .report-header { text-align: center; margin-bottom: 30px; }
            .summary-cards { display: grid; grid-template-columns: repeat(3, 1fr); gap: 15px; margin-bottom: 30px; }
            .summary-card { background: #f8fafc; padding: 15px; border-radius: 12px; text-align: center; }
            .summary-card .card-value { font-size: 1.3rem; font-weight: bold; }
            .positive { color: #22c55e; }
            .negative { color: #ef4444; }
            table { width: 100%; border-collapse: collapse; margin-top: 20px; }
            th, td { border: 1px solid #ddd; padding: 8px; text-align: right; }
            th:first-child, td:first-child { text-align: left; }
            .report-section { margin-bottom: 30px; }
            @media print { body { padding: 20px; } }
        </style>
        </head>
        <body>${reportContent}<script>document.querySelectorAll('.report-actions').forEach(el => el.remove());<\/script></body>
        </html>
    `);

    printWindow.document.close();
    printWindow.print();
}

// Função para exportar CSV
function exportReportToCSV() {
    const trades = getSafeTrades();

    if (trades.length === 0) {
        safeToast('Não há dados para exportar!', 'warning');
        return;
    }

    const headers = ['Data', 'Capital Inicial', 'Gain', 'Loss', 'Capital Final', 'L/P (%)'];
    const rows = trades.map(trade => [
        trade.date,
        trade.initialCapital,
        trade.gain,
        trade.loss,
        trade.finalCapital,
        trade.lp.toFixed(2) + '%'
    ]);

    const csvContent = [headers.join(','), ...rows.map(row => row.join(','))].join('\n');
    const blob = new Blob(["\uFEFF" + csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.href = url;
    link.setAttribute('download', `nexus-trader-relatorio-${new Date().toISOString().slice(0, 19)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    safeToast('Relatório exportado com sucesso!', 'success');
}

// ============================================
// MODAL NELOGICA - RELATÓRIO PROFISSIONAL
// ============================================

function openNelogicaModal() {
    // Calcular métricas
    const trades = getSafeTrades();
    const initialCapital = typeof window.initialCapital === 'function' ? window.initialCapital() : 0;
    const finalCapital = trades.length > 0 ? trades[trades.length - 1]?.finalCapital : initialCapital;
    const totalGain = trades.reduce((sum, t) => sum + (t.gain || 0), 0);
    const totalLoss = trades.reduce((sum, t) => sum + (t.loss || 0), 0);
    const netProfit = totalGain - totalLoss;
    const overallLP = initialCapital > 0 ? (netProfit / initialCapital) * 100 : 0;

    const winningTrades = trades.filter(t => (t.gain || 0) > (t.loss || 0));
    const losingTrades = trades.filter(t => (t.loss || 0) > (t.gain || 0));
    const winRate = trades.length > 0 ? (winningTrades.length / trades.length) * 100 : 0;
    const profitFactor = totalLoss > 0 ? totalGain / totalLoss : totalGain > 0 ? totalGain : 0;

    const avgWin = winningTrades.length > 0 ? winningTrades.reduce((sum, t) => sum + (t.gain || 0), 0) / winningTrades.length : 0;
    const avgLoss = losingTrades.length > 0 ? losingTrades.reduce((sum, t) => sum + (t.loss || 0), 0) / losingTrades.length : 0;
    const avgTradeRatio = avgLoss > 0 ? avgWin / avgLoss : 0;

    const maxGain = trades.length > 0 ? Math.max(...trades.map(t => t.gain || 0)) : 0;
    const maxLoss = trades.length > 0 ? Math.max(...trades.map(t => t.loss || 0)) : 0;

    // Sequências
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

    // Drawdown
    let peak = initialCapital;
    let maxDrawdownAmount = 0;
    let maxDrawdown = 0;
    trades.forEach(trade => {
        const finalCap = trade.finalCapital || initialCapital;
        if (finalCap > peak) peak = finalCap;
        const drawdown = peak - finalCap;
        if (drawdown > maxDrawdownAmount) {
            maxDrawdownAmount = drawdown;
            maxDrawdown = peak > 0 ? (drawdown / peak) * 100 : 0;
        }
    });

    const maxEquity = Math.max(initialCapital, ...trades.map(t => t.finalCapital || initialCapital));

    // Drawdown trade a trade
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

    const modalHtml = `
        <div id="nelogicaModal" class="nelogica-modal">
            <div class="nelogica-modal-content">
                <div class="nelogica-modal-header">
                    <h2>
                        <i class="fas fa-chart-line" style="color: #3b82f6;"></i>
                        Nexus Trader - Relatório de Performance
                    </h2>
                    <button class="nelogica-modal-close" onclick="closeNelogicaModal()">&times;</button>
                </div>
                
                <div class="nelogica-modal-body">
                    <!-- Cabeçalho -->
                    <div class="nelogica-header">
                        <div class="nelogica-date">Gerado em: ${new Date().toLocaleString('pt-BR')}</div>
                        <div class="nelogica-period">Período: Todos os trades</div>
                    </div>
                    
                    <!-- Resumo Performance -->
                    <div class="nelogica-section">
                        <div class="nelogica-section-title">
                            <i class="fas fa-chart-simple"></i>
                            Resumo de Performance
                        </div>
                        <div class="nelogica-grid">
                            <div class="nelogica-card">
                                <div class="nelogica-card-label">Saldo Líquido Total</div>
                                <div class="nelogica-card-value ${netProfit >= 0 ? 'positive' : 'negative'}">
                                    ${netProfit >= 0 ? '+' : ''} ${safeFormatMoney(Math.abs(netProfit))}
                                </div>
                            </div>
                            <div class="nelogica-card">
                                <div class="nelogica-card-label">Saldo Total</div>
                                <div class="nelogica-card-value ${netProfit >= 0 ? 'positive' : 'negative'}">
                                    ${safeFormatMoney(finalCapital)}
                                </div>
                            </div>
                            <div class="nelogica-card">
                                <div class="nelogica-card-label">Retorno %</div>
                                <div class="nelogica-card-value ${overallLP >= 0 ? 'positive' : 'negative'}">
                                    ${overallLP >= 0 ? '+' : ''}${overallLP.toFixed(2)}%
                                </div>
                            </div>
                        </div>
                    </div>
                    
                    <!-- Lucro/Prejuízo -->
                    <div class="nelogica-section">
                        <div class="nelogica-section-title">
                            <i class="fas fa-chart-line"></i>
                            Análise de Lucro/Prejuízo
                        </div>
                        <div class="nelogica-grid">
                            <div class="nelogica-card">
                                <div class="nelogica-card-label">Lucro Bruto</div>
                                <div class="nelogica-card-value positive"> ${safeFormatMoney(totalGain)}</div>
                            </div>
                            <div class="nelogica-card">
                                <div class="nelogica-card-label">Prejuízo Bruto</div>
                                <div class="nelogica-card-value negative"> ${safeFormatMoney(totalLoss)}</div>
                            </div>
                            <div class="nelogica-card">
                                <div class="nelogica-card-label">Fator de Lucro</div>
                                <div class="nelogica-card-value">${profitFactor.toFixed(2)}</div>
                            </div>
                        </div>
                    </div>
                    
                    <!-- Operações -->
                    <div class="nelogica-section">
                        <div class="nelogica-section-title">
                            <i class="fas fa-list-ol"></i>
                            Estatísticas de Operações
                        </div>
                        <div class="nelogica-grid">
                            <div class="nelogica-card">
                                <div class="nelogica-card-label">Número Total de Operações</div>
                                <div class="nelogica-card-value">${trades.length}</div>
                            </div>
                            <div class="nelogica-card">
                                <div class="nelogica-card-label">Percentual de Operações Vencedoras</div>
                                <div class="nelogica-card-value positive">${winRate.toFixed(2)}%</div>
                            </div>
                            <div class="nelogica-card">
                                <div class="nelogica-card-label">Operações Vencedoras</div>
                                <div class="nelogica-card-value positive">${winningTrades.length}</div>
                            </div>
                            <div class="nelogica-card">
                                <div class="nelogica-card-label">Operações Perdedoras</div>
                                <div class="nelogica-card-value negative">${losingTrades.length}</div>
                            </div>
                        </div>
                    </div>
                    
                    <!-- Médias -->
                    <div class="nelogica-section">
                        <div class="nelogica-section-title">
                            <i class="fas fa-calculator"></i>
                            Médias e Extremos
                        </div>
                        <div class="nelogica-grid">
                            <div class="nelogica-card">
                                <div class="nelogica-card-label">Média de Lucro/Prejuízo</div>
                                <div class="nelogica-card-value">${avgTradeRatio.toFixed(2)}</div>
                            </div>
                            <div class="nelogica-card">
                                <div class="nelogica-card-label">Razão Média Lucro/Média Prejuízo</div>
                                <div class="nelogica-card-value">${avgTradeRatio.toFixed(2)}</div>
                            </div>
                            <div class="nelogica-card">
                                <div class="nelogica-card-label">Média de Operações Vencedoras</div>
                                <div class="nelogica-card-value positive">V R$ ${safeFormatMoney(avgWin)}</div>
                            </div>
                            <div class="nelogica-card">
                                <div class="nelogica-card-label">Média de Operações Perdedoras</div>
                                <div class="nelogica-card-value negative"> ${safeFormatMoney(avgLoss)}</div>
                            </div>
                            <div class="nelogica-card">
                                <div class="nelogica-card-label">Maior Operação Vencedora</div>
                                <div class="nelogica-card-value positive"> ${safeFormatMoney(maxGain)}</div>
                            </div>
                            <div class="nelogica-card">
                                <div class="nelogica-card-label">Maior Operação Perdedora</div>
                                <div class="nelogica-card-value negative"> ${safeFormatMoney(maxLoss)}</div>
                            </div>
                            <div class="nelogica-card">
                                <div class="nelogica-card-label">Maior Sequência Vencedora</div>
                                <div class="nelogica-card-value positive">${maxWinStreak}</div>
                            </div>
                            <div class="nelogica-card">
                                <div class="nelogica-card-label">Maior Sequência Perdedora</div>
                                <div class="nelogica-card-value negative">${maxLossStreak}</div>
                            </div>
                        </div>
                    </div>
                    
                    <!-- Drawdown -->
                    <div class="nelogica-section">
                        <div class="nelogica-section-title">
                            <i class="fas fa-chart-line"></i>
                            Drawdown e Patrimônio
                        </div>
                        <div class="nelogica-grid">
                            <div class="nelogica-card">
                                <div class="nelogica-card-label">Patrimônio Máximo</div>
                                <div class="nelogica-card-value positive"> ${safeFormatMoney(maxEquity)}</div>
                            </div>
                            <div class="nelogica-card">
                                <div class="nelogica-card-label">Retorno no Capital Inicial</div>
                                <div class="nelogica-card-value ${overallLP >= 0 ? 'positive' : 'negative'}">${overallLP >= 0 ? '+' : ''}${overallLP.toFixed(2)}%</div>
                            </div>
                            <div class="nelogica-card">
                                <div class="nelogica-card-label">Declínio Máximo (Valor)</div>
                                <div class="nelogica-card-value negative"> ${safeFormatMoney(maxDrawdownAmount)}</div>
                            </div>
                            <div class="nelogica-card">
                                <div class="nelogica-card-label">Declínio Máximo (%)</div>
                                <div class="nelogica-card-value negative">${maxDrawdown.toFixed(2)}%</div>
                            </div>
                            <div class="nelogica-card">
                                <div class="nelogica-card-label">Drawdown Trade a Trade (Valor)</div>
                                <div class="nelogica-card-value negative"> ${safeFormatMoney(maxTradeDrawdown)}</div>
                            </div>
                            <div class="nelogica-card">
                                <div class="nelogica-card-label">Drawdown Trade a Trade (%)</div>
                                <div class="nelogica-card-value negative">${maxTradeDrawdownPercent.toFixed(2)}%</div>
                            </div>
                        </div>
                    </div>
                </div>
                
                <div class="nelogica-modal-footer">
                    <button class="nelogica-btn" onclick="closeNelogicaModal()">
                        <i class="fas fa-times"></i> Fechar
                    </button>
                    <button class="nelogica-btn nelogica-btn-primary" onclick="exportNelogicaReport()">
                        <i class="fas fa-download"></i> Exportar Relatório
                    </button>
                </div>
            </div>
        </div>
    `;

    // Adicionar modal ao body
    document.body.insertAdjacentHTML('beforeend', modalHtml);

    // Adicionar estilos
    addNelogicaStyles();

    // Mostrar modal com animação
    setTimeout(() => {
        const modal = document.getElementById('nelogicaModal');
        if (modal) modal.classList.add('show');
    }, 10);
}

function closeNelogicaModal() {
    const modal = document.getElementById('nelogicaModal');
    if (modal) {
        modal.classList.remove('show');
        setTimeout(() => modal.remove(), 300);
    }
}

function exportNelogicaReport() {
    // Pegar o conteúdo do modal para exportar como TXT
    const modalContent = document.querySelector('.nelogica-modal-body').cloneNode(true);

    // Extrair texto com formatação
    let textContent = `====================================================================================
                    NEXUS TRADER DASHBOARD - RELATÓRIO DE PERFORMANCE
====================================================================================
    
`;

    // Coletar dados do modal
    const sections = modalContent.querySelectorAll('.nelogica-section');
    sections.forEach(section => {
        const title = section.querySelector('.nelogica-section-title')?.innerText || '';
        textContent += `\n${'='.repeat(80)}\n${title}\n${'='.repeat(80)}\n\n`;

        const cards = section.querySelectorAll('.nelogica-card');
        cards.forEach(card => {
            const label = card.querySelector('.nelogica-card-label')?.innerText || '';
            let value = card.querySelector('.nelogica-card-value')?.innerText || '';
            // Remover emojis e caracteres especiais
            value = value.replace(/[^\d,\-+.R$%]/g, '').trim();
            textContent += `${label.padEnd(35)} ${value}\n`;
        });
        textContent += `\n`;
    });

    textContent += `\n${'='.repeat(80)}\n               FIM DO RELATÓRIO\n${'='.repeat(80)}`;

    // Criar arquivo TXT
    const blob = new Blob([textContent], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `nexus-trader-relatorio-nelogica-${new Date().toISOString().slice(0, 19)}.txt`;
    a.click();
    URL.revokeObjectURL(url);

    safeToast('Relatório exportado com sucesso!', 'success');
}

function addNelogicaStyles() {
    if (document.getElementById('nelogica-styles')) return;

    const styles = `
        <style id="nelogica-styles">
            .nelogica-modal {
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                background: rgba(0, 0, 0, 0.85);
                backdrop-filter: blur(8px);
                z-index: 10002;
                display: flex;
                align-items: center;
                justify-content: center;
                opacity: 0;
                visibility: hidden;
                transition: all 0.3s ease;
            }
            .nelogica-modal.show {
                opacity: 1;
                visibility: visible;
            }
            .nelogica-modal-content {
                background: linear-gradient(145deg, #1e293b, #0f172a);
                border-radius: 28px;
                max-width: 900px;
                width: 90%;
                max-height: 85vh;
                overflow: hidden;
                display: flex;
                flex-direction: column;
                border: 1px solid rgba(59, 130, 246, 0.3);
                transform: scale(0.9);
                transition: transform 0.3s ease;
            }
            .nelogica-modal.show .nelogica-modal-content {
                transform: scale(1);
            }
            .nelogica-modal-header {
                display: flex;
                justify-content: space-between;
                align-items: center;
                padding: 1.2rem 1.5rem;
                border-bottom: 1px solid rgba(59, 130, 246, 0.3);
                background: rgba(15, 23, 42, 0.8);
            }
            .nelogica-modal-header h2 {
                font-size: 1.2rem;
                display: flex;
                align-items: center;
                gap: 10px;
                color: #cbd5e6;
            }
            .nelogica-modal-close {
                background: none;
                border: none;
                color: #94a3b8;
                font-size: 1.8rem;
                cursor: pointer;
                transition: all 0.2s;
            }
            .nelogica-modal-close:hover {
                color: #ef4444;
            }
            .nelogica-modal-body {
                flex: 1;
                overflow-y: auto;
                padding: 1.5rem;
            }
            .nelogica-header {
                display: flex;
                justify-content: space-between;
                margin-bottom: 1.5rem;
                padding-bottom: 1rem;
                border-bottom: 1px solid rgba(71, 85, 105, 0.3);
                color: #8ca3cf;
                font-size: 0.8rem;
            }
            .nelogica-section {
                margin-bottom: 1.5rem;
                background: rgba(8, 12, 24, 0.5);
                border-radius: 20px;
                padding: 1rem;
            }
            .nelogica-section-title {
                font-size: 0.9rem;
                font-weight: 600;
                color: #3b82f6;
                margin-bottom: 1rem;
                padding-bottom: 0.5rem;
                border-bottom: 1px solid rgba(59, 130, 246, 0.3);
                display: flex;
                align-items: center;
                gap: 8px;
            }
            .nelogica-grid {
                display: grid;
                grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
                gap: 0.8rem;
            }
            .nelogica-card {
                background: rgba(15, 23, 42, 0.6);
                border-radius: 16px;
                padding: 0.8rem 1rem;
                border-left: 3px solid #3b82f6;
            }
            .nelogica-card-label {
                font-size: 0.7rem;
                text-transform: uppercase;
                color: #8ca3cf;
                letter-spacing: 1px;
                margin-bottom: 0.3rem;
            }
            .nelogica-card-value {
                font-size: 1.2rem;
                font-weight: 700;
                font-family: monospace;
            }
            .nelogica-card-value.positive {
                color: #22c55e;
            }
            .nelogica-card-value.negative {
                color: #ef4444;
            }
            .nelogica-modal-footer {
                display: flex;
                justify-content: flex-end;
                gap: 1rem;
                padding: 1rem 1.5rem;
                border-top: 1px solid rgba(59, 130, 246, 0.3);
                background: rgba(15, 23, 42, 0.8);
            }
            .nelogica-btn {
                background: rgba(100, 116, 139, 0.3);
                border: none;
                padding: 0.6rem 1.2rem;
                border-radius: 40px;
                color: #94a3b8;
                cursor: pointer;
                transition: all 0.2s;
                display: inline-flex;
                align-items: center;
                gap: 6px;
            }
            .nelogica-btn:hover {
                background: rgba(100, 116, 139, 0.5);
            }
            .nelogica-btn-primary {
                background: linear-gradient(95deg, #3b82f6, #8b5cf6);
                color: white;
            }
            .nelogica-btn-primary:hover {
                transform: scale(1.02);
            }
            @media (max-width: 768px) {
                .nelogica-grid {
                    grid-template-columns: 1fr;
                }
                .nelogica-card-value {
                    font-size: 1rem;
                }
            }
        </style>
    `;

    document.head.insertAdjacentHTML('beforeend', styles);
}

// Exportar funções para uso global
window.openNelogicaModal = openNelogicaModal;
window.closeNelogicaModal = closeNelogicaModal;
window.exportNelogicaReport = exportNelogicaReport;

// Inicializar
function setupReport() {
    console.log('📊 Inicializando relatório...');
    // Forçar atualização antes de carregar

    loadReportSection();
}

// Exportar funções
window.setupReport = setupReport;
window.printReport = printReport;
window.exportReportToCSV = exportReportToCSV;