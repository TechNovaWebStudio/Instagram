
import axios from 'axios';

const api = axios.create({
    baseURL:
        process.env.NEXT_PUBLIC_API_URL ||
        'https://insta-backend-7ny5.onrender.com/api',

    withCredentials: true,

    headers: {
        'Content-Type': 'application/json'
    }
});

export default api;

export const errMsg = (e) =>
    e?.response?.data?.message ||
    'Something went wrong. Please try again.';
