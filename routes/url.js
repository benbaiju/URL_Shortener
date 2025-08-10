const express = require('express');
const controller = require('../controllers/url');
const { find } = require('../models/url');

const router = express.Router();

router.post('/',controller.handleGenerateNewShortURL);
router.get('/:shortId',controller.findOriginalURLByShortId);
router.get('/analytics/:shortId', controller.getURLAnalytics);
router.put('/update', controller.updateOriginalUrl);
router.put('/:shortId', controller.handleGenerateNewShortURL);
router.delete('/', controller.deleteShortURL);
module.exports = router;