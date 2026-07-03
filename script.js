const Cell = function() {
    let value = 0;

    const getValue = () => value;
    const markValue = (token) => {value = token};

    return {
        getValue,
        markValue
    };
}

/*
    * Gameboard Object to represent the state of the board.
    * It is wrapped in IIFE module pattern, so it doesn't have multiple instances.
*/
const gameBoard = (() => {
    const ROWS = 3;
    const COLS = 3;
    const board = [];

    // creating the board
    for (let i = 0; i < ROWS; i++) {
        board[i] = [];
        for (let j = 0; j < COLS; j++) {
            board[i].push(Cell());
        }
    }

    const getBoard = () => board;
    const printBoard = () => {
        let boardWithValues = board.map((row) => {
            return row.map((cell) => cell.getValue());
        });
        console.log(boardWithValues);
    };
    const addValue = (row, col, player) => {
        board[row][col].markValue(player.id);
    };

    return {getBoard, printBoard, addValue};
})();

let gameLoop = (() => {
    player1 = {
        name: "James",
        id: 1
    };
    player2 = {
        name: "John",
        id: 2
    };

    let activePlayer = player1;

    const getActivePlayer = () => activePlayer;

    const switchPlayer = () => {
        activePlayer = activePlayer == player1 ? player2 : player1;
    }

    const playRound = (row, col) => {
        gameBoard.addValue(row, col, getActivePlayer());
        switchPlayer();
        gameBoard.printBoard();
    }

    const checkWinner = () => {
        let currBoard = gameBoard.getBoard();
        
    };

    return {playRound};
})();

gameLoop.playRound(0, 0);
gameLoop.playRound(1, 0);
gameLoop.playRound(1, 1);
gameLoop.playRound(2, 0);
gameLoop.playRound(2, 2);