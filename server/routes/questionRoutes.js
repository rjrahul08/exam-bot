const express = require('express');
const questionController = require('../controllers/questionController');
const protectAdmin = require('../middleware/authMiddleware');

const router = express.Router();

router.get('/', questionController.getQuestions);
router.post('/', protectAdmin, questionController.createQuestion);
router.put('/:id', protectAdmin, questionController.updateQuestion);
router.delete('/:id', protectAdmin, questionController.deleteQuestion);

module.exports = router;
