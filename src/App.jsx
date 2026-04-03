import { useState } from 'react'
import './App.css'
import ShagandeepPortfolio from './components/ShagandeepPortfolio'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div>
      <ShagandeepPortfolio/>
    </div>
  )
}

export default App
