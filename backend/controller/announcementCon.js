// controller/announcementCon.js
const announceService = require('../service/announceService.js');

const createAnnounce = async (req, res) => {
    try {
        const { status, result } = await announceService.createAnnounce(req.body);
        if (status) {
            return res.status(201).json(result);
        } else {
            return res.status(400).json({ error: result });
        }
    } catch (error) {
        console.error(error);
        return res.status(500).json({ error: 'Internal server error' });
    }
};

module.exports = {
    createAnnounce,
};
