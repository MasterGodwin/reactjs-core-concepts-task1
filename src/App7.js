// Functional Components vs Class Components
// Create a login form component in both styles. Show entered username below the form on submit.

import React, { Component } from "react";

class LoginFormClass extends Component {      
  constructor(props) {
    super(props);
    this.state = {
      username: "",
      submitted: "",
    };
  }

  handleChange = (e) => {
    this.setState({ username: e.target.value });
  };

  handleSubmit = (e) => {
    e.preventDefault();
    this.setState({ submitted: this.state.username }); 
  };

  render() {
    return (
      <div style={styles.container}>
        <h2 style={styles.title}>Login Form (Class)</h2>

        <form onSubmit={this.handleSubmit}>
          <input
            type="text"
            placeholder="Enter Username"
            value={this.state.username}
            onChange={this.handleChange}
            style={styles.input}
          />
          <button type="submit" style={styles.btn}>
            Submit
          </button>
        </form>

        {this.state.submitted && (
          <p style={styles.message}>
            Welcome, <strong>{this.state.submitted}</strong> 
          </p>
        )}
      </div>
    );
  }
}

const styles = {
  container: {
    padding: "20px",
    fontFamily: "Arial, sans-serif",
    maxWidth: "400px",
    margin: "20px auto",
    border: "1px solid #ccc",
    borderRadius: "10px",
    boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
    textAlign: "center",
  },
  title: {
    marginBottom: "15px",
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
    backgroundColor: "#4CAF50",
    color: "white",
    fontSize: "16px",
    cursor: "pointer",
  },
  message: {
    marginTop: "20px",
    fontSize: "18px",
    color: "#333",
  },
};

export default LoginFormClass;

