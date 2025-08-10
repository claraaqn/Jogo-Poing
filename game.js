document.addEventListener('DOMContentLoaded', () => {
    // Elementos do jogo
    const ball = document.getElementById('ball');
    const paddle = document.getElementById('paddle');
    const scoreElement = document.getElementById('score');
    
    // Configurações
    const BALL_SPEED = 4;
    const PADDLE_SPEED = 10;
    
    // Estado do jogo
    let ballX = 190, ballY = 100;
    let ballDX = BALL_SPEED, ballDY = BALL_SPEED;
    let paddleX = 160;
    let score = 0;
    let leftPressed = false, rightPressed = false;
    
    // Posiciona elementos iniciais
    ball.style.left = ballX + 'px';
    ball.style.top = ballY + 'px';
    paddle.style.left = paddleX + 'px';
    
    // Controles
    document.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowLeft') leftPressed = true;
        if (e.key === 'ArrowRight') rightPressed = true;
    });
    
    document.addEventListener('keyup', (e) => {
        if (e.key === 'ArrowLeft') leftPressed = false;
        if (e.key === 'ArrowRight') rightPressed = false;
    });
    
    function update() {
        // Move a barra
        if (leftPressed) paddleX = Math.max(0, paddleX - PADDLE_SPEED);
        if (rightPressed) paddleX = Math.min(320, paddleX + PADDLE_SPEED);
        paddle.style.left = paddleX + 'px';
        
        // Move a bola
        ballX += ballDX;
        ballY += ballDY;
        
        // Colisões com as paredes
        if (ballX <= 0 || ballX >= 380) ballDX = -ballDX;
        if (ballY <= 0) ballDY = -ballDY;
        
        // Colisão com a barra
        if (ballY >= 465 && ballX + 20 >= paddleX && ballX <= paddleX + 80) {
            ballDY = -BALL_SPEED;
            scoreElement.textContent = ++score;
        }
        
        // Game over
        if (ballY > 500) {
            alert(`Fim de jogo! Pontos: ${score}`);
            ballX = 190; ballY = 100;
            ballDX = BALL_SPEED; ballDY = BALL_SPEED;
            score = 0;
            scoreElement.textContent = score;
        }
        
        // Atualiza posição da bola
        ball.style.left = ballX + 'px';
        ball.style.top = ballY + 'px';
        
        requestAnimationFrame(update);
    }
    
    update();
});