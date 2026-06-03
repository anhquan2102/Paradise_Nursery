import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { removeItem, updateQuantity } from "./CartSlice";

function CartItem({ onContinueShopping, cartCount }) {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);

  const totalCost = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const handleIncrement = (item) => {
    dispatch(updateQuantity({ name: item.name, quantity: item.quantity + 1 }));
  };

  const handleDecrement = (item) => {
    if (item.quantity === 1) {
      dispatch(removeItem(item.name));
    } else {
      dispatch(updateQuantity({ name: item.name, quantity: item.quantity - 1 }));
    }
  };

  const handleRemove = (name) => {
    dispatch(removeItem(name));
  };

  const handleCheckout = () => {
    alert("Coming Soon! Thank you for shopping at Paradise Nursery.");
  };

  return (
    <div className="cart-page">
      <nav className="navbar">
        <h1>Paradise Nursery</h1>
        <button className="cart-icon">🛒 Cart ({cartCount})</button>
      </nav>

      <div className="cart-header">
        <h2>Shopping Cart</h2>
      </div>

      <div className="cart-content">
        {cartItems.length === 0 ? (
          <div className="empty-cart">
            <h3>Your cart is empty</h3>
            <p>Add some plants to get started!</p>
            <br />
            <button className="continue-btn" onClick={onContinueShopping}>
              Continue Shopping
            </button>
          </div>
        ) : (
          <>
            {cartItems.map((item) => (
              <div className="cart-item-card" key={item.name}>
                <img src={item.image} alt={item.name} />
                <div className="cart-item-details">
                  <h4>{item.name}</h4>
                  <p>{item.description}</p>
                  <div className="cart-item-price">
                    ${(item.price * item.quantity).toFixed(2)}
                  </div>
                  <div className="quantity-controls">
                    <button onClick={() => handleDecrement(item)}>−</button>
                    <span>{item.quantity}</span>
                    <button onClick={() => handleIncrement(item)}>+</button>
                  </div>
                </div>
                <button
                  className="remove-btn"
                  onClick={() => handleRemove(item.name)}
                >
                  Delete
                </button>
              </div>
            ))}

            <div className="cart-summary">
              <h3>Order Summary</h3>
              <div className="cart-total">
                Total: ${totalCost.toFixed(2)}
              </div>
              <div>
                <button
                  className="continue-btn"
                  onClick={onContinueShopping}
                >
                  Continue Shopping
                </button>
                <button className="checkout-btn" onClick={handleCheckout}>
                  Checkout
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default CartItem;
