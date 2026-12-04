import Button from './Button'
import './Keypad.css'

function Keypad({ onButtonClick }) {
  const buttons = [
    'C', 'DEL', '/',
    '7', '8', '9', '*',
    '4', '5', '6', '-',
    '1', '2', '3', '+',
    '0', '.', '='
  ]

  const buttonClasses = {
    C: 'clear',
    '=': 'equal',
    '/': 'operator',
    '*': 'operator',
    '-': 'operator',
    '+': 'operator',
    '0': 'zero'
  }

  return (
    <div className="keypad">
      {buttons.map((label) => (
        <Button
          key={label}
          label={label}
          extraClass={buttonClasses[label] || ''}
          onClick={onButtonClick}
        />
      ))}
    </div>
  )
}

export default Keypad
