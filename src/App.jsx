import { useEffect, useState } from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState(0)
  const [history, setHistory] = useState([0])

  useEffect(() => {
    document.title = `Counter: ${count}`
  }, [count])

  const updateCount = (value) => {
    setCount(value)
    setHistory(prev => [...prev, value])
  }

  const reset = () => {
    setCount(0)
    setHistory(prev => [...prev, 0])
  }

  return (
    <main className="container">
      <section className="card">
        <span className="tag">React State & Effects</span>
        <h1>Counter with History</h1>
        <p>Change the counter and track every value.</p>

        <div className="counter">{count}</div>

        <div className="controls">
          <button className="minus" onClick={() => updateCount(count - 1)}>− Decrease</button>
          <button className="plus" onClick={() => updateCount(count + 1)}>+ Increase</button>
        </div>

        <button className="reset" onClick={reset}>Reset Counter</button>

        <div className="history">
          <h2>Counter History</h2>
          <p>Every change is recorded below.</p>
          <div className="history-list">
            {history.map((value, index) => (
              <div className="history-item" key={index}>
                <span>Step {index + 1}</span>
                <strong>{value}</strong>
              </div>
            ))}
          </div>
        </div>

        <p className="note">useState manages the counter and history. useEffect updates the browser tab title whenever the counter changes.</p>
      </section>
    </main>
  )
}

export default App
