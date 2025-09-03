import React from 'react';
import './BookCard.css';

function BookCard({ title, author, cover, onFavorite }) {
  return (
    <div className="book-card">
      <img src={cover} alt={title} className="book-cover" />
      <h3 className="book-title">{title}</h3>
      <p className="book-author">{author}</p>
      {onFavorite && (
        <button className="fav-btn" onClick={onFavorite}>
          ❤️ Add to Favorites
        </button>
      )}
    </div>
  );
}

export default BookCard;
