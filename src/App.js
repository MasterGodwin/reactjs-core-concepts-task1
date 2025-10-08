// React Fundamentals
// Create a component that displays the current date & time and updates every second.


import React, { useState, useEffect } from "react";

// Functional Component with useState + useEffect
const Clock = ({ title }) => {
  const [dateTime, setDateTime] = useState(new Date());

  useEffect(() => {
    // Update time every second
    const timer = setInterval(() => {
      setDateTime(new Date());
    }, 1000);

    // Cleanup timer
    return () => clearInterval(timer);
  }, []);

  return (
    <div style={styles.card}>
      {/* JSX Expression */}
      <h2>{title}</h2>
      <p>Time: {dateTime.toLocaleTimeString()}</p>
      <p>Date: {dateTime.toLocaleDateString()}</p>
    </div>
  );
};



// Class Component Example
class Greeting extends React.Component {
  render() {
    return <h3>Hello, {this.props.username}! 👋</h3>;
  }
}

// App Component (Props Drilling Example)
const App = () => {
  const user = { name: "Godwin" };

  return (
    <div style={styles.container}>
      {/* Passing props down (prop drilling) */}
      <Greeting username={user.name} />
      <Clock title="Live Date & Time" />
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
  },
};

export default App;
