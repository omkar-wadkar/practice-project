import { useState, useRef } from 'react'
import './App.css'

function App() {
  const [num1, setNum1] = useState('')
  const [num2, setNum2] = useState('')
  const [result, setResult] = useState(null)
  const [activeInput, setActiveInput] = useState('num1')

  const input1Ref = useRef(null)
  const input2Ref = useRef(null)

  const handleDigitClick = (digit) => {
    if (activeInput === 'num1') {
      setNum1(prev => prev + digit)
    } else {
      setNum2(prev => prev + digit)
    }
  }

  const handleClear = () => {
    setNum1('')
    setNum2('')
    setResult(null)
  }

  const calculate = (operator) => {
    const n1 = parseFloat(num1)
    const n2 = parseFloat(num2)

    if (isNaN(n1) || isNaN(n2)) {
      setResult('Error: Please enter numbers')
      return
    }

    switch (operator) {
      case '+': setResult(n1 + n2); break;
      case '-': setResult(n1 - n2); break;
      case '*': setResult(n1 * n2); break;
      case '/':
        setResult(n2 !== 0 ? n1 / n2 : 'Error: Division by 0');
        break;
      default: break;
    }
  }

  return (
    <div className="calculator-container">
      <h1>React Calculator</h1>

      <div className="input-group">
        <input
          type="number"
          value={num1}
          onChange={(e) => setNum1(e.target.value)}
          onFocus={() => setActiveInput('num1')}
          placeholder="First Number"
          ref={input1Ref}
          className={activeInput === 'num1' ? 'active' : ''}
        />
        <input
          type="number"
          value={num2}
          onChange={(e) => setNum2(e.target.value)}
          onFocus={() => setActiveInput('num2')}
          placeholder="Second Number"
          ref={input2Ref}
          className={activeInput === 'num2' ? 'active' : ''}
        />
      </div>

      <div className="result-display">
        {result !== null && (
          <div className="result-card">
            <span>Result:</span>
            <strong>{result}</strong>
          </div>
        )}
      </div>

      <div className="keypad">
        <div className="digits">
          {[1, 2, 3, 4, 5, 6, 7, 8, 9, 0].map((digit) => (
            <button key={digit} onClick={() => handleDigitClick(digit.toString())}>
              {digit}
            </button>
          ))}
          <button className="clear-btn" onClick={handleClear}>C</button>
        </div>

        <div className="operators">
          {['+', '-', '*', '/'].map((op) => (
            <button key={op} onClick={() => calculate(op)} className="operator-btn">
              {op}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}

export default App
