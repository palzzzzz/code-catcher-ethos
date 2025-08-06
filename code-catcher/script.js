const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

const playerImg = new Image();
playerImg.src = 'assets/player.png';

const codeImg = new Image();
codeImg.src = 'assets/code.png';

let playerX = canvas.width / 2 - 32;
let playerY = canvas.height - 100;

let codeX = Math.random() * (canvas.width - 32);
let codeY = 0;

function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  ctx.drawImage(playerImg, playerX, playerY, 64, 64);
  ctx.drawImage(codeImg, codeX, codeY, 32, 32);

  codeY += 3;
  if (codeY > canvas.height) {
    codeY = 0;
    codeX = Math.random() * (canvas.width - 32);
  }

  requestAnimationFrame(draw);
}

playerImg.onload = () => {
  codeImg.onload = () => {
    draw();
  };
};
