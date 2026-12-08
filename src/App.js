import React, { Component } from 'react';
import './App.css';
import HelloWorld from './HelloWorld';
import Counter from './Counter';
import FilteredList from './FilteredList';

// Lives here and passed down to FilteredList as props
const produce = [
    { name: "Apple", type: "Fruit" },
    { name: "Banana", type: "Fruit" },
    { name: "Carrot", type: "Vegetable" },
    { name: "Broccoli", type: "Vegetable" },
    { name: "Orange", type: "Fruit" },
    { name: "Spinach", type: "Vegetable" }
];

// Root component that puts all the other components on the page
class App extends Component {
    render() {
        return (
            <div className="App">
                <HelloWorld />
                <Counter />
                <FilteredList items={produce} />
            </div>
        );
    }
}

export default App;
