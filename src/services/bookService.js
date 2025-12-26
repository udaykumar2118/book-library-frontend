import API from './api';

export const bookService = {
   
    getAllBooks: () => {
        return API.get('/api/books');
    },
    
    
    getBookById: (id) => {
        return API.get(`/api/books/${id}`);
    },
    
   
    addBook: (bookData) => {
        return API.post('/api/books', bookData);
    },
    
  
    updateBook: (id, bookData) => {
        return API.put(`/api/books/${id}`, bookData);
    },
    
    
    deleteBook: (id) => {
        return API.delete(`/api/books/${id}`);
    },
    
    
    searchBooks: (query) => {
        return API.get(`/api/books/search?query=${query}`);
    },
    
    
    getStats: () => {
        return API.get('/api/books/stats');
    },
    
    
    getGenreStats: () => {
        return API.get('/api/books/genre-stats');
    },
    
    
    getBooksByStatus: (status) => {
        return API.get(`/api/books/status/${status}`);
    },
    
    
    getBooksByGenre: (genre) => {
        return API.get(`/api/books/genre/${genre}`);
    }
};