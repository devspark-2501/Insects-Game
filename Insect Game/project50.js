document.addEventListener("DOMContentLoaded", () => {
  const screens = document.querySelectorAll(".screen");
  const chooseInsectBtns = document.querySelectorAll(".choose-insect-btn");
  const startBtn = document.getElementById("start-btn");
  const gameContainer = document.querySelector(".game-container");
  const timeEl = document.getElementById("time");
  const scoreEl = document.getElementById("score");
  const messageEl = document.getElementById("message");

  // clock time
  let seconds = 0;
  let score = 0;
  let selectedInsect = {};

  // Move from start screen to insect selection
  startBtn.addEventListener("click", () => screens[0].classList.add("up"));

  // When insect is chosen
  chooseInsectBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      const img = btn.querySelector("img");
      const src = img.getAttribute("src");
      const alt = img.getAttribute("alt");
      selectedInsect = { src, alt };
      screens[1].classList.add("up");
      setTimeout(createInsect, 1000);
      startGame();
    });
  });

  // Start timer
  function startGame() {
    setInterval(increaseTime, 1000);
  }

  function increaseTime() {
    let m = Math.floor(seconds / 60);
    let s = seconds % 60;
    m = m < 10 ? `0${m}` : m;
    s = s < 10 ? `0${s}` : s;
    timeEl.innerText = `Time: ${m}:${s}`;
    seconds++;
  }

  // Create random insect on screen
  function createInsect() {
    const insect = document.createElement("div");
    insect.classList.add("insect");
    const { x, y } = getRandomLocation();
    insect.style.top = `${y}px`;
    insect.style.left = `${x}px`;
    insect.innerHTML = `<img src="${selectedInsect.src}" alt="${selectedInsect.alt}" style="transform: rotate(${Math.random() * 360}deg)" />`;

    insect.addEventListener("click", catchInsect);
    gameContainer.appendChild(insect);
  }

  function getRandomLocation() {
    const width = window.innerWidth;
    const height = window.innerHeight;
    const x = Math.random() * (width - 200) + 100;
    const y = Math.random() * (height - 200) + 100;
    return { x, y };
  }

  function catchInsect() {
    increaseScore();
    this.classList.add("caught");
    setTimeout(() => this.remove(), 2000);
    addInsects();
  }

  function addInsects() {
    setTimeout(createInsect, 1000);
    setTimeout(createInsect, 1500);
  }

  function increaseScore() {
    score++;
    if (score > 19) {
      messageEl.classList.add("visible");
    }
    scoreEl.innerText = `Score: ${score}`;
  }
});
