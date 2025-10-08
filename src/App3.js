// React Fundamentals
// Implement a search filter that filters a list of names while typing in an input field.


import React, { useState } from "react";

// Class Component: Heading
class Header extends React.Component {
  render() {
    return <h1>{this.props.title}</h1>;
  }
}

// Functional Component: Search + Filter
const NameList = ({ names }) => {
  const [searchTerm, setSearchTerm] = useState("");

  // Filter names based on search
  const filteredNames = names.filter((name) =>
    name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div style={styles.card}>
      {/* JSX expression: binding value & updating state */}
      <input
        type="text"
        placeholder="Search name..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        style={styles.input}
      />

      <ul style={styles.list}>
        {filteredNames.length > 0 ? (
          filteredNames.map((name, index) => <li key={index}>{name}</li>)
        ) : (
          <li>No matches found </li>
        )}
      </ul>
    </div>
  );
};

// Parent Component (prop drilling: passes names → NameList)
const App = () => {
  const names = [
    "Godwin",
    "Raj",
    "Priya",
    "Kumar",
    "Anitha",
    "Vijay",
    "Deepa",
    "Suresh",
  ];

  return (
    <div style={styles.container}>
      <Header title="Search Filter App" />
      <NameList names={names} />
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
  input: {
    padding: "10px",
    width: "80%",
    marginBottom: "15px",
    borderRadius: "5px",
    border: "1px solid #555",
  },
  list: {
    listStyle: "none",
    padding: 0,
    fontSize: "18px",
  },
};

export default App;
