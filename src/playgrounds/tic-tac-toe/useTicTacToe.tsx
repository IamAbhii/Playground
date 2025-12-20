import { useEffect, useState } from "react";

type CellValue = "X" | "O" | null;
//fixed board solution for 3x3
// const winningCombinations = [
//   [0, 1, 2],
//   [3, 4, 5],
//   [6, 7, 8],
//   [0, 3, 6],
//   [1, 4, 7],
//   [2, 5, 8],
//   [0, 4, 8],
//   [2, 4, 6],
// ];
const initialBoard = (boardSize: number): CellValue[] =>
  Array(boardSize * boardSize).fill(null);
/*
 * rcToIndex function converts row and column to index in a 1D array representation of the board.
 * i.e., for a board of size 3:
 *  row=0, col=0 -> index=0
 *  row=0, col=1 -> index=1
 *  row=0, col=2 -> index=2
 * //
 *  row=1, col=0 -> index=3
 *  row=1, col=1 -> index=4
 *  row=1, col=2 -> index=5
 * //
 *  row=2, col=0 -> index=6
 *  row=2, col=1 -> index=7
 *  row=2, col=2 -> index=8
 * */
const rcToIndex = (row: number, col: number, boardSize: number) =>
  row * boardSize + col;

const generateWinningCombinations = (boardSize: number) => {
  const lines: number[][] = [];
  // winning combinations for rows
  for (let r = 0; r < boardSize; r++) {
    const rowLine: number[] = [];
    for (let c = 0; c < boardSize; c++) {
      rowLine.push(rcToIndex(r, c, boardSize));
    }
    lines.push(rowLine);
  }
  // winning combinations for columns
  for (let r = 0; r < boardSize; r++) {
    const rowLine: number[] = [];
    for (let c = 0; c < boardSize; c++) {
      rowLine.push(rcToIndex(r, c, boardSize));
    }
    lines.push(rowLine);
  }
  // winning combinations for diagonals
  const diag: number[] = []; // its gonna be single array
  for (let i = 0; i < boardSize; i++) {
    diag.push(rcToIndex(i, i, boardSize));
  }
  lines.push(diag);

  // anti-diagonal
  const antiDiag: number[] = [];
  for (let i = 0; i < boardSize; i++) {
    antiDiag.push(rcToIndex(i, boardSize - 1 - i, boardSize));
  }
  lines.push(antiDiag);

  return lines;
};

export const useTicTacToe = (boardSize: number) => {
  const winningCombinations = generateWinningCombinations(boardSize);
  const [board, setBoard] = useState(initialBoard(boardSize));
  //this is to track which player's turn it is.
  const [isXNext, setIsXNext] = useState(true);

  // 3x3 solution
  // const checkWinner = (board: CellValue[]): string | null => {
  //   for (let [a, b, c] of winningCombinations) {
  //     if (board[a] && board[a] === board[b] && board[b] === board[c]) {
  //       return board[a];
  //     }
  //   }
  //   return null;
  // };

  const checkWinner = (board: CellValue[]) => {
    for (let line of winningCombinations) {
      const firstValue = board[line[0]];
      if (firstValue && line.every((index) => board[index] === firstValue)) {
        return firstValue;
      }
    }
    return null;
  };

  useEffect(() => {
    setBoard(initialBoard(boardSize));
  }, [boardSize]);
  const getCurrentStatus = (): string => {
    const winner = checkWinner(board);
    if (winner) return `Winner: ${winner}`;
    if (!board.includes(null)) return "Game is a Draw";
    return `Player: ${isXNext ? "X" : "O"} turn`;
  };
  const handleCellClick = (index: number) => {
    const winner = checkWinner(board);
    //This is to check if cell is already occupied or game is over
    if (winner || board[index]) return;
    const newBoard = [...board];
    newBoard[index] = isXNext ? "X" : "O";
    setBoard(newBoard);
    setIsXNext(!isXNext);
  };

  const resetBoard = () => {
    setBoard(initialBoard(boardSize));
  };

  return { board, resetBoard, getCurrentStatus, handleCellClick };
};
