const readline = require("readline");

const quizQuestions = [
  {
    question: "Which planet has the shortest year?",
    options: ["Mercury", "Venus", "Earth", "Mars"],
    answer: "Mercury"
  },
  {
    question: "Who wrote the novel '1984'?",
    options: ["George Orwell", " Aldous Huxley", "Ray Bradbury", "H. G. Wells"],
    answer: "George Orwell"
  },
  {
    question: "What is the capital of Canada?",
    options: ["Toronto", "Vancouver", "Ottawa", "Montreal"],
    answer: "Ottawa"
  },
  {
    question: "Which element has the chemical symbol Au?",
    options: ["Silver", "Gold", "Copper", "Argon"],
    answer: "Gold"
  },
  {
    question: "In which ocean is the island of Madagascar?",
    options: ["Atlantic Ocean", "Indian Ocean", "Pacific Ocean", "Arctic Ocean"],
    answer: "Indian Ocean"
  },
  {
    question: "How many time zones does Russia span?",
    options: ["7", "9", "11", "13"],
    answer: "11"
  },
  {
    question: "Which artist painted 'The Starry Night'?",
    options: ["Claude Monet", "Pablo Picasso", "Vincent van Gogh", "Edvard Munch"],
    answer: "Vincent van Gogh"
  },
  {
    question: "What is the largest internal organ in the human body?",
    options: ["Heart", "Lungs", "Liver", "Kidneys"],
    answer: "Liver"
  },
  {
    question: "The ancient city of Petra is located in which country?",
    options: ["Jordan", "Egypt", "Turkey", "Lebanon"],
    answer: "Jordan"
  },
  {
    question: "Which language has the most native speakers?",
    options: ["English", "Hindi", "Mandarin Chinese", "Spanish"],
    answer: "Mandarin Chinese"
  }
];

function scoreQuiz(questions, answers) {
  if (!Array.isArray(questions) || !Array.isArray(answers)) {
    throw new TypeError("Questions and answers must be arrays");
  }

  return questions.reduce((score, item, index) => {
    return score + (String(answers[index]).trim().toLowerCase() ===
      String(item.answer).trim().toLowerCase() ? 1 : 0);
  }, 0);
}

async function runQuiz(questionList = quizQuestions, input = process.stdin, output = process.stdout) {
  const rl = readline.createInterface({ input, output });
  const answers = [];

  const ask = (prompt) => new Promise((resolve) => rl.question(prompt, resolve));

  output.write("General Knowledge Quiz - Medium Difficulty\n");
  output.write(`Answer 10 questions. Enter the option letter or text.\n\n`);

  for (let index = 0; index < questionList.length; index++) {
    const item = questionList[index];
    output.write(`${index + 1}. ${item.question}\n`);
    item.options.forEach((option, optionIndex) => {
      output.write(`   ${String.fromCharCode(65 + optionIndex)}. ${option}\n`);
    });

    const response = (await ask("Your answer: ")).trim();
    const optionIndex = response.toUpperCase().charCodeAt(0) - 65;
    const answer = /^[A-Z]$/i.test(response) && item.options[optionIndex]
      ? item.options[optionIndex]
      : response;
    answers.push(answer);
    output.write("\n");
  }

  rl.close();

  const score = scoreQuiz(questionList, answers);
  output.write(`You scored ${score} out of ${questionList.length}.\n`);
  return { score, total: questionList.length, answers };
}

if (require.main === module) {
  runQuiz().catch((error) => {
    console.error(error.message);
    process.exitCode = 1;
  });
}

module.exports = {
  quizQuestions,
  questions: quizQuestions,
  scoreQuiz,
  runQuiz
};