const express = require('express');
const { getAttemptById } = require('../controllers/attemptController');

const router = express.Router();

router.get('/:id', getAttemptById);

module.exports = router;
