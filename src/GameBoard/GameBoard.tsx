import GameCell from "./GameCell";
import generateBoard from "../utils/generateBoard";

const SUDOKU_GRID = [
  [4, 5, 1, 2, 8, 6, 7, 9, 3],
  [6, 8, 9, 1, 7, 3, 4, 2, 5],
  [7, 3, 2, 4, 9, 5, 6, 1, 8],
  [3, 9, 8, 6, 5, 4, 2, 7, 1],
  [1, 6, 5, 7, 2, 8, 9, 3, 4],
  [2, 4, 7, 9, 3, 1, 5, 8, 6],
  [5, 7, 4, 8, 1, 9, 3, 6, 2],
  [8, 2, 3, 5, 6, 7, 1, 4, 9],
  [9, 1, 6, 3, 4, 2, 8, 5, 7],
];

const boardGrid = generateBoard.get();

export default function Game() {
  return (
    <div className="p-4 flex justify-center items-center flex-col h-dvh">
      <h2 className="text-2xl font-semibold mb-4">Sudoku Game</h2>
      <div className="game-container border-l-2 border-t-2 border-l-gray-800 border-t-gray-800">
        {boardGrid.map((row, rowIndex) => {
          return (
            <div className="flex">
              {row.map((column, colIndex) => {
                return (
                  <GameCell
                    value={`${column}`}
                    rowIndex={rowIndex}
                    colIndex={colIndex}
                  />
                );
              })}
            </div>
          );
        })}
      </div>
    </div>
  );
}
