// JSX Syntax & Expressions
// Write a component that calculates and displays the factorial of a number using a JSX expression.

import React, {} from "react";

// Class Component: Heading
class Header extends React.Component {
  render() {
    return <h1>{this.props.title}</h1>;
  }
}

// Functional Component: Factorial
const Factorial = ({ number }) => {
    // Function to calculate factorial
    const calculateFactorial = (num) => {
        if (num < 0) return "Undefined for negative numbers";
        if (num === 0 || num === 1) return 1;
        let result = 1;
        for (let i = 2; i <= num; i++) {
            result *= i;
        }
        return result;
    };
    return (
    <div style={styles.card}>
        <p>Factorial of {number} is {calculateFactorial(number)}</p>
    </div>
  );
};

// Parent Component (prop drilling: passes number → Factorial)
const App = () => {
  const number = 5; // Change this number to compute a different factorial
    return (    
    <div style={styles.container}>
        <Header title="Factorial Calculator" />
        <Factorial number={number} />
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