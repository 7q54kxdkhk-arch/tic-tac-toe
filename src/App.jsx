import { useState } from 'react'
import './App.css'
import Board from './components/Board/Board'
import Controls from './components/Controls/Controls'
import GameStatus from './components/GameStatus/GameStatus'
import { calculateWinner, isDraw } from './utils/rules'

const initialBoard = Array(9).fill(null)

function App() {
  const [board, setBoard] = useState(initialBoard)
  const [isXNext, setIsXNext] = useState(true)

  const winner = calculateWinner(board)
  const draw = !winner && isDraw(board)

  function handleSquareClick(index) {
    // Ignore clicks if the square is already taken or the game is over.
    if (board[index] || winner) {
      return
    }

    // Create a new board so React sees a state change.
    const nextBoard = board.slice()
    nextBoard[index] = isXNext ? 'X' : 'O'
    setBoard(nextBoard)
    setIsXNext(!isXNext)
  }

  function handleReset() {
    // Reset board and turn.
    setBoard(initialBoard)
    setIsXNext(true)
  }

  return (
    <div className="app">
      <h1>Tic Tac Toe</h1>
      {/* Status is derived from current state. */}
      <GameStatus winner={winner} isXNext={isXNext} isDraw={draw} />
      {/* Board receives the current cells and click handler. */}
      <Board board={board} onSquareClick={handleSquareClick} />
      {/* Controls just triggers a reset. */}
      <Controls onReset={handleReset} />
    </div>
  )
}

export default App
