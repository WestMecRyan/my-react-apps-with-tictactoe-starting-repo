import { useState } from "react";
import Cell from "./Cell.jsx";
function Board() {
  return (
    <div className="board">
      {Array(9)
        .fill(null)
        .map((value, index) => (
          <Cell key={index} />
        ))}
    </div>
  );
}

export default Board;
