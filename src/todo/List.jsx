import React, { Component } from 'react'
import Item from './Item.jsx';

export default class List extends Component {
    constructor(props) {
      super(props);
    }
  render() {
    
    return (
      <div>
        <ul>
            {this.props.tasks.map((task, index) => (
                <Item key={index} task={task}  onStatusChange={this.props.onStatusChange} />
            )
            )}  
        </ul>
        
      </div>
    )
  }
}
