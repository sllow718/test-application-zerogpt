import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState(() => {
    const savedCount = localStorage.getItem('clickCount')
    return savedCount ? parseInt(savedCount, 10) : 0
  })

  useEffect(() => {
    localStorage.setItem('clickCount', count)
  }, [count])

  return (
    <div className="app">
      <h1>Click Counter</h1>
      <div className="counter">
        <p className="count">Count: {count}</p>
        <button onClick={() => setCount(count + 1)}>
          Click me!
        </button>
        <button onClick={() => setCount(0)} className="reset">
          Reset
        </button>
      </div>
    </div>
  )
}

export default App
