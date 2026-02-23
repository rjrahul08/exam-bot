const Topic = require('../models/Topic');
const asyncHandler = require('../utils/asyncHandler');
const { validateSubjectWeightage } = require('../services/weightageService');

exports.getTopics = asyncHandler(async (req, res) => {
  const topics = await Topic.find(req.query.subjectId ? { subjectId: req.query.subjectId } : {}).sort({ createdAt: -1 });
  res.json(topics);
});

exports.createTopic = asyncHandler(async (req, res) => {
  const topic = await Topic.create(req.body);
  const weightageValidation = await validateSubjectWeightage(topic.subjectId);
  res.status(201).json({ topic, weightageValidation });
});

exports.updateTopic = asyncHandler(async (req, res) => {
  const topic = await Topic.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
  if (!topic) return res.status(404).json({ message: 'Topic not found.' });

  const weightageValidation = await validateSubjectWeightage(topic.subjectId);
  res.json({ topic, weightageValidation });
});

exports.deleteTopic = asyncHandler(async (req, res) => {
  const topic = await Topic.findByIdAndDelete(req.params.id);
  if (!topic) return res.status(404).json({ message: 'Topic not found.' });

  const weightageValidation = await validateSubjectWeightage(topic.subjectId);
  res.json({ message: 'Topic deleted successfully.', weightageValidation });
});

exports.validateWeightage = asyncHandler(async (req, res) => {
  const result = await validateSubjectWeightage(req.params.subjectId);
  res.json(result);
});
