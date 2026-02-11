// routes/announcementRoutes.js
const express = require('express');
const router = express.Router();
const { createAnnounce } = require('../controller/announcementCon.js');

router.post('/', createAnnounce);

module.exports = router;
