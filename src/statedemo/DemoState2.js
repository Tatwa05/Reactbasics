import React, { Component } from 'react'

export default class DemoState2 extends Component 
{
    constructor()
    {
        super()
        this.state = {location:"GUNTUR"}
    }

    change = () => {
        this.setState({location:"VIZAG"})
    }
  render() {
    return (
        <div>
            <h3>state object demo</h3>
             Location = {this.state.location} <br/>
             <button onClick={this.change} >Change Location</button>
             
        </div>
      
    )
  }
}
