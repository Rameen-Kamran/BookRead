import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Nav';
import Home from './pages/home';
import Search from './pages/search';
import Favourites from './pages/favourites';
import Details from './pages/details';
import Reviews from './pages/reviews';
import Settings from './pages/settings';

function App() {
  return (
    <div>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/search" element={<Search />} />
        <Route path="/favourites" element={<Favourites />} />
        <Route path="/details/:id" element={<Details />} />
        <Route path="/reviews" element={<Reviews />} />
        <Route path="/settings" element={<Settings />} />
      </Routes>
    </div>
  );
}

export default App;
