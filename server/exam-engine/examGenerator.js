const Question = require('../models/Question');
const Topic = require('../models/Topic');
const allocateByWeightage = require('./weightageAllocator');
const { pickRandom, shuffle } = require('./randomUtils');

async function generateExam({ subjectId, totalQuestions = 10 }) {
  const topics = await Topic.find({ subjectId }).lean();

  if (!topics.length) {
    throw new Error('No topics found for this subject.');
  }

  const totalWeight = topics.reduce((sum, topic) => sum + topic.weightage, 0);
  if (totalWeight !== 100) {
    throw new Error('Topic weightage must total exactly 100%.');
  }

  const allocation = allocateByWeightage(topics, totalQuestions);
  const selectedQuestions = [];

  for (const topic of topics) {
    const topicId = topic._id.toString();
    const count = allocation[topicId] || 0;

    if (count === 0) continue;

    const pool = await Question.find({ subjectId, topicId: topic._id }).lean();

    if (pool.length < count) {
      throw new Error(`Insufficient questions in topic: ${topic.name}. Required: ${count}, available: ${pool.length}.`);
    }

    const sampled = pickRandom(pool, count);
    selectedQuestions.push(...sampled);
  }

  const deduplicated = Array.from(new Map(selectedQuestions.map((q) => [q._id.toString(), q])).values());

  if (deduplicated.length !== totalQuestions) {
    throw new Error('Exam generation did not produce the expected question count.');
  }

  return shuffle(
    deduplicated.map((q) => ({
      _id: q._id,
      question: q.question,
      options: q.options,
      topicId: q.topicId,
      difficulty: q.difficulty
    }))
  );
}

module.exports = { generateExam };
