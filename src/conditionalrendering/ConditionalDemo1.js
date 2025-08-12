import React, { useState } from 'react'

export default function ConditionalDemo1() 
{
    const [status,setstatus] = useState(true)

    const change = () => {
        setstatus(!status)
    }
  return (
    <div>
        <h3>Conditional Rendering Demo1</h3>

        {
            (status)?  
              <p style={{color:"darkred"}}>KLU</p> :
              <p style={{color:"darkgreen"}}>KL UNIVERSITY</p>
        }

        <button onClick={change}>Change</button>
 

    </div>
  )
}
