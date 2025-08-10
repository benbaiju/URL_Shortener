const mongoose = require('mongoose');

const urlSchema = new mongoose.Schema({
    originalUrl: { type: String, required: true },
    shortUrl: { type: String, required: true },
    totalClicks: { type: Number, default: 0 },
    visitHistory: [{
        timestamp: { type: Number, default: Date.now },
    }]
});

const URL = mongoose.model('Url', urlSchema);

module.exports = URL;
