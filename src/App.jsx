import { useState } from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div className="container mt-5 text-center">
          <h2 className="mb-4">GitHub Pages + Bootstrap (npm)</h2>
          <button className="btn btn-warning">Submit</button>
      </div>
    </>
  )
}

export default App
