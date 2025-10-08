// JSX Syntax & Expressions
// Display a list of students with their marks and use JSX expressions to conditionally render: - 'Pass' if marks ≥ 40 - 'Fail' if marks < 40

import React, {} from "react";

// Class Component: Heading
class Header extends React.Component {
  render() {
    return <h1>{this.props.title}</h1>;
  }
}
// Functional Component: Student List
const StudentList = ({ students }) => {
  return (
    <div style={styles.card}>
        <ul style={styles.list}>
        {students.map((student, index) => (
            <li key={index}>
            {student.name} - {student.marks} - {student.marks >= 40 ? 'Pass' : 'Fail'}
            </li>
        ))}
        </ul>
    </div>
  );
};

// Parent Component (prop drilling: passes students → StudentList)
const App = () => {
  const students = [    
    { name: "Jona", marks: 85 },
    { name: "Karthi", marks: 35 },
    { name: "Rakesh", marks: 60 },
    { name: "Akash", marks: 25 },
    { name: "Abishek", marks: 45 },
  ];
    return (
    <div style={styles.container}>
        <Header title="Student Marks List" />
        <StudentList students={students} />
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
    list: {
    listStyle: "none",
    padding: 0,
    textAlign: "left",
    },
};
export default App;