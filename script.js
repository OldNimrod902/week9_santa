const wishTextInput = document.getElementById("wish-input");
const wishAddButton = document.getElementById("add-button");
const wishList = document.getElementById("wish-list");
const sendButton = document.getElementById("send-to-elves");
const wishClearButton = document.getElementById("clear-button");

let wishes = [];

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