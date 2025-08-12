import React, { useState } from 'react'
export default function EventDemo4() {
    const [value1,setValue1] = useState(0)
    const [value2,setValue2] = useState(0)

    const inputvalue1 = (e) => {
        setValue1(e.target.value)
    }

    const inputvalue2 = (e) => {
        setValue2(e.target.value)
    }

    const add = () => {
        let output = parseFloat(value1) + parseFloat(value2)
        alert(output)
        document.getElementById("result").innerHTML = output
    }
  return (
    <div>
        <h3>Event Handling Demo 4</h3>
        Enter First Number <input type='number' onChange={inputvalue1} value={value1} /> <br/>
        Enter Second Number <input type='number' onChange={inputvalue2} value={value2} /> <br/>
        <button onClick={add}>Add</button> <br/>
        Output = <i id="result"></i>
    </div>
  )
}
