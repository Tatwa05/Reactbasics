import React, { useState } from 'react'
import Home from './Home'
import Contact from './Contact'


export default function ConditionalDemo4() 
{
     const [flag,setflag] = useState(true)

     const change = () =>{
        setflag(!flag)
     }
  return (
    <div>
        <h3>I am in ConditionalDemo4 page</h3>
        {
            flag ?
            <Home/> :
            <Contact/>

        }
        <button onClick={change}>Click here</button>
        

    </div>
  )
}
