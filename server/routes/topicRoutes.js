const express = require('express');
const topicController = require('../controllers/topicController');
const protectAdmin = require('../middleware/authMiddleware');

const router = express.Router();

router.get('/', topicController.getTopics);
router.get('/validate/:subjectId', protectAdmin, topicController.validateWeightage);
router.post('/', protectAdmin, topicController.createTopic);
router.put('/:id', protectAdmin, topicController.updateTopic);
router.delete('/:id', protectAdmin, topicController.deleteTopic);

module.exports = router;
