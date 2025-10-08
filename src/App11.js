// Props & Prop Drilling
// Create a <Cart> component that accepts an array of products as props and displays their names with prices.

import React, {} from "react";
// Class Component: Heading
class Header extends React.Component {
    render() {
    return <h1>{this.props.title}</h1>;
  }
}
// Functional Component: Cart
const Cart = ({ products }) => {
    return (
    <div style={styles.card}>
        <h3>Shopping Cart</h3>
        <ul>
        {products.map((product, index) => (
            <li key={index}>
            {product.name} - ${product.price.toFixed(2)}
            </li>
        ))}
        </ul>
    </div>
  );
};
// Parent Component (prop drilling: passes products → Cart)
const App = () => {
    const products = [
    { name: "Laptop", price: 999.99 },
    { name: "Smartphone", price: 499.99 },
    { name: "Headphones", price: 199.99 },
    ];
    return (
    <div style={styles.container}>
        <Header title="My Store" />
        <Cart products={products} />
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