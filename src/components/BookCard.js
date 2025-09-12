import React from 'react';
import './BookCard.css';

function BookCard({ title, author, cover, price, rating, viewMode, onRate, onFavorite, onAddToCart }) {
  const cardClass = viewMode === 'list' ? 'book-card list' : 'book-card';

  return (
    <div className={cardClass}>
      <img src={cover} alt={title} className="book-cover" />

      <div className={viewMode === 'list' ? 'text-content' : ''}>
        <h3 className="book-title">{title}</h3>
        <p className="book-author">{author}</p>
        <p className="book-price">${price}</p>

        <div className="button-group">
          {onFavorite && (
            <button
              className="fav-btn"
              onClick={(e) => {
                e.stopPropagation();
                e.preventDefault();
                onFavorite();
              }}
            >
              ❤️ Favorites
            </button>
          )}
          {onAddToCart && (
            <button
              className="cart-btn"
              onClick={(e) => {
                e.stopPropagation();
                e.preventDefault();
                onAddToCart();
              }}
            >
              🛒 Cart
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export default BookCard;
