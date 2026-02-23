const ExamAttempt = require('../models/ExamAttempt');
const asyncHandler = require('../utils/asyncHandler');

exports.getAttemptById = asyncHandler(async (req, res) => {
  const attempt = await ExamAttempt.findById(req.params.id)
    .populate('subjectId', 'name')
    .populate('questions', 'question options explanation');

  if (!attempt) {
    return res.status(404).json({ message: 'Exam attempt not found.' });
  }

  res.json(attempt);
});
