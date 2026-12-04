import './Display.css'

function Display(props) {
  return (
    <div className="display">
      <div className="history">{props.history}</div>
      <div className="main-value">{props.value}</div>
    </div>
  )
}

export default Display
