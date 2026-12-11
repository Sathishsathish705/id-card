import { useState } from 'react'
// import heroImg from './assets/hero.png'
// import reactLogo from './assets/react.svg'
// import viteLogo from './assets/vite.svg'
import './App.css'
import Twowaybind from './Components/Twowaybind'
import Sample from './Components/Sample'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Twowaybind />
    </>
  )
}

export default App
