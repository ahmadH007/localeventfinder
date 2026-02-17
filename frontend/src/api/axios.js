// src/api/axios.js
// Configured Axios instance — attaches JWT token to every request automatically
import axios from 'axios';

const api = axios.create({
  baseURL: '/api',  // Vite proxy forwards this to http://localhost:5000/api
  headers: { 'Content-Type': 'application/json' },
});

// Request interceptor — inject Authorization header if token exists
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor — handle 401 (expired/invalid token) globally
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Token expired or invalid — clear storage (AuthContext will handle redirect)
      localStorage.removeItem('token');
      localStorage.removeItem('user');
    }
    return Promise.reject(error);
  }
);

export default api;
