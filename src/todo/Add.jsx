import React, { Component } from "react";

export default class Add extends Component {
  constructor(props) {
    super(props);
    this.state = {
      itemText: "",
    };
  }

  handleChange = (event) => {
    this.setState({ itemText: event.target.value });
  };

  handleSubmit = (event) => {
    event.preventDefault();
    // Handle form submission
    console.log("Submitted item:", this.state.itemText);
    this.props.addTask({text: this.state.itemText, status: 'incomplete'});
    this.setState({ itemText: "" }); // Clear input field after submission

  };

  render() {
    return (
      <div>
        <form onSubmit={this.handleSubmit}>
          <input
            type="text"
            id="item"
            name="item"
            onChange={this.handleChange}
            value={this.state.itemText}
          />
          <button style={{
            marginTop:'5px',
            
          }}>Add Task</button>
        </form>
      </div>
    );
  }
}
