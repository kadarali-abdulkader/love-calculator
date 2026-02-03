const questions = [
    {
        question: "When you have a disagreement, what usually happens?",
        options: [
            { text: "We ignore it and hope it goes away", score: 0 },
            { text: "We argue but make up quickly", score: 5 },
            { text: "We talk it out calmly until resolved", score: 10 },
            { text: "One of us gives in immediately", score: 2 }
        ]
    },
    {
        question: "What is your favorite way to spend a weekend together?",
        options: [
            { text: "Doing our own things separately", score: 0 },
            { text: "Cleaning the house", score: 3 },
            { text: "Watching movies or dining out", score: 7 },
            { text: "A romantic getaway or adventure", score: 10 }
        ]
    },
    {
        question: "How do you celebrate your anniversary?",
        options: [
            { text: "We usually forget it", score: 0 },
            { text: "A nice dinner at home", score: 5 },
            { text: "Exchanging small thoughtful gifts", score: 8 },
            { text: "Grand celebration or trip", score: 10 }
        ]
    },
    {
        question: "After 10 years, how would you describe your love?",
        options: [
            { text: "Fading", score: 0 },
            { text: "Comfortable", score: 5 },
            { text: "Strong and steady", score: 8 },
            { text: "Deeper than ever before", score: 10 }
        ]
    },
    {
        question: "Who usually says 'I love you' first?",
        options: [
            { text: "Neither of us really says it", score: 0 },
            { text: "It's always one person", score: 4 },
            { text: "We both say it often", score: 10 },
            { text: "Only on special occasions", score: 2 }
        ]
    },
    {
        question: "How do you handle household chores?",
        options: [
            { text: "One person does everything", score: 0 },
            { text: "We fight about it", score: 2 },
            { text: "We act as a team", score: 10 },
            { text: "We have assigned roles", score: 8 }
        ]
    },
    {
        question: "What's the secret to your 10-year marriage?",
        options: [
            { text: "Just luck", score: 2 },
            { text: "Patience and compromise", score: 8 },
            { text: "Endless love and laughter", score: 10 },
            { text: "Ignoring flaws", score: 4 }
        ]
    },
    {
        question: "When one of you is stressed, the other...",
        options: [
            { text: "Adds to the stress", score: 0 },
            { text: "Leaves them alone", score: 4 },
            { text: "Listens and offers support", score: 10 },
            { text: "Tries to distract them", score: 7 }
        ]
    },
    {
        question: "How important is physical affection to you both?",
        options: [
            { text: "Not important at all", score: 0 },
            { text: "Somewhat important", score: 5 },
            { text: "Very important", score: 8 },
            { text: "Essential, we cuddle daily", score: 10 }
        ]
    },
    {
        question: "Where do you see yourselves in another 10 years?",
        options: [
            { text: "Separated", score: 0 },
            { text: "Who knows?", score: 2 },
            { text: "Still together, same routine", score: 6 },
            { text: "Happier and more in love", score: 10 }
        ]
    }
];

let currentQuestion = 0;
let score = 0;

const introScreen = document.getElementById('intro');
const quizScreen = document.getElementById('quiz');
const resultScreen = document.getElementById('result');
const questionText = document.getElementById('question-text');
const optionsContainer = document.getElementById('options-container');
const progress = document.getElementById('progress');
const scoreValue = document.getElementById('score-value');
const resultMessage = document.getElementById('result-message');
const startBtn = document.getElementById('start-btn');

startBtn.addEventListener('click', startQuiz);

function startQuiz() {
    introScreen.classList.remove('active');
    introScreen.classList.add('hidden');
    quizScreen.classList.remove('hidden');
    setTimeout(() => quizScreen.classList.add('active'), 50);
    showQuestion();
}

function showQuestion() {
    const q = questions[currentQuestion];
    questionText.innerText = q.question;
    optionsContainer.innerHTML = '';

    q.options.forEach(opt => {
        const button = document.createElement('button');
        button.innerText = opt.text;
        button.classList.add('option-btn');
        button.addEventListener('click', () => selectAnswer(opt.score));
        optionsContainer.appendChild(button);
    });

    updateProgress();
}

function selectAnswer(points) {
    score += points;
    currentQuestion++;

    if (currentQuestion < questions.length) {
        showQuestion();
    } else {
        showResult();
    }
}

function updateProgress() {
    const percentage = ((currentQuestion) / questions.length) * 100;
    progress.style.width = percentage + '%';
}

function showResult() {
    quizScreen.classList.remove('active');
    quizScreen.classList.add('hidden');
    resultScreen.classList.remove('hidden');
    setTimeout(() => resultScreen.classList.add('active'), 50);

    const maxScore = questions.length * 10;
    const finalPercentage = Math.round((score / maxScore) * 100);

    // Animate score counter
    let tempScore = 0;
    const interval = setInterval(() => {
        tempScore++;
        scoreValue.innerText = tempScore;
        if (tempScore >= finalPercentage) {
            clearInterval(interval);
        }
    }, 20);

    // Set message based on score
    if (finalPercentage >= 90) {
        resultMessage.innerText = "Soulmates Forever! ❤️";
    } else if (finalPercentage >= 70) {
        resultMessage.innerText = "A Beautiful Love Story! 💕";
    } else if (finalPercentage >= 50) {
        resultMessage.innerText = "Strong Partners! 🤝";
    } else {
        resultMessage.innerText = "Keep Kindling the Spark! 🔥";
    }
}
