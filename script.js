const questions = [
  {
    question: "Which language is used for web apps?",

    answers: [
      { text: "Python", correct: false },

      { text: "JavaScript", correct: true },

      { text: "C++", correct: false },

      { text: "Java", correct: false },
    ],
  },

  {
    question: "Which app is mainly used for version control by developers?",

    answers: [
      { text: "Instagram", correct: false },

      { text: "GitHub", correct: true },

      { text: "Whatsapp", correct: false },

      { text: "Spotify", correct: false },
    ],
  },
  {
    question: "What type of lens is used in a magnifying glass?",
    answers: [
      { text: "Concave lens", correct: false },

      { text: "Convex lens", correct: true },

      { text: "Plane lens", correct: false },

      { text: "Cylindrical lens", correct: false },
    ],
  },
];

const questionElement = document.getElementById("question");

const answerButtons = document.getElementById("answer-buttons");

const nextButton = document.getElementById("next-btn");

let currentQuestionIndex = 0;

function startQuiz() {
  showQuestion();
}

function showQuestion() {
  resetState();

  let currentQuestion = questions[currentQuestionIndex];

  questionElement.innerHTML = currentQuestion.question;

  currentQuestion.answers.forEach((answer) => {
    const button = document.createElement("button");

    button.innerHTML = answer.text;

    button.classList.add("btn");

    answerButtons.appendChild(button);

    button.addEventListener("click", () => {
      if (answer.correct) {
        button.style.background = "green";
      } else {
        button.style.background = "red";
      }

      nextButton.style.display = "block";
    });
  });
}

function resetState() {
  nextButton.style.display = "none";

  answerButtons.innerHTML = "";
}

nextButton.addEventListener("click", () => {
  currentQuestionIndex++;

  if (currentQuestionIndex < questions.length) {
    showQuestion();
  } else {
    questionElement.innerHTML = "Quiz Finished 🎉";

    answerButtons.innerHTML = "";

    nextButton.style.display = "none";
  }
});

startQuiz();
