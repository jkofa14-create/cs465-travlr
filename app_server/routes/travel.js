// app_server/routes/travel.js

const express = require('express');
const router = express.Router();

const travelController = require('../controllers/travel');

// when someone goes to /travel, run the controller
router.get('/', travelController.travelList);

module.exports = router;
