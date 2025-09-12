import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import { PRODUCTS_API_URL } from '../utils/urls';

function Details() {
  const { id } = useParams(); 
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  const [reviews, setReviews] = useState([]);
  const [input, setInput] = useState('');
  const [name, setName] = useState('');

  const handleAddToCart = () => {
  const storedCart = JSON.parse(localStorage.getItem('cart')) || [];
  const exists = storedCart.find(item => item.id === product.id);

  if (!exists) {
    storedCart.push({
      id: product.id,
      title: product.title,
      price: product.price,
      image: product.image,
      quantity: 1
    });
    localStorage.setItem('cart', JSON.stringify(storedCart));
    window.dispatchEvent(new Event('cartUpdated')); 
    alert(`${product.title} added to cart!`);
  } else {
    alert('Product already in cart!');
  }
};

  
  useEffect(() => {
  axios.get(`${PRODUCTS_API_URL}/${id}`)
    .then(res => {
      setProduct(res.data);
      setLoading(false);
    })
    .catch(() => setLoading(false));
}, [id]);


  
  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem('reviews')) || {};
    setReviews(stored[id] || []);
  }, [id]);

  
  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem('reviews')) || {};
    stored[id] = reviews;
    localStorage.setItem('reviews', JSON.stringify(stored));
  }, [reviews, id]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!input.trim() || !name.trim()) return;
    const newReview = {
      name,
      text: input,
      date: new Date().toLocaleString(),
    };
    setReviews([newReview, ...reviews]);
    setInput('');
    setName('');
  };

  if (loading) return <p>Loading...</p>;
  if (!product) return <p>Product not found.</p>;

  return (
    <div className="details-container">
      <img
        src={product.image || 'https://via.placeholder.com/150x200?text=No+Image'}

        alt={product.title}
        style={{ width: '150px', height: '200px', marginBottom: '16px' }}
      />
      <h2>{product.title}</h2>
      <p><strong>Category:</strong> {product.category}</p>
      <p><strong>Description:</strong> {product.description || 'No description available.'}</p>
      <p><strong>Price:</strong> ${product.price}</p>
      <p><strong>Rating:</strong> {product.rating?.rate || 'N/A'} ⭐</p>
      <button style={{ marginRight: '10px' }} onClick={handleAddToCart}>
        Add to Cart
      </button>

      <a
        href={PRODUCTS_API_URL}
        target="_blank"
        rel="noopener noreferrer"
      >
        <button>View on API</button>
      </a>

      {/* Reviews Section */}
      <div className="reviews-container" style={{ marginTop: '40px' }}>
        <h3>Leave a Review</h3>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Your name"
            value={name}
            onChange={e => setName(e.target.value)}
            style={{ display: 'block', marginBottom: '10px', padding: '8px', width: '100%' }}
          />
          <textarea
            placeholder="Write your review..."
            value={input}
            onChange={e => setInput(e.target.value)}
            style={{ display: 'block', marginBottom: '10px', padding: '8px', width: '100%' }}
          />
          <button type="submit">Submit Review</button>
        </form>

        <div className="reviews-list" style={{ marginTop: '20px' }}>
          {reviews.length === 0 ? (
            <p>No reviews yet.</p>
          ) : (
            reviews.map((review, idx) => (
              <div key={idx} className="review-card" style={{ marginBottom: '15px' }}>
                <strong>{review.name}</strong> <em>({review.date})</em>
                <p>{review.text}</p>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export default Details;
