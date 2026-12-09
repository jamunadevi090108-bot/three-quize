
/* Three-question quiz */

// Question array
const questions = [
    {
        question: "Which language is used to create web page structure?",
        answers: [
            "Python",
            "HTML",
            "Java",
            "C++"
        ],
        correctAnswer: "HTML"
    },
    {
        question: "Which language is used to style web pages?",
        answers: [
            "CSS",
            "Python",
            "C",
            "Java"
        ],
        correctAnswer: "CSS"
    },
    {
        question: "Which language makes web pages interactive?",
        answers: [
            "HTML",
            "SQL",
            "JavaScript",
            "CSS"
        ],
        correctAnswer: "JavaScript"
    }
];

// Get HTML elements
const questionNumber = document.getElementById("question-number");
const scoreDisplay = document.getElementById("score");
const questionElement = document.getElementById("question");
const answerButtons = document.getElementById("answer-buttons");
const feedback = document.getElementById("feedback");
const nextButton = document.getElementById("next-btn");
const progressBar = document.getElementById("progress-bar");
const quizArea = document.getElementById("quiz-area");
const resultArea = document.getElementById("result-area");
const finalScore = document.getElementById("final-score");
const resultMessage = document.getElementById("result-message");
const restartButton = document.getElementById("restart-btn");

// Quiz variables
let currentQuestionIndex = 0;
let score = 0;
let answered = false;

// Display question
function showQuestion() {
    answered = false;

    const currentQuestion = questions[currentQuestionIndex];

    questionNumber.textContent =
        `Question ${currentQuestionIndex + 1} of ${questions.length}`;

    scoreDisplay.textContent = `Score: ${score}`;

    questionElement.textContent = currentQuestion.question;

    answerButtons.innerHTML = "";
    feedback.textContent = "";
    feedback.className = "";

    nextButton.hidden = true;

    progressBar.style.width =
        `${(currentQuestionIndex / questions.length) * 100}%`;

    currentQuestion.answers.forEach(answer => {
        const button = document.createElement("button");

        button.textContent = answer;
        button.className = "answer-btn";

        button.addEventListener("click", () => {
            selectAnswer(button, answer);
        });

        answerButtons.appendChild(button);
    });
}

// Check selected answer
function selectAnswer(selectedButton, selectedAnswer) {

    // Prevent multiple answers for one question
    if (answered) {
        return;
    }

    answered = true;

    const currentQuestion = questions[currentQuestionIndex];

    const isCorrect =
        selectedAnswer === currentQuestion.correctAnswer;

    if (isCorrect) {
        score++;

        feedback.textContent = "Correct! Well done!";
        feedback.className = "feedback-correct";

        selectedButton.classList.add("correct");

    } else {
        feedback.textContent = "Incorrect! Try the next question.";
        feedback.className = "feedback-incorrect";

        selectedButton.classList.add("incorrect");

        // Highlight correct answer
        Array.from(answerButtons.children).forEach(button => {
            if (button.textContent === currentQuestion.correctAnswer) {
                button.classList.add("correct");
            }
        });
    }

    // Disable all answer buttons
    Array.from(answerButtons.children).forEach(button => {
        button.disabled = true;
    });

    scoreDisplay.textContent = `Score: ${score}`;

    progressBar.style.width =
        `${((currentQuestionIndex + 1) / questions.length) * 100}%`;

    nextButton.hidden = false;

    if (currentQuestionIndex === questions.length - 1) {
        nextButton.textContent = "View Final Score";
    } else {
        nextButton.textContent = "Next Question →";
    }
}

// Move to next question or results
nextButton.addEventListener("click", () => {

    if (!answered) {
        return;
    }

    currentQuestionIndex++;

    if (currentQuestionIndex < questions.length) {
        showQuestion();
    } else {
        showResult();
    }
});

// Show final score
function showResult() {

    quizArea.hidden = true;
    resultArea.hidden = false;

    finalScore.textContent =
        `Your Score: ${score} / ${questions.length}`;

    if (score === questions.length) {
        resultMessage.textContent =
            "Excellent! You answered every question correctly!";
    } else if (score >= 2) {
        resultMessage.textContent =
            "Great job! Keep learning and improving!";
    } else {
        resultMessage.textContent =
            "Good try! Practice more and try again!";
    }

    progressBar.style.width = "100%";
}

// Restart quiz
restartButton.addEventListener("click", () => {

    currentQuestionIndex = 0;
    score = 0;

    resultArea.hidden = true;
    quizArea.hidden = false;

    showQuestion();
});

// Start quiz
showQuestion();
