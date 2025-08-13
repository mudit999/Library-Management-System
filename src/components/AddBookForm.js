import React, {useState, useEffect} from 'react';
import { useDispatch } from "react-redux";
import { addBook, updateBook } from "../features/books/booksSlice";

export default function AddBookForm({ bookToEdit, onFinish }){
    const [name, setName] = useState("");
    const [description, setDescription] = useState("");
    const [genre, setGenre] = useState("");
    const dispatch = useDispatch();

    useEffect(() => {
        if(bookToEdit){
            setName(bookToEdit.name);
            setDescription(bookToEdit.description);
            setGenre(bookToEdit.genre); 
        }else{
            setName("");
            setDescription("");
            setGenre("");
        }
    }, [bookToEdit]);

    const handleSubmit = (e) => {
        e.preventDefault();

        if(bookToEdit){
            dispatch(updateBook({
                id: bookToEdit.id,
                name,
                description,
                genre
            }));
        }else{
            dispatch(addBook({
                id: Date.now(),
                name,
                description,
                genre
            }));
        }

        setName("");
        setDescription("");
        setGenre("");

    if(onFinish){
        onFinish();
    }
    }

    return(
        <form onSubmit={handleSubmit} style={{marginBottom: "1rem"}}>
            <input
                type='text'
                placeholder='Book name'
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
            />

            <input
                type='text'
                placeholder='Genre'
                value={genre}
                onChange={(e) => setGenre(e.target.value)}
                required
            />

            <textarea
                placeholder='Description'
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                required
            />

            <button type='submit'>
                {bookToEdit ? "Update Book" : "Add Book"}
            </button>

        </form>
    )
}