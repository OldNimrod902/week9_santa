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
const music = document.getElementById("music");
const musicButton = document.getElementById("music-button");
const restartButton = document.getElementById("restart-button");
const resultWishes = document.getElementById("result-wishes");
const resultGotwishes = document.getElementById("intro-gifts");
const resulttotalWishes = document.getElementById("intro-total");
const certNameInput = document.getElementById("name-input");
const certDownloadButton = document.getElementById("cert-download");
const certButton = document.getElementById("get-certificate-button");
const certScreen = document.getElementById("certificate-screen");
const txtExportButton = document.getElementById("txt-export-button");
const countdown = document.getElementById("countdown");
const progressBar = document.getElementById("filled-progress-bar");
const presents = document.getElementById("presents");
const coal = document.getElementById("coal");
const santaMessage = document.getElementById("santa-message");
const volumeSilder = document.getElementById("volume-slider");
const questionCountSelect = document.getElementById("question-count");
const snowToggle = document.getElementById("snow-toggle");

let wishes = [];
let currentQuestion = 0;
let score = 0;
let NQpercentage = 0;
let certname = "youShouldntSeeThis";
let isNice = false;
let giftCount = 0;
let shuffledWishes = [];

music.volume = 0.5;

let questions = [];

async function loadQuestions() {
    const response = await fetch("questions.json");
    questions = await response.json();
}

loadQuestions();

txtExportButton.addEventListener("click", function(){
    let text = "MY LETTER TO SANTA\n";
    text += "I was " + NQpercentage + "% nice this year\n\n";
    if(shuffledWishes.length === giftCount) text += "Santa will bring all " + giftCount + " gifts I asked for:\n";
    else text += "Santa will bring " + giftCount + " out of my " + wishes.length + " wishes:\n";
    for(let i=0; i<giftCount; i++) {
        text += "- " + shuffledWishes[i] + "\n";
    }
    if(shuffledWishes.length != giftCount) {
        text += "\nSanta thinks I don't deserve:\n";
        for(let i=giftCount; i<wishes.length; i++) {
            text += "- " + shuffledWishes[i] + "\n";
        }
    }

    const blob = new Blob([text], {type: "text/plain"});
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "my_wishes.txt";
    link.click();
    URL.revokeObjectURL(link.href);
})

certButton.addEventListener("click", function(){
    certButton.disabled=true;
    certScreen.classList.remove("hidden");
})

certDownloadButton.addEventListener("click", function(){
    certname = certNameInput.value.trim();
    if(certname === "") return;

    const img = new Image();
    img.onload = function() {
        const canvas = document.createElement("canvas");
        canvas.width = img.width;
        canvas.height = img.height;
        const ctx = canvas.getContext("2d");

        ctx.drawImage(img, 0, 0);
        ctx.textAlign = "center";
        ctx.fillStyle = "rgb(160, 24, 48)"
        ctx.font = 'italic 60px "Modern Antiqua", serif';
        ctx.fillText(certname, 1000, 650);

        const link = document.createElement("a");
        link.download = "certificate.png";
        link.href = canvas.toDataURL("image/png");
        link.click();
    };
    if(isNice) img.src = "certificate_nice.png";
    else img.src = "certificate_naughty.png";
})

restartButton.addEventListener("click", function(){
    location.reload();
})

musicButton.addEventListener("click", function(){
    if(music.paused) {
        music.play();
        musicButton.textContent = "Pause";
    }
    else {
        music.pause();
        musicButton.textContent = "Play";
    }
})

wishTextInput.addEventListener("input", function(){
    if(wishTextInput.value === "") wishAddButton.disabled = true;
    else wishAddButton.disabled = false;
})

wishAddButton.addEventListener("click", function(){
    let text = wishTextInput.value.trim();
    if (text === "") return;
    wishes.push(text);
    wishTextInput.value = "";
    updateWishList();
    wishTextInput.focus();
    wishAddButton.disabled = true;
});

wishClearButton.addEventListener("click", function(){
    wishes = [];
    updateWishList();
})

sendButton.addEventListener("click", function(){
    wishScreen.classList.add("hidden");
    questionScreem.classList.remove("hidden");
    questions.sort(function() {
        return Math.random() - 0.5
    })
    questions.length = Number(questionCountSelect.value);
    nextQuestion();
})

function nextQuestion() {
    const shownQuestion = questions[currentQuestion];
    progressText.textContent = "Question " + (currentQuestion+1) + " of " + questions.length;
    progressBar.style.width = ((currentQuestion+1)/questions.length*100) + "%";
    questionText.textContent = shownQuestion.text;

    options.innerHTML = "";
    questions[currentQuestion].answers.sort(function() {
        return Math.random() - 0.5
    })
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

    NQpercentage=Math.round((score+(questions.length*2))/(questions.length*4)*100);

    if(NQpercentage >= 60) {
        resultName.textContent = "nice";
        presents.classList.remove("hidden");
    }
    else {
        resultName.textContent = "naughty";
        coal.classList.remove("hidden");
    }

    isNice = (NQpercentage >= 60);

    resultScore.textContent = NQpercentage;

    if(NQpercentage >= 90) santaMessage.textContent = "Ho! Ho! Ho! I am very proud of you!";
    else if(NQpercentage >= 60) santaMessage.textContent = "You did great, but next year could be even better!";
    else if(NQpercentage >= 30) santaMessage.textContent = "The coal is being prepared for you!";
    else santaMessage.textContent = "You should be ashamed of yourself! Oh! Oh! Oh!";

    giftCount = Math.round(NQpercentage / 100 * wishes.length);
    if (giftCount < 1) giftCount = 1;

    resultGotwishes.textContent = giftCount;
    resulttotalWishes.textContent = wishes.length;

    shuffledWishes = wishes.slice();
    shuffledWishes.sort(function() {
        return Math.random() - 0.5
    })

    for(let i=0; i<giftCount; i++) {
        const li = document.createElement("li");
        li.textContent = shuffledWishes[i];
        resultWishes.appendChild(li);
    }
    for(let i=giftCount; i<shuffledWishes.length; i++) {
        const li = document.createElement("li");
        li.textContent = shuffledWishes[i];
        li.classList.add("crossed");
        resultWishes.appendChild(li);
    }
}

function updateWishList() {
    wishList.innerHTML = "";
    for(let i=0; i<wishes.length; i++) {
        const li = document.createElement("li");
        li.textContent = wishes[i];

        const removeButton = document.createElement("button");
        removeButton.textContent = "X";
        removeButton.addEventListener("click", function(){
            wishes.splice(i, 1);
            updateWishList();
        });
        li.appendChild(removeButton);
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

function updateCountdown() {
    const now = new Date();
    if (now.getMonth() === 11 && now.getDate() === 25) {
        countdown.textContent = "Merry Christmas!";
        return;
    }
    let christmas = new Date(now.getFullYear(), 11, 25);
    if (now>christmas) christmas = new Date(now.getFullYear()+1, 11, 25);
    const totalSeconds = (christmas - now) / 1000;
    const days = Math.floor(totalSeconds / 86400);
    const hours = Math.floor((totalSeconds%86400)/3600);
    const minutes = Math.floor((totalSeconds%3600)/60);
    const seconds = Math.floor((totalSeconds%60));

    countdown.textContent=days + "d " + hours + "h " + minutes + "m " + seconds + "s until Christmas!"

}

updateCountdown();
setInterval(updateCountdown, 1000)

volumeSilder.addEventListener("input", function(){
    music.volume = volumeSilder.value / 100;
})

let isSnowEnabled = true;

setInterval(function() {
    if (isSnowEnabled) {
        const snowflake = document.createElement("div");
        snowflake.textContent="❄";
        snowflake.classList.add("snowflake");
        snowflake.style.left = Math.random() * 95 + "vw";
        snowflake.style.fontSize = (Math.random() * 20 + 10) + "px";
        document.body.appendChild(snowflake);

        setTimeout(function() {
            snowflake.remove();
        }, 6000)
    }
}, 300);

snowToggle.addEventListener("click", function(){
    isSnowEnabled = !isSnowEnabled;
    if(isSnowEnabled) snowToggle.textContent = "Disable snow";
    else snowToggle.textContent = "Enable snow";
})