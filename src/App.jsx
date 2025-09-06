import { useState } from 'react'
import reactLogo from './assets/react.svg'
import './App.css'
import LeftSide from './Components/leftSide'
import MiddleSide from './Components/middleSide'
import RightSide from './Components/rightSide'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div className="App">
      <div className="LeftSide">
        <LeftSide />
      </div>
      <div className="MiddleSide">
        <MiddleSide />
      
      </div>
      <div className="RightSide">
        <RightSide />
      </div>
    </div>
  )
}

export default App
