// Props & Prop Drilling
// Create a component <Profile> that accepts props: name, email, and phone. Display them in a styled card.

import React, {} from "react";

// Class Component: Heading
class Header extends React.Component {
  render() {
    return <h1>{this.props.title}</h1>;
  } 
}
// Functional Component: Profile Card
const Profile = ({ name, email, phone }) => {
  return (
    <div style={styles.card}>
      <p><strong>Name:</strong> {name}</p>
      <p><strong>Email:</strong> {email}</p>
      <p><strong>Phone:</strong> {phone}</p>
    </div>
  );
};
// Parent Component (prop drilling: passes name, email, phone → Profile)
const App = () => {
  const user = { name: "Godwin", email: "godwin@gmail.com", phone: "123-456-7890" };
  return (
    <div style={styles.container}>
      <Header title="User Profile Card" />
      <Profile name={user.name} email={user.email} phone={user.phone} />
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