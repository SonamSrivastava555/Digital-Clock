import { useEffect, useState } from 'react'
import React from 'react'

function Clock({color}) {
    const [time,setTime]=useState(0)
    useEffect(()=>{
setInterval(() => {
 setTime(new Date().toLocaleTimeString())   
},1000);
    },[])
  return (
    <div>
      <h1 style={{color:color, backgroundColor:"black", borderRadius:"5px",width:"130px", padding:"10px"}}>
        {time}</h1>
    </div>
  )
}

export default Clock

