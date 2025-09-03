import React, { useState, useEffect } from 'react';

function Reviews() {
  const [reviews, setReviews] = useState([]);
  const [input, setInput] = useState('');
  const [name, setName] = useState('');

  // Load reviews from localStorage on mount
  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem('reviews')) || [];
    setReviews(stored);
  }, []);

  // Save reviews to localStorage when they change
  useEffect(() => {
    localStorage.setItem('reviews', JSON.stringify(reviews));
  }, [reviews]);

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

  return (
    <div className="reviews-container">
      <h2>Book Reviews</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Your name"
          value={name}
          onChange={e => setName(e.target.value)}
        />
        <textarea
          placeholder="Write your review..."
          value={input}
          onChange={e => setInput(e.target.value)}
        />
        <button type="submit">Submit Review</button>
      </form>
      <div className="reviews-list">
        {reviews.length === 0 ? (
          <p>No reviews yet.</p>
        ) : (
          reviews.map((review, idx) => (
            <div key={idx} className="review-card">
              <strong>{review.name}</strong> <em>({review.date})</em>
              <p>{review.text}</p>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default Reviews;
