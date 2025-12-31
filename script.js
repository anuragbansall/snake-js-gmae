// DOM Elements
const container = document.getElementById("container");
const scoreElement = document.getElementById("score");

// Grid Settings
const pixleSize = 20;
let containerWidth = container.clientWidth;
let containerHeight = container.clientHeight;
let cols = Math.floor(containerWidth / pixleSize);
let rows = Math.floor(containerHeight / pixleSize);

// Game State
let direction = "RIGHT"; // UP, DOWN, LEFT, RIGHT
let food = null;
let score = 0;
let speed = 100; // milliseconds
const snake = [
  [5, 9], // Tail
  [6, 9], // Body
  [7, 9], // Head
];

// Initial Render
renderPixels();
renderSnake();
renderFood();

// Event Listeners to handle window resize
window.addEventListener("resize", () => {
  renderPixels();
  renderSnake();
  renderFood();
});

// Game Loop
setInterval(() => {
  moveSnake();
}, speed);

// Event Listener for keyboard input
document.addEventListener("keydown", (event) => {
  const key = event.key;

  if (key === "ArrowUp" && direction !== "DOWN") direction = "UP";
  else if (key === "ArrowDown" && direction !== "UP") direction = "DOWN";
  else if (key === "ArrowLeft" && direction !== "RIGHT") direction = "LEFT";
  else if (key === "ArrowRight" && direction !== "LEFT") direction = "RIGHT";

  console.log("Direction changed to:", direction);
});

function renderPixels() {
  container.innerHTML = "";
  containerWidth = container.clientWidth;
  containerHeight = container.clientHeight;

  cols = Math.floor(containerWidth / pixleSize);
  rows = Math.floor(containerHeight / pixleSize);

  for (let i = 0; i < cols; i++) {
    for (let j = 0; j < rows; j++) {
      const div = document.createElement("div");
      div.classList = "box";
      div.style.width = `${pixleSize}px`;
      div.style.height = `${pixleSize}px`;
      container.appendChild(div);
    }
  }
}

function renderSnake() {
  const boxes = document.getElementsByClassName("box");

  snake.forEach(([x, y]) => {
    const boxIndex = y * cols + x;
    const box = boxes[boxIndex];

    if (!box) return;

    box.classList.add("snake");
  });
}

function moveSnake() {
  const head = snake[snake.length - 1];

  let newHead;

  if (direction === "UP") {
    newHead = [head[0], head[1] - 1];
  } else if (direction === "DOWN") {
    newHead = [head[0], head[1] + 1];
  } else if (direction === "LEFT") {
    newHead = [head[0] - 1, head[1]];
  } else if (direction === "RIGHT") {
    newHead = [head[0] + 1, head[1]];
  }

  snake.push(newHead);

  const tail = snake[0];
  const boxes = document.getElementsByClassName("box");
  const tailIndex = tail[1] * cols + tail[0];
  const tailBox = boxes[tailIndex];
  if (tailBox) {
    tailBox.classList.remove("snake");
  }

  //   Check if food is eaten
  if (food && newHead[0] === food[0] && newHead[1] === food[1]) {
    console.log("Food eaten at:", food);
    const foodBoxIndex = food[1] * cols + food[0];
    const foodBox = boxes[foodBoxIndex];
    if (foodBox) {
      foodBox.classList.remove("food");
    }

    score += 1;
    speed = Math.max(100, speed - 20); // Increase speed, but not less than 100ms
    scoreElement.innerText = score;
    renderFood();
  } else {
    snake.shift(); // remove tail
  }

  // Check for wall collisions
  if (
    newHead[0] < 0 || // Left wall
    newHead[0] >= cols || // Right wall
    newHead[1] < 0 || // Top wall
    newHead[1] >= rows // Bottom wall
  ) {
    alert("Game Over! You hit the wall.");
    resetGame();
    return;
  }

  //   Check for self collisions
  for (let i = 0; i < snake.length - 1; i++) {
    const segment = snake[i];
    
    if (segment[0] === newHead[0] && segment[1] === newHead[1]) {
      alert("Game Over! You ran into yourself.");
      resetGame();
      return;
    }
  }

  renderSnake();
}

function renderFood() {
  const randomX = Math.floor(Math.random() * cols);
  const randomY = Math.floor(Math.random() * rows);

  const boxes = document.getElementsByClassName("box");
  const boxIndex = randomY * cols + randomX;

  const box = boxes[boxIndex];
  if (!box) return;

  box.classList.add("food");
  food = [randomX, randomY];
}

function resetGame() {
  direction = "RIGHT";
  food = null;
  score = 0;
  speed = 100;
  snake.length = 0;
  snake.push([5, 9], [6, 9], [7, 9]);
  scoreElement.innerText = score;
  renderPixels();
  renderSnake();
  renderFood();
}
