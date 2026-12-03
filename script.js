const questions = [
    { question: "Which language creates web pages?", options: ["HTML", "Python", "C", "Java"], answer: "HTML" },
    { question: "Which language styles web pages?", options: ["Java", "CSS", "C++", "Python"], answer: "CSS" },
    { question: "Which language makes pages interactive?", options: ["HTML", "CSS", "JavaScript", "C"], answer: "JavaScript" },
    { question: "What does CPU stand for?", options: ["Central Processing Unit", "Computer Personal Unit", "Central Program Utility", "Control Power Unit"], answer: "Central Processing Unit" },
    { question: "Which company developed Java?", options: ["Microsoft", "Sun Microsystems", "Google", "Apple"], answer: "Sun Microsystems" },
    { question: "Which symbol is used for JavaScript comments?", options: ["//", "#", "<!--", "**"], answer: "//" },
    { question: "Which is a database?", options: ["HTML", "MySQL", "CSS", "Windows"], answer: "MySQL" },
    { question: "What does RAM stand for?", options: ["Read Access Memory", "Random Access Memory", "Run All Memory", "Ready Application Memory"], answer: "Random Access Memory" },
    { question: "Which is an operating system?", options: ["Python", "Linux", "HTML", "MySQL"], answer: "Linux" },
    { question: "Which tag creates a heading in HTML?", options: ["<p>", "<h1>", "<img>", "<br>"], answer: "<h1>" }
];

let currentQuestion = 0;
let score = 0;
let timer;
let timeLeft = 15;
let answered = false;

function startQuiz() {
    currentQuestion = 0;
    score = 0;
    showQuestion();
}

function showQuestion() {
    clearInterval(timer);
    answered = false;
    timeLeft = 15;

    const q = questions[currentQuestion];

    document.getElementById("quiz").innerHTML = `
        <h3 id="timer">Time: 15s</h3>
        <p>Question ${currentQuestion + 1} of ${questions.length}</p>
        <progress value="${currentQuestion + 1}" max="${questions.length}"></progress>
        <h2>${q.question}</h2>
        <div id="options"></div>
    `;

    const optionsDiv = document.getElementById("options");

    q.options.forEach(option => {
        const button = document.createElement("button");
        button.textContent = option;
        button.onclick = () => checkAnswer(option);
        optionsDiv.appendChild(button);
    });

    timer = setInterval(() => {
        timeLeft--;
        document.getElementById("timer").textContent = "Time: " + timeLeft + "s";

        if (timeLeft <= 0) {
            clearInterval(timer);
            nextQuestion();
        }
    }, 1000);
}

function checkAnswer(selected) {
    if (answered) return;

    answered = true;
    clearInterval(timer);

    if (selected === questions[currentQuestion].answer) {
        score++;
    }

    nextQuestion();
}

function nextQuestion() {
    clearInterval(timer);
    currentQuestion++;

    if (currentQuestion < questions.length) {
        showQuestion();
    } else {
        showResult();
    }
}

function showResult() {
    document.getElementById("quiz").innerHTML = `
        <h2>Quiz Completed!</h2>
        <h1>${score} / ${questions.length}</h1>
        <p>Your final score</p>
        <button onclick="startQuiz()">Restart Quiz</button>
    `;
}