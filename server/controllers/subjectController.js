const Subject = require('../models/Subject');
const asyncHandler = require('../utils/asyncHandler');

exports.getSubjects = asyncHandler(async (req, res) => {
  const filter = req.query.activeOnly === 'true' ? { isActive: true } : {};
  const subjects = await Subject.find(filter).sort({ createdAt: -1 });
  res.json(subjects);
});

exports.createSubject = asyncHandler(async (req, res) => {
  const subject = await Subject.create(req.body);
  res.status(201).json(subject);
});

exports.updateSubject = asyncHandler(async (req, res) => {
  const subject = await Subject.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
  if (!subject) return res.status(404).json({ message: 'Subject not found.' });
  res.json(subject);
});

exports.deleteSubject = asyncHandler(async (req, res) => {
  const subject = await Subject.findByIdAndDelete(req.params.id);
  if (!subject) return res.status(404).json({ message: 'Subject not found.' });
  res.json({ message: 'Subject deleted successfully.' });
});
