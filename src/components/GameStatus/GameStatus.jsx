import './GameStatus.css'

function GameStatus({ winner, isXNext, isDraw }) {
  // Start with the default "next player" message.
  let message = `Next: ${isXNext ? 'X' : 'O'}`

  if (winner) {
    message = `Winner: ${winner}`
  } else if (isDraw) {
    message = 'Draw'
  }

  return <p className="status">{message}</p>
}

export default GameStatus
