import React,{useState} from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { removeBook } from '../features/books/booksSlice';
import AddBookForm from './AddBookForm';

export default function BooksList(){
    const books = useSelector(state => state.books);
    const dispatch = useDispatch();
    const [editingBook, setEditingBook] = useState(null);

    return(
        <div>
            <h2>Library Books</h2>

            <AddBookForm
                bookToEdit={editingBook}
                onFinish={() => setEditingBook(null)}
            />

            {books.length === 0 && <p>No books in Library</p>}

            {books.map(book => (
                <div key={book.id} style={{ marginBottom: "0.5rem" }}>
                    <strong>{book.name}</strong> - {book.genre}
                    <br />
                    <small>{book.description}</small>
                    <br />
                    <button onClick={() => setEditingBook(book)}>Edit</button>
                    <button onClick={() => dispatch(removeBook(book.id))}>Delete</button>
                </div>
            ))}
        </div>
    )
}