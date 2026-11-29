/* =====================================
   ONLINE QUIZ APPLICATION
   ===================================== */


/* 1. Quiz Questions */

const questions = [

    {
        question: "What does HTML stand for?",
        options: [
            "Hyper Text Markup Language",
            "High Text Machine Language",
            "Hyper Tool Multi Language",
            "Home Text Markup Language"
        ],
        answer: 0
    },

    {
        question: "Which language is used to style web pages?",
        options: [
            "HTML",
            "CSS",
            "C++",
            "Python"
        ],
        answer: 1
    },

    {
        question: "Which language makes websites interactive?",
        options: [
            "HTML",
            "CSS",
            "JavaScript",
            "SQL"
        ],
        answer: 2
    },

    {
        question: "Which tag is used for the largest heading in HTML?",
        options: [
            "<h6>",
            "<head>",
            "<heading>",
            "<h1>"
        ],
        answer: 3
    },

    {
        question: "Which symbol is used for an ID selector in CSS?",
        options: [
            ".",
            "#",
            "*",
            "@"
        ],
        answer: 1
    },

    {
        question: "Which keyword declares a constant in JavaScript?",
        options: [
            "var",
            "let",
            "const",
            "constant"
        ],
        answer: 2
    },

    {
        question: "Which HTML tag creates a hyperlink?",
        options: [
            "<a>",
            "<link>",
            "<href>",
            "<url>"
        ],
        answer: 0
    },

    {
        question: "Which property changes text color in CSS?",
        options: [
            "background",
            "font-size",
            "text-style",
            "color"
        ],
        answer: 3
    },

    {
        question: "Which method selects an element by its ID?",
        options: [
            "getElementById()",
            "getElementByClass()",
            "queryAll()",
            "getTag()"
        ],
        answer: 0
    },

    {
        question: "Which HTML tag is used to connect JavaScript?",
        options: [
            "<style>",
            "<script>",
            "<javascript>",
            "<code>"
        ],
        answer: 1
    }

];


/* 2. Get HTML Elements */

const welcomeScreen = document.getElementById("welcome-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");

const startBtn = document.getElementById("start-btn");
const nextBtn = document.getElementById("next-btn");
const prevBtn = document.getElementById("prev-btn");
const restartBtn = document.getElementById("restart-btn");

const questionText = document.getElementById("question-text");
const optionsContainer = document.getElementById("options-container");

const questionCounter = document.getElementById("question-counter");
const scoreDisplay = document.getElementById("score-display");
const progressBar = document.getElementById("progress-bar");

const feedback = document.getElementById("feedback");

const finalScore = document.getElementById("final-score");
const percentage = document.getElementById("percentage");
const resultMessage = document.getElementById("result-message");


/* 3. Quiz Variables */

let currentQuestion = 0;

let score = 0;

// Stores selected answers.
// -1 means no answer selected.

let userAnswers = new Array(questions.length).fill(-1);


/* 4. Show a Particular Screen */

function showScreen(screen) {

    welcomeScreen.classList.remove("active");
    quizScreen.classList.remove("active");
    resultScreen.classList.remove("active");

    screen.classList.add("active");

}


/* 5. Start Quiz */

function startQuiz() {

    currentQuestion = 0;

    score = 0;

    userAnswers = new Array(questions.length).fill(-1);

    showScreen(quizScreen);

    showQuestion();

}


/* 6. Calculate Score */

function calculateScore() {

    let total = 0;

    for (let i = 0; i < questions.length; i++) {

        if (userAnswers[i] === questions[i].answer) {

            total++;

        }

    }

    return total;

}


/* 7. Display Question */

function showQuestion() {

    const current = questions[currentQuestion];

    questionText.textContent = current.question;

    questionCounter.textContent =
        `Question ${currentQuestion + 1} of ${questions.length}`;

    score = calculateScore();

    scoreDisplay.textContent = `Score: ${score}`;

    // Update progress bar

    const progress =
        ((currentQuestion + 1) / questions.length) * 100;

    progressBar.style.width = `${progress}%`;


    // Clear old options

    optionsContainer.innerHTML = "";

    feedback.textContent = "";

    feedback.className = "feedback";


    // Create four options

    current.options.forEach((option, index) => {

        const button = document.createElement("button");

        button.textContent = `${String.fromCharCode(65 + index)}. ${option}`;

        button.classList.add("option-btn");

        // Check if this answer was previously selected

        if (userAnswers[currentQuestion] !== -1) {

            button.disabled = true;

            if (index === current.answer) {

                button.classList.add("correct");

            }

            if (index === userAnswers[currentQuestion] &&
                index !== current.answer) {

                button.classList.add("wrong");

            }

        }


        button.addEventListener("click", function () {

            selectAnswer(index);

        });

        optionsContainer.appendChild(button);

    });


    // Show feedback for an already selected answer

    if (userAnswers[currentQuestion] !== -1) {

        showFeedback();

    }


    // Previous button control

    prevBtn.disabled = currentQuestion === 0;


    // Next button control

    nextBtn.disabled = userAnswers[currentQuestion] === -1;

    if (currentQuestion === questions.length - 1) {

        nextBtn.textContent = "Finish Quiz ✓";

    } else {

        nextBtn.textContent = "Next →";

    }

}


/* 8. Select Answer */

function selectAnswer(selectedIndex) {

    // Do not allow changing an already submitted answer

    if (userAnswers[currentQuestion] !== -1) {

        return;

    }

    userAnswers[currentQuestion] = selectedIndex;

    score = calculateScore();

    scoreDisplay.textContent = `Score: ${score}`;

    // Update all option buttons

    const buttons =
        optionsContainer.querySelectorAll(".option-btn");

    const correctAnswer = questions[currentQuestion].answer;

    buttons.forEach((button, index) => {

        button.disabled = true;

        if (index === correctAnswer) {

            button.classList.add("correct");

        }

        if (index === selectedIndex &&
            selectedIndex !== correctAnswer) {

            button.classList.add("wrong");

        }

    });


    showFeedback();

    nextBtn.disabled = false;

}


/* 9. Show Correct or Incorrect Feedback */

function showFeedback() {

    const selectedAnswer = userAnswers[currentQuestion];

    const correctAnswer = questions[currentQuestion].answer;

    if (selectedAnswer === correctAnswer) {

        feedback.textContent = "✓ Correct Answer! Well done!";

        feedback.className = "feedback correct-text";

    } else {

        feedback.textContent =
            "✗ Incorrect! The correct answer is highlighted in green.";

        feedback.className = "feedback wrong-text";

    }

}


/* 10. Next Question */

function nextQuestion() {

    if (userAnswers[currentQuestion] === -1) {

        return;

    }

    if (currentQuestion < questions.length - 1) {

        currentQuestion++;

        showQuestion();

    } else {

        showResult();

    }

}


/* 11. Previous Question */

function previousQuestion() {

    if (currentQuestion > 0) {

        currentQuestion--;

        showQuestion();

    }

}


/* 12. Show Final Result */

function showResult() {

    score = calculateScore();

    const totalQuestions = questions.length;

    const percent =
        Math.round((score / totalQuestions) * 100);

    finalScore.textContent = `${score} / ${totalQuestions}`;

    percentage.textContent = `${percent}%`;


    // Performance message

    if (percent === 100) {

        resultMessage.textContent =
            "Excellent! Perfect Score! You are a Quiz Champion! 🏆";

    } else if (percent >= 80) {

        resultMessage.textContent =
            "Amazing work! You have excellent knowledge! 🌟";

    } else if (percent >= 60) {

        resultMessage.textContent =
            "Good job! Keep practising and improving! 👍";

    } else if (percent >= 40) {

        resultMessage.textContent =
            "Not bad! A little more practice will help you! 💪";

    } else {

        resultMessage.textContent =
            "Keep learning! Practice makes you better! 📚";

    }

    showScreen(resultScreen);

}


/* 13. Restart Quiz */

function restartQuiz() {

    currentQuestion = 0;

    score = 0;

    userAnswers = new Array(questions.length).fill(-1);

    showScreen(welcomeScreen);

}


/* 14. Button Event Listeners */

startBtn.addEventListener("click", startQuiz);

nextBtn.addEventListener("click", nextQuestion);

prevBtn.addEventListener("click", previousQuestion);

restartBtn.addEventListener("click", restartQuiz);