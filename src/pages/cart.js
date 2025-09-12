import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import './cart.css';

function Cart() {
  const [cartItems, setCartItems] = useState([]);

  useEffect(() => {
    const storedCart = JSON.parse(localStorage.getItem('cart')) || [];
    setCartItems(storedCart);
  }, []);

  const handleRemove = (id) => {
    const updatedCart = cartItems.filter((item) => item.key !== id && item.id !== id);
    setCartItems(updatedCart);
    localStorage.setItem('cart', JSON.stringify(updatedCart));
  };

  // increase quantity
  const handleIncrease = (id) => {
    const updatedCart = cartItems.map((item) =>
      item.key === id || item.id === id
        ? { ...item, quantity: (item.quantity || 1) + 1 }
        : item
    );
    setCartItems(updatedCart);
    localStorage.setItem('cart', JSON.stringify(updatedCart));
  };

  // decrease quantity
  const handleDecrease = (id) => {
    const updatedCart = cartItems
      .map((item) =>
        item.key === id || item.id === id
          ? { ...item, quantity: (item.quantity || 1) - 1 }
          : item
      )
      .filter((item) => (item.quantity || 1) > 0); // remove if quantity hits 0
    setCartItems(updatedCart);
    localStorage.setItem('cart', JSON.stringify(updatedCart));
  };

  // compute total price
  const totalPrice = cartItems.reduce(
    (acc, item) => acc + (item.price || 0) * (item.quantity || 1),
    0
  );

  return (
    <div className="cart-container">
      <h2>Your Cart</h2>
      {cartItems.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <>
          {cartItems.map((item) => (
            <div key={item.key || item.id} className="cart-item" style={{ marginBottom: '20px' }}>
              <img src={item.cover} alt={item.title} width="100" />
              <div>
                <h4>{item.title}</h4>
                <p>Price: ${item.price}</p>
                <p>Quantity: {item.quantity || 1}</p>

                <button onClick={() => handleIncrease(item.key || item.id)}>+</button>
                <button onClick={() => handleDecrease(item.key || item.id)}>-</button>
                <button onClick={() => handleRemove(item.key || item.id)}>Remove item</button>
              </div>
            </div>
          ))}

          <div style={{ marginTop: '20px', fontWeight: 'bold', fontSize: '18px' }}>
            Total: ${totalPrice.toFixed(2)}
          </div>

          <Link to="/checkout">
            <button style={{ marginTop: '20px' }}>Proceed to Checkout</button>
          </Link>
        </>
      )}
    </div>
  );
}

export default Cart;
