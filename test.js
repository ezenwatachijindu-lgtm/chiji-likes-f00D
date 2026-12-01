const assert = require("node:assert");
const { quizQuestions, scoreQuiz } = require("./quiz");

assert.strictEqual(quizQuestions.length, 10);
assert.strictEqual(scoreQuiz(quizQuestions, quizQuestions.map((item) => item.answer)), 10);
assert.strictEqual(scoreQuiz(quizQuestions, quizQuestions.map(() => "Wrong")), 0);
assert.ok(quizQuestions.every((item) =>
  item.question &&
  item.options.length === 4 &&
  item.options.includes(item.answer)
));

console.log("Quiz tests passed.");