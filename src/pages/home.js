import React, { useState, useEffect } from 'react';
import axios from 'axios';
import BookCard from '../components/BookCard';
import { Link } from 'react-router-dom'; // Add this import
import './Home.css';

function Home() {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);

  const addToFavorites = (book) => {
    const stored = JSON.parse(localStorage.getItem('favorites')) || [];
    const exists = stored.find((b) => b.key === book.key);
    if (!exists) {
      stored.push(book);
      localStorage.setItem('favorites', JSON.stringify(stored));
      alert(`${book.title} added to favorites!`);
    } else {
      alert('Already in favorites!');
    }
  };

  useEffect(() => {
    axios.get('https://openlibrary.org/trending/daily.json')
      .then(res => {
        const mapped = res.data.works.slice(0, 20).map(work => {
          let coverUrl = 'https://via.placeholder.com/150x200?text=No+Cover';
          if (work.cover_id) {
            coverUrl = `https://covers.openlibrary.org/b/id/${work.cover_id}-L.jpg`;
          } else if (work.cover_edition_key) {
            coverUrl = `https://covers.openlibrary.org/b/olid/${work.cover_edition_key}-L.jpg`;
          }
          return {
            key: work.key,
            title: work.title,
            author: work.authors?.[0]?.name || 'Unknown',
            cover: coverUrl
          };
        });
        setBooks(mapped);
        setLoading(false);
      })
      .catch(err => {
        console.error('Error fetching trending books:', err);
        setLoading(false);
      });
  }, []);

  return (
    <div className="container">
      <h2>Trending Books</h2>
      {loading ? (
        <p>Loading...</p>
      ) : (
        <div className="book-row">
          {books.map((book) => (
            <Link
              key={book.key}
              to={`/details/${encodeURIComponent(book.key)}`}
              style={{ textDecoration: 'none', color: 'inherit' }}
            >
              <BookCard
                title={book.title}
                author={book.author}
                cover={book.cover}
                onFavorite={() => addToFavorites(book)}
              />
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

export default Home;