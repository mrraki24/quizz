

const quizData = [
{
    question: "What does HTML stand for?",
    options: [
        "Hyper Text Markup Language",
        "Hyper Tool Markup Language",
        "Home Text Markup Language",
        "Hyperlinks Text Markup Language"
    ],
    answer: 0
},

{
    question: "Which language is used for styling web pages?",
    options: [
        "HTML",
        "CSS",
        "Java",
        "Python"
    ],
    answer: 1
},

{
    question: "Which language makes web pages interactive?",
    options: [
        "HTML",
        "JavaScript",
        "CSS",
        "Java"
    ],
    answer: 1
},

{
    question: "Which symbol is used for comments in JavaScript?",
    options: [
        "//",
        "#",
        "<!-- -->",
        "**"
    ],
    answer: 0
},

{
    question: "Which method prints output to the console?",
    options: [
        "print()",
        "console.log()",
        "echo()",
        "write()"
    ],
    answer: 1
},

{
    question: "Which keyword declares a variable?",
    options: [
        "let",
        "const",
        "var",
        "All of these"
    ],
    answer: 3
},

{
    question: "Which loop runs while a condition is true?",
    options: [
        "for",
        "while",
        "switch",
        "if"
    ],
    answer: 1
},

{
    question: "Which DOM method selects an element by id?",
    options: [
        "querySelector()",
        "getElementById()",
        "getElementsByClassName()",
        "querySelectorAll()"
    ],
    answer: 1
},

{
    question: "Which operator is used for strict equality?",
    options: [
        "=",
        "==",
        "===",
        "!="
    ],
    answer: 2
},

{
    question: "JSON stands for?",
    options: [
        "JavaScript Object Notation",
        "Java Source Object Network",
        "JavaScript Online Network",
        "Java Object Name"
    ],
    answer: 0
}
];



let currentQuestion = 0;
let userAnswers = [];



const welcome = document.getElementById("welcome");
const quiz = document.getElementById("quiz");
const result = document.getElementById("result");

const startBtn = document.getElementById("startBtn");
const nextBtn = document.getElementById("nextBtn");
const prevBtn = document.getElementById("prevBtn");
const submitBtn = document.getElementById("submitBtn");

const question = document.getElementById("question");
const options = document.getElementById("options");
const progress = document.getElementById("progress");
const progressFill = document.getElementById("progressFill");



startBtn.addEventListener("click", function () {

    welcome.classList.add("hide");
    quiz.classList.remove("hide");

    loadQuestion();

});



function loadQuestion() {

    progress.innerHTML =
        "Question " + (currentQuestion + 1) + " of " + quizData.length;

    progressFill.style.width =
        ((currentQuestion + 1) / quizData.length) * 100 + "%";

    question.innerHTML =
        quizData[currentQuestion].question;

    options.innerHTML = "";

    quizData[currentQuestion].options.forEach(function (option, index) {

        let div = document.createElement("div");

        div.classList.add("option");

        div.innerHTML = option;

        if (userAnswers[currentQuestion] == index) {
            div.classList.add("selected");
        }

        div.addEventListener("click", function () {

            userAnswers[currentQuestion] = index;

            loadQuestion();

        });

        options.appendChild(div);

    });

    prevBtn.disabled = currentQuestion === 0;

    if (currentQuestion === quizData.length - 1) {

        nextBtn.classList.add("hide");
        submitBtn.classList.remove("hide");

    } else {

        nextBtn.classList.remove("hide");
        submitBtn.classList.add("hide");

    }

}



nextBtn.addEventListener("click", function () {

    if (currentQuestion < quizData.length - 1) {

        currentQuestion++;

        loadQuestion();

    }

});






submitBtn.addEventListener("click", function () {

    let correct = 0;

    for (let i = 0; i < quizData.length; i++) {

        if (userAnswers[i] === quizData[i].answer) {
            correct++;
        }

    }

    let wrong = quizData.length - correct;

    let percentage = (correct / quizData.length) * 100;

    quiz.classList.add("hide");

    result.classList.remove("hide");

    document.getElementById("score").innerHTML =
        percentage.toFixed(0) + "%";

    document.getElementById("correct").innerHTML =
        correct;

    document.getElementById("wrong").innerHTML =
        wrong;

    let message = "";

    if (percentage >= 90) {

        message = "Excellent!";

    }
    else if (percentage >= 75) {

        message = "Great Job!";

    }
    else if (percentage >= 50) {

        message = "Good Effort!";

    }
    else {

        message = "Keep Practicing!";

    }

    document.getElementById("message").innerHTML =
        message;

});



document.getElementById("restartBtn").addEventListener("click", function () {

    currentQuestion = 0;

    userAnswers = [];

    result.classList.add("hide");

    welcome.classList.remove("hide");

});