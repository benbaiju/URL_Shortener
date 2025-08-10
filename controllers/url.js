const URL = require('../models/url');
const shortid = require('shortid');

async function handleGenerateNewShortURL(req,res){
    const body = req.body;
    if (!body.url) {
        return res.status(400).json({ error: 'Original URL is required' });
    };
    const shortID = shortid(8);
    await URL.create({
        shortUrl: shortID,
        originalUrl: body.url,
        visitHistory: [],
    });

    return res.json({id:shortID});

}

async function findOriginalURLByShortId(req, res) {
    const shortId = req.params.shortId;
    if (!shortId) {
        return res.status(400).json({ error: 'Short ID is required' });
    }

    const originalURL = await URL.findOne({ shortUrl: shortId });
    if (!originalURL) {
        return res.status(404).json({ error: 'Original URL not found' });
    }

    await URL.updateOne(
        { shortUrl: shortId },
        {
            $push: { visitHistory: { timestamp: new Date(), userAgent: req.headers['user-agent'] } },
            $inc: { totalClicks: 1 }
        }
    );

    const updatedURL = await URL.findOne({ shortUrl: shortId });

    return res.redirect(updatedURL.originalUrl);
}

async function getURLAnalytics(req, res) {
    const shortId = req.params.shortId;
    if (!shortId) {
        return res.status(400).json({ error: 'Short ID is required' });
    }

    const urlData = await URL.findOne({ shortUrl: shortId });
    if (!urlData) {
        return res.status(404).json({ error: 'URL not found' });
    }

    return res.json({
        originalUrl: urlData.originalUrl,
        visitHistory: urlData.visitHistory,
        totalClicks: urlData.totalClicks
    });
}

async function handleGenerateNewShortURL(req, res) {
    const newShortID = shortid.generate(8);
    const oldShortID = req.params.shortId;
    if (!oldShortID) {
        return res.status(400).json({ error: 'Short ID is required' });
    }

    await URL.findOneAndUpdate(
        { shortUrl: oldShortID },
        { shortUrl: newShortID }
    );
    URL.deleteOne({ shortUrl: oldShortID });

    return res.json({ id: newShortID });
}

async function updateOriginalUrl(req, res) {
    try {
        const { oldUrl, newUrl } = req.body;

        if (!oldUrl || !newUrl) {
            return res.status(400).json({ error: 'Old URL and new URL are required' });
        }

        const updatedURL = await URL.findOneAndUpdate(
            { originalUrl: oldUrl },   
            { originalUrl: newUrl },  
            { new: true }              
        );

        if (!updatedURL) {
            return res.status(404).json({ error: 'URL not found' });
        }

        res.json({
            message: 'URL updated successfully',
            originalUrl: updatedURL.originalUrl
        });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Server error' });
    }
}

async function deleteShortURL(req, res) {
    const { oldUrl } = req.body;
    if (!oldUrl) {
        return res.status(400).json({ error: 'Old URL is required' });
    }

    const deletedURL = await URL.findOneAndDelete({ originalUrl: oldUrl });
    if (!deletedURL) {
        return res.status(404).json({ error: 'URL not found' });
    }

    return res.json({ message: 'Short URL deleted successfully' });
}
module.exports = {
    handleGenerateNewShortURL,
    findOriginalURLByShortId,
    getURLAnalytics,
    handleGenerateNewShortURL,
    updateOriginalUrl,
    deleteShortURL
};