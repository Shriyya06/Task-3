const board = document.getElementById('board');
const statusDiv = document.getElementById('status');
const restartBtn = document.getElementById('restartBtn');
const clickSound = document.getElementById('clickSound');

let cells = [];
let currentPlayer = 'X';
let gameActive = true;
let boardState = Array(9).fill('');

const winCombos = [
    [0,1,2], [3,4,5], [6,7,8], // rows
    [0,3,6], [1,4,7], [2,5,8], // columns
    [0,4,8], [2,4,6]           // diagonals
];

function createBoard() {
    board.innerHTML = '';
    cells = [];
    for (let i = 0; i < 9; i++) {
        const cell = document.createElement('div');
        cell.classList.add('cell');
        cell.dataset.index = i;
        cell.addEventListener('click', handleCellClick);
        board.appendChild(cell);
        cells.push(cell);
    }
}

function handleCellClick(e) {
    const idx = e.target.dataset.index;
    if (!gameActive || boardState[idx] !== '') return;
    boardState[idx] = currentPlayer;
    e.target.textContent = currentPlayer;
    e.target.classList.add('filled');
    clickSound.currentTime = 0;
    clickSound.play();
    const win = checkWin();
    if (win) {
        gameActive = false;
        statusDiv.textContent = `Player ${currentPlayer} wins!`;
        highlightWin(win);
        animateWin(win);
    } else if (boardState.every(cell => cell !== '')) {
        gameActive = false;
        statusDiv.textContent = "It's a draw!";
    } else {
        currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
        statusDiv.textContent = `Player ${currentPlayer}'s turn`;
    }
}

function checkWin() {
    for (const combo of winCombos) {
        const [a, b, c] = combo;
        if (
            boardState[a] &&
            boardState[a] === boardState[b] &&
            boardState[a] === boardState[c]
        ) {
            return combo;
        }
    }
    return null;
}

function highlightWin(combo) {
    combo.forEach(idx => {
        cells[idx].classList.add('win');
    });
}

function animateWin(combo) {
    combo.forEach(idx => {
        cells[idx].style.transform = 'scale(1.15)';
        setTimeout(() => {
            cells[idx].style.transform = '';
        }, 700);
    });
}

function restartGame() {
    boardState = Array(9).fill('');
    currentPlayer = 'X';
    gameActive = true;
    statusDiv.textContent = "Player X's turn";
    createBoard();
}

restartBtn.addEventListener('click', restartGame);

// Initialize
createBoard();
