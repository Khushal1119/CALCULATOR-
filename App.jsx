import { useState } from 'react'
import Display from './components/Display'
import Keypad from './components/Keypad'
import { computeResult } from './utils/calculator'
import './App.css'

function App() {
  const [value, setValue] = useState('0')
  const [firstNumber, setFirstNumber] = useState(null)
  const [operator, setOperator] = useState(null)
  const [waiting, setWaiting] = useState(false)
  const [history, setHistory] = useState('')

  function pressNumber(number) {
    if (value === 'Cannot divide by 0') {
      setValue(number)
      setHistory('')
    } else if (waiting || value === '0') {
      setValue(number)
      setWaiting(false)
    } else {
      setValue(value + number)
    }
  }

  function pressDecimal() {
    if (waiting) {
      setValue('0.')
      setWaiting(false)
    } else if (!value.includes('.')) {
      setValue(value + '.')
    }
  }

  function pressOperator(nextOperator) {
    if (value === 'Cannot divide by 0') return

    if (operator && !waiting) {
      const answer = computeResult(firstNumber, value, operator)

      if (answer === 'Cannot divide by 0') {
        setValue(answer)
        setFirstNumber(null)
        setOperator(null)
        setHistory('')
        return
      }

      setValue(String(answer))
      setFirstNumber(String(answer))
      setHistory(answer + ' ' + nextOperator)
    } else {
      setFirstNumber(value)
      setHistory(value + ' ' + nextOperator)
    }

    setOperator(nextOperator)
    setWaiting(true)
  }

  function pressEqual() {
    if (operator === null || firstNumber === null) return

    const answer = computeResult(firstNumber, value, operator)
    setHistory(firstNumber + ' ' + operator + ' ' + value + ' =')
    setValue(String(answer))
    setFirstNumber(null)
    setOperator(null)
    setWaiting(true)
  }

  function pressDelete() {
    if (value === 'Cannot divide by 0' || waiting) return

    setValue(value.length === 1 ? '0' : value.slice(0, -1))
  }

  function pressClear() {
    setValue('0')
    setFirstNumber(null)
    setOperator(null)
    setWaiting(false)
    setHistory('')
  }

  function handleButton(label) {
    if (label >= '0' && label <= '9') {
      pressNumber(label)
    } else if (label === '.') {
      pressDecimal()
    } else if (label === 'C') {
      pressClear()
    } else if (label === 'DEL') {
      pressDelete()
    } else if (label === '=') {
      pressEqual()
    } else {
      pressOperator(label)
    }
  }

  return (
    <div className="calculator">
      <h2>Calculator</h2>
      <Display history={history} value={value} />
      <Keypad onButtonClick={handleButton} />
    </div>
  )
}

export default App
