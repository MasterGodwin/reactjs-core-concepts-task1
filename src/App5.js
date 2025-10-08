// JSX Syntax & Expressions
// Create a card component that accepts name, age, and city as variables and renders them dynamically.

import React, { } from "react";

// Class Component: Heading
class Header extends React.Component {
  render() {
    return <h1>{this.props.title}</h1>;
  }
}
// Functional Component: Card
const Card = ({ name, age, city }) => {
  return (
    <div style={styles.card}>
      <p>Name: {name}</p>
      <p>Age: {age}</p>
      <p>City: {city}</p>
    </div>
  );
};

// Parent Component (prop drilling: passes name, age, city → Card)
const App = () => {
  const user = { name: "Godwin", age: 25, city: "Chennai" };
  return (
    <div style={styles.container}>
      <Header title="User Information Card" />
      <Card name={user.name} age={user.age} city={user.city} />
    </div>
  );
};
// Style
const styles = {
  container: {  
    fontFamily: "Arial",
    textAlign: "center",
    marginTop: "50px",
    },
    card: {
    border: "2px solid #333",
    padding: "20px",
    borderRadius: "10px",
    display: "inline-block",
    marginTop: "20px",
    minWidth: "300px",
    },
};
export default App;