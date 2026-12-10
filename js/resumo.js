// ============================================
// RESUMO / DICAS DAY TRADE - NEXUS TRADER
// CSS EMBUTIDO NO JAVASCRIPT
// ============================================

function loadResumoSection() {
    const container = document.getElementById('resumoSection');
    if (!container) return;
    
    // CSS embutido
    const styles = `
        <style>
            .resumo-container {
                max-width: 1200px;
                margin: 0 auto;
                animation: fadeInResumo 0.5s ease;
            }
            
            @keyframes fadeInResumo {
                from { opacity: 0; transform: translateY(20px); }
                to { opacity: 1; transform: translateY(0); }
            }
            
            /* Header */
            .resumo-header {
                text-align: center;
                margin-bottom: 2rem;
            }
            
            .resumo-header h2 {
                font-size: 2rem;
                background: linear-gradient(135deg, #c084fc, #3b82f6);
                -webkit-background-clip: text;
                background-clip: text;
                color: transparent;
                display: inline-flex;
                align-items: center;
                gap: 12px;
            }
            
            .resumo-header p {
                color: #8ca3cf;
                margin-top: 0.5rem;
            }
            
            /* Cards de Dicas */
            .tips-grid {
                display: grid;
                grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
                gap: 1.5rem;
                margin-bottom: 2rem;
            }
            
            .tip-card {
                background: rgba(18, 25, 45, 0.7);
                backdrop-filter: blur(10px);
                border-radius: 24px;
                padding: 1.5rem;
                border: 1px solid rgba(59, 130, 246, 0.3);
                transition: all 0.3s ease;
                cursor: pointer;
                position: relative;
                overflow: hidden;
            }
            
            .tip-card:hover {
                transform: translateY(-5px);
                border-color: #3b82f6;
                box-shadow: 0 10px 30px -10px rgba(59, 130, 246, 0.3);
            }
            
            .tip-card::before {
                content: '';
                position: absolute;
                top: 0;
                left: 0;
                width: 4px;
                height: 100%;
                background: linear-gradient(180deg, #3b82f6, #c084fc);
            }
            
            .tip-icon {
                width: 50px;
                height: 50px;
                background: linear-gradient(135deg, #3b82f6, #8b5cf6);
                border-radius: 16px;
                display: flex;
                align-items: center;
                justify-content: center;
                margin-bottom: 1rem;
                font-size: 1.5rem;
                color: white;
            }
            
            .tip-card h3 {
                font-size: 1.2rem;
                margin-bottom: 0.8rem;
                color: #cbd5e6;
            }
            
            .tip-card p {
                color: #94a3b8;
                font-size: 0.85rem;
                line-height: 1.5;
                margin-bottom: 1rem;
            }
            
            .tip-badge {
                display: inline-block;
                background: rgba(34, 197, 94, 0.2);
                color: #4ade80;
                padding: 0.2rem 0.8rem;
                border-radius: 20px;
                font-size: 0.7rem;
                font-weight: 600;
            }
            
            .tip-badge.warning {
                background: rgba(245, 158, 11, 0.2);
                color: #fbbf24;
            }
            
            .tip-badge.danger {
                background: rgba(239, 68, 68, 0.2);
                color: #f87171;
            }
            
            /* Cards de Estatísticas */
            .stats-resumo {
                display: grid;
                grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
                gap: 1rem;
                margin-bottom: 2rem;
            }
            
            .stat-resumo-card {
                background: linear-gradient(135deg, rgba(59, 130, 246, 0.15), rgba(139, 92, 246, 0.1));
                border-radius: 20px;
                padding: 1.2rem;
                text-align: center;
                border: 1px solid rgba(59, 130, 246, 0.2);
                transition: all 0.3s ease;
            }
            
            .stat-resumo-card:hover {
                transform: scale(1.02);
                border-color: #3b82f6;
            }
            
            .stat-value {
                font-size: 2rem;
                font-weight: 700;
                color: #3b82f6;
                font-family: monospace;
            }
            
            .stat-label {
                font-size: 0.7rem;
                color: #8ca3cf;
                text-transform: uppercase;
                letter-spacing: 1px;
                margin-top: 0.3rem;
            }
            
            /* Checklist Diário */
            .checklist-container {
                background: rgba(18, 25, 45, 0.7);
                backdrop-filter: blur(10px);
                border-radius: 24px;
                padding: 1.5rem;
                border: 1px solid rgba(59, 130, 246, 0.3);
                margin-bottom: 1.5rem;
            }
            
            .checklist-container h3 {
                display: flex;
                align-items: center;
                gap: 10px;
                margin-bottom: 1rem;
                color: #cbd5e6;
            }
            
            .checklist-item {
                display: flex;
                align-items: center;
                gap: 12px;
                padding: 0.8rem;
                background: rgba(15, 23, 42, 0.5);
                border-radius: 12px;
                margin-bottom: 0.8rem;
                cursor: pointer;
                transition: all 0.2s;
            }
            
            .checklist-item:hover {
                background: rgba(59, 130, 246, 0.1);
            }
            
            .checklist-item input {
                width: 20px;
                height: 20px;
                cursor: pointer;
                accent-color: #22c55e;
            }
            
            .checklist-item label {
                flex: 1;
                cursor: pointer;
                color: #cbd5e6;
                font-size: 0.85rem;
            }
            
            .checklist-item.checked label {
                text-decoration: line-through;
                color: #4ade80;
            }
            
            /* Citação do Dia */
            .quote-card {
                background: linear-gradient(135deg, rgba(139, 92, 246, 0.15), rgba(59, 130, 246, 0.1));
                border-radius: 24px;
                padding: 1.5rem;
                text-align: center;
                border: 1px solid rgba(139, 92, 246, 0.3);
                margin-bottom: 1.5rem;
            }
            
            .quote-text {
                font-size: 1rem;
                font-style: italic;
                color: #cbd5e6;
                line-height: 1.5;
                margin-bottom: 0.8rem;
            }
            
            .quote-author {
                color: #8ca3cf;
                font-size: 0.8rem;
            }
            
            .quote-author i {
                color: #f59e0b;
                margin-right: 4px;
            }
            
            /* Responsivo */
            @media (max-width: 768px) {
                .tips-grid {
                    grid-template-columns: 1fr;
                }
                
                .stats-resumo {
                    grid-template-columns: repeat(2, 1fr);
                }
            }
        </style>
    `;
    
    // HTML da seção
    const html = `
        ${styles}
        
        <div class="resumo-container">
            <div class="resumo-header">
                <h2>
                    <i class="fas fa-graduation-cap"></i>
                    Resumo do Day Trader
                </h2>
                <p>Dicas, estatísticas e checklist para melhorar sua performance</p>
            </div>
            
            <!-- Cards de Estatísticas do Trader -->
            <div class="stats-resumo" id="statsResumo">
                <div class="stat-resumo-card">
                    <div class="stat-value" id="statWinRate">0%</div>
                    <div class="stat-label">Taxa de Acerto</div>
                </div>
                <div class="stat-resumo-card">
                    <div class="stat-value" id="statProfitFactor">0</div>
                    <div class="stat-label">Fator Lucro</div>
                </div>
                <div class="stat-resumo-card">
                    <div class="stat-value" id="statAvgRR">0:1</div>
                    <div class="stat-label">R/R Médio</div>
                </div>
                <div class="stat-resumo-card">
                    <div class="stat-value" id="statMaxDrawdown">0%</div>
                    <div class="stat-label">Drawdown Máx</div>
                </div>
            </div>
            
            <!-- Cards de Dicas -->
            <div class="tips-grid">
                <div class="tip-card" onclick="showTipDetail(1)">
                    <div class="tip-icon"><i class="fas fa-brain"></i></div>
                    <h3>🧠 Psicologia do Trading</h3>
                    <p>80% do sucesso no trading é psicológico. Controle suas emoções: medo e ganância são seus piores inimigos.</p>
                    <span class="tip-badge">Essencial</span>
                </div>
                
                <div class="tip-card" onclick="showTipDetail(2)">
                    <div class="tip-icon"><i class="fas fa-chart-line"></i></div>
                    <h3>📊 Gestão de Risco</h3>
                    <p>Nunca arrisque mais que 1-2% do seu capital por trade. Use stop loss sempre!</p>
                    <span class="tip-badge warning">Importante</span>
                </div>
                
                <div class="tip-card" onclick="showTipDetail(3)">
                    <div class="tip-icon"><i class="fas fa-book"></i></div>
                    <h3>📝 Mantenha um Diário</h3>
                    <p>Registre todos os seus trades. Anote emoções, estratégias e lições aprendidas.</p>
                    <span class="tip-badge">Dica de Ouro</span>
                </div>
                
                <div class="tip-card" onclick="showTipDetail(4)">
                    <div class="tip-icon"><i class="fas fa-chart-simple"></i></div>
                    <h3>📈 Backtest</h3>
                    <p>Teste suas estratégias antes de usar dinheiro real. Histórico não garante futuro, mas ajuda.</p>
                    <span class="tip-badge">Avançado</span>
                </div>
                
                <div class="tip-card" onclick="showTipDetail(5)">
                    <div class="tip-icon"><i class="fas fa-clock"></i></div>
                    <h3>⏰ Horários de Mercado</h3>
                    <p>Os melhores horários para day trade são: abertura (10-12h) e após o almoço (14-16h).</p>
                    <span class="tip-badge warning">Dica</span>
                </div>
                
                <div class="tip-card" onclick="showTipDetail(6)">
                    <div class="tip-icon"><i class="fas fa-shield-alt"></i></div>
                    <h3>🛡️ Disciplina</h3>
                    <p>Siga seu plano de trading. Não entre em trades por emoção ou FOMO (medo de perder oportunidade).</p>
                    <span class="tip-badge danger">Crítico</span>
                </div>
            </div>
            
            <!-- Checklist Diário -->
            <div class="checklist-container">
                <h3><i class="fas fa-check-circle"></i> Checklist Pré-Trade</h3>
                <div id="checklistItems">
                    <div class="checklist-item" data-id="1">
                        <input type="checkbox" id="check1">
                        <label for="check1">✅ Definiu stop loss?</label>
                    </div>
                    <div class="checklist-item" data-id="2">
                        <input type="checkbox" id="check2">
                        <label for="check2">✅ Calculou o risco/recompensa (R:R)?</label>
                    </div>
                    <div class="checklist-item" data-id="3">
                        <input type="checkbox" id="check3">
                        <label for="check3">✅ Verificou o cenário macroeconômico?</label>
                    </div>
                    <div class="checklist-item" data-id="4">
                        <input type="checkbox" id="check4">
                        <label for="check4">✅ Está seguindo sua estratégia?</label>
                    </div>
                    <div class="checklist-item" data-id="5">
                        <input type="checkbox" id="check5">
                        <label for="check5">✅ Está emocionalmente estável?</label>
                    </div>
                </div>
            </div>
            
            <!-- Citação do Dia -->
            <div class="quote-card">
                <div class="quote-text">
                    <i class="fas fa-quote-left" style="color: #3b82f6; margin-right: 8px;"></i>
                    "O mercado é um dispositivo para transferir dinheiro dos impacientes para os pacientes."
                </div>
                <div class="quote-author">
                    <i class="fas fa-user-circle"></i> Warren Buffett
                </div>
            </div>
        </div>
    `;
    
    container.innerHTML = html;
    
    // Carregar estatísticas do dashboard
    updateResumoStats();
    
    // Carregar checklist salvo
    loadChecklist();
    
    // Adicionar eventos aos checkboxes
    document.querySelectorAll('.checklist-item input').forEach(checkbox => {
        checkbox.addEventListener('change', function() {
            const item = this.closest('.checklist-item');
            if (this.checked) {
                item.classList.add('checked');
            } else {
                item.classList.remove('checked');
            }
            saveChecklist();
        });
    });
}

// Atualizar estatísticas do resumo
function updateResumoStats() {
    const trades = window.trades || [];
    
    if (trades.length === 0) {
        document.getElementById('statWinRate').innerHTML = '0%';
        document.getElementById('statProfitFactor').innerHTML = '0';
        document.getElementById('statAvgRR').innerHTML = '0:1';
        document.getElementById('statMaxDrawdown').innerHTML = '0%';
        return;
    }
    
    // Taxa de Acerto
    const winningTrades = trades.filter(t => t.gain > t.loss).length;
    const winRate = (winningTrades / trades.length) * 100;
    document.getElementById('statWinRate').innerHTML = winRate.toFixed(1) + '%';
    
    // Fator Lucro
    const totalGain = trades.reduce((sum, t) => sum + t.gain, 0);
    const totalLoss = trades.reduce((sum, t) => sum + t.loss, 0);
    const profitFactor = totalLoss === 0 ? (totalGain > 0 ? totalGain : 0) : totalGain / totalLoss;
    document.getElementById('statProfitFactor').innerHTML = profitFactor.toFixed(2);
    
    // R/R Médio
    let totalRR = 0;
    let rrCount = 0;
    trades.forEach(trade => {
        if (trade.loss > 0) {
            const rr = trade.gain / trade.loss;
            totalRR += rr;
            rrCount++;
        }
    });
    const avgRR = rrCount > 0 ? totalRR / rrCount : 0;
    document.getElementById('statAvgRR').innerHTML = avgRR.toFixed(1) + ':1';
    
    // Drawdown Máximo
    let maxDrawdown = 0;
    let peak = window.initialCapital || 0;
    trades.forEach(trade => {
        if (trade.finalCapital > peak) peak = trade.finalCapital;
        const drawdown = ((peak - trade.finalCapital) / peak) * 100;
        if (drawdown > maxDrawdown) maxDrawdown = drawdown;
    });
    document.getElementById('statMaxDrawdown').innerHTML = maxDrawdown.toFixed(1) + '%';
}

// Salvar checklist no localStorage
function saveChecklist() {
    const checklist = {};
    document.querySelectorAll('.checklist-item').forEach(item => {
        const id = item.getAttribute('data-id');
        const checkbox = item.querySelector('input');
        checklist[id] = checkbox.checked;
    });
    localStorage.setItem('nexus_trader_checklist', JSON.stringify(checklist));
}

// Carregar checklist do localStorage
function loadChecklist() {
    const saved = localStorage.getItem('nexus_trader_checklist');
    if (saved) {
        const checklist = JSON.parse(saved);
        document.querySelectorAll('.checklist-item').forEach(item => {
            const id = item.getAttribute('data-id');
            const checkbox = item.querySelector('input');
            if (checklist[id]) {
                checkbox.checked = true;
                item.classList.add('checked');
            }
        });
    }
}

// Mostrar detalhe da dica (modal)
function showTipDetail(tipId) {
    const tips = {
        1: { title: '🧠 Psicologia do Trading', content: 'Controle emocional é fundamental. Estudos mostram que traders que mantêm diário emocional têm 40% mais consistência. Técnicas como respiração e pausas podem ajudar.' },
        2: { title: '📊 Gestão de Risco', content: 'A regra de ouro: risco máximo de 1-2% por trade. Com 10 trades consecutivos perdendo, você ainda teria 80% do capital.' },
        3: { title: '📝 Diário de Trading', content: 'Anote: data, horário, ativo, entrada, stop, alvo, emoções e lições. Revise semanalmente para identificar padrões.' },
        4: { title: '📈 Backtest', content: 'Teste sua estratégia em pelo menos 100 trades históricos antes de usar dinheiro real. Busque consistência, não acertos isolados.' },
        5: { title: '⏰ Horários', content: 'Maior volatilidade: abertura NY (11h-13h) e sobreposição Londres-NY (10h-13h). Evite operar em horários de baixa liquidez.' },
        6: { title: '🛡️ Disciplina', content: 'Crie um plano de trading e siga-o religiosamente. A falta de disciplina é a principal causa de perdas no day trade.' }
    };
    
    const tip = tips[tipId];
    if (!tip) return;
    
    // Criar modal
    const modal = document.createElement('div');
    modal.className = 'tip-modal';
    modal.innerHTML = `
        <div class="tip-modal-content">
            <div class="tip-modal-header">
                <h3>${tip.title}</h3>
                <button class="tip-modal-close" onclick="this.closest('.tip-modal').remove()">&times;</button>
            </div>
            <div class="tip-modal-body">
                <p>${tip.content}</p>
            </div>
            <div class="tip-modal-footer">
                <button class="tip-modal-btn" onclick="this.closest('.tip-modal').remove()">Fechar</button>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    setTimeout(() => modal.classList.add('show'), 10);
    
    // Adicionar estilo do modal
    if (!document.getElementById('tip-modal-styles')) {
        const style = document.createElement('style');
        style.id = 'tip-modal-styles';
        style.textContent = `
            .tip-modal {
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
            .tip-modal.show {
                opacity: 1;
                visibility: visible;
            }
            .tip-modal-content {
                background: linear-gradient(145deg, #1e293b, #0f172a);
                border-radius: 28px;
                max-width: 400px;
                width: 90%;
                padding: 1.5rem;
                border: 1px solid #3b82f6;
                transform: scale(0.9);
                transition: transform 0.3s ease;
            }
            .tip-modal.show .tip-modal-content {
                transform: scale(1);
            }
            .tip-modal-header {
                display: flex;
                justify-content: space-between;
                align-items: center;
                margin-bottom: 1rem;
            }
            .tip-modal-header h3 {
                color: #cbd5e6;
            }
            .tip-modal-close {
                background: none;
                border: none;
                color: #94a3b8;
                font-size: 1.5rem;
                cursor: pointer;
            }
            .tip-modal-body p {
                color: #94a3b8;
                line-height: 1.5;
                margin-bottom: 1rem;
            }
            .tip-modal-footer {
                text-align: right;
            }
            .tip-modal-btn {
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

// Inicializar
function setupResumo() {
    loadResumoSection();
    
    // Atualizar estatísticas quando os trades mudarem
    const originalUpdateDashboard = window.updateDashboard;
    if (originalUpdateDashboard) {
        window.updateDashboard = function() {
            originalUpdateDashboard();
            updateResumoStats();
        };
    }
}

// Exportar funções
window.setupResumo = setupResumo;
window.showTipDetail = showTipDetail;
window.updateResumoStats = updateResumoStats;