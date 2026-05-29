
import axios from 'axios';

// Initialize a dedicated network client targeted at your CloudOps Core Server
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:8080/api',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json'
  }
});

// Outbound Request Interceptor: Injects the authorization token on the fly
api.interceptors.request.use(
  (config) => {
    const token = sessionStorage.getItem('surveillance_jwt');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Inbound Response Interceptor: Catches global errors (like expired payment/auth sessions)
api.interceptors.response.use(
  (response) => response,
  (error) => {
    // If the server explicitly responds with a 401 Unauthorized or 403 Forbidden, boot to login
    if (error.response && (error.response.status === 401 || error.response.status === 403)) {
      sessionStorage.removeItem('surveillance_jwt');
      if (window.location.pathname !== '/') {
        window.location.href = '/';
      }
    }
    return Promise.reject(error);
  }
);

export default api;