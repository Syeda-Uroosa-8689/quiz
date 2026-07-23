
// DOM Elements //

const startScreen = document.getElementById("startScreen");
const quizScreen = document.getElementById("quizScreen");

const resultScreen = document.getElementById("resultScreen");
const reviewScreen = document.getElementById("reviewScreen");

const startBtn = document.getElementById("startBtn");
const nextBtn = document.getElementById("nextBtn");

const prevBtn = document.getElementById("prevBtn");

const question = document.getElementById("question");
const options = document.getElementById("options");
const questionNumber = document.getElementById("questionNumber");
const timer = document.getElementById("time");


// Variables //

let currentQuestion = 0;
let score=0;
let timeleft=30;
let timerInterval;
let userAnswers=[];
let shuffledQuestions=[];

// Start Quiz //


function startQuiz() {
    startScreen.classList.add("hidden");
    quizScreen.classList.remove("hidden");
    score=0;
    currentenQuestion=0;
    userAnswer=[];
    shuffledQuestions=[...questions];
    shuffledQuestions.sort(()=>Math.random()=-0.5);
    showQuestion();

}
startBtn.addEventListener("click",startQuiz);

// Show Question //

function showQuestion() {
    clearInterval(timerInterval);
    timeLeft =30;
    startTimer();
    const q = shuffledQuestions[currentQuestion];
    question.innerText = q.question;
    questionNumber.innerText = currentQuestion +1;
    options.innerHTML = "";
    q.options.forEach((option,index) => {

        const div = document.createElement("div");
        div.className = "option";
        div.innerText = option;

        // Previous selected option //
        if (userAnswers[currentQuestion] === index) {

            div.classList.add("selected");

        }

        div.addEventListener("click",()=>{
            document.querySelectorAll(".option").forEach(opt=> {
                opt.classList.remove("selected");

            });
            div.classList.add("selected");
            userAnswers[currentQuestion] = index;

        });
        options.appendChild(div);

    });

}


// Timer //

function startTimer() {

    timer.innerText = timeLeft;
    timerInterval =setInterval(()=> {
        timeLeft--;
        timer.innerText = timeLeft;
        if (timeLeft === 0) {
            clearInterval(timerInterval);
            nextQuestion();

        }

    }, 1000);

}

// Next Question //

function nextQuestion() {

    if (currentQuestion < shuffledQuestions.length - 1) {
        currentQuestion++;
        showQuestion();

    }
    else {

        finishQuiz(); 

    }

}

// Previous Question //

function previousQuestion() {

    if (currentQuestion > 0) {
        currentQuestion--;
        showQuestion();

    }

}

// Button Events //

nextBtn.addEventListener("click",nextQuestion);
prevBtn.addEventListener("click",previousQuestion);

// Result Screen Elements //

const scoreText = document.getElementById("scoreText");
const correctText = document.getElementById("correctText");
const wrongText = document.getElementById("wrongText");
const reviewBtn = document.getElementById("reviewBtn");
const restartBtn = document.getElementById("restartBtn");
const reviewContainer = document.getElementById("reviewContainer");
const backResult = document.getElementById("backResult");


// Finish Quiz //

function finishQuiz() {

    clearInterval(timerInterval);
    calculateScore();
    quizScreen.classList.add("hidden");
    resultScreen.classList.remove("hidden");

}

// Calculate Score //

function calculateScore() {

    score =0;
    shuffledQuestions.forEach((q,index)=> {

        if (userAnswers[index] === q.answer) {

            score++;

        }

    });

    let wrong = shuffledQuestions.length - score;
    let percentage = ((score / shuffledQuestions.length) *100).toFixed(0);
    scoreText.innerText = `Score : ${percentage}%`;
    correctText.innerText = `Correct : ${score}`;
    wrongText.innerText = `Wrong : ${wrong}`;

}

// Review Answers //

function reviewAnswers() {

    resultScreen.classList.add("hidden");
    reviewScreen.classList.remove("hidden");
    reviewContainer.innerHTML = "";
    shuffledQuestions.forEach((q,index)=> {

        const div = document.createElement("div");
        div.className = "review-question";
        let userAnswer =
            userAnswers[index] !== undefined
                ? q.options[userAnswers[index]]
                : "Not Answered";
        let correctAnswer = q.options[q.answer];

        let status =
            userAnswers[index] === q.answer
                ? `<p class="correct"> Correct</p>`
                : `<p class="wrong"> Wrong</p>`;

        div.innerHTML = `

            <h3>Question ${index + 1}</h3>
            <p><strong>${q.question}</strong></p>
            <p>Your Answer :
            ${userAnswer}</p>
            <p>Correct Answer :
            ${correctAnswer}</p>
            ${status}

            <hr>

        `;

        reviewContainer.appendChild(div);

    });

}


// Restart Quiz //

function restartQuiz() {

    resultScreen.classList.add("hidden");
    reviewScreen.classList.add("hidden");
    startScreen.classList.remove("hidden");
    currentQuestion = 0;
    score = 0;
    userAnswers = [];
    clearInterval(timerInterval);

}

// Event Listeners //

reviewBtn.addEventListener("click", reviewAnswers);
restartBtn.addEventListener("click", restartQuiz);
backResult.addEventListener("click", () => {

    reviewScreen.classList.add("hidden");
    resultScreen.classList.remove("hidden");

});