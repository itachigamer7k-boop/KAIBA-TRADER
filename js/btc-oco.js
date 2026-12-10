// ============================================
// BTC OCO TOOL - NEXUS TRADER
// ============================================

let btcCanvas = null;
let btcCtx = null;
let btcLinhas = [];
let dragging = null;

function initBTCGraph() {
    btcCanvas = document.getElementById('btcGrafico');
    if (!btcCanvas) return;
    
    btcCtx = btcCanvas.getContext('2d');
    
    // Ajustar tamanho do canvas
    function resizeCanvas() {
        const container = btcCanvas.parentElement;
        btcCanvas.width = container.clientWidth - 20;
        btcCanvas.height = Math.min(container.clientHeight - 20, 450);
    }
    
    resizeCanvas();
    window.addEventListener('resize', () => {
        resizeCanvas();
        desenharBTC();
    });
    
    // Eventos do mouse
    btcCanvas.addEventListener('mousedown', (e) => {
        const rect = btcCanvas.getBoundingClientRect();
        const scaleX = btcCanvas.width / rect.width;
        const scaleY = btcCanvas.height / rect.height;
        let x = (e.clientX - rect.left) * scaleX;
        let y = (e.clientY - rect.top) * scaleY;
        
        for (let l of btcLinhas) {
            if (Math.abs(y - l.y) < 8 && l.drag) {
                dragging = l;
                break;
            }
        }
    });
    
    window.addEventListener('mouseup', () => dragging = null);
    
    window.addEventListener('mousemove', (e) => {
        if (!dragging) return;
        
        const rect = btcCanvas.getBoundingClientRect();
        const scaleY = btcCanvas.height / rect.height;
        let y = (e.clientY - rect.top) * scaleY;
        
        let min = dragging.min;
        let max = dragging.max;
        let preco = max - ((y / btcCanvas.height) * (max - min));
        dragging.preco = preco;
        
        recalcularBTC();
        desenharBTC();
    });
    
    // Touch para mobile
    btcCanvas.addEventListener('touchstart', (e) => {
        e.preventDefault();
        const rect = btcCanvas.getBoundingClientRect();
        const touch = e.touches[0];
        const scaleY = btcCanvas.height / rect.height;
        let y = (touch.clientY - rect.top) * scaleY;
        
        for (let l of btcLinhas) {
            if (Math.abs(y - l.y) < 15 && l.drag) {
                dragging = l;
                break;
            }
        }
    });
    
    window.addEventListener('touchend', () => dragging = null);
    
    window.addEventListener('touchmove', (e) => {
        if (!dragging) return;
        e.preventDefault();
        
        const rect = btcCanvas.getBoundingClientRect();
        const touch = e.touches[0];
        const scaleY = btcCanvas.height / rect.height;
        let y = (touch.clientY - rect.top) * scaleY;
        
        let min = dragging.min;
        let max = dragging.max;
        let preco = max - ((y / btcCanvas.height) * (max - min));
        dragging.preco = preco;
        
        recalcularBTC();
        desenharBTC();
    });
}

function calcularBTC() {
    const tipo = document.getElementById('btcTipo').value;
    const entrada = parseFloat(document.getElementById('btcEntrada').value);
    const stop = parseFloat(document.getElementById('btcStop').value);
    const rr = parseFloat(document.getElementById('btcRr').value);
    const qtd = parseFloat(document.getElementById('btcQtd').value);
    const parciais = parseInt(document.getElementById('btcParciais').value);
    
    const risco = Math.abs(entrada - stop);
    const riscoValor = risco * qtd;
    
    let tp;
    if (tipo === 'compra') {
        tp = entrada + (risco * rr);
    } else {
        tp = entrada - (risco * rr);
    }
    
    const recompensa = Math.abs(tp - entrada) * qtd;
    
    document.getElementById('btcResultadoTP').innerHTML = tp.toFixed(2) + ' USDT';
    document.getElementById('btcResultadoStop').innerHTML = stop.toFixed(2) + ' USDT';
    document.getElementById('btcRiscoTotal').innerHTML = riscoValor.toFixed(2) + ' USDT';
    document.getElementById('btcRecompensaTotal').innerHTML = recompensa.toFixed(2) + ' USDT';
    document.getElementById('btcRrEfetivo').innerHTML = (recompensa / riscoValor).toFixed(2) + ':1';
    
    btcLinhas = [];
    
    btcLinhas.push({
        nome: 'Entrada',
        preco: entrada,
        cor: '#fbbf24',
        info: qtd.toFixed(4) + ' BTC'
    });
    
    btcLinhas.push({
        nome: 'Stop Loss',
        preco: stop,
        cor: '#ef4444',
        info: '-' + riscoValor.toFixed(2) + ' USDT'
    });
    
    const qtdParcial = qtd / parciais;
    
    for (let i = 1; i <= parciais; i++) {
        let preco;
        if (tipo === 'compra') {
            preco = entrada + ((risco * rr) / parciais) * i;
        } else {
            preco = entrada - ((risco * rr) / parciais) * i;
        }
        
        const lucro = Math.abs(preco - entrada) * qtdParcial;
        
        if (i === parciais) {
            btcLinhas.push({
                nome: 'Take Profit',
                preco: preco,
                cor: '#22c55e',
                info: '+' + lucro.toFixed(2) + ' USDT',
                qtd: qtdParcial,
                porcentagem: 100,
                drag: true
            });
        } else {
            btcLinhas.push({
                nome: `Alvo ${i}`,
                preco: preco,
                cor: '#06b6d4',
                info: '+' + lucro.toFixed(2) + ' USDT',
                qtd: qtdParcial,
                porcentagem: (i / parciais) * 100,
                drag: true
            });
        }
    }
    
    desenharBTC();
}

function recalcularBTC() {
    const entrada = btcLinhas[0].preco;
    const qtd = parseFloat(document.getElementById('btcQtd').value);
    const parciais = parseInt(document.getElementById('btcParciais').value);
    const qtdParcial = qtd / parciais;
    
    for (let l of btcLinhas) {
        if (l.nome.includes('Alvo')) {
            const lucro = Math.abs(l.preco - entrada) * qtdParcial;
            l.info = '+' + lucro.toFixed(2) + ' USDT';
        }
        if (l.nome === 'Take Profit') {
            const lucro = Math.abs(l.preco - entrada) * qtd;
            l.info = '+' + lucro.toFixed(2) + ' USDT';
            
            // Atualizar recompensa total
            document.getElementById('btcRecompensaTotal').innerHTML = lucro.toFixed(2) + ' USDT';
            const riscoValor = Math.abs(entrada - btcLinhas[1].preco) * qtd;
            document.getElementById('btcRrEfetivo').innerHTML = (lucro / riscoValor).toFixed(2) + ':1';
        }
    }
    
    // Atualizar TP no resultado
    const tpLinha = btcLinhas.find(l => l.nome === 'Take Profit');
    if (tpLinha) {
        document.getElementById('btcResultadoTP').innerHTML = tpLinha.preco.toFixed(2) + ' USDT';
    }
}

function desenharBTC() {
    if (!btcCtx) return;
    
    btcCtx.clearRect(0, 0, btcCanvas.width, btcCanvas.height);
    
    const precos = btcLinhas.map(l => l.preco);
    let max = Math.max(...precos);
    let min = Math.min(...precos);
    const margem = Math.abs(max - min) * 0.3;
    
    max += margem;
    min -= margem;
    
    const escala = btcCanvas.height / (max - min);
    
    // Desenhar grid
    for (let p = Math.floor(min / 100) * 100; p <= max; p += 100) {
        const y = btcCanvas.height - ((p - min) * escala);
        
        btcCtx.beginPath();
        btcCtx.moveTo(0, y);
        btcCtx.lineTo(btcCanvas.width, y);
        btcCtx.strokeStyle = 'rgba(148, 163, 184, 0.2)';
        btcCtx.stroke();
        
        btcCtx.fillStyle = '#94a3b8';
        btcCtx.font = '10px monospace';
        btcCtx.textAlign = 'right';
        btcCtx.fillText(p.toFixed(0), btcCanvas.width - 10, y - 2);
    }
    
    // Desenhar linhas
    for (let l of btcLinhas) {
        const y = btcCanvas.height - ((l.preco - min) * escala);
        l.y = y;
        l.min = min;
        l.max = max;
        
        btcCtx.beginPath();
        btcCtx.moveTo(0, y);
        btcCtx.lineTo(btcCanvas.width, y);
        btcCtx.strokeStyle = l.cor;
        btcCtx.lineWidth = 2;
        btcCtx.stroke();
        
        btcCtx.fillStyle = l.cor;
        btcCtx.font = '11px monospace';
        btcCtx.textAlign = 'left';
        btcCtx.fillText(`${l.nome} (${l.info})`, 10, y - 5);
        
        let direita = '';
        if (l.qtd) {
            direita = `${l.qtd.toFixed(4)} BTC (${l.porcentagem}%) ${l.preco.toFixed(0)}`;
        } else {
            direita = l.preco.toFixed(0);
        }
        
        btcCtx.textAlign = 'right';
        btcCtx.fillText(direita, btcCanvas.width - 10, y - 5);
    }
}

function setupBTCOco() {
    initBTCGraph();
    
    const calcularBtn = document.getElementById('btcCalcularBtn');
    if (calcularBtn) {
        calcularBtn.addEventListener('click', calcularBTC);
    }
    
    calcularBTC();
}

// Exportar
window.setupBTCOco = setupBTCOco;