import axios from 'axios';

const API_BASE = process.env.REACT_APP_API_URL || '/api';

const api = axios.create({ baseURL: API_BASE, timeout: 10000 });

export const fetchAllCities = () => api.get('/cities').then(r => r.data);
export const fetchCity = (name) => api.get(`/cities/${encodeURIComponent(name)}`).then(r => r.data);
export const fetchCityHistory = (name, days = 7) =>
  api.get(`/cities/${encodeURIComponent(name)}/history?days=${days}`).then(r => r.data);
export const triggerRefresh = () => api.post('/refresh').then(r => r.data);
export const fetchStats = () => api.get('/stats').then(r => r.data);

export default api;
