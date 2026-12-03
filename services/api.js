import axios from 'axios';
const api = axios.create({ baseURL: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api', withCredentials: true });
export default api;
export const errMsg = (e) => e?.response?.data?.message || 'Something went wrong. Please try again.';
