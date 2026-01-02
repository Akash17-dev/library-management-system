import React, { useState, useEffect } from 'react';
import BookList from './components/BookList';
import BookForm from './components/BookForm';

function App() {
  const [books, setBooks] = useState([]);
  const API_URL = 'http://localhost:5000/api/books';

  const fetchBooks = async () => {
    try {
      const res = await fetch(API_URL);
      const data = await res.json();
      setBooks(data);
    } catch (err) {
      console.error("Error fetching books:", err);
    }
  };

  useEffect(() => {
    fetchBooks();
  }, []);

  return (
    <div className="container">
      <header>
        <h1>Bibliotech</h1>
        <p>Premium Library System</p>
      </header>
      <div className="grid">
        <BookForm onBookAdded={fetchBooks} />
        <BookList books={books} onRefresh={fetchBooks} />
      </div>
    </div>
  );
}

export default App;