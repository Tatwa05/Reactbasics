import React from 'react'

export default function Example1() {
  return (
    <div>
        <h3>Example 1</h3>
        <Home/>
        <Login/>

    </div>
  )
}

const Home = () =>  {

    return (
        <div>
            <h4>I am in Home</h4>
        </div>
    )

}

const Login = () =>  {

    return (
        <div>
            <h4>I am in Login</h4>
        </div>
    )

}


