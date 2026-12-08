import React, { Component } from 'react';

// receives an array through props (this.props.items)
// and renders one <li> per item. It has no state of its own.
class List extends Component {
    renderList() {
        // map() turns each produce object into an <li>.
        // key uses the name because every produce name is unique
        const items = this.props.items.map(item => {
            return <li key={item.name}>{item.name}</li>;
        });
        return items;
    }

    render() {
        return (
            <ul>
                {this.renderList()}
            </ul>
        );
    }
}

export default List;
