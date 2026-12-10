const express = require('express');
const auth = require('../middleware/auth');
const Goal = require('../models/Goal');

const router = express.Router();

// Buscar metas do usuário
router.get('/', auth, async (req, res) => {
    try {
        let goal = await Goal.findOne({ userId: req.userId });
        
        if (!goal) {
            goal = await Goal.create({ userId: req.userId });
        }
        
        res.json(goal);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Erro ao buscar metas' });
    }
});

// Atualizar metas
router.put('/', auth, async (req, res) => {
    try {
        const { daily, weekly, drawdown } = req.body;
        
        const goal = await Goal.findOneAndUpdate(
            { userId: req.userId },
            { daily, weekly, drawdown, updatedAt: new Date() },
            { new: true, upsert: true }
        );
        
        res.json(goal);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Erro ao atualizar metas' });
    }
});

module.exports = router;