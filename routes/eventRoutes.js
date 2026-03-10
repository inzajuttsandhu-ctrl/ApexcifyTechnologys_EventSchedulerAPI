const express = require('express');
const router = express.Router();

// Controller import
const eventController = require('../controllers/eventController');

// Routes define karo
router.get('/events', eventController.getEvents);
router.post('/events', eventController.createEvent);

module.exports = router;