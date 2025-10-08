// React Fundamentals
// Build a small app where clicking a button shows a random motivational quote from an array.


import React, { useState } from "react";

//  Class Component (displays heading)
class Header extends React.Component {
  render() {
    return <h1>{this.props.title}</h1>;
  }
}

//  Functional Component (button + quote)
const QuoteBox = ({ quotes }) => {
  const [quote, setQuote] = useState("Click the button for motivation!");

  // Function to pick random quote
  const showRandomQuote = () => {
    const randomIndex = Math.floor(Math.random() * quotes.length);
    setQuote(quotes[randomIndex]);
  };

  return (
    <div style={styles.card}>
      <p>{quote}</p>
      <button style={styles.btn} onClick={showRandomQuote}>
        Show Quote
      </button>
    </div>
  );
};

//  App Component (Props Drilling Example)
const App = () => {
  const quotes = [
    "Believe in yourself and all that you are.",
    "Every day is a second chance.",
    "Dream big, work hard, stay focused.",
    "Don’t stop until you’re proud.",
    "Push yourself, no one else will do it for you.",
  ];

  return (
    <div style={styles.container}>
      {/* Passing props down (prop drilling) */}
      <Header title="Motivational Quotes App" />
      <QuoteBox quotes={quotes} />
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
    maxWidth: "400px",
  },
  btn: {
    marginTop: "15px",
    padding: "10px 20px",
    backgroundColor: "blue",
    color: "white",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
  },
};

export default App;
