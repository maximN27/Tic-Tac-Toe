const Cell = function() {
    let value = 0;

    const getValue = () => value;
    const markValue = (token) => {value == 0 ? value = token : value};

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
    let board = [];

    const getBoard = () => board;
    const getBoardWithValues = () => {
        return board.map((row) => {
            return row.map((cell) => cell.getValue());
        })
    };
    const printBoard = () => {
        let boardWithValues = board.map((row) => {
            return row.map((cell) => cell.getValue());
        });
        console.log(boardWithValues);
    };
    const addValue = (row, col, player) => {
        board[row][col].markValue(player.id);
    };
    const createNewBoard = () => {
        board = [];
        for (let i = 0; i < ROWS; i++) {
            board[i] = [];
            for (let j = 0; j < COLS; j++) {
                board[i].push(Cell());
            }
        }
    };

    // creating the board
    createNewBoard();

    return {getBoard, printBoard, addValue, getBoardWithValues, createNewBoard};
})();

let gameLoop = (() => {
    const player1 = {
        name: "James",
        id: 1
    };
    const player2 = {
        name: "John",
        id: 2
    };

    let activePlayer = player1;
    let gameState = true;

    const getActivePlayer = () => activePlayer;

    const switchPlayer = () => {
        activePlayer = activePlayer == player1 ? player2 : player1;
    }

    const playRound = (row, col) => {
        if (!gameState) return; // check if game has ended

        if (gameBoard.getBoardWithValues()[row][col] !== 0) return;

        gameBoard.addValue(row, col, getActivePlayer());
        const winner = checkWinner(row, col);
        if (winner) {
            if (winner == 3) displayController.displayDraw();
            else {
                displayController.displayWinner(winner);
                gameState = false;
            }
        }
        switchPlayer();
    }

    /*
        Checks whether the game has ended
        Takes the last marked cell's index and checks it's row and col
        If it's a diagonal value checks the diagonal
        Returns the ID of the player won else returns 0
    */
    const checkWinner = (row, col) => {
        let currBoard = gameBoard.getBoardWithValues();
        if (row == col) {
            if ((currBoard[0][0] != 0 && currBoard[1][1] != 0 && currBoard[2][2] != 0)
                && (currBoard[0][0] == currBoard[1][1] && currBoard[1][1] == currBoard[2][2])
            )
            {
                return currBoard[0][0];
            }
        }
        if (row + col == 2) {
            if ((currBoard[0][2] != 0 && currBoard[1][1] != 0 && currBoard[2][0] != 0)
                && (currBoard[0][2] == currBoard[1][1] && currBoard[1][1] == currBoard[2][0])
            )
            {
                return currBoard[1][1];
            }
        }
        if ((currBoard[row][0] != 0 && currBoard[row][1] != 0 && currBoard[row][2] != 0)
            && (currBoard[row][0] == currBoard[row][1] && currBoard[row][1] == currBoard[row][2])
        )
        {
            return currBoard[row][0];
        }
        if ((currBoard[0][col] != 0 && currBoard[1][col] != 0 && currBoard[2][col] != 0)
            && (currBoard[0][col] == currBoard[1][col] && currBoard[1][col] == currBoard[2][col])
        )   
        {
            return currBoard[0][col];
        }
        const hasEmptyCells = currBoard.some(row => row.includes(0));
        if (!hasEmptyCells) return 3;
        return false;
    };

    const resetGame = () => {
        activePlayer = player1;
        gameState = true;
        gameBoard.createNewBoard();;
    };

    return {playRound, checkWinner, getActivePlayer, resetGame};
})();

let displayController = (() => {
    let displayBoard = document.querySelector(".gameBoard");
    let resultArea = document.querySelector(".result");

    let createNewBoard = () => {
        displayBoard.innerHTML = "";
        for (let i = 0; i < 3; i++) {
            for (let j = 0; j < 3; j++) {
                let div = document.createElement("div");
                div.classList.add("cell");
                div.dataset.row = i;
                div.dataset.col = j;
                displayBoard.appendChild(div);
            }
        }
    };

    displayBoard.addEventListener("click", (event) => {
        if (!event.target.classList.contains("cell")) return;
        const clickedRow = parseInt(event.target.dataset.row);
        const clickedCol = parseInt(event.target.dataset.col);
        gameLoop.playRound(clickedRow, clickedCol);
        displaySymbol(clickedRow, clickedCol, event);
    });

    const displaySymbol = (row, col, event) => {
        const playerId = gameBoard.getBoardWithValues()[row][col];
        let symbolToDisplay = "";
        if (playerId === 1) symbolToDisplay = "X";
        else if (playerId === 2) symbolToDisplay = "O";
        event.target.textContent = symbolToDisplay;
    };

    const displayWinner = (winner) => {
        resultArea.textContent = `${gameLoop.getActivePlayer().name} won the game!!`;
    }

    const displayDraw = () => {
        resultArea.textContent = `Match tied!!`;
    }

    let resetButton = document.getElementById("reset");
    resetButton.addEventListener("click", () => {
        gameLoop.resetGame();
        resultArea.textContent = "";
        createNewBoard();
    });

    return {displayWinner, displayDraw}
})();