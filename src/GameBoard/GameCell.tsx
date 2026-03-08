import { useState } from "react";

interface Props {
  value: string;
  rowIndex: number;
  colIndex: number;
}

export default function GameCell(props: Props) {
  const { value, rowIndex, colIndex } = props;

  const [cellValue, setCellValue] = useState(value);

  const rightBorder =
    (colIndex + 1) % 3 === 0 ? "border-r-2 border-r-gray-800" : "";
  const bottomBorder =
    (rowIndex + 1) % 3 === 0 ? "border-b-2 border-b-gray-800" : "";

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = e.target.value;
    const oldValue = cellValue;
    const diff = newValue.replace(oldValue, "");
    // Allow only digits 1-9 or empty input

    if (diff === "" || (/^[1-9]$/.test(diff) && diff.length === 1)) {
      setCellValue(diff);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    // Prevent entering more than one character
    if (e.key === "Backspace" || e.key === "Delete") {
      setCellValue("");
    }
  };

  return (
    <div
      className={`game-cell h-[80px] w-[80px] border border-gray-500 flex items-center justify-center ${rightBorder} ${bottomBorder} `}
    >
      <input
        type="text"
        value={cellValue}
        onChange={handleInputChange}
        onKeyDown={handleKeyDown}
        className="w-full h-full text-center cursor-pointer caret-transparent"
      />
    </div>
  );
}
