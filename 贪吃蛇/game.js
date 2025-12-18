// 游戏配置
const GRID_SIZE = 20;
const CANVAS_WIDTH = 400;
const CANVAS_HEIGHT = 400;
const GRID_COLS = CANVAS_WIDTH / GRID_SIZE;
const GRID_ROWS = CANVAS_HEIGHT / GRID_SIZE;

// 游戏状态
let canvas, ctx;
let snake = [];
let food = {};
let direction = { x: 1, y: 0 };
let nextDirection = { x: 1, y: 0 };
let score = 0;
let highScore = 0;
let gameRunning = false;
let gameLoop = null;

// DOM 元素
const scoreElement = document.getElementById('score');
const highScoreElement = document.getElementById('highScore');
const gameOverlay = document.getElementById('gameOverlay');
const overlayTitle = document.getElementById('overlayTitle');
const overlayMessage = document.getElementById('overlayMessage');
const restartBtn = document.getElementById('restartBtn');

// 初始化游戏
function init() {
    canvas = document.getElementById('gameCanvas');
    ctx = canvas.getContext('2d');
    
    // 设置画布大小
    canvas.width = CANVAS_WIDTH;
    canvas.height = CANVAS_HEIGHT;
    
    // 加载最高分
    highScore = parseInt(localStorage.getItem('snakeHighScore') || '0');
    highScoreElement.textContent = highScore;
    
    // 初始化蛇
    resetGame();
    
    // 事件监听
    document.addEventListener('keydown', handleKeyPress);
    restartBtn.addEventListener('click', resetGame);
    
    // 显示开始界面
    showOverlay('游戏开始', '按任意方向键开始游戏');
}

// 重置游戏
function resetGame() {
    // 清除游戏循环
    if (gameLoop) {
        clearInterval(gameLoop);
    }
    
    // 重置状态
    snake = [
        { x: 10, y: 10 },
        { x: 9, y: 10 },
        { x: 8, y: 10 }
    ];
    direction = { x: 1, y: 0 };
    nextDirection = { x: 1, y: 0 };
    score = 0;
    gameRunning = false;
    
    // 生成食物
    generateFood();
    
    // 更新分数显示
    scoreElement.textContent = score;
    
    // 绘制初始状态
    draw();
    
    // 隐藏覆盖层
    hideOverlay();
}

// 生成食物
function generateFood() {
    let newFood;
    do {
        newFood = {
            x: Math.floor(Math.random() * GRID_COLS),
            y: Math.floor(Math.random() * GRID_ROWS)
        };
    } while (isSnakePosition(newFood.x, newFood.y));
    
    food = newFood;
}

// 检查位置是否在蛇身上
function isSnakePosition(x, y) {
    return snake.some(segment => segment.x === x && segment.y === y);
}

// 处理键盘输入
function handleKeyPress(e) {
    if (!gameRunning && (e.key === 'ArrowUp' || e.key === 'ArrowDown' || 
        e.key === 'ArrowLeft' || e.key === 'ArrowRight')) {
        startGame();
    }
    
    if (!gameRunning) return;
    
    // 防止反向移动
    switch(e.key) {
        case 'ArrowUp':
            if (direction.y === 0) {
                nextDirection = { x: 0, y: -1 };
            }
            break;
        case 'ArrowDown':
            if (direction.y === 0) {
                nextDirection = { x: 0, y: 1 };
            }
            break;
        case 'ArrowLeft':
            if (direction.x === 0) {
                nextDirection = { x: -1, y: 0 };
            }
            break;
        case 'ArrowRight':
            if (direction.x === 0) {
                nextDirection = { x: 1, y: 0 };
            }
            break;
    }
}

// 开始游戏
function startGame() {
    if (gameRunning) return;
    
    gameRunning = true;
    hideOverlay();
    
    // 游戏主循环
    gameLoop = setInterval(() => {
        update();
        draw();
    }, 150);
}

// 更新游戏状态
function update() {
    // 更新方向
    direction = { ...nextDirection };
    
    // 计算新头部位置
    let newHead = {
        x: snake[0].x + direction.x,
        y: snake[0].y + direction.y
    };
    
    // 循环边界：碰撞到边缘从另一边出现
    if (newHead.x < 0) {
        newHead.x = GRID_COLS - 1;
    } else if (newHead.x >= GRID_COLS) {
        newHead.x = 0;
    }
    
    if (newHead.y < 0) {
        newHead.y = GRID_ROWS - 1;
    } else if (newHead.y >= GRID_ROWS) {
        newHead.y = 0;
    }
    
    // 检查是否吃到食物
    if (newHead.x === food.x && newHead.y === food.y) {
        // 吃到食物，不删除尾部，蛇变长
        snake.unshift(newHead);
        score += 10;
        scoreElement.textContent = score;
        
        // 更新最高分
        if (score > highScore) {
            highScore = score;
            highScoreElement.textContent = highScore;
            localStorage.setItem('snakeHighScore', highScore.toString());
        }
        
        // 生成新食物
        generateFood();
    } else {
        // 正常移动
        snake.unshift(newHead);
        snake.pop();
    }
    
    // 检查是否撞到自己
    for (let i = 1; i < snake.length; i++) {
        if (snake[i].x === newHead.x && snake[i].y === newHead.y) {
            gameOver();
            return;
        }
    }
}

// 绘制游戏
function draw() {
    // 清空画布
    ctx.fillStyle = '#1a1a2e';
    ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
    
    // 绘制网格线（可选，用于调试）
    drawGrid();
    
    // 绘制食物
    ctx.fillStyle = '#ff4757';
    ctx.beginPath();
    ctx.arc(
        food.x * GRID_SIZE + GRID_SIZE / 2,
        food.y * GRID_SIZE + GRID_SIZE / 2,
        GRID_SIZE / 2 - 2,
        0,
        Math.PI * 2
    );
    ctx.fill();
    
    // 绘制蛇
    snake.forEach((segment, index) => {
        if (index === 0) {
            // 蛇头
            ctx.fillStyle = '#2ed573';
        } else {
            // 蛇身
            ctx.fillStyle = '#26de81';
        }
        
        ctx.fillRect(
            segment.x * GRID_SIZE + 2,
            segment.y * GRID_SIZE + 2,
            GRID_SIZE - 4,
            GRID_SIZE - 4
        );
        
        // 添加圆角效果
        ctx.fillStyle = '#20bf6b';
        ctx.beginPath();
        ctx.arc(
            segment.x * GRID_SIZE + GRID_SIZE / 2,
            segment.y * GRID_SIZE + GRID_SIZE / 2,
            GRID_SIZE / 2 - 2,
            0,
            Math.PI * 2
        );
        ctx.fill();
    });
}

// 绘制网格线（可选）
function drawGrid() {
    ctx.strokeStyle = '#16213e';
    ctx.lineWidth = 1;
    
    for (let i = 0; i <= GRID_COLS; i++) {
        ctx.beginPath();
        ctx.moveTo(i * GRID_SIZE, 0);
        ctx.lineTo(i * GRID_SIZE, CANVAS_HEIGHT);
        ctx.stroke();
    }
    
    for (let i = 0; i <= GRID_ROWS; i++) {
        ctx.beginPath();
        ctx.moveTo(0, i * GRID_SIZE);
        ctx.lineTo(CANVAS_WIDTH, i * GRID_SIZE);
        ctx.stroke();
    }
}

// 游戏结束
function gameOver() {
    gameRunning = false;
    clearInterval(gameLoop);
    
    showOverlay(
        '游戏结束！',
        `你的得分: ${score}${score === highScore ? ' (新纪录！)' : ''}`
    );
}

// 显示覆盖层
function showOverlay(title, message) {
    overlayTitle.textContent = title;
    overlayMessage.textContent = message;
    gameOverlay.classList.remove('hidden');
}

// 隐藏覆盖层
function hideOverlay() {
    gameOverlay.classList.add('hidden');
}

// 页面加载完成后初始化
window.addEventListener('load', init);

