import booksReducer, { addBook, removeBook, updateBook} from './booksSlice';

test('should handle addBook', () => {
    const initialState = [];
    const newBook = {
        id: 1,
        name: 'Book One',
        description: 'Desc',
        genre: 'Fiction'
    };

    // Dispatching the Action
    const nextState = booksReducer(initialState, addBook(newBook));

    expect(nextState).toEqual([newBook]);
});

test('should handle removeBook', () => {
    const initialState = [
        {id: 1, name: 'Book One', description: 'Desc', genre: 'Fiction'},
        {id: 2, name: 'Book Two', description: 'Desc', genre: 'Non-Fiction'}
    ];

    const nextState = booksReducer(initialState, removeBook(1));

    expect(nextState).toEqual([
        {id: 2, name: 'Book Two', description: 'Desc', genre: 'Non-Fiction'}
    ]);
});

test('should handle updateBook', () => {
    const initialState = [
        {id: 1, name: 'Book One', description: 'Desc', genre: 'Fiction'},
    ];

    const updatedBook = {
        id: 1,
        name: 'Book One',
        description: 'Desc',
        genre: 'Comedy'
    }

    const nextState = booksReducer(initialState, updateBook(updatedBook));

    expect(nextState[0]).toEqual(updatedBook);
})