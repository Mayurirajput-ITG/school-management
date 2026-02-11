const Announcement = require('../models/announcement.js');

const createAnnounce = async (data) => {
    try {
        const result = await Announcement.create(data);
        return {
            status: true,
            result: result,
        };
    } catch (error) {
        console.error(error);
        return {
            status: false,
            result: error.message,
        };
    }
};

module.exports = {
    createAnnounce,
};