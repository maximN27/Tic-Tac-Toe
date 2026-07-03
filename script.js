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

gameBoard.printBoard();