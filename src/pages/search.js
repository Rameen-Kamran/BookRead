import './search.css';
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import BookCard from '../components/BookCard';
import { Link } from 'react-router-dom';
import { PRODUCTS_API_URL } from '../utils/urls';

function Search() {
  const [products, setProducts] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get(PRODUCTS_API_URL)
      .then(res => {
        setProducts(res.data);
        setFiltered(res.data);
        setLoading(false);
      })
      .catch(err => {
        console.error('Error fetching products:', err);
        setLoading(false);
      });
  }, []);

  const handleSearch = (e) => {
    const value = e.target.value;
    setQuery(value);
    const filteredResults = products.filter(product =>
      product.title.toLowerCase().includes(value.toLowerCase())
    );
    setFiltered(filteredResults);
  };

  // ✅ JSX must be returned from the component
  return (
    <div className="search-container">
      <input
        type="text"
        placeholder="Search for products..."
        value={query}
        onChange={handleSearch}
      />

      {loading ? (
        <p>Loading...</p>
      ) : filtered.length === 0 ? (
        <p>No products found.</p>
      ) : (
        <div className="product-grid">
          {filtered.map(product => (
            <Link
              key={product.id}
              to={`/details/${encodeURIComponent(product.id)}`}
              style={{ textDecoration: 'none', color: 'inherit' }}
            >
              <BookCard
                title={product.title}
                author={product.category}
                cover={product.image}
              />
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

export default Search;
