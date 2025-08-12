import React, { useState } from 'react'

export default function EventDemo2() 
{
    const [name,setname] = useState("")

    const inputname = (event) =>{
        setname(event.target.value)
    }

    const display = () => {
            if(name.length === 0)
            {
              alert("Please Enter Name")
              document.getElementById("name").focus()
            }
            else
            {
              alert(name)
            }
    }

    const uppercase = () => {
      alert(name.toUpperCase())
    }

    const lowercase = () => {
      alert(name.toLowerCase())
    }

    const namelength = () => {
      alert(`length = ${name.length}`)
    }


  return (
    <div>
        <h3>Event Handling demo 2</h3>
        <input type='text' placeholder='Enter name' id='name' value={name} onChange={inputname}/> <br/><br/>
        <button onClick={display}>Display</button>&nbsp;&nbsp;&nbsp;
        <button onClick={uppercase}>Uppercase Name</button>&nbsp;&nbsp;&nbsp;
        <button onClick={lowercase}>lowercase Name</button>&nbsp;&nbsp;&nbsp;
        <button onClick={namelength}>Name Length</button>&nbsp;&nbsp;&nbsp;



    </div>
  )
}
