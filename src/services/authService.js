import API from './api';

export const authService = {
    signup: async (userData) => {
        const response = await API.post('/api/auth/signup', userData);
        return response.data;
    },
    
    login: async (credentials) => {
        const response = await API.post('/api/auth/login', credentials);
        if (response.data.token) {
            localStorage.setItem('token', response.data.token);
            localStorage.setItem('user', JSON.stringify({
                email: credentials.email
            }));
        }
        return response.data;
    },
    
    logout: () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        window.location.href = '/login';
    },
    
    getCurrentUser: () => {
        const userStr = localStorage.getItem('user');
        return userStr ? JSON.parse(userStr) : null;
    },
    
    isAuthenticated: () => {
        return !!localStorage.getItem('token');
    }
};