import axios from 'axios';

const API = axios.create({
  baseURL: 'https://authbackend-4d7x.onrender.com/api',
});

// Attach access token to every request automatically
API.interceptors.request.use((req) => {
  const token = localStorage.getItem('accessToken');
  if (token) {
    req.headers.Authorization = `Bearer ${token}`;
  }
  return req;
});

export default API;