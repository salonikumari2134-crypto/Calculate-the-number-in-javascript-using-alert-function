//////////////////////
// LUDO GAME
//////////////////////
let score = 0;

function rollDice(){
    let dice = Math.floor(Math.random()*6)+1;
    score += dice;
    document.getElementById("diceResult").innerText = "Score: " + score;

    if(score >= 30){
        let player = prompt("You Win! Enter your name:");
        saveScore(player, score);
        score = 0;
    }
}

//////////////////////
// SAVE SCORE
//////////////////////
function saveScore(player, score){
    fetch("/save-score",{
        method:"POST",
        headers:{ "Content-Type":"application/json" },
        body:JSON.stringify({ player, score })
    })
    .then(res=>res.json())
    .then(data=>{
        alert(data.message);
        loadLeaderboard();
    });
}

//////////////////////
// LOAD LEADERBOARD
//////////////////////
function loadLeaderboard(){
    fetch("/leaderboard")
    .then(res=>res.json())
    .then(data=>{
        let list = document.getElementById("leaderboard");
        list.innerHTML="";
        data.forEach(item=>{
            let li = document.createElement("li");
            li.innerText = item.player + " - " + item.score;
            list.appendChild(li);
        });
    });
}

loadLeaderboard();

//////////////////////
// SNAKE GAME
//////////////////////
let canvas = document.getElementById("gameCanvas");
let ctx = canvas.getContext("2d");

let snake = [{x:200,y:200}];
let direction = "RIGHT";
let food = {x:100,y:100};
let interval;
let snakeScore = 0;

function drawRect(x,y,color){
    ctx.fillStyle=color;
    ctx.fillRect(x,y,20,20);
}

function moveSnake(){
    let head={x:snake[0].x,y:snake[0].y};

    if(direction==="RIGHT") head.x+=20;
    if(direction==="LEFT") head.x-=20;
    if(direction==="UP") head.y-=20;
    if(direction==="DOWN") head.y+=20;

    snake.unshift(head);

    if(head.x===food.x && head.y===food.y){
        snakeScore+=5;
        food.x=Math.floor(Math.random()*20)*20;
        food.y=Math.floor(Math.random()*20)*20;
    } else {
        snake.pop();
    }

    ctx.clearRect(0,0,400,400);
    snake.forEach(p=>drawRect(p.x,p.y,"lime"));
    drawRect(food.x,food.y,"red");
}

function startGame(){
    clearInterval(interval);
    interval=setInterval(moveSnake,150);
}

document.addEventListener("keydown",e=>{
    if(e.key==="ArrowRight") direction="RIGHT";
    if(e.key==="ArrowLeft") direction="LEFT";
    if(e.key==="ArrowUp") direction="UP";
    if(e.key==="ArrowDown") direction="DOWN";
});