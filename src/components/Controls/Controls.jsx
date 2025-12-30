import './Controls.css'

function Controls({ onReset }) {
  return (
    // Button uses the onReset handler from App.
    <button className="reset" onClick={onReset}>
      Restart
    </button>
  )
}

export default Controls
