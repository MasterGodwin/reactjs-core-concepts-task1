// State Management with useState
// Implement a dynamic list where you can add new items, delete items, and also edit an existing item.

import React, { useState } from "react";

const App = () => {
  const [items, setItems] = useState([]);
  const [input, setInput] = useState("");
  const [editIndex, setEditIndex] = useState(null);

  // Add or update item
  const handleAddOrUpdate = () => {
    if (!input.trim()) return;

    if (editIndex !== null) {
      // Update existing item
      const updatedItems = [...items];
      updatedItems[editIndex] = input;
      setItems(updatedItems);
      setEditIndex(null);
    } else {
      // Add new item
      setItems([...items, input]);
    }
    setInput("");
  };

  // Delete item
  const handleDelete = (index) => {
    const updatedItems = items.filter((_, i) => i !== index);
    setItems(updatedItems);
  };

  // Edit item
  const handleEdit = (index) => {
    setInput(items[index]);
    setEditIndex(index);
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.title}> Dynamic List</h2>

      <div style={styles.inputContainer}>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Enter item"
          style={styles.input}
        />
        <button onClick={handleAddOrUpdate} style={styles.btnAdd}>
          {editIndex !== null ? "Update" : "Add"}
        </button>
      </div>

      <ul style={styles.list}>
        {items.map((item, index) => (
          <li key={index} style={styles.listItem}>
            <span>{item}</span>
            <div>
              <button
                onClick={() => handleEdit(index)}
                style={styles.btnEdit}
              >
                Edit
              </button>
              <button
                onClick={() => handleDelete(index)}
                style={styles.btnDelete}
              >
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

// Inline CSS styles
const styles = {
  container: {
    padding: "30px",
    fontFamily: "Arial, sans-serif",
    maxWidth: "500px",
    margin: "50px auto",
    border: "1px solid #ccc",
    borderRadius: "10px",
    boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
  },
  title: {
    marginBottom: "20px",
    color: "#444",
    textAlign: "center",
  },
  inputContainer: {
    display: "flex",
    justifyContent: "center",
    marginBottom: "20px",
  },
  input: {
    padding: "10px",
    width: "70%",
    border: "1px solid #888",
    borderRadius: "5px",
    fontSize: "16px",
  },
  btnAdd: {
    marginLeft: "10px",
    padding: "10px 15px",
    border: "none",
    borderRadius: "5px",
    backgroundColor: "#4CAF50",
    color: "white",
    fontSize: "16px",
    cursor: "pointer",
  },
  list: {
    listStyle: "none",
    padding: 0,
  },
  listItem: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "10px",
    marginBottom: "8px",
    border: "1px solid #ddd",
    borderRadius: "5px",
    backgroundColor: "#f9f9f9",
  },
  btnEdit: {
    marginRight: "8px",
    padding: "5px 10px",
    border: "none",
    borderRadius: "5px",
    backgroundColor: "#2196F3",
    color: "white",
    cursor: "pointer",
  },
  btnDelete: {
    padding: "5px 10px",
    border: "none",
    borderRadius: "5px",
    backgroundColor: "#f44336",
    color: "white",
    cursor: "pointer",
  },
};

export default App;
