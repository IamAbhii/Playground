import styles from "./styles.module.css";
import { useTicTacToe } from "@/playgrounds/tic-tac-toe/useTicTacToe";
import { useState } from "react";
export const TicTacToe = () => {
  const [boardSizeInput, setBoardSizeInput] = useState<number>(3);
  const { board, handleCellClick, checkWinner, getCurrentStatus, resetBoard } =
    useTicTacToe(boardSizeInput);

  return (
    <div
      className={styles.wrapper}
      style={{ "--board-size": String(boardSizeInput) } as React.CSSProperties}
    >
      <div className={styles.status}>
        {getCurrentStatus()}
        <button className={styles.reset} onClick={resetBoard}>
          Reset
        </button>
        <input
          type="number"
          value={boardSizeInput}
          onChange={(e) => setBoardSizeInput(Number(e.target.value))}
          min={3}
          max={10}
        />
      </div>
      <div className={styles.board}>
        {board.map((cell, index) => (
          <div
            onClick={() => handleCellClick(index)}
            className={styles.cell}
            key={index}
          >
            {cell}
          </div>
        ))}
      </div>
    </div>
  );
};
