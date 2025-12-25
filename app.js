let gameseq = [];
let userseq = [];
let level = 0;
let started = false;

const buttonColors = ["red", "yellow", "green", "purple"];
let h2 = document.querySelector("h2");

// GAME START
document.addEventListener("keypress", function () {
    if (started === false) {
        started = true;
        levelup();
    }
});

// FLASH FUNCTIONS
function gameFlash(btn) {
    btn.classList.add("flash");
    setTimeout(() => btn.classList.remove("flash"), 250);
}

function userFlash(btn) {
    btn.classList.add("userflash");
    setTimeout(() => btn.classList.remove("userflash"), 250);
}

// LEVEL UP
function levelup() {
    userseq = [];
    level++;
    h2.innerText = `Level ${level}`;

    let randIdx = Math.floor(Math.random() * 4);
    let randColor = buttonColors[randIdx];
    let randbtn = document.querySelector(`.${randColor}`);

    gameseq.push(randColor);
    gameFlash(randbtn);
}

// CHECK ANSWER
function checkAns(idx) {
    if (userseq[idx] === gameseq[idx]) {
        if (userseq.length === gameseq.length) {
            setTimeout(levelup, 1000);
        }
    } else {
        gameOver();
    }
}

// GAME OVER
function gameOver() {
    h2.innerText = "Game Over! Press any key to restart";
    document.body.style.backgroundColor = "red";

    setTimeout(() => {
        document.body.style.backgroundColor = "#011f3f";
    }, 200);

    reset();
}

// RESET GAME
function reset() {
    started = false;
    gameseq = [];
    userseq = [];
    level = 0;
}

// BUTTON PRESS
function btnpress() {
    if (!started) return;

    let btn = this;
    userFlash(btn);

    let userColor = btn.getAttribute("id");
    userseq.push(userColor);

    checkAns(userseq.length - 1);
}

// EVENT LISTENERS
let allBtns = document.querySelectorAll(".btn");
for (let btn of allBtns) {
    btn.addEventListener("click", btnpress);
}
