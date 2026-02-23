const Question = require('../models/Question');
const asyncHandler = require('../utils/asyncHandler');
const { generateExam } = require('../exam-engine/examGenerator');
const { calculateScore } = require('../services/scoringService');
const ExamAttempt = require('../models/ExamAttempt');

exports.generateExamPaper = asyncHandler(async (req, res) => {
  const { subjectId, totalQuestions } = req.body;

  if (!subjectId) {
    return res.status(400).json({ message: 'subjectId is required.' });
  }

  const questions = await generateExam({
    subjectId,
    totalQuestions: Number(totalQuestions) || 10
  });

  res.json({ subjectId, totalQuestions: questions.length, questions });
});

exports.submitExam = asyncHandler(async (req, res) => {
  const { subjectId, questionIds, answers } = req.body;

  if (!subjectId || !Array.isArray(questionIds) || !answers) {
    return res.status(400).json({ message: 'subjectId, questionIds, and answers are required.' });
  }

  const questions = await Question.find({ _id: { $in: questionIds } });
  if (questions.length !== questionIds.length) {
    return res.status(400).json({ message: 'Invalid question IDs submitted.' });
  }

  const { score, answers: evaluatedAnswers } = calculateScore(questions, answers);

  const attempt = await ExamAttempt.create({
    subjectId,
    questions: questionIds,
    answers: evaluatedAnswers,
    score
  });

  res.status(201).json({
    attemptId: attempt._id,
    score,
    total: questionIds.length,
    percentage: Number(((score / questionIds.length) * 100).toFixed(2))
  });
});
