const express = require('express');
const auth = require('../middleware/auth');
const Trade = require('../models/Trade');

const router = express.Router();

// Buscar todos os trades do usuário
router.get('/', auth, async (req, res) => {
    try {
        const trades = await Trade.find({ userId: req.userId }).sort({ date: -1 });
        res.json(trades);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Erro ao buscar trades' });
    }
});

// Criar novo trade
router.post('/', auth, async (req, res) => {
    try {
        const { date, initialCapital, gain, loss, finalCapital, lp, asset } = req.body;
        
        const trade = await Trade.create({
            userId: req.userId,
            date,
            initialCapital,
            gain,
            loss,
            finalCapital,
            lp,
            asset: asset || 'GERAL'
        });
        
        res.status(201).json(trade);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Erro ao criar trade' });
    }
});

// Atualizar trade
router.put('/:id', auth, async (req, res) => {
    try {
        const trade = await Trade.findOneAndUpdate(
            { _id: req.params.id, userId: req.userId },
            req.body,
            { new: true }
        );
        
        if (!trade) {
            return res.status(404).json({ error: 'Trade não encontrado' });
        }
        
        res.json(trade);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Erro ao atualizar trade' });
    }
});

// Deletar trade
router.delete('/:id', auth, async (req, res) => {
    try {
        const trade = await Trade.findOneAndDelete({
            _id: req.params.id,
            userId: req.userId
        });
        
        if (!trade) {
            return res.status(404).json({ error: 'Trade não encontrado' });
        }
        
        res.json({ success: true });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Erro ao deletar trade' });
    }
});

module.exports = router;