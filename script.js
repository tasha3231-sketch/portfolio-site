const modal = document.getElementById("quizModal");
const openButtons = [
  document.getElementById("openQuiz"),
  document.getElementById("openQuiz2")
].filter(Boolean);

const closeQuiz = document.getElementById("closeQuiz");
const startQuiz = document.getElementById("startQuiz");

const screens = {
  start: document.getElementById("quizStart"),
  question: document.getElementById("quizQuestion"),
  loading: document.getElementById("quizLoading"),
  result: document.getElementById("quizResult"),
};

const questions = [
  {
    title: "Что происходит, когда человек открывает сайт?",
    answers: [
      { text: "Сразу понятно", score: 2 },
      { text: "Нужно вчитываться", score: 1 },
      { text: "Непонятно", score: 0 },
    ],
  },
  {
    title: "Есть ли ощущение, что страница ведёт?",
    answers: [
      { text: "Да", score: 2 },
      { text: "Местами", score: 1 },
      { text: "Нет", score: 0 },
    ],
  },
  {
    title: "Понятно, куда смотреть?",
    answers: [
      { text: "Да", score: 2 },
      { text: "Иногда", score: 1 },
      { text: "Нет", score: 0 },
    ],
  },
  {
    title: "Есть ли взаимодействие?",
    answers: [
      { text: "Да", score: 2 },
      { text: "Минимально", score: 1 },
      { text: "Нет", score: 0 },
    ],
  },
  {
    title: "Как воспринимается сайт?",
    answers: [
      { text: "Как продукт", score: 2 },
      { text: "Нормально", score: 1 },
      { text: "Как у всех", score: 0 },
    ],
  },
];

let current = 0;
let score = 0;

function showScreen(name) {
  Object.values(screens).forEach((screen) => {
    if (screen) screen.classList.remove("active");
  });

  if (screens[name]) {
    screens[name].classList.add("active");
  }
}

function updateProgress(value) {
  const progressBar = document.getElementById("progressBar");
  if (progressBar) {
    progressBar.style.width = `${value}%`;
  }
}

function openModal() {
  if (!modal) return;

  modal.classList.add("open");
  current = 0;
  score = 0;
  updateProgress(0);
  showScreen("start");
}

function closeModal() {
  if (!modal) return;
  modal.classList.remove("open");
}

function renderQuestion() {
  const q = questions[current];

  const stepText = document.getElementById("stepText");
  const questionTitle = document.getElementById("questionTitle");
  const answers = document.getElementById("answers");

  if (!q || !stepText || !questionTitle || !answers) return;

  stepText.textContent = `${current + 1} из ${questions.length}`;
  questionTitle.textContent = q.title;
  answers.innerHTML = "";

  q.answers.forEach((answer) => {
    const button = document.createElement("button");
    button.textContent = answer.text;

    button.addEventListener("click", () => {
      score += answer.score;
      current += 1;

      updateProgress((current / questions.length) * 100);

      if (current < questions.length) {
        renderQuestion();
      } else {
        showLoading();
      }
    });

    answers.appendChild(button);
  });

  showScreen("question");
}

function showLoading() {
  showScreen("loading");

  setTimeout(() => {
    showResult();
  }, 1400);
}

function showResult() {
  const resultText = document.getElementById("resultText");
  if (!resultText) return;

  if (score <= 4) {
    resultText.textContent =
      "Сайт есть, но он не ведёт человека. Теряется первый экран, структура и вовлечение. Человек может смотреть — но не понимать, зачем идти дальше.";
  } else if (score <= 7) {
    resultText.textContent =
      "У сайта уже есть основа, но часть внимания теряется. Есть интерес, но не хватает сценария, акцентов и ощущения цельного продукта.";
  } else {
    resultText.textContent =
      "Сайт уже работает как инструмент: есть понятный вход, структура и движение. Его можно усилить деталями, интерактивом и подачей.";
  }

  showScreen("result");
}

openButtons.forEach((button) => {
  button.addEventListener("click", openModal);
});

if (closeQuiz) {
  closeQuiz.addEventListener("click", closeModal);
}

if (startQuiz) {
  startQuiz.addEventListener("click", renderQuestion);
}

if (modal) {
  modal.addEventListener("click", (event) => {
    if (event.target === modal) closeModal();
  });
}