const mongoose = require('mongoose');

const TradeSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    date: {
        type: String,
        required: true
    },
    initialCapital: {
        type: Number,
        required: true
    },
    gain: {
        type: Number,
        required: true,
        default: 0
    },
    loss: {
        type: Number,
        required: true,
        default: 0
    },
    finalCapital: {
        type: Number,
        required: true
    },
    lp: {
        type: Number,
        required: true
    },
    asset: {
        type: String,
        default: 'GERAL'
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model('Trade', TradeSchema);