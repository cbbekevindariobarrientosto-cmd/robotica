import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error('API Error:', error);
    return Promise.reject(error);
  }
);

export const companyAPI = {
  getInfo: async () => {
    try {
      const response = await api.get('/company');
      return response.data;
    } catch (error) {
      throw new Error('Error al obtener información de la empresa');
    }
  },
};

export const servicesAPI = {
  getAll: async () => {
    try {
      const response = await api.get('/services');
      return response.data;
    } catch (error) {
      throw new Error('Error al obtener servicios');
    }
  },
};

export const contactAPI = {
  getInfo: async () => {
    try {
      const response = await api.get('/contact');
      return response.data;
    } catch (error) {
      throw new Error('Error al obtener información de contacto');
    }
  },
};

export default api;