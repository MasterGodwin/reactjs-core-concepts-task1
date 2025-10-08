// State Management with useState
// Build a counter app with buttons: +1, -1, and Reset.

import React, { useState } from "react";

const App = () => {
  // useState for counter value
  const [count, setCount] = useState(0);

  // Functions to handle counter actions
  const increment = () => setCount(count + 1);
  const decrement = () => setCount(count - 1);
  const reset = () => setCount(0);

  return (
    <div style={styles.container}>
      <h1>Counter App</h1>
      <h2>{count}</h2>

      <div style={styles.btnGroup}>
        <button style={styles.btn} onClick={increment}>
          +1
        </button>
        <button style={styles.btn} onClick={decrement}>
          -1
        </button>
        <button style={styles.btn} onClick={reset}>
          Reset
        </button>
      </div>
    </div>
  );
};

// Inline CSS
const styles = {
  container: {
    fontFamily: "Arial",
    textAlign: "center",
    marginTop: "50px",
  },
  btnGroup: {
    marginTop: "20px",
  },
  btn: {
    margin: "5px",
    padding: "10px 20px",
    fontSize: "16px",
    borderRadius: "5px",
    border: "1px solid #333",
    cursor: "pointer",
  },
};

export default App;



