import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import './NavBar.css';

function Navbar() {
  const [cartCount, setCartCount] = useState(0);

  useEffect(() => {
  const updateCartCount = () => {
    const storedCart = JSON.parse(localStorage.getItem('cart')) || [];
    setCartCount(storedCart.length);
  };

  updateCartCount(); 

  window.addEventListener('cartUpdated', updateCartCount);

  window.addEventListener('storage', updateCartCount);

  return () => {
    window.removeEventListener('cartUpdated', updateCartCount);
    window.removeEventListener('storage', updateCartCount);
  };
}, []);

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <h1 
              className="logo" 
              style={{ display: "flex", alignItems: "center", gap: "8px" }}
            >
              <img 
                src="/logo-appp.png" 
                alt="The Everything Store Logo"
                style={{ height: "32px", width: "auto" }} 
              />
              
        </h1>

        <ul className="nav-links">
          <li><Link to="/">Home</Link></li>
          <li><Link to="/favourites">Favourites</Link></li>
          <li><Link to="/login">Login</Link></li>
          <li><Link to="/signup">Signup</Link></li>
          <li><Link to="/cart">🛒({cartCount})</Link></li>
        </ul>
      </div>
    </nav>
  );
}

export default Navbar;



