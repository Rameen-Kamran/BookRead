import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';

function Details() {
  const { id } = useParams();
  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get(`https://openlibrary.org${id}.json`)
      .then(res => {
        setBook(res.data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [id]);

  if (loading) return <p>Loading...</p>;
  if (!book) return <p>Book not found.</p>;

  // Cover image logic
  let coverUrl = 'https://via.placeholder.com/150x200?text=No+Cover';
  if (book.covers && book.covers.length > 0) {
    coverUrl = `https://covers.openlibrary.org/b/id/${book.covers[0]}-L.jpg`;
  }

  return (
    <div className="details-container">
      <img src={coverUrl} alt={book.title} style={{ width: '150px', height: '200px', marginBottom: '16px' }} />
      <h2>{book.title}</h2>
      <p><strong>Author:</strong> {book.authors ? book.authors.map(a => a.name).join(', ') : 'Unknown'}</p>
      <p><strong>Description:</strong> {book.description?.value || book.description || 'No description available.'}</p>
      <p><strong>Genres:</strong> {book.subjects ? book.subjects.join(', ') : 'N/A'}</p>
      <p><strong>Rating:</strong> N/A {/* You can add a rating system here */}</p>
      <button style={{ marginRight: '10px' }}>Add to Cart</button>
      <a
        href={`https://openlibrary.org${id}/read`}
        target="_blank"
        rel="noopener noreferrer"
      >
        <button>Read Online</button>
      </a>
    </div>
  );
}

export default Details;