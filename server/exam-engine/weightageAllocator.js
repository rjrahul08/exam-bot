function allocateByWeightage(topics, totalQuestions) {
  const base = topics.map((topic) => {
    const exact = (topic.weightage / 100) * totalQuestions;
    return {
      topicId: topic._id.toString(),
      exact,
      count: Math.floor(exact),
      remainder: exact - Math.floor(exact)
    };
  });

  const allocated = base.reduce((sum, item) => sum + item.count, 0);
  let remaining = totalQuestions - allocated;

  const byRemainder = [...base].sort((a, b) => b.remainder - a.remainder);

  let idx = 0;
  while (remaining > 0 && byRemainder.length > 0) {
    byRemainder[idx % byRemainder.length].count += 1;
    idx += 1;
    remaining -= 1;
  }

  return base.reduce((map, item) => {
    map[item.topicId] = item.count;
    return map;
  }, {});
}

module.exports = allocateByWeightage;
