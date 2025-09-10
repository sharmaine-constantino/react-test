import React, { useEffect, useState } from 'react';
import type { Book } from '../types/Book';

export function Books() {
    const [books, setBooks] = useState<Book[]>([]);
    const [title, setTitle] = useState<string>('');
    const [author, setAuthor] = useState<string>('');
    const [error, setError] = useState<string | null>(null);
    const [loading, setLoading] = useState<boolean>(true);

    useEffect(() => {
        fetch('https://localhost:7202/api/Book')
            .then(res => {
                if (!res.ok) {
                    throw new Error(`HTTP error! status: ${res.status}`);
                }
                return res.json();
            })
            .then(data => {
                setBooks(data);
                setLoading(false);
            })
            .catch(err => {
                console.error("Fetch error:", err);
                setError("Failed to fetch books.");
                setLoading(false);
            });
    }, []);

    const addBook = () => {
        fetch('https://localhost:7202/api/Book', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ title, author }),
        })
            .then(res => { res.json })
            .then((newBook) => setBooks([...books, newBook]));

        setTitle('');
        setAuthor('');
    };

    const deleteBook = (id: string) => {
        fetch(`https://localhost:7202/api/Book/${id}`, {
            method: 'DELETE',
        })
            .then(() => setBooks(books.filter(book => book.id !== id)))
            .catch(err => console.error("Delete error:", err));
    };

    if (loading) {
        return <div>Loading...</div>;
    }
    if (error) {
        return <div>{error}</div>;
    }
    return (
        <div>
            <h1>Books</h1>
            <ul>
                {books.map(book => (
                    <li key={book.id}>
                        {book.title} by {book.author}
                        <button onClick={() => deleteBook(book.id)}>Delete</button>
                    </li>
                ))}
            </ul>
            <h2>Add a new book</h2>
            <input
                type="text"
                placeholder="Title"
                value={title}
                onChange={e => setTitle(e.target.value)}
            />
            <input
                type="text"
                placeholder="Author"
                value={author}
                onChange={e => setAuthor(e.target.value)}
            />
            <button onClick={addBook}>Add Book</button>
        </div>
    );
}