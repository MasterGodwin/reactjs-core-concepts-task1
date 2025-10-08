// Props & Prop Drilling
// Pass user details (name, role) from <App> → <Dashboard> → <UserCard> using prop drilling.

import React, {} from "react";

// Class Component: Heading
class Header extends React.Component {
    render() {
    return <h1>{this.props.title}</h1>;
  }
}
// Functional Component: UserCard
const UserCard = ({ name, role }) => {
    return (
    <div style={styles.card}>
        <p><strong>Name:</strong> {name}</p>
        <p><strong>Role:</strong> {role}</p>
    </div>
  );
};
// Functional Component: Dashboard (passes props down to UserCard)
const Dashboard = ({ user }) => {
    return (
    <div>
        <UserCard name={user.name} role={user.role} />
    </div>
    );
};

// Parent Component (prop drilling: passes user → Dashboard → UserCard)
const App = () => {
    const user = { name: "Godwin", role: "Admin" };
    return (
    <div style={styles.container}>
        <Header title="User Dashboard" />
        <Dashboard user={user} />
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
};
export default App;