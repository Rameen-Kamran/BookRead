import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Nav';
import Home from './pages/home';
import Search from './pages/search';
import Favourites from './pages/favourites';
import Details from './pages/details';
import Reviews from './pages/reviews';
import Settings from './pages/settings';
import Cart from './pages/cart';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Checkout from './pages/Checkout';


function App() {
  return (
    <div>
      <Navbar />
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} /> 
        <Route path="/" element={<Home />} />
        <Route path="/search" element={<Search />}></Route>
        <Route path="/favourites" element={<Favourites />} />
        <Route path="/details/:id" element={<Details />} />
        <Route path="/reviews" element={<Reviews />} />
        <Route path="/settings" element={<Settings />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/checkout" element={<Checkout />} />
      </Routes>
    </div>
  );
}

export default App;
