import React, { useState } from 'react';

function BookForm({ onBookAdded }) {
  const [form, setForm] = useState({ title: '', author: '', isbn: '', genre: '', copies: 1 });

  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await fetch('http://localhost:5000/api/books', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form)
    });
    if(res.ok) {
      setForm({ title: '', author: '', isbn: '', genre: '', copies: 1 });
      onBookAdded();
    }
  };

  return (
    <div className="card">
      <h2>Add New Book</h2>
      <form onSubmit={handleSubmit}>
        <input placeholder="Title" required value={form.title} onChange={e => setForm({...form, title: e.target.value})} />
        <input placeholder="Author" required value={form.author} onChange={e => setForm({...form, author: e.target.value})} />
        <input placeholder="ISBN" required value={form.isbn} onChange={e => setForm({...form, isbn: e.target.value})} />
        <input placeholder="Genre" required value={form.genre} onChange={e => setForm({...form, genre: e.target.value})} />
        <input type="number" min="1" required value={form.copies} onChange={e => setForm({...form, copies: parseInt(e.target.value)})} />
        <button type="submit" className="btn-primary">Add Book</button>
      </form>
    </div>
  );
}

export default BookForm;