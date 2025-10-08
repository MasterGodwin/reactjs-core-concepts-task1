// State Management with useState
// Implement a show/hide password toggle using useState.

import React, { useState } from "react";

const App = () => {
  // useState hooks
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>Password Toggle Example</h2>

      <div>
        <input
          type={showPassword ? "text" : "password"}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Enter your password"
          style={styles.input}
        />

        <button
          onClick={() => setShowPassword(!showPassword)}
          style={{
            ...styles.btn,
            backgroundColor: showPassword ? "#ff4d4d" : "#4CAF50",
          }}
        >
          {showPassword ? "Hide" : "Show"}
        </button>
      </div>

      <p style={styles.text}>
        <strong>Entered Password:</strong> {password || "••••••••"}
      </p>
    </div>
  );
};

// Inline CSS styles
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
  input: {
    padding: "10px",
    width: "70%",
    border: "1px solid #888",
    borderRadius: "5px",
    marginRight: "10px",
    fontSize: "16px",
  },
  btn: {
    padding: "10px 15px",
    border: "none",
    borderRadius: "5px",
    color: "white",
    fontSize: "16px",
    cursor: "pointer",
  },
  text: {
    marginTop: "20px",
    fontSize: "18px",
    color: "#333",
  },
};

export default App;
