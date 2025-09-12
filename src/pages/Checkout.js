import React, { useEffect, useState } from 'react';

function Checkout() {
  const [cartItems, setCartItems] = useState([]);

  useEffect(() => {
    // load cart from localStorage
    const storedCart = JSON.parse(localStorage.getItem('cart')) || [];
    setCartItems(storedCart);
  }, []);
   
  const totalPrice = cartItems.reduce((acc, item) => acc + (item.price || 0), 0);

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Order placed successfully!!');
    // here you’d normally send order + details to your backend
  };

  return (
    <div className="checkout-container">
      <h2>Checkout</h2>

      {/* Cart summary */}
      {cartItems.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <>
          <ul>
            {cartItems.map((item) => (
              <li key={item.key || item.id}>
                {item.title} – ${item.price}
              </li>
            ))}
          </ul>
          <p style={{ fontWeight: 'bold' }}>Total: ${totalPrice.toFixed(2)}</p>

          {/* Customer details form */}
          <form onSubmit={handleSubmit} style={{ marginTop: '20px' }}>
            <div>
              <label>
                Name:
                <input type="text" required />
              </label>
            </div>
            <div>
              <label>
                Email:
                <input type="email" required />
              </label>
            </div>
            <div>
              <label>
                Address:
                <textarea required />
              </label>
            </div>
            <button type="submit" style={{ marginTop: '10px' }}>
              Place Order
            </button>
          </form>
        </>
      )}
    </div>
  );
}

export default Checkout;



