import React, { Component } from 'react';
import Add from './todo/Add.jsx';
import List from './todo/List.jsx';
import Reset from './todo/Reset.jsx';
import './App.css';

class App extends Component {
  constructor(props) {
    super(props);
    this.state = {
      // Initial state can be defined here if needed
      // tasks: [{text: 'Sample Task' , status: 'incomplete'}]
      tasks: []
    };
  }

  addTask = (task) => {
    this.setState((prevState) => ({
      tasks: [...prevState.tasks, task]
    }));
  };
  resetTasks = (tasks) => {
    this.setState({ tasks: tasks });
  }

  updateTaskStatus = (taskId, newStatus) => {
    this.setState((prevState) => ({
      tasks: prevState.tasks.map((task) =>
        task.id === taskId ? { ...task, status: newStatus } : task
      )
    }));
  };

  render() {
    return (
      <>
        <h1>ADD NEW TASK</h1>
          <h3 >Complete Task : {this.state.tasks.filter(task => task.status === 'complete').length}</h3>
          <h3>Incomplete Task : {this.state.tasks.filter(task => task.status === 'incomplete').length}</h3>

        <Add addTask={this.addTask} />
        <List tasks={this.state.tasks} onStatusChange={this.updateTaskStatus} />
        <Reset resetTasks={this.resetTasks} />
      </>
    );
  }
}

export default App;
