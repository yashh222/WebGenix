import axios from 'axios';
import Cookies from 'js-cookie';

const getBaseUrl = () => {
  const envUrl = (import.meta.env.VITE_API_URL || '').replace(/\/$/, '');
  if (!envUrl) return '/api';
  return envUrl.endsWith('/api') ? envUrl : `${envUrl}/api`;
};

const BASE_URL = getBaseUrl();

const getHeaders = () => {
  const token = Cookies.get('token');
  return token ? { Authorization: `Bearer ${token}` } : {};
};

const api = {
  get: async (url) => {
    const response = await axios.get(`${BASE_URL}${url}`, { headers: getHeaders() });
    return response;
  },
  post: async (url, data) => {
    const response = await axios.post(`${BASE_URL}${url}`, data, { headers: getHeaders() });
    return response;
  },
  put: async (url, data) => {
    const response = await axios.put(`${BASE_URL}${url}`, data, { headers: getHeaders() });
    return response;
  },
  delete: async (url) => {
    const response = await axios.delete(`${BASE_URL}${url}`, { headers: getHeaders() });
    return response;
  },
};

export default api;
