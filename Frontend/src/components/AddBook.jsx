import React, { useState } from 'react';
import api from '../services/api';

export default function AddBook() {
    const [bookId, setBookId] = useState('');
    const [title, setTitle] = useState('');
    const [author, setAuthor] = useState('');

    const submit = async (e) => {
        e.preventDefault();
        try {
            const res = await api.post('/books/add', { bookId, title, author });
            alert('Book added: ' + res.data.book.title);
        } catch (err) {
            alert(err?.response?.data?.message || err.message);
        }
    };

    return (
        <div>
            <h3>Add Book</h3>
            <form onSubmit={submit}>
                <input placeholder="bookId (e.g., B001)" value={bookId} onChange={e => setBookId(e.target.value)} required /><br />
                <input placeholder="title" value={title} onChange={e => setTitle(e.target.value)} required /><br />
                <input placeholder="author" value={author} onChange={e => setAuthor(e.target.value)} /><br />
                <button type="submit">Add Book</button>
            </form>
        </div>
    );
}
