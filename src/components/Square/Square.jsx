import './Square.css'

function Square({ value, onClick }) {
  // Arrow function passed down from Board handles clicks with the right index.
  const label = value ? `Square ${value}` : 'Empty square'
  return (
    <button className="square" onClick={onClick} aria-label={label}>
      {value}
    </button>
  )
}

export default Square
