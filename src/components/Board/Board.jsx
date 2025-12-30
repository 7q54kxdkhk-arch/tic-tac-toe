import Square from '../Square/Square'
import './Board.css'

const rows = [0, 1, 2]

function Board({ board, onSquareClick }) {
  return (
    <div className="board">
      {/* Arrow functions here let us capture row/col and build each square. */}
      {rows.map((row) => (
        <div className="board-row" key={row}>
          {rows.map((col) => {
            const index = row * 3 + col
            return (
              <Square
                key={index}
                value={board[index]}
                onClick={() => onSquareClick(index)}
              />
            )
          })}
        </div>
      ))}
    </div>
  )
}

export default Board
