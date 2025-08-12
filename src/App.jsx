
import { useState } from 'react'
import Clock from './clock'
import clock from './clock'

function App() {
  
const [color, setColor] = useState('green')
  return (
    <>
    <h1>Digital Clock</h1>
    <select onChange={(e)=>setColor(e.target.value)}>
      <option value="red">Red</option>
      <option value="green">Green</option>
      <option value="orange">Orange</option>
      <option value="blue">Blue</option>
      <option value="#FFFFFF">White</option>
      <option value="#FFFF00">Yellow</option>
      <option value="#EE82EE">Violet</option>
    </select>
     <Clock color={color}/>
        
        
    </>
  )
}

export default App
