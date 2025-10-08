// State Management with useState
// Build a number guessing game: - Random number (1–10) - User inputs guess - Show 'Correct!' or 'Try again!'

import React, { useState } from "react";

const App = () => {
  // Random number between 1–10
  const [randomNumber, setRandomNumber] = useState(
    Math.floor(Math.random() * 10) + 1
  );
  const [guess, setGuess] = useState("");
  const [message, setMessage] = useState("");

  // Check guess
  const handleGuess = () => {
    if (parseInt(guess) === randomNumber) {
      setMessage("Correct! ");
    } else {
      setMessage("Try again!");
    }
  };

  // Reset game
  const handleReset = () => {
    setRandomNumber(Math.floor(Math.random() * 10) + 1);
    setGuess("");
    setMessage("");
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>Number Guessing Game</h2>

      <input
        type="number"
        value={guess}
        onChange={(e) => setGuess(e.target.value)}
        placeholder="Enter 1–10"
        style={styles.input}
        min="1"
        max="10"
      />

      <button onClick={handleGuess} style={styles.btn}>
        Guess
      </button>
      <button onClick={handleReset} style={{ ...styles.btn, backgroundColor: "#2196F3", marginLeft: "10px" }}>
        Play Again
      </button>

      <p style={styles.message}>{message}</p>

      {/* Learning purpose: show the random number */}
      <p style={{ marginTop: "15px", color: "#888" }}>
        (Correct number is: <strong>{randomNumber}</strong>)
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
    width: "100px",
    border: "1px solid #888",
    borderRadius: "5px",
    marginRight: "10px",
    fontSize: "16px",
    textAlign: "center",
  },
  btn: {
    padding: "10px 20px",
    border: "none",
    borderRadius: "5px",
    backgroundColor: "#4CAF50",
    color: "white",
    fontSize: "16px",
    cursor: "pointer",
  },
  message: {
    marginTop: "20px",
    fontSize: "18px",
    fontWeight: "bold",
    color: "#333",
  },
};

export default App;
