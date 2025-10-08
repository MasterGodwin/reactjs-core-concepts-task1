// State Management with useState
// Create a form with input fields (name, email, password) and display values below the form in real-time.

import React, { useState } from "react";

const App = () => {
  // State for form inputs
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  // Update state on input change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  return (
    <div style={styles.container}>
      <h1>Registration Form</h1>

      {/* Form */}
      <div style={styles.form}>
        <input
          type="text"
          name="name"
          placeholder="Enter your name"
          value={formData.name}
          onChange={handleChange}
          style={styles.input}
        />
        <input
          type="email"
          name="email"
          placeholder="Enter your email"
          value={formData.email}
          onChange={handleChange}
          style={styles.input}
        />
        <input
          type="password"
          name="password"
          placeholder="Enter your password"
          value={formData.password}
          onChange={handleChange}
          style={styles.input}
        />
      </div>

      {/* Display values in real-time */}
      <div style={styles.output}>
        <h2>Live Preview</h2>
        <p>
          <strong>Name:</strong> {formData.name || "—"}
        </p>
        <p>
          <strong>Email:</strong> {formData.email || "—"}
        </p>
        <p>
          <strong>Password:</strong> {formData.password || "—"}
        </p>
      </div>
    </div>
  );
};

// Styles
const styles = {
  container: {
    fontFamily: "Arial",
    textAlign: "center",
    marginTop: "40px",
  },
  form: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: "10px",
    marginBottom: "30px",
  },
  input: {
    padding: "10px",
    width: "250px",
    borderRadius: "5px",
    border: "1px solid #333",
    fontSize: "16px",
  },
  output: {
    textAlign: "left",
    display: "inline-block",
    border: "1px solid #aaa",
    padding: "15px",
    borderRadius: "8px",
    background: "#f9f9f9",
  },
};

export default App;
