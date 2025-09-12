import React, { useState, useEffect } from 'react';
import axios from 'axios';
import BookCard from '../components/BookCard';
import { Link } from 'react-router-dom';
import './Home.css';
import { PRODUCTS_API_URL } from '../utils/urls';

function Home() {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState('');
  const [filteredBooks, setFilteredBooks] = useState([]);
  const [priceRange, setPriceRange] = useState([0, 10000]);
  const [category, setCategory] = useState('');
  const [sortOption, setSortOption] = useState('');
  const [view, setView] = useState('grid');
 

 
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8; 


  const handleSearch = (e) => {
    const value = e.target.value;
    setQuery(value);
    const filtered = books.filter((book) =>
      book.title.toLowerCase().includes(value.toLowerCase())
    );
    setFilteredBooks(filtered);
    setCurrentPage(1); 
  };

  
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
    axios
      .get(PRODUCTS_API_URL)
      .then((res) => {
        const mapped = res.data.map((product) => ({
          key: product.id,
          title: product.title,
          author: product.category,
          cover: product.image,
          price: product.price,
          rating: 0,
        }));
        setBooks(mapped);
        setLoading(false);
      })
      .catch((err) => {
        console.error('Error fetching products:', err);
        setLoading(false);
      });
  }, []);

  
  const handleAddToCart = (book) => {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    const index = cart.findIndex((item) => item.key === book.key);

    if (index !== -1) {
      cart[index].quantity = (cart[index].quantity || 1) + 1;
    } else {
      cart.push({ ...book, quantity: 1 });
    }

    localStorage.setItem('cart', JSON.stringify(cart));
    window.dispatchEvent(new Event('cartUpdated'));
    alert(`${book.title} added to cart!`);
  };

 
  const handleRateBook = (bookKey, stars) => {
    setBooks((prev) =>
      prev.map((b) => (b.key === bookKey ? { ...b, rating: stars } : b))
    );
    let ratings = JSON.parse(localStorage.getItem('ratings')) || {};
    ratings[bookKey] = stars;
    localStorage.setItem('ratings', JSON.stringify(ratings));
  };

  
  let listToDisplay = (query ? filteredBooks : books).filter((book) => {
    const categoryMatch = category ? book.author === category : true;
    const price = book.price || 0;
    const priceMatch = price >= priceRange[0] && price <= priceRange[1];
    return categoryMatch && priceMatch;
  });

  
  if (sortOption === 'price-low') {
    listToDisplay = [...listToDisplay].sort((a, b) => a.price - b.price);
  } else if (sortOption === 'price-high') {
    listToDisplay = [...listToDisplay].sort((a, b) => b.price - a.price);
  } else if (sortOption === 'az') {
    listToDisplay = [...listToDisplay].sort((a, b) =>
      a.title.localeCompare(b.title)
    );
  } else if (sortOption === 'za') {
    listToDisplay = [...listToDisplay].sort((a, b) =>
      b.title.localeCompare(a.title)
    );
  }

  
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = listToDisplay.slice(indexOfFirstItem, indexOfLastItem);



  
  const totalPages = Math.ceil(listToDisplay.length / itemsPerPage);

  return (
    <div className="container">
      
      <input
        type="text"
        placeholder="Search products..."
        value={query}
        onChange={handleSearch}
        style={{ marginBottom: '20px', padding: '8px', width: '100%' }}
      />

      
      <div className="filters-container">
        <div className="price-options">
          <label>
            <input
              type="radio"
              name="price"
              onChange={() => setPriceRange([0, 10000])}
              defaultChecked
            />{' '}
            All Prices
          </label>
          <label>
            <input type="radio" name="price" onChange={() => setPriceRange([0, 50])} /> $0 – $50
          </label>
          <label>
            <input type="radio" name="price" onChange={() => setPriceRange([50, 100])} /> $50 – $100
          </label>
          <label>
            <input type="radio" name="price" onChange={() => setPriceRange([100, 10000])} /> $100+
          </label>
        </div>

        <div>
          <select
            value={category}
            onChange={(e) => {
              setCategory(e.target.value);
              setCurrentPage(1); 
            }}
            style={{ padding: '8px' }}
          >
            <option value="">All Categories</option>
            <option value="jewelery">Jewellery</option>
            <option value="men's clothing">Men's Clothing</option>
            <option value="women's clothing">Women's Clothing</option>
            <option value="electronics">Electronics</option>
          </select>
        </div>

        <div>
          <select
            value={sortOption}
            onChange={(e) => {
              setSortOption(e.target.value);
              setCurrentPage(1); 
            }}
            style={{ padding: '8px' }}
          >
            <option value="">Sort By</option>
            <option value="price-low">Price: Low → High</option>
            <option value="price-high">Price: High → Low</option>
            <option value="az">Title: A → Z</option>
            <option value="za">Title: Z → A</option>
          </select>
        </div>

        
        <div>
          <button onClick={() => setView('grid')} style={{ marginRight: '6px' }}>
            Grid View
          </button>
          <button onClick={() => setView('list')}>List View</button>
        </div>
      </div>

      <h2>Trending Items</h2>
      {loading ? (
        <p>Loading...</p>
      ) : (
        <>
          <div className={view === 'grid' ? 'book-row' : 'book-list'}>
            {currentItems.map((book) => (
              <Link
                key={book.key}
                to={`/details/${encodeURIComponent(book.key)}`}
                style={{
                  textDecoration: 'none',
                  color: 'inherit',
                  width: view === 'grid' ? 'auto' : '100%',
                }}
              >
                <BookCard
                  title={book.title}
                  author={book.author}
                  cover={book.cover}
                  price={book.price}
                  rating={book.rating}
                  viewMode={view}
                  onRate={(stars) => handleRateBook(book.key, stars)}
                  onFavorite={() => addToFavorites(book)}
                  onAddToCart={() => handleAddToCart(book)}
                />
              </Link>
            ))}
          </div>

          
          <div className="pagination">
            {Array.from({ length: totalPages }, (_, index) => (
              <button
                key={index + 1}
                onClick={() => setCurrentPage(index + 1)}
                className={currentPage === index + 1 ? 'active' : ''}
              >
                {index + 1}
              </button>

            ))}
          </div>
        </>
      )}
    </div>
  );
}

export default Home;
