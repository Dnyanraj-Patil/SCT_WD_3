const quizBox = document.getElementById("quiz-box");
const submitBtn = document.getElementById("submit-btn");
const resultBox = document.getElementById("result-box");
const themeToggle = document.getElementById("theme-toggle");

let currentQuestion = 0;
let score = 0;

if (localStorage.getItem("theme") === "dark") {
  document.body.classList.add("dark");
  themeToggle.textContent = "☀️";
}

themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  const isDark = document.body.classList.contains("dark");
  localStorage.setItem("theme", isDark ? "dark" : "light");
  themeToggle.textContent = isDark ? "☀️" : "🌙";
});

const quizData = [
  {
    type: "single",
    question: "Which language is primarily used for Android development?",
    options: ["Python", "Java", "Swift", "C#"],
    answer: "Java"
  },
  {
    type: "multi",
    question: "Which of these are frontend technologies?",
    options: ["HTML", "CSS", "Flask", "JavaScript"],
    answer: ["HTML", "CSS", "JavaScript"]
  },
  {
    type: "text",
    question: "Fill in the blank: CSS stands for ______.",
    answer: "Cascading Style Sheets"
  },
  {
    type: "single",
    question: "What does API stand for?",
    options: ["Application Programming Interface", "Advanced Program Integration", "Automated Process Input", "Applied Protocol Interface"],
    answer: "Application Programming Interface"
  },
  {
    type: "multi",
    question: "Which of these are backend frameworks?",
    options: ["Flask", "Django", "React", "Express"],
    answer: ["Flask", "Django", "Express"]
  },
  {
    type: "text",
    question: "Fill in the blank: Git is a ______ control system.",
    answer: "version"
  },
  {
    type: "single",
    question: "Which HTML tag is used to create a hyperlink?",
    options: ["link", "a", "href", "url"],
    answer: "<a>"
  },
  {
    type: "multi",
    question: "Which of these are cloud platforms?",
    options: ["AWS", "Azure", "Firebase", "GitHub"],
    answer: ["AWS", "Azure", "Firebase"]
  },
  {
    type: "text",
    question: "Fill in the blank: JavaScript is a ______-side scripting language.",
    answer: "client"
  },
  {
    type: "single",
    question: "Which of these is a NoSQL database?",
    options: ["MySQL", "PostgreSQL", "MongoDB", "Oracle"],
    answer: "MongoDB"
  }
];

function loadQuestion() {
  quizBox.innerHTML = "";
  resultBox.textContent = "";

  const q = quizData[currentQuestion];
  const wrapper = document.createElement("div");
  wrapper.className = "question";

  const title = document.createElement("p");
  title.textContent = q.question;
  wrapper.appendChild(title);

  if (q.type === "single") {
    q.options.forEach(opt => {
      const label = document.createElement("label");
      label.innerHTML = `<input type="radio" name="answer" value="${opt}"> ${opt}`;
      wrapper.appendChild(label);
    });
  } else if (q.type === "multi") {
    q.options.forEach(opt => {
      const label = document.createElement("label");
      label.innerHTML = `<input type="checkbox" name="answer" value="${opt}"> ${opt}`;
      wrapper.appendChild(label);
    });
  } else if (q.type === "text") {
    const input = document.createElement("input");
    input.type = "text";
    input.name = "answer";
    input.placeholder = "Type your answer";
    wrapper.appendChild(input);
  }

  quizBox.appendChild(wrapper);
}

function checkAnswer() {
  const q = quizData[currentQuestion];
  let userAnswer;

  if (q.type === "single") {
    const selected = document.querySelector('input[name="answer"]:checked');
    if (!selected) return alert("Please select an answer.");
    userAnswer = selected.value;
    if (userAnswer === q.answer) score++;
  } else if (q.type === "multi") {
    const selected = Array.from(document.querySelectorAll('input[name="answer"]:checked')).map(el => el.value);
    if (selected.length === 0) return alert("Please select at least one option.");
    if (arraysEqual(selected.sort(), q.answer.sort())) score++;
  } else if (q.type === "text") {
    const input = document.querySelector('input[name="answer"]');
    if (!input.value.trim()) return alert("Please enter your answer.");
    if (input.value.trim().toLowerCase() === q.answer.toLowerCase()) score++;
  }

  currentQuestion++;
  if (currentQuestion < quizData.length) {
    loadQuestion();
  } else {
    quizBox.innerHTML = "";
    submitBtn.style.display = "none";

    let message = "";
    const total = quizData.length;
    const percent = (score / total) * 100;

    if (percent >= 80) {
      message = "🎉 Excellent work! You're a quiz master!";
    } else if (percent >= 50) {
      message = "👍 Good effort! You’re getting there.";
    } else {
      message = "💡 Keep practicing! Knowledge grows with effort.";
    }

    resultBox.innerHTML = `Your score: ${score} / ${total}<br><span>${message}</span>`;
  }
}


function arraysEqual(a, b) {
  return JSON.stringify(a) === JSON.stringify(b);
}

submitBtn.addEventListener("click", checkAnswer);
loadQuestion();
