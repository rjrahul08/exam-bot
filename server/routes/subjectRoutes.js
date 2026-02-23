const express = require('express');
const subjectController = require('../controllers/subjectController');
const protectAdmin = require('../middleware/authMiddleware');

const router = express.Router();

router.get('/', subjectController.getSubjects);
router.post('/', protectAdmin, subjectController.createSubject);
router.put('/:id', protectAdmin, subjectController.updateSubject);
router.delete('/:id', protectAdmin, subjectController.deleteSubject);

module.exports = router;
