const player = document.getElementById("player");
const heart = document.getElementById("heart");
const obstacles = document.querySelectorAll(".obstacle");

let position = 20;
let isJumping = false;
let gameWon = false;

let message1Shown = false;
let message2Shown = false;

// Movimento do jogador
let movingRight = false;
let movingLeft = false;

document.addEventListener("keydown", function (event) {

    if (event.key === "ArrowRight") {
        movingRight = true;
    }

    if (event.key === "ArrowLeft") {
        movingLeft = true;
    }

    if (event.key === "ArrowUp" && !isJumping) {
        jump();
    }
});

document.addEventListener("keyup", function (event) {

    if (event.key === "ArrowRight") {
        movingRight = false;
    }

    if (event.key === "ArrowLeft") {
        movingLeft = false;
    }
});
    


// Função de pulo
function jump() {

    isJumping = true;

    let height = 0;

    const up = setInterval(function () {

        height += 10;

        player.style.bottom = (60 + height) + "px";

        if (height >= 150) {

            clearInterval(up);

            const down = setInterval(function () {

                height -= 10;

                player.style.bottom = (60 + height) + "px";

                if (height <= 0) {

                    clearInterval(down);

                    player.style.bottom = "60px";

                    isJumping = false;
                }

            }, 20);
        }

    }, 20);
}
document.addEventListener("touchstart", pular);

// Verifica colisão com obstáculos
function checkCollision() {

    const playerRect = player.getBoundingClientRect();

    obstacles.forEach(function (obstacle) {

        const obstacleRect = obstacle.getBoundingClientRect();

        const collision =
            playerRect.left < obstacleRect.right &&
            playerRect.right > obstacleRect.left &&
            playerRect.top < obstacleRect.bottom &&
            playerRect.bottom > obstacleRect.top;

        if (collision) {

            alert("😿 Ops! Tente novamente.");

            position = 20;

            player.style.left = position + "px";
            player.style.bottom = "60px";

            message1Shown = false;
            message2Shown = false;
        }
    });
}

// Verifica vitória
function checkWin() {

    if (gameWon) {
        return;
    }

    const playerRect = player.getBoundingClientRect();
    const heartRect = heart.getBoundingClientRect();

    const victory =
        playerRect.left < heartRect.right &&
        playerRect.right > heartRect.left &&
        playerRect.top < heartRect.bottom &&
        playerRect.bottom > heartRect.top;

    if (victory) {

        gameWon = true;

        alert(
            "UHUUUUUUUU❤️."
        );

        window.location.href = "final.html";
    }
}

// Executa as verificações continuamente
setInterval(checkCollision, 50);
setInterval(checkWin, 50);
setInterval(function () {

    if (movingRight && position < 950) {

        position += 6;

        player.style.left = position + "px";
    }

    if (movingLeft && position > 0) {

        position -= 6;

        player.style.left = position + "px";
    }

    // Primeira mensagem
    if (position >= 350 && !message1Shown && !isJumping) {

        movingRight = false;
movingLeft = false;

alert("🥰 Só mais alguns passos até chegar ao meu coração.");

message1Shown = true;

    // Segunda mensagem
    if (position >= 700 && !message2Shown) {

        movingRight = false;
movingLeft = false;

alert("🥰 Só mais alguns passos até chegar ao meu coração.");

message2Shown = true;
    }
}
}, 20);