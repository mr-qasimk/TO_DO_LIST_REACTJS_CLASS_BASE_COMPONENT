import React, { Component } from 'react'

export default class Reset extends Component { 
  constructor(props) {
    super(props);
  }
  
  handleReset = (e) => {
    e.preventDefault();
    this.props.resetTasks([]);
    console.log("Tasks reset");
  };

  render() {
    return (
      <div>
        <button onClick={this.handleReset}>Reset Tasks</button>
      </div>
    )
  }
}
