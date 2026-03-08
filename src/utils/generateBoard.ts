interface IGenerateBoard {
  fillGrid: (row: number, column: number) => void;
  startFilling: () => void;
  logBoard: () => void;
  get: () => number[][];
}

class GenerateBoard implements IGenerateBoard {
  private grid: number[][] = Array.from({ length: 9 }, () => Array(9).fill(0));

  constructor() {
    this.startFilling();
  }

  fillGrid(rowIndex: number, colIndex: number) {
    const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9].sort(() => Math.random() - 0.5);

    for (const num of numbers) {
      if (this.validateCell(rowIndex, colIndex, num)) {
        this.grid[rowIndex][colIndex] = num;
      }
    }

    // const randomNumber = Math.floor(Math.random() * 9) + 1;
    // this.grid[row][column] = `${row} ${column}`;
  }

  validateCell(rowIndex: number, colIndex: number, value: number) {
    for (let i = 0; i < 9; i++) {
      // check row and column
      if (this.grid[rowIndex][i] === value) return false;
      if (this.grid[i][colIndex] === value) return false;
    }

    const startRow = rowIndex - (rowIndex % 3);
    const startColumn = colIndex - (colIndex % 3);

    for (let i = 0; i < 3; i++) {
      for (let j = 0; j < 3; j++) {
        if (this.grid[startRow + i][startColumn + j] === value) return false;
      }
    }
    return true;
  }

  startFilling() {
    this.grid.forEach((row, rowIndex) => {
      row.forEach((column, colIndex) => {
        this.fillGrid(rowIndex, colIndex);
      });
    });
  }

  get() {
    return this.grid;
  }

  logBoard() {
    console.log(this.grid, "@this.grid");
  }
}

export default new GenerateBoard();
