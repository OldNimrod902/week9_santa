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

let wishes = [];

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
})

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