const express = require('express');
const examController = require('../controllers/examController');

const router = express.Router();

router.post('/generate', examController.generateExamPaper);
router.post('/submit', examController.submitExam);

module.exports = router;
