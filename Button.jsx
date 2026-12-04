import './Button.css'

function Button({ label, extraClass = '', onClick }) {
  return (
    <button
      className={`calc-button ${extraClass}`}
      onClick={() => onClick(label)}
    >
      {label}
    </button>
  )
}

export default Button
