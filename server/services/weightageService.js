const Topic = require('../models/Topic');

async function validateSubjectWeightage(subjectId) {
  const topics = await Topic.find({ subjectId }).lean();
  const total = topics.reduce((sum, topic) => sum + topic.weightage, 0);
  return {
    total,
    isValid: total === 100,
    topics
  };
}

module.exports = { validateSubjectWeightage };
