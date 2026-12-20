const wishTextInput = document.getElementById("wish-input");
const wishAddButton = document.getElementById("add-button");
const wishList = document.getElementById("wish-list");
const sendButton = document.getElementById("send-to-elves");
const wishClearButton = document.getElementById("clear-button");

const wishScreen = document.getElementById("wish-screen");
const questionScreem = document.getElementById("question-screen");
const progressText = document.getElementById("progress-text");
const questionText = document.getElementById("question-text");
const options = document.getElementById("options");
const finishScreen = document.getElementById("finish-screen");
const resultName = document.getElementById("result");
const resultScore = document.getElementById("result-score");


let wishes = [];
let currentQuestion = 0;
let score = 0;

const questions = [
    {
        text: "Did you do your chores this year?",
        answers: [
            {label: "Every single one!", points: 2},
            {label: "Sometimes", points: 1},
            {label: "Only when asked", points: -1},
            {label: "Not once", points: -2}
        ]
    },
    {
        text: "How did you treat your friends?",
        answers: [
            {label: "Like treasure", points: 2},
            {label: "Nice", points: 1},
            {label: "We argued a lot", points: -1},
            {label: "I stole their cookies and I don't regret it", points: -2}
        ]
    },
    {
        text: "Do you believe in Santa?",
        answers: [
            {label: "Of course!", points: 2},
            {label: "If he get me nice presents ig", points: 1},
            {label: "No", points: -1},
            {label: "I won't even put out milk and cookies for him", points: -2}
        ]
    }
]

wishAddButton.addEventListener("click", function(){
    let text = wishTextInput.value;
    if (text === "") return;
    wishes.push(text);
    wishTextInput.value = "";
    updateWishList();
});

wishClearButton.addEventListener("click", function(){
    wishes = [];
    updateWishList();
})

sendButton.addEventListener("click", function(){
    wishScreen.classList.add("hidden");
    questionScreem.classList.remove("hidden");
    nextQuestion();
})

function nextQuestion() {
    const shownQuestion = questions[currentQuestion];
    progressText.textContent = "Question " + (currentQuestion+1) + " of " + questions.length;
    questionText.textContent = shownQuestion.text;

    options.innerHTML = "";
    for(let i=0; i<shownQuestion.answers.length; i++) {
        const optionButton = document.createElement("button");
        optionButton.textContent = shownQuestion.answers[i].label;
        optionButton.addEventListener("click", function() {
            choseAnswer(shownQuestion.answers[i].points); 
        })
        options.appendChild(optionButton);
    }
}

function choseAnswer(points) {
    score += points;
    currentQuestion += 1;
    if(currentQuestion < questions.length) nextQuestion();
    else finish()
}

function finish() {
    finishScreen.classList.remove("hidden");
    questionScreem.classList.add("hidden");
    if(score >= (questions.length*2/3)) resultName.textContent = "You are on the nice list!";
    else resultName.textContent = "You are on the naughty list!";
    resultScore.textContent = "Your NQ (Nice-quotient) is " + (score+(questions.length*2));
}

function updateWishList() {
    wishList.innerHTML = "";
    for(let i=0; i<wishes.length; i++) {
        const li = document.createElement("li");
        li.textContent = wishes[i];
        wishList.appendChild(li);
    }
    if(wishes.length > 0) {
        sendButton.disabled = false;
        wishClearButton.disabled = false;
    } 
    else {
        sendButton.disabled = true;
        wishClearButton.disabled = true;
    }
}

wishTextInput.addEventListener("keydown", function (e) {
    if (e.key === "Enter") {
        wishAddButton.click();
    }
})