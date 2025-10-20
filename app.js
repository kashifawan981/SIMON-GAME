let gameSeq = [];
let userSeq = [];
let score = 0;
let highScore = Number(localStorage.getItem("simonHighScore")) || 0;
let started = false;
let level = 0;

let scoreDisplay = document.getElementById("score");

let btns = ['red','green', 'yellow', 'purple'];
let h2 = document.querySelector('h2');

let startBtn = document.querySelector('button');

startBtn.addEventListener("click", function() {
    if (!started) {
        started = true;
        levelUp();
        startBtn.style.display = "none"; // hide button once game starts
    }
});

  function playSound(color) {
    let audio = new Audio(`assets/${color}.mp3`);
    audio.play();
} 

function btnFlash(btn){
     btn.classList.add('flash');
     playSound(btn.id);
     setTimeout(function(){
        btn.classList.remove('flash');
     }, 300);
}

function userFlash(btn){
     btn.classList.add('userflash');
     playSound(btn.id);
     console.log(btn.id);
     setTimeout(function(){
        btn.classList.remove('userflash');
     }, 300);
}
function levelUp(){
    userSeq = [];
    level++;
    score = level - 1;  // score = completed levels
   if(score > highScore){
    highScore = score;
    localStorage.setItem("simonHighScore", highScore); // save to browser
     }
     scoreDisplay.innerText = `Score: ${score} | High Score: ${highScore}`;

     h2.innerText = `Level ${level}`;
     let randIdx = Math.floor(Math.random() * 4);
     let randColor = btns[randIdx];
     let randBtn = document.querySelector(`.${randColor}`);
     gameSeq.push(randColor);
     console.log(gameSeq);
     btnFlash(randBtn);
}
function playGameOverSound() {
    let audioGameOver = new Audio("assets/gameover1.mp3");
    audioGameOver.play();
}
function checkAns(idx){  
    
    if(userSeq[idx] === gameSeq[idx]){
        if(userSeq.length == gameSeq.length){
            setTimeout(levelUp, 1000);
        }
    }else{
        h2.innerHTML = `Game Over!`;
            document.querySelector('body').style.backgroundColor = 'red';

        setTimeout(function (){
            document.querySelector('body').style.backgroundColor = 'white';

        }, 150);
         playGameOverSound();
        reset();
    }
}
function btnPress(){
     let btn = this; 
    //  console.log(btn);
     let userColor = btn.getAttribute('id');
     userSeq.push(userColor);
    // console.log(userSeq);
     userFlash(btn);

     checkAns(userSeq.length-1);
}
let allBtns = document.querySelectorAll('.btn');
for(btn of allBtns){
    btn.addEventListener('click', btnPress);
}
function reset(){
    started = false;
    gameSeq=[];
    userSeq = [];
    level = 0;
    score = 0;
    scoreDisplay.innerText = `Score: ${score} | High Score: ${highScore}`;
     startBtn.style.display = "inline-block";
    startBtn.innerText = "Play Again";
}