import ky from 'ky';

const BASE_URL = import.meta.env.VITE_API_BASE_URL;

const api = ky.create({
  prefix: BASE_URL,
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
});

export default api;
