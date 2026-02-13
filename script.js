let moveSpeed = 3, gravity = 0.4;
let bird = document.querySelector(".bird");
let scoreVal = document.querySelector(".score-val");
let timerVal = document.querySelector(".timer-val");
let message = document.querySelector(".messege");

let startBtn = document.getElementById("startBtn");
let flyBtn = document.getElementById("flyBtn");

let gameState = "Start";
let score = 0, timer = 0, timerInterval;
let birdDy = 0;

let pipes = []; 
let pipeGap = 30;
let pipeSeparation = 0;
let moveAnimationId, pipeAnimationId;

let bgMusic = new Audio("sounds/angry_birds_new_tune.mp3");
bgMusic.loop = true;

bird.style.display = "none";
// Start Game
startBtn.addEventListener("click", () => {
  startGame();
});

// Fly Button
flyBtn.addEventListener("mousedown", () => { if (gameState === "Play") jump(); });
flyBtn.addEventListener("touchstart", () => { if (gameState === "Play") jump(); });
flyBtn.addEventListener("mouseup", resetBird);
flyBtn.addEventListener("touchend", resetBird);

function startGame() {
  // Reset everything
  clearInterval(timerInterval);
  cancelAnimationFrame(moveAnimationId);
  cancelAnimationFrame(pipeAnimationId);

  pipes.forEach(p => p.remove()); 
  pipes = [];

  bird.style.display = "block";
  bird.style.top = "40vh";
  birdDy = 0;

  score = 0;
  timer = 0;
  pipeSeparation = 0;

  scoreVal.innerHTML = score;
  timerVal.innerHTML = timer;
  message.style.display = "none";

  gameState = "Play";

  bgMusic.currentTime = 0;
  bgMusic.play();

  // Timer
  timerInterval = setInterval(() => {
    if (gameState === "Play") timerVal.innerHTML = ++timer;
  }, 1000);

  // Start main loops
  moveBird();
  createPipe();
}

function jump() {
  birdDy = -8;
  bird.src = "assets/birdd 2.png";
}


function resetBird() {
  bird.src = "assets/bird.png";
}

// Main bird & pipe movement
function moveBird() {
  if (gameState !== "Play") return;

  // Move pipes
  pipes.forEach((pipe, index) => {
    let pr = pipe.getBoundingClientRect();
    let br = bird.getBoundingClientRect();

    if (pr.right <= 0) {
      pipe.remove();
      pipes.splice(index, 1);
    } else {
      if (
        br.right > pr.left &&
        br.left < pr.right &&
        br.bottom > pr.top &&
        br.top < pr.bottom
      ) {
        endGame();
        return;
      }

      if (!pipe.passed && pipe.isBottom && pr.right < br.left) {
        score++;
        scoreVal.innerHTML = score;
        pipe.passed = true;
      }

      pipe.style.left = pr.left - moveSpeed + "px";
    }
  });

  // Move bird
  birdDy += gravity;
  bird.style.top = (bird.getBoundingClientRect().top + birdDy) + "px";

  if (
    bird.getBoundingClientRect().top <= 0 ||
    bird.getBoundingClientRect().bottom >= window.innerHeight
  ) {
    endGame();
    return;
  }

  moveAnimationId = requestAnimationFrame(moveBird);
}

function createPipe() {
  if (gameState !== "Play") return;

  if (pipeSeparation > 100) {
    pipeSeparation = 0;
    let offset = Math.random() * 40 + 10;

    let topPipe = document.createElement("div");
    topPipe.className = "pipe-sprite";
    topPipe.style.top = offset - 60 + "vh";
    topPipe.style.left = "100vw";
    topPipe.isBottom = false;
    topPipe.passed = false;
    pipes.push(topPipe);
    document.body.appendChild(topPipe);

    let bottomPipe = document.createElement("div");
    bottomPipe.className = "pipe-sprite";
    bottomPipe.style.top = offset + pipeGap + "vh";
    bottomPipe.style.left = "100vw";
    bottomPipe.isBottom = true;
    bottomPipe.passed = false;
    pipes.push(bottomPipe);
    document.body.appendChild(bottomPipe);
  }

  pipeSeparation++;
  pipeAnimationId = requestAnimationFrame(createPipe);
}


function endGame() {
  gameState = "End";
  clearInterval(timerInterval);
  bgMusic.pause();

  // Stylish Game Over
  message.innerHTML = "<span class='game-over'>GAME OVER</span><br>Press START to play again";
  message.style.display = "block";
  bird.style.display = "none";
}

















