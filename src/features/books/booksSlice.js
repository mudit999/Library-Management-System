import { createSlice } from "@reduxjs/toolkit";

const initialState = [];

const booksSlice = createSlice({
    name: "books",
    initialState,
    reducers: {
        addBook: (state, action) => {
            state.push(action.payload);
        },
        removeBook: (state, action) => {
            return state.filter(book => book.id !== action.payload);
        },
        updateBook: (state, action) => {
            const { id, name, description, genre } = action.payload;
            const book = state.find(book => book.id === id);
            if(book){
                book.name = name;
                book.description = description;
                book.genre = genre;
            }
        }
    }
});

export const { addBook, removeBook, updateBook } = booksSlice.actions;
export default booksSlice.reducer;