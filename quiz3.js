
const questions = [
    {
        question: "Which language is used to structure a web page?",
        answers: ["Python", "HTML", "Java", "C++"],
        correct: 1
    },
    {
        question: "Which language is used for styling web pages?",
        answers: ["CSS", "Java", "Python", "SQL"],
        correct: 0
    },
    {
        question: "What does CSS stand for?",
        answers: [
            "Computer Style Sheets",
            "Creative Style System",
            "Cascading Style Sheets",
            "Colorful Style Sheets"
        ],
        correct: 2
    },
    {
        question: "Which keyword declares a variable in JavaScript?",
        answers: ["int", "var", "print", "include"],
        correct: 1
    },
    {
        question: "Which HTML tag is used to create a hyperlink?",
        answers: ["<link>", "<a>", "<href>", "<url>"],
        correct: 1
    }
];

let currentQuestion = 0;
let score = 0;
let answered = false;

const questionElement = document.getElementById("question");
const answerButtons = document.getElementById("answerButtons");
const questionNumber = document.getElementById("questionNumber");
const scoreElement = document.getElementById("score");
const progress = document.getElementById("progress");
const feedback = document.getElementById("feedback");
const nextBtn = document.getElementById("nextBtn");

const quizCard = document.getElementById("quizCard");
const resultCard = document.getElementById("resultCard");

// Display question
function showQuestion() {

    answered = false;

    const question = questions[currentQuestion];

    questionNumber.textContent =
        `Question ${currentQuestion + 1} of ${questions.length}`;

    scoreElement.textContent = `Score: ${score}`;

    questionElement.textContent = question.question;

    progress.style.width =
        `${(currentQuestion / questions.length) * 100}%`;

    answerButtons.innerHTML = "";

    feedback.textContent = "";

    nextBtn.disabled = true;

    question.answers.forEach((answer, index) => {

        const button = document.createElement("button");

        button.className = "answer-btn";
        button.textContent = answer;

        button.addEventListener("click", () => {
            selectAnswer(index, button);
        });

        answerButtons.appendChild(button);

    });

}

// Check selected answer
function selectAnswer(selectedIndex, selectedButton) {

    if (answered) return;

    answered = true;

    const correctIndex = questions[currentQuestion].correct;

    const buttons = answerButtons.querySelectorAll(".answer-btn");

    buttons.forEach((button, index) => {

        button.disabled = true;

        if (index === correctIndex) {
            button.classList.add("correct");
        }

    });

    if (selectedIndex === correctIndex) {

        score++;

        feedback.textContent = "🎉 Correct Answer! Well done!";
        feedback.style.color = "#16a34a";

    } else {

        selectedButton.classList.add("wrong");

        feedback.textContent = "❌ Incorrect! Try the next question.";
        feedback.style.color = "#dc2626";

    }

    scoreElement.textContent = `Score: ${score}`;

    nextBtn.disabled = false;

    if (currentQuestion === questions.length - 1) {
        nextBtn.textContent = "See Result →";
    }

}

// Next question
nextBtn.addEventListener("click", function () {

    if (!answered) return;

    currentQuestion++;

    if (currentQuestion < questions.length) {

        showQuestion();

    } else {

        showResult();

    }

});

// Show final result
function showResult() {

    quizCard.classList.add("hidden");
    resultCard.classList.remove("hidden");

    progress.style.width = "100%";

    document.getElementById("finalScore").textContent =
        `${score} / ${questions.length}`;

    let resultMessage = "";

    if (score === questions.length) {
        resultMessage = "Excellent! You got all answers correct! 🏆";
    } else if (score >= 3) {
        resultMessage = "Great job! Keep learning and improving! 🌟";
    } else {
        resultMessage = "Good try! Practice more and try again! 💪";
    }

    document.getElementById("resultMessage").textContent =
        resultMessage;

}

// Restart quiz
document.getElementById("restartBtn").addEventListener("click", function () {

    currentQuestion = 0;
    score = 0;
    answered = false;

    quizCard.classList.remove("hidden");
    resultCard.classList.add("hidden");

    nextBtn.textContent = "Next Question →";

    showQuestion();

});

// Start quiz
showQuestion();
