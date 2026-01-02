import React from 'react';

function BookList({ books, onRefresh }) {
  const deleteBook = async (id) => {
    if(confirm("Delete book?")) {
      await fetch(`http://localhost:5000/api/books/${id}`, { method: 'DELETE' });
      onRefresh();
    }
  };

  return (
    <div className="card">
      <h2>Book Catalog</h2>
      <table>
        <thead>
          <tr>
            <th>Title</th>
            <th>Author</th>
            <th>Genre</th>
            <th>Available</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {books.map(b => (
            <tr key={b._id}>
              <td>{b.title}</td>
              <td>{b.author}</td>
              <td>{b.genre}</td>
              <td>{b.available} / {b.copies}</td>
              <td>
                <button className="btn-danger" onClick={() => deleteBook(b._id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default BookList;