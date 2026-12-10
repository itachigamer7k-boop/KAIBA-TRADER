const express = require('express');
const auth = require('../middleware/auth');
const User = require('../models/User');

const router = express.Router();

// ============================================
// CONFIGURAÇÃO DA BLOCKCHAIN (ARBITRUM)
// ============================================

// Endereço da carteira que receberá os pagamentos
const RECEIVER_WALLET = process.env.USDT_WALLET_ADDRESS || '0xSeuEnderecoDaCarteiraAqui';

// Contrato USDT na Arbitrum
const USDT_CONTRACT = '0xFd086bC7CD5C481DCC9C85ebE478A1C0b69FCbb9';

// Preços dos planos em USDT
const PLAN_PRICES = {
    pro: {
        monthly: 5.90,
        yearly: 56.90,
        yearlySavings: 20
    },
    premium: {
        monthly: 11.90,
        yearly: 119.90,
        yearlySavings: 16
    },
    enterprise: {
        monthly: 199.90,
        yearly: 1999.90,
        yearlySavings: 16
    }
};

// Armazenar pagamentos pendentes (em produção, use Redis ou banco de dados)
const pendingPayments = new Map();

// ============================================
// FUNÇÕES AUXILIARES
// ============================================

function generatePaymentId() {
    return `crypto_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
}

function generateQRCodeData(address, amount, network, contract) {
    // Formato para carteiras compatíveis com Arbitrum
    return `ethereum:${address}@${network}?value=${amount}&contractAddress=${contract}`;
}

// ============================================
// 1. CRIAR PAGAMENTO (GERAR QR CODE E ENDEREÇO)
// ============================================
router.post('/crypto/create', auth, async (req, res) => {
    try {
        const { planId, billing } = req.body;
        const user = await User.findById(req.userId);
        
        if (!user) {
            return res.status(404).json({ error: 'Usuário não encontrado' });
        }
        
        const prices = PLAN_PRICES[planId];
        if (!prices) {
            return res.status(400).json({ error: 'Plano inválido' });
        }
        
        const amount = prices[billing];
        const savings = prices.yearlySavings;
        
        // Criar registro de pagamento pendente
        const paymentId = generatePaymentId();
        
        pendingPayments.set(paymentId, {
            userId: user._id.toString(),
            userEmail: user.email,
            planId,
            billing,
            amount,
            status: 'pending',
            createdAt: new Date(),
            expiresAt: new Date(Date.now() + 60 * 60 * 1000), // 1 hora para pagar
            txHash: null
        });
        
        // Dados para o QR Code
        const qrData = generateQRCodeData(
            RECEIVER_WALLET,
            amount.toString(),
            'Arbitrum',
            USDT_CONTRACT
        );
        
        res.json({
            success: true,
            paymentId,
            amount,
            receiverWallet: RECEIVER_WALLET,
            contractAddress: USDT_CONTRACT,
            network: 'Arbitrum One',
            chainId: 42161,
            expiresAt: pendingPayments.get(paymentId).expiresAt,
            qrData,
            savings: billing === 'yearly' ? savings : 0,
            instructions: {
                step1: `Envie exatamente ${amount} USDT`,
                step2: `Para a carteira: ${RECEIVER_WALLET.substring(0, 6)}...${RECEIVER_WALLET.substring(RECEIVER_WALLET.length - 4)}`,
                step3: `Na rede Arbitrum One (Chain ID: 42161)`,
                step4: `Contrato USDT: ${USDT_CONTRACT}`,
                step5: 'Após o envio, clique em "Verificar Pagamento"'
            }
        });
        
    } catch (error) {
        console.error('Erro ao criar pagamento:', error);
        res.status(500).json({ error: 'Erro ao criar pagamento' });
    }
});

// ============================================
// 2. VERIFICAR PAGAMENTO (VIA BLOCKCHAIN)
// ============================================
router.post('/crypto/verify', auth, async (req, res) => {
    try {
        const { paymentId, txHash } = req.body;
        
        const payment = pendingPayments.get(paymentId);
        if (!payment) {
            return res.status(404).json({ error: 'Pagamento não encontrado ou expirado' });
        }
        
        // Verificar se expirou
        if (new Date() > payment.expiresAt) {
            pendingPayments.delete(paymentId);
            return res.json({ 
                status: 'expired', 
                message: 'Pagamento expirado. Por favor, inicie um novo pagamento.' 
            });
        }
        
        if (!txHash) {
            return res.json({ 
                status: 'pending', 
                message: 'Aguardando hash da transação' 
            });
        }
        
        // Salvar o hash da transação
        payment.txHash = txHash;
        
        // NOTA: Em produção, você deve usar uma API como:
        // - Etherscan API (arbiscan.io) para verificar a transação
        // - Moralis API
        // - Infura + web3.js
        
        // SIMULAÇÃO DE VERIFICAÇÃO (substituir por chamada real à blockchain)
        // Em produção, use: https://api.arbiscan.io/api?module=transaction&action=gettxreceiptstatus&txhash=...
        
        // Simulando confirmação (3-5 segundos)
        setTimeout(async () => {
            try {
                // Aqui você faria a chamada real à blockchain
                // const isConfirmed = await verifyTransactionOnChain(txHash, payment.amount, RECEIVER_WALLET);
                const isConfirmed = true; // Simulação
                
                if (isConfirmed) {
                    payment.status = 'completed';
                    
                    // Calcular expiração do plano
                    const expiresAt = new Date();
                    if (payment.billing === 'monthly') {
                        expiresAt.setMonth(expiresAt.getMonth() + 1);
                    } else {
                        expiresAt.setFullYear(expiresAt.getFullYear() + 1);
                    }
                    
                    // Atualizar usuário no banco de dados
                    await User.findByIdAndUpdate(payment.userId, {
                        plan: payment.planId,
                        billing: payment.billing,
                        planExpiresAt: expiresAt,
                        lastPaymentAt: new Date(),
                        lastPaymentTx: txHash
                    });
                    
                    // Remover pagamento pendente
                    pendingPayments.delete(paymentId);
                    
                    console.log(`✅ Pagamento confirmado: ${paymentId} - Plano ${payment.planId} (${payment.billing})`);
                } else {
                    payment.status = 'failed';
                    console.log(`❌ Pagamento falhou: ${paymentId}`);
                }
            } catch (error) {
                console.error('Erro ao verificar transação:', error);
                payment.status = 'failed';
            }
        }, 5000);
        
        res.json({
            status: 'verifying',
            message: 'Transação recebida. Verificando na blockchain...',
            estimatedTime: '30 segundos'
        });
        
    } catch (error) {
        console.error('Erro ao verificar pagamento:', error);
        res.status(500).json({ error: 'Erro ao verificar pagamento' });
    }
});

// ============================================
// 3. VERIFICAR STATUS DO PAGAMENTO
// ============================================
router.get('/crypto/status/:paymentId', auth, async (req, res) => {
    try {
        const { paymentId } = req.params;
        const payment = pendingPayments.get(paymentId);
        
        if (!payment) {
            return res.json({ 
                status: 'not_found', 
                message: 'Pagamento não encontrado' 
            });
        }
        
        res.json({
            status: payment.status,
            amount: payment.amount,
            planId: payment.planId,
            billing: payment.billing,
            createdAt: payment.createdAt,
            expiresAt: payment.expiresAt,
            txHash: payment.txHash
        });
        
    } catch (error) {
        console.error('Erro ao verificar status:', error);
        res.status(500).json({ error: 'Erro ao verificar status' });
    }
});

// ============================================
// 4. VERIFICAR STATUS DO PLANO DO USUÁRIO
// ============================================
router.get('/status', auth, async (req, res) => {
    try {
        const user = await User.findById(req.userId);
        
        const isExpired = user.planExpiresAt && new Date() > new Date(user.planExpiresAt);
        
        if (isExpired && user.plan !== 'free') {
            user.plan = 'free';
            user.planExpiresAt = null;
            await user.save();
        }
        
        res.json({
            plan: user.plan,
            billing: user.billing || 'monthly',
            expiresAt: user.planExpiresAt,
            isActive: !isExpired,
            lastPaymentAt: user.lastPaymentAt,
            lastPaymentTx: user.lastPaymentTx
        });
        
    } catch (error) {
        console.error('Erro ao verificar status:', error);
        res.status(500).json({ error: 'Erro ao verificar status' });
    }
});

// ============================================
// 5. OBTER PREÇOS DOS PLANOS
// ============================================
router.get('/prices', (req, res) => {
    res.json(PLAN_PRICES);
});

// ============================================
// 6. FUNÇÃO REAL PARA VERIFICAR TRANSAÇÃO NA BLOCKCHAIN (ARBITRUM)
// ============================================
// NOTA: Descomente e configure quando for usar em produção

/*
const { Web3 } = require('web3');
const web3 = new Web3('https://arb1.arbitrum.io/rpc');

const USDT_ABI = [
    'function balanceOf(address) view returns (uint256)',
    'function transfer(address to, uint256 amount) returns (bool)',
    'function decimals() view returns (uint8)'
];

async function verifyTransactionOnChain(txHash, expectedAmount, receiverAddress) {
    try {
        // Obter detalhes da transação
        const tx = await web3.eth.getTransactionReceipt(txHash);
        
        if (!tx || tx.status !== '1') {
            return false;
        }
        
        // Verificar se a transação foi para o contrato USDT
        if (tx.to.toLowerCase() !== USDT_CONTRACT.toLowerCase()) {
            return false;
        }
        
        // Decodificar logs do contrato USDT
        const contract = new web3.eth.Contract(USDT_ABI, USDT_CONTRACT);
        
        // Procurar pelo evento Transfer
        for (const log of tx.logs) {
            if (log.address.toLowerCase() === USDT_CONTRACT.toLowerCase()) {
                const decoded = contract.events.Transfer.decode(log);
                if (decoded.returnValues.to.toLowerCase() === receiverAddress.toLowerCase()) {
                    const amount = decoded.returnValues.value / 1e6; // USDT tem 6 decimais
                    if (amount >= expectedAmount - 0.01) { // tolerância de 0.01 USDT
                        return true;
                    }
                }
            }
        }
        
        return false;
    } catch (error) {
        console.error('Erro ao verificar na blockchain:', error);
        return false;
    }
}
*/

module.exports = router;