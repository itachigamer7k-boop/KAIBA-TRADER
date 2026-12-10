const mongoose = require('mongoose');

const GoalSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    daily: {
        type: Number,
        default: 50
    },
    weekly: {
        type: Number,
        default: 300
    },
    drawdown: {
        type: Number,
        default: 25
    },
    updatedAt: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model('Goal', GoalSchema);