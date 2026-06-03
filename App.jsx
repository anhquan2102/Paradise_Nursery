import { useState } from "react";
import { useSelector } from "react-redux";
import "./App.css";
import ProductList from "./ProductList";
import CartItem from "./CartItem";

function App() {
  const [currentPage, setCurrentPage] = useState("landing");
  const cartItems = useSelector((state) => state.cart.items);
  const totalCartItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  if (currentPage === "products") {
    return (
      <ProductList
        onCartClick={() => setCurrentPage("cart")}
        cartCount={totalCartItems}
      />
    );
  }

  if (currentPage === "cart") {
    return (
      <CartItem
        onContinueShopping={() => setCurrentPage("products")}
        cartCount={totalCartItems}
      />
    );
  }

  return (
    <div className="landing-page">
      <div className="landing-content">
        <h1>Paradise Nursery</h1>
        <p>
          Bring nature indoors — discover our handpicked collection of beautiful
          houseplants for every space.
        </p>
        <button
          className="get-started-btn"
          onClick={() => setCurrentPage("products")}
        >
          Get Started
        </button>
      </div>
    </div>
  );
}

export default App;
