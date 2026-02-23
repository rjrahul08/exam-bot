const Question = require('../models/Question');
const asyncHandler = require('../utils/asyncHandler');

exports.getQuestions = asyncHandler(async (req, res) => {
  const filter = {};
  if (req.query.subjectId) filter.subjectId = req.query.subjectId;
  if (req.query.topicId) filter.topicId = req.query.topicId;
  const questions = await Question.find(filter).sort({ createdAt: -1 });
  res.json(questions);
});

exports.createQuestion = asyncHandler(async (req, res) => {
  const question = await Question.create(req.body);
  res.status(201).json(question);
});

exports.updateQuestion = asyncHandler(async (req, res) => {
  const question = await Question.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
  if (!question) return res.status(404).json({ message: 'Question not found.' });
  res.json(question);
});

exports.deleteQuestion = asyncHandler(async (req, res) => {
  const question = await Question.findByIdAndDelete(req.params.id);
  if (!question) return res.status(404).json({ message: 'Question not found.' });
  res.json({ message: 'Question deleted successfully.' });
});
