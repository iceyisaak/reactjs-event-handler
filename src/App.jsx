import { useState } from 'react'
import EventHandlerDemo from './components/EventHandlerDemo'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
     <EventHandlerDemo/>
    </>
  )
}

export default App
