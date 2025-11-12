const canvas = document.getElementById('gamecanvas')
const ctx = canvas.getContext('2d')
const scoreElement = document.getElementById('score')
const restartbuttom = document.getElementById('restartbuttom')

const gridSize = 20;
let snake = [];
let food = {};
let dx = 1, dy = 0;
let score = 0;
let gameInterval;
let isGameOver = false;

function generateFood() {
    food = {
        x: Math.floor(Math.random() * (canvas.width / gridSize)),
        y: Math.floor(Math.random() * (canvas.height / gridSize))
    };
}

function drawRoundedRect(x, y, size, radius, color) {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(x + radius, y);
    ctx.lineTo(x + size - radius, y);
    ctx.quadraticCurveTo(x + size, y, x + size, y + radius);
    ctx.lineTo(x + size, y + size - radius);
    ctx.quadraticCurveTo(x + size, y + size, x + size - radius, y + size);
    ctx.lineTo(x + radius, y + size);
    ctx.quadraticCurveTo(x, y + size, x, y + size - radius);
    ctx.lineTo(x, y + radius);
    ctx.quadraticCurveTo(x, y, x + radius, y);
    ctx.closePath();
    ctx.fill();
}

function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    drawRoundedRect(food.x * gridSize, food.y * gridSize, gridSize, 5, '#F2778D');

    snake.forEach((segment, index) => {
        drawRoundedRect(segment.x * gridSize, segment.y * gridSize, gridSize, 5, 'white');

        if (index === 0) {
            const eyeColor = '#594246';
            const eyeRadius = 2;
            let eye1X, eye1Y, eye2X, eye2Y;

            if (dx === 1) {
                eye1X = segment.x * gridSize + 14;
                eye2X = segment.x * gridSize + 14;
                eye1Y = segment.y * gridSize + 5;
                eye2Y = segment.y * gridSize + 13;
            } else if (dx === -1) {
                eye1X = segment.x * gridSize + 6;
                eye2X = segment.x * gridSize + 6;
                eye1Y = segment.y * gridSize + 5;
                eye2Y = segment.y * gridSize + 13;
            } else if (dy === -1) {
                eye1X = segment.x * gridSize + 5;
                eye2X = segment.x * gridSize + 13;
                eye1Y = segment.y * gridSize + 6;
                eye2Y = segment.y * gridSize + 6;
            } else if (dy === 1) {
                eye1X = segment.x * gridSize + 5;
                eye2X = segment.x * gridSize + 13;
                eye1Y = segment.y * gridSize + 14;
                eye2Y = segment.y * gridSize + 14;
            }

            ctx.fillStyle = eyeColor;
            ctx.beginPath();
            ctx.arc(eye1X, eye1Y, eyeRadius, 0, Math.PI * 2);
            ctx.arc(eye2X, eye2Y, eyeRadius, 0, Math.PI * 2);
            ctx.fill();
        }
    });

    if (isGameOver) {
        ctx.fillStyle = 'white';
        ctx.font = '24px "Paprika", sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('Fim de jogo! Pontos: ' + score, canvas.width / 2, canvas.height / 2);
        ctx.font = '16px "Paprika", sans-serif';
        ctx.fillText('Clique em “Vai!” para tentar de novo', canvas.width / 2, canvas.height / 2 + 30);
    }
}

function update() {
    if (isGameOver) return;

    const head = { x: snake[0].x + dx, y: snake[0].y + dy };
    snake.unshift(head);

    if (head.x === food.x && head.y === food.y) {
        score++;
        scoreElement.textContent = `Pontos: ${score}`;
        generateFood();
    } else {
        snake.pop();
    }

    if (checkCollision()) {
        endGame();
    }
}

function checkCollision() {
    const head = snake[0];
    const hitWall = head.x < 0 || head.x >= canvas.width / gridSize || head.y < 0 || head.y >= canvas.height / gridSize;
    const hitSelf = snake.slice(1).some(segment => segment.x === head.x && segment.y === head.y);
    return hitWall || hitSelf;
}

function endGame() {
    isGameOver = true;
    clearInterval(gameInterval);
    draw();
}

function gameLoop() {
    update();
    draw();
}

function startGame() {
    snake = [{ x: 10, y: 10 }];
    dx = 1;
    dy = 0;
    score = 0;
    isGameOver = false;
    scoreElement.textContent = 'Pontos : 0';

    if (gameInterval) {
        clearInterval(gameInterval);
    }

    generateFood();
    gameInterval = setInterval(gameLoop, 150);
}

document.addEventListener('keydown', e => {
    switch (e.key) {
        case 'ArrowUp':
            if (dy === 0) { dx = 0; dy = -1; }
            break;
        case 'ArrowDown':
            if (dy === 0) { dx = 0; dy = 1; }
            break;
        case 'ArrowLeft':
            if (dx === 0) { dx = -1; dy = 0; }
            break;
        case 'ArrowRight':
            if (dx === 0) { dx = 1; dy = 0; }
            break;
    }
});

restartbuttom.addEventListener('click', startGame);