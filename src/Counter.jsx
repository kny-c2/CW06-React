import React, { Component } from 'react';

// Class component that keeps its own state and updates it when the button is clicked.
class Counter extends Component {
    constructor(props) {
        super(props); // set up React's Component first

        // the counter starts at 5
        this.state = {
            count: 5
        };
    }

    incrementCount = () => {
        this.setState(previous => ({
            count: previous.count + 1
        }));
    }

    render() {
        return (
            <div className="counter">
                {/* Show the current count from state */}
                <p>{this.state.count}</p>
                {/* Pass the handler (no parentheses) so it runs on click */}
                <button onClick={this.incrementCount}>
                    Increment
                </button>
            </div>
        );
    }
}

export default Counter;
