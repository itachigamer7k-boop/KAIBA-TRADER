// ============================================
// ALFRED - ASSISTENTE IA COM VOZ
// Nexus Trader Dashboard
// ============================================

// ============================================
// LISTA DE RESPOSTAS DO ALFRED (DEFINIDA GLOBALMENTE)
// ============================================

const alfredResponses = {
    // Saudações
    'oi': 'Olá! Como posso ajudar você hoje?',
    'olá': 'Olá! Como posso ajudar você hoje?',
    'bom dia': 'Bom dia! Como posso ajudar você hoje?',
    'boa tarde': 'Boa tarde! Como posso ajudar você hoje?',
    'boa noite': 'Boa noite! Como posso ajudar você hoje?',
    
    // Perguntas sobre o sistema
    'o que você faz': 'Eu sou o ALFRED, seu assistente pessoal de trading. Posso ajudar com análises, dicas e informações sobre o mercado.',
    'quem é você': 'Sou o ALFRED, um assistente inteligente criado para ajudar traders a tomar melhores decisões.',
    'o que é day trade': 'Day trade é a compra e venda de ativos financeiros no mesmo dia, com todas as posições zeradas antes do fechamento do mercado.',
    'o que é bitcoin': 'Bitcoin é a primeira e mais famosa criptomoeda, criada em 2009 por Satoshi Nakamoto. Funciona como uma moeda digital descentralizada.',
    'o que é ethereum': 'Ethereum é uma plataforma descentralizada que permite a criação de contratos inteligentes e aplicações descentralizadas (DApps).',
    'o que é stop loss': 'Stop loss é uma ordem automática que limita suas perdas em uma operação, fechando a posição quando o preço atinge um nível pré-definido.',
    'o que é take profit': 'Take profit é uma ordem automática que realiza o lucro quando o preço atinge um nível pré-definido.',
    'o que é RSI': 'O RSI é um indicador técnico que mede a força do movimento de preço, variando de 0 a 100. Acima de 70 indica sobrecompra, abaixo de 30 indica sobrevenda.',
    'o que é MACD': 'O MACD é um indicador que mostra a relação entre duas médias móveis, ajudando a identificar tendências e momentos de compra ou venda.',
    
    // Dicas de trading
    'dica de trading': 'A melhor dica de trading é: tenha um plano, siga sua estratégia, e nunca arrisque mais do que 2% do seu capital por trade.',
    'como melhorar': 'Para melhorar seus resultados, estude análise técnica, mantenha um diário de trades e controle suas emoções.',
    'gestão de risco': 'A gestão de risco é fundamental: arrisque no máximo 1-2% do seu capital por trade e sempre use stop loss.',
    'psicologia do trading': 'A psicologia é responsável por até 80% do sucesso no trading. Controle o medo e a ganância, e mantenha disciplina.',
    'backtest': 'Backtest é o processo de testar sua estratégia em dados históricos para avaliar sua eficácia antes de usar dinheiro real.',
    
    // Mercado
    'mercado hoje': 'O mercado está sempre mudando. Recomendo verificar as notícias econômicas e gráficos antes de operar.',
    'notícias': 'Para notícias atualizadas, recomendo acompanhar fontes confiáveis como Bloomberg, Reuters e CoinDesk.',
    'tendência': 'A tendência é sua amiga. Opere sempre na direção da tendência principal do ativo.',
    
    // Geral
    'obrigado': 'Por nada! Estou aqui para ajudar. Tenha um ótimo dia de trades!',
    'obrigada': 'Por nada! Estou aqui para ajudar. Tenha um ótimo dia de trades!',
    'tchau': 'Até logo! Boas operações!',
    'adeus': 'Até logo! Boas operações!',
    'qual seu nome': 'Meu nome é ALFRED, seu assistente pessoal de trading!',
    'o que você sabe': 'Sei sobre day trade, criptomoedas, análise técnica, gestão de risco, psicologia do trading, e muito mais!',
    'ajuda': 'Posso ajudar com: análise de mercado, dicas de trading, explicações sobre indicadores, e muito mais. Pergunte o que quiser!',
    
    // Trading avançado
    'drawdown': 'Drawdown é a queda máxima do seu patrimônio desde o pico até o ponto mais baixo. É uma métrica importante de risco.',
    'fator lucro': 'O fator lucro é a divisão entre o ganho total e a perda total. Acima de 1 indica lucratividade.',
    'sharpe ratio': 'O Sharpe Ratio mede o retorno ajustado ao risco. Quanto maior, melhor a relação risco/retorno.',
    'divergência': 'Divergência ocorre quando o preço e um indicador como RSI se movem em direções opostas, sinalizando possível reversão.',
    'gap': 'Gap é uma abertura de vela com preço acima da máxima ou abaixo da mínima anterior, indicando forte movimento.',
    
    // Cripto específico
    'blockchain': 'Blockchain é uma tecnologia de registro distribuído que garante segurança, transparência e imutabilidade das transações.',
    'smart contract': 'Smart contracts são contratos autoexecutáveis com os termos escritos em código na blockchain.',
    'staking': 'Staking é o processo de bloquear criptomoedas para participar da validação de transações e ganhar recompensas.',
    'defi': 'DeFi são finanças descentralizadas, um ecossistema de aplicações financeiras construídas sobre blockchains.',
    'nft': 'NFTs são tokens não-fungíveis que representam propriedade de itens digitais únicos.',
    
    // Risco
    'alavancagem': 'Alavancagem permite operar com mais capital do que você possui, mas aumenta significativamente o risco.',
    'volatilidade': 'Volatilidade mede a variação de preço de um ativo. Ativos mais voláteis têm maior risco e potencial de retorno.',
    'liquidez': 'Liquidez é a facilidade de comprar ou vender um ativo sem afetar significativamente seu preço.',
    'correlação': 'Correlação mostra como dois ativos se movem juntos. Pode ser positiva, negativa ou neutra.',
    
    // Técnico
    'suporte': 'Suporte é um nível de preço onde a demanda é forte o suficiente para impedir a queda do ativo.',
    'resistência': 'Resistência é um nível de preço onde a oferta é forte o suficiente para impedir a subida do ativo.',
    'tendência': 'Tendência é a direção geral do mercado. Pode ser de alta, baixa ou lateral.',
    'volume': 'Volume é a quantidade de ativos negociados em um período. Confirma a força dos movimentos de preço.',
    'vela': 'Velas japonesas mostram a abertura, máxima, mínima e fechamento de um período, sendo essenciais para análise técnica.',
    
    // Estratégias
    'scalping': 'Scalping é uma estratégia de operações ultrarrápidas, com duração de segundos a minutos, buscando pequenos ganhos.',
    'swing trade': 'Swing trade são operações que duram de alguns dias a semanas, capturando movimentos de médio prazo.',
    'position trade': 'Position trade são operações de longo prazo, com duração de meses ou anos, baseadas em fundamentos.',
    'arbitragem': 'Arbitragem é a compra e venda simultânea de um ativo em diferentes mercados para lucrar com diferenças de preço.',
    'hedge': 'Hedge é uma estratégia de proteção para reduzir riscos, usando posições opostas em ativos relacionados.',
    
    // Respostas para perguntas sobre análise
    'analisar': 'Para análises completas, acesse a seção "Análises" do dashboard ou "Crypto Analyse" para criptomoedas.',
    'análise': 'Para análises completas, acesse a seção "Análises" do dashboard ou "Crypto Analyse" para criptomoedas.',
    'preço': 'Os preços variam em tempo real. Recomendo verificar o gráfico ou usar a seção "Crypto Analyse" para cotações atualizadas.',
    'cotação': 'Os preços variam em tempo real. Recomendo verificar o gráfico ou usar a seção "Crypto Analyse" para cotações atualizadas.',
    'valor': 'Os preços variam em tempo real. Recomendo verificar o gráfico ou usar a seção "Crypto Analyse" para cotações atualizadas.',
    'meta': 'Defina metas claras e realistas. Use a seção "Metas" do dashboard para acompanhar seu progresso diário e semanal.',
    'objetivo': 'Defina metas claras e realistas. Use a seção "Metas" do dashboard para acompanhar seu progresso diário e semanal.',
    'trade': 'Lembre-se: planeje sua operação antes de executá-la. Use stop loss, defina seu risco e siga sua estratégia.',
    'operar': 'Lembre-se: planeje sua operação antes de executá-la. Use stop loss, defina seu risco e siga sua estratégia.',
    'cripto': 'Acesse a seção "Crypto Analyse" para análises detalhadas de BTC, ETH, SOL, ADA e DOT com indicadores técnicos.',
    'crypto': 'Acesse a seção "Crypto Analyse" para análises detalhadas de BTC, ETH, SOL, ADA e DOT com indicadores técnicos.',
    'como': 'Ótima pergunta! Para uma resposta mais precisa, sugiro consultar a seção "Glossário do Trader" onde tenho termos explicados em detalhes.',
    'por que': 'Ótima pergunta! Para uma resposta mais precisa, sugiro consultar a seção "Glossário do Trader" onde tenho termos explicados em detalhes.',
    'quando': 'Ótima pergunta! Para uma resposta mais precisa, sugiro consultar a seção "Glossário do Trader" onde tenho termos explicados em detalhes.'
};

// Fallback para perguntas não reconhecidas
const DEFAULT_RESPONSE = 'Interessante! Desculpe, não entendi completamente sua pergunta. Poderia reformular? Posso ajudar com trading, criptomoedas, análise técnica, gestão de risco e psicologia do trading.';

function setupAlfred() {
    console.log('🤖 Inicializando ALFRED IA...');
    
    const container = document.getElementById('alfredSection');
    if (!container) {
        console.error('❌ Container alfredSection não encontrado');
        return;
    }
    
    container.innerHTML = '';

    const styles = `
        <style>
            .alfred-container {
                max-width: 1200px;
                margin: 0 auto;
                padding: 1rem;
                animation: fadeInAlfred 0.5s ease;
            }
            
            @keyframes fadeInAlfred {
                from { opacity: 0; transform: translateY(20px); }
                to { opacity: 1; transform: translateY(0); }
            }
            
            .alfred-header {
                text-align: center;
                margin-bottom: 2rem;
                padding: 1.5rem;
                background: linear-gradient(135deg, rgba(59,130,246,0.1), rgba(139,92,246,0.05));
                border-radius: 32px;
                border: 1px solid rgba(59,130,246,0.3);
                position: relative;
                overflow: hidden;
            }
            
            .alfred-header::before {
                content: '';
                position: absolute;
                top: -50%;
                left: -50%;
                width: 200%;
                height: 200%;
                background: radial-gradient(circle at 30% 50%, rgba(139,92,246,0.1) 0%, transparent 70%);
                animation: pulseGlow 4s ease-in-out infinite;
            }
            
            @keyframes pulseGlow {
                0%, 100% { transform: scale(1); opacity: 0.5; }
                50% { transform: scale(1.1); opacity: 1; }
            }
            
            .alfred-header h2 {
                font-size: 1.8rem;
                background: linear-gradient(135deg, #c084fc, #3b82f6);
                -webkit-background-clip: text;
                background-clip: text;
                color: transparent;
                display: inline-flex;
                align-items: center;
                gap: 10px;
                position: relative;
                z-index: 1;
            }
            
            .alfred-header h2 i {
                color: #c084fc;
                animation: pulseIcon 2s ease-in-out infinite;
            }
            
            @keyframes pulseIcon {
                0%, 100% { transform: scale(1); }
                50% { transform: scale(1.1); }
            }
            
            .alfred-header p {
                color: #8ca3cf;
                margin-top: 0.5rem;
                position: relative;
                z-index: 1;
            }
            
            .mic-status {
                display: inline-flex;
                align-items: center;
                gap: 8px;
                padding: 0.3rem 0.8rem;
                border-radius: 40px;
                font-size: 0.7rem;
                margin-top: 0.5rem;
                background: rgba(239,68,68,0.2);
                color: #f87171;
                border: 1px solid rgba(239,68,68,0.3);
                transition: all 0.3s;
            }
            
            .mic-status.active {
                background: rgba(34,197,94,0.2);
                color: #4ade80;
                border-color: rgba(34,197,94,0.3);
                animation: pulseMic 1.5s ease-in-out infinite;
            }
            
            @keyframes pulseMic {
                0%, 100% { opacity: 1; }
                50% { opacity: 0.6; }
            }
            
            .mic-status .dot {
                width: 8px;
                height: 8px;
                border-radius: 50%;
                background: currentColor;
            }
            
            .alfred-chat {
                background: rgba(18, 25, 45, 0.7);
                backdrop-filter: blur(10px);
                border-radius: 28px;
                border: 1px solid rgba(59,130,246,0.3);
                overflow: hidden;
                margin-bottom: 1.5rem;
            }
            
            .alfred-messages {
                padding: 1.5rem;
                max-height: 400px;
                overflow-y: auto;
                display: flex;
                flex-direction: column;
                gap: 1rem;
            }
            
            .alfred-messages::-webkit-scrollbar {
                width: 4px;
            }
            
            .alfred-messages::-webkit-scrollbar-track {
                background: rgba(15,23,42,0.5);
                border-radius: 10px;
            }
            
            .alfred-messages::-webkit-scrollbar-thumb {
                background: #3b82f6;
                border-radius: 10px;
            }
            
            .message {
                display: flex;
                align-items: flex-start;
                gap: 12px;
                max-width: 85%;
                animation: slideInMessage 0.3s ease;
            }
            
            @keyframes slideInMessage {
                from { opacity: 0; transform: translateY(10px); }
                to { opacity: 1; transform: translateY(0); }
            }
            
            .message.user {
                align-self: flex-end;
                flex-direction: row-reverse;
            }
            
            .message .avatar {
                width: 36px;
                height: 36px;
                border-radius: 50%;
                display: flex;
                align-items: center;
                justify-content: center;
                font-size: 1rem;
                flex-shrink: 0;
            }
            
            .message.alfred .avatar {
                background: linear-gradient(135deg, #3b82f6, #8b5cf6);
                color: white;
            }
            
            .message.user .avatar {
                background: linear-gradient(135deg, #22c55e, #16a34a);
                color: white;
            }
            
            .message .bubble {
                padding: 0.8rem 1.2rem;
                border-radius: 18px;
                font-size: 0.9rem;
                line-height: 1.5;
                word-break: break-word;
            }
            
            .message.alfred .bubble {
                background: rgba(15,23,42,0.8);
                color: #cbd5e6;
                border-bottom-left-radius: 4px;
            }
            
            .message.user .bubble {
                background: linear-gradient(95deg, #3b82f6, #8b5cf6);
                color: white;
                border-bottom-right-radius: 4px;
            }
            
            .message .time {
                font-size: 0.6rem;
                color: #4a5b83;
                margin-top: 0.2rem;
            }
            
            .alfred-input-area {
                display: flex;
                gap: 1rem;
                padding: 1rem 1.5rem;
                border-top: 1px solid rgba(59,130,246,0.2);
                background: rgba(15,23,42,0.4);
            }
            
            .alfred-input-area input {
                flex: 1;
                background: #0f172a;
                border: 1px solid #2d3a5e;
                border-radius: 40px;
                padding: 0.8rem 1.2rem;
                color: white;
                outline: none;
                font-size: 0.9rem;
            }
            
            .alfred-input-area input:focus {
                border-color: #3b82f6;
            }
            
            .alfred-input-area input::placeholder {
                color: #4a5b83;
            }
            
            .btn-mic {
                width: 48px;
                height: 48px;
                border-radius: 50%;
                background: linear-gradient(95deg, #ef4444, #dc2626);
                border: none;
                color: white;
                cursor: pointer;
                transition: all 0.2s;
                display: flex;
                align-items: center;
                justify-content: center;
                font-size: 1.2rem;
            }
            
            .btn-mic:hover {
                transform: scale(1.05);
            }
            
            .btn-mic.listening {
                background: linear-gradient(95deg, #22c55e, #16a34a);
                animation: pulseMic 1s ease-in-out infinite;
            }
            
            .btn-send {
                padding: 0.8rem 1.5rem;
                border-radius: 40px;
                background: linear-gradient(95deg, #3b82f6, #8b5cf6);
                border: none;
                color: white;
                cursor: pointer;
                transition: all 0.2s;
                font-weight: 600;
            }
            
            .btn-send:hover {
                transform: scale(1.02);
            }
            
            .quick-suggestions {
                display: flex;
                flex-wrap: wrap;
                gap: 0.5rem;
                justify-content: center;
                padding: 0.5rem;
            }
            
            .quick-suggestions button {
                background: rgba(15,23,42,0.6);
                border: 1px solid #2d3a5e;
                padding: 0.4rem 0.8rem;
                border-radius: 40px;
                color: #8ca3cf;
                cursor: pointer;
                font-size: 0.7rem;
                transition: all 0.2s;
            }
            
            .quick-suggestions button:hover {
                background: rgba(59,130,246,0.2);
                border-color: #3b82f6;
                color: #3b82f6;
            }
            
            .typing-indicator {
                display: none;
                align-items: center;
                gap: 4px;
                padding: 0.5rem 1rem;
                background: rgba(15,23,42,0.6);
                border-radius: 18px;
                max-width: 60px;
            }
            
            .typing-indicator .dot-typing {
                width: 8px;
                height: 8px;
                border-radius: 50%;
                background: #3b82f6;
                animation: typingBounce 1.4s infinite both;
            }
            
            .typing-indicator .dot-typing:nth-child(1) { animation-delay: -0.32s; }
            .typing-indicator .dot-typing:nth-child(2) { animation-delay: -0.16s; }
            .typing-indicator .dot-typing:nth-child(3) { animation-delay: 0s; }
            
            @keyframes typingBounce {
                0%, 80%, 100% { transform: scale(0); }
                40% { transform: scale(1); }
            }
            
            @media (max-width: 768px) {
                .alfred-input-area {
                    flex-wrap: wrap;
                }
                
                .btn-send {
                    flex: 1;
                    justify-content: center;
                }
                
                .message {
                    max-width: 95%;
                }
            }
        </style>
    `;

    const html = `
        ${styles}
        <div class="alfred-container">
            <div class="alfred-header">
                <h2><i class="fas fa-robot"></i> ALFRED</h2>
                <p>Seu assistente pessoal de trading com inteligência artificial</p>
                <div class="mic-status" id="micStatus">
                    <span class="dot"></span>
                    <span id="micStatusText">Microfone inativo</span>
                </div>
            </div>
            
            <div class="alfred-chat">
                <div class="alfred-messages" id="alfredMessages">
                    <div class="message alfred">
                        <div class="avatar"><i class="fas fa-robot"></i></div>
                        <div>
                            <div class="bubble">
                                Olá! Sou o ALFRED, seu assistente de trading. <br>
                                Como posso ajudar você hoje? Pergunte sobre:
                                <br>• 📈 Mercado e criptomoedas
                                <br>• 📊 Análise técnica e indicadores
                                <br>• 🛡️ Gestão de risco
                                <br>• 🧠 Psicologia do trading
                            </div>
                            <div class="time">Agora</div>
                        </div>
                    </div>
                </div>
                
                <div class="typing-indicator" id="typingIndicator">
                    <span class="dot-typing"></span>
                    <span class="dot-typing"></span>
                    <span class="dot-typing"></span>
                </div>
                
                <div class="alfred-input-area">
                    <input type="text" id="alfredInput" placeholder="Digite sua pergunta..." onkeypress="if(event.key==='Enter') window.askAlfred()">
                    <button class="btn-mic" id="micBtn" onclick="window.toggleVoice()" title="Ativar microfone">
                        <i class="fas fa-microphone"></i>
                    </button>
                    <button class="btn-send" onclick="window.askAlfred()">
                        <i class="fas fa-paper-plane"></i> Enviar
                    </button>
                </div>
            </div>
            
            <div class="quick-suggestions">
                <button onclick="window.sendQuickQuestion('Dica de trading')">💡 Dica</button>
                <button onclick="window.sendQuickQuestion('O que é Bitcoin')">🪙 Bitcoin</button>
                <button onclick="window.sendQuickQuestion('O que é stop loss')">🛑 Stop Loss</button>
                <button onclick="window.sendQuickQuestion('Gestão de risco')">⚖️ Risco</button>
                <button onclick="window.sendQuickQuestion('O que é RSI')">📊 RSI</button>
                <button onclick="window.sendQuickQuestion('Psicologia do trading')">🧠 Psicologia</button>
            </div>
        </div>
    `;

    container.innerHTML = html;
    
    // Inicializar reconhecimento de voz
    initVoiceRecognition();
    
    console.log('✅ ALFRED IA carregado com sucesso!');
}

// ============================================
// FUNÇÕES DO CHAT
// ============================================

function sendQuickQuestion(text) {
    const input = document.getElementById('alfredInput');
    if (input) {
        input.value = text;
        askAlfred();
    }
}

function askAlfred() {
    const input = document.getElementById('alfredInput');
    if (!input) return;
    
    const question = input.value.trim();
    
    if (!question) return;
    
    // Adicionar mensagem do usuário
    addMessage('user', question);
    input.value = '';
    
    // Mostrar indicador de digitação
    showTyping(true);
    
    // Processar resposta
    setTimeout(() => {
        showTyping(false);
        const response = getAlfredResponse(question);
        addMessage('alfred', response);
    }, 800 + Math.random() * 600);
}

function addMessage(type, text) {
    const container = document.getElementById('alfredMessages');
    if (!container) return;
    
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${type}`;
    
    const time = new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
    
    const avatar = type === 'alfred' 
        ? '<i class="fas fa-robot"></i>' 
        : '<i class="fas fa-user"></i>';
    
    messageDiv.innerHTML = `
        <div class="avatar">${avatar}</div>
        <div>
            <div class="bubble">${text}</div>
            <div class="time">${time}</div>
        </div>
    `;
    
    container.appendChild(messageDiv);
    container.scrollTop = container.scrollHeight;
}

function showTyping(show) {
    const indicator = document.getElementById('typingIndicator');
    if (!indicator) return;
    
    indicator.style.display = show ? 'flex' : 'none';
    if (show) {
        const container = document.getElementById('alfredMessages');
        if (container) container.scrollTop = container.scrollHeight;
    }
}

function getAlfredResponse(question) {
    if (!question) return DEFAULT_RESPONSE;
    
    const lower = question.toLowerCase().trim();
    
    // Verificar se a pergunta contém alguma palavra-chave
    for (const [key, value] of Object.entries(alfredResponses)) {
        if (lower.includes(key)) {
            return value;
        }
    }
    
    // Verificar se é uma pergunta curta
    if (lower.length < 5) {
        return 'Pode me perguntar sobre trading, criptomoedas, análise técnica, gestão de risco ou psicologia do trading. O que você gostaria de saber?';
    }
    
    // Fallback
    return DEFAULT_RESPONSE;
}

// ============================================
// RECONHECIMENTO DE VOZ
// ============================================

let recognition = null;
let isListening = false;

function initVoiceRecognition() {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    
    if (SpeechRecognition) {
        recognition = new SpeechRecognition();
        recognition.lang = 'pt-BR';
        recognition.continuous = false;
        recognition.interimResults = false;
        recognition.maxAlternatives = 1;
        
        recognition.onresult = function(event) {
            const transcript = event.results[0][0].transcript;
            const input = document.getElementById('alfredInput');
            if (input) input.value = transcript;
            stopListening();
            askAlfred();
        };
        
        recognition.onerror = function(event) {
            console.error('Erro no reconhecimento:', event.error);
            stopListening();
            updateMicStatus(false);
            if (event.error === 'not-allowed') {
                alert('⚠️ Permita o acesso ao microfone para usar o comando de voz.');
            }
        };
        
        recognition.onend = function() {
            stopListening();
        };
        
        console.log('🎤 Reconhecimento de voz inicializado!');
    } else {
        console.warn('⚠️ Reconhecimento de voz não suportado neste navegador.');
        const micBtn = document.getElementById('micBtn');
        if (micBtn) {
            micBtn.style.opacity = '0.5';
            micBtn.title = 'Reconhecimento de voz não suportado';
        }
    }
}

function toggleVoice() {
    if (!recognition) {
        alert('🎤 Reconhecimento de voz não suportado neste navegador. Use Chrome ou Edge.');
        return;
    }
    
    if (isListening) {
        stopListening();
    } else {
        startListening();
    }
}

function startListening() {
    try {
        recognition.start();
        isListening = true;
        updateMicStatus(true);
        const micBtn = document.getElementById('micBtn');
        if (micBtn) {
            micBtn.classList.add('listening');
            micBtn.innerHTML = '<i class="fas fa-microphone-slash"></i>';
        }
        const statusText = document.getElementById('micStatusText');
        if (statusText) statusText.textContent = 'Ouvindo... Fale agora!';
    } catch (error) {
        console.error('Erro ao iniciar microfone:', error);
    }
}

function stopListening() {
    try {
        if (recognition) recognition.stop();
    } catch (e) {}
    isListening = false;
    updateMicStatus(false);
    const micBtn = document.getElementById('micBtn');
    if (micBtn) {
        micBtn.classList.remove('listening');
        micBtn.innerHTML = '<i class="fas fa-microphone"></i>';
    }
}

function updateMicStatus(active) {
    const status = document.getElementById('micStatus');
    const text = document.getElementById('micStatusText');
    
    if (status) {
        if (active) {
            status.classList.add('active');
        } else {
            status.classList.remove('active');
        }
    }
    
    if (text) {
        text.textContent = active ? '🎤 Ouvindo...' : '🎤 Microfone inativo';
    }
}

// ============================================
// EXPORTAR FUNÇÕES (Tornar globais)
// ============================================

window.setupAlfred = setupAlfred;
window.askAlfred = askAlfred;
window.sendQuickQuestion = sendQuickQuestion;
window.toggleVoice = toggleVoice;
window.addMessage = addMessage;
window.getAlfredResponse = getAlfredResponse;

console.log('🤖 ALFRED IA carregado com sucesso!');