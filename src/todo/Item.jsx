import React, { Component } from 'react'

export default class Item extends Component {
    constructor(props) {
      super(props);
      this.state = {
        isChecked: false
      };
    }

  handleCheckboxChange = () => {
  this.setState(
    (prevState) => ({ isChecked: !prevState.isChecked }),
    () => {
      const updatedStatus = this.state.isChecked ? 'complete' : 'incomplete';
      const updatedTask = { ...this.props.task, status: updatedStatus };
      this.props.onStatusChange(updatedTask);
    }
  );
};

  handleChange = () => {
    if (!this.state.isChecked) {
      this.props.task.status = 'complete';
    } else {
      this.props.task.status = 'incomplete';
    }
  };

  render() {
    return (
      <div>

        <li>
          <input
           type="checkbox" 
           name="checkboxBtn" 
           id="checkboxBtn" 
           onChange={this.handleChange}
           onClick={this.handleCheckboxChange} 
           />
          {this.props.task.text}  -  {this.props.task.status}</li>
      </div>
    )
  }
}
