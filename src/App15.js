// State Management with useState
// Make a color picker where selecting a color changes the background color of a box.

import React, { useState } from "react";

const App = () => {
  // useState for selected color
  const [color, setColor] = useState("#3498db"); // default blue

  return (
    <div style={styles.container}>
      <h2 style={styles.title}> Color Picker Example</h2>

      <input
        type="color"
        value={color}
        onChange={(e) => setColor(e.target.value)}
        style={styles.colorInput}
      />

      <div style={{ ...styles.box, backgroundColor: color }}></div>

      <p style={styles.text}>
        Selected Color: <strong>{color}</strong>
      </p>
    </div>
  );
};

// Inline styles
const styles = {
  container: {
    padding: "30px",
    fontFamily: "Arial, sans-serif",
    maxWidth: "400px",
    margin: "50px auto",
    border: "1px solid #ccc",
    borderRadius: "10px",
    boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
    textAlign: "center",
  },
  title: {
    marginBottom: "20px",
    color: "#444",
  },
  colorInput: {
    width: "80px",
    height: "40px",
    border: "none",
    marginBottom: "20px",
    cursor: "pointer",
  },
  box: {
    width: "200px",
    height: "150px",
    margin: "20px auto",
    border: "2px solid #333",
    borderRadius: "10px",
  },
  text: {
    fontSize: "18px",
    color: "#333",
  },
};

export default App;
