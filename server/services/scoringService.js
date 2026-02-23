function calculateScore(questions, answerMap) {
  let score = 0;
  const answers = questions.map((question) => {
    const selectedAnswer = Number(answerMap[question._id.toString()]);
    const isCorrect = Number.isInteger(selectedAnswer) && selectedAnswer === question.correctAnswer;

    if (isCorrect) score += 1;

    return {
      questionId: question._id,
      selectedAnswer: Number.isInteger(selectedAnswer) ? selectedAnswer : null,
      isCorrect
    };
  });

  return { score, answers };
}

module.exports = { calculateScore };
