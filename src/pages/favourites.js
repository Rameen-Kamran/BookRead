import React, { useState, useEffect } from 'react';
import BookCard from '../components/BookCard';

function Favorites() {
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem('favorites')) || [];
    setFavorites(stored);
  }, []);

  return (
    <div className="container">
      <h2>Your Favorites</h2>
      {favorites.length === 0 ? (
        <p>No favorites yet to show. Add some from Home or Search!</p>
      ) : (
        <div className="book-row">
          {favorites.map((book) => (
            <BookCard
              key={book.key}
              title={book.title}
              author={book.author}
              cover={book.cover}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default Favorites;
