const board = document.getElementById('board');
const message = document.getElementById('message');
const resetButton = document.getElementById('reset');
const cells = Array.from(document.querySelectorAll('.cell'));

let currentPlayer = 'X';
let gameBoard = Array(9).fill(null);
let gameOver = false;

function checkWin(player) {
    const winPatterns = [
        [0, 1, 2], [3, 4, 5], [6, 7, 8], // rows
        [0, 3, 6], [1, 4, 7], [2, 5, 8], // columns
        [0, 4, 8], [2, 4, 6] // diagonals
    ];
    return winPatterns.some(pattern => 
        pattern.every(index => gameBoard[index] === player)
    );
}

function checkDraw() {
    return gameBoard.every(cell => cell !== null);
}

function handleClick(e) {
    if (gameOver) return;
    const index = e.target.dataset.index;
    if (gameBoard[index] !== null) return;

    gameBoard[index] = currentPlayer;
    e.target.textContent = currentPlayer;
    e.target.classList.add(currentPlayer.toLowerCase());

    if (checkWin(currentPlayer)) {
        message.textContent = `Player ${currentPlayer} wins!`;
        gameOver = true;
    } else if (checkDraw()) {
        message.textContent = "It's a draw!";
        gameOver = true;
    } else {
        currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
        message.textContent = `Player ${currentPlayer}'s turn`;
    }
}

function resetGame() {
    gameBoard = Array(9).fill(null);
    cells.forEach(cell => {
        cell.textContent = '';
        cell.classList.remove('x', 'o');
    });
    currentPlayer = 'X';
    gameOver = false;
    message.textContent = "Player X's turn";
}

cells.forEach(cell => cell.addEventListener('click', handleClick));
resetButton.addEventListener('click', resetGame);