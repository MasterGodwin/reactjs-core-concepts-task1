// Functional Components vs Class Components
// Build a dark mode/light mode toggle with state in functional and class components.

import React, { useState } from "react";

//  Class Component (displays heading)
class Header extends React.Component {
    render() {
    return <h1>{this.props.title}</h1>;
    }   
}

//  Functional Component (toggle + display mode)
const ModeToggle = () => {
    const [isDarkMode, setIsDarkMode] = useState(false);
    const toggleMode = () => setIsDarkMode(!isDarkMode);
    return (
    <div style={{ textAlign: "center", marginTop: 50 }}>
        <button onClick={toggleMode} style={{ padding: 10, fontSize: 16 }}>
        Switch to {isDarkMode ? "Light" : "Dark"} Mode
        </button>
        <div
        style={{
            marginTop: 20,
            padding: 20,
            backgroundColor: isDarkMode ? "#333" : "#f0f0f0",
            color: isDarkMode ? "#f0f0f0" : "#333",
            display: "inline-block",
            borderRadius: 10,
            minWidth: 200,
            }}
        >
        {isDarkMode ? "Dark Mode is On" : "Light Mode is On"}
        </div>
    </div>
  );
};

//  App Component (Props Drilling Example)
const App = () => {
    return (
    <div style={styles.container}>
      {/* Passing props down (prop drilling) */}
      <Header title="Dark/Light Mode Toggle" />
        <ModeToggle />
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
};

export default App;