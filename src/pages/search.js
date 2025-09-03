import './search.css';
import React, { useState } from 'react';
import axios from 'axios';
import BookCard from '../components/BookCard';
import { Link } from 'react-router-dom'; // Add this import

function Search() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleSearch = async (e) => {
    const value = e.target.value;
    setQuery(value);

    if (value.trim() === '') {
      setResults([]);
      return;
    }

    setLoading(true);
    try {
      const res = await axios.get(
        `https://openlibrary.org/search.json?q=${encodeURIComponent(value)}`
      );
      const mapped = res.data.docs.slice(0, 20).map(book => ({
        key: book.key,
        title: book.title,
        author: book.author_name?.[0] || 'Unknown',
        cover: book.cover_i
          ? `https://covers.openlibrary.org/b/id/${book.cover_i}-L.jpg`
          : 'https://via.placeholder.com/150x200?text=No+Cover'
      }));
      setResults(mapped);
    } catch (err) {
      setResults([]);
    }
    setLoading(false);
  };

  return (
    <div>
      <input
        type="text"
        placeholder="Search for books..."
        value={query}
        onChange={handleSearch}
      />
      {loading && <p>Loading...</p>}
      <div>
        {query && !loading && results.length === 0 && <p>No books found.</p>}
        {results.map(book => (
          <Link
            key={book.key}
            to={`/details/${encodeURIComponent(book.key)}`}
            style={{ textDecoration: 'none', color: 'inherit' }}
          >
            <BookCard
              title={book.title}
              author={book.author}
              cover={book.cover}
            />
          </Link>
        ))}
      </div>
    </div>
  );
}

export default Search;