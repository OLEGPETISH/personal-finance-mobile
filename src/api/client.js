// src/api/client.js
import axios from 'axios';
import { API_BASE_URL } from '../utils/constants';
import { storage } from '../utils/storage';

// Создаём axios instance
const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 15000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor - добавляем токен к каждому запросу
apiClient.interceptors.request.use(
  async (config) => {
    try {
      const token = await storage.getToken();
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
      
      // Логирование запросов в dev mode
      if (__DEV__) {
        console.log('📤 API Request:', {
          method: config.method?.toUpperCase(),
          url: config.url,
          data: config.data,
          token: token ? `${token.substring(0, 20)}...` : 'NO TOKEN',
        });
      }
    } catch (error) {
      console.error('Error adding token to request:', error);
    }
    
    return config;
  },
  (error) => {
    console.error('Request interceptor error:', error);
    return Promise.reject(error);
  }
);

// Response interceptor - обработка ошибок
apiClient.interceptors.response.use(
  (response) => {
    // Логирование ответов в dev mode
    if (__DEV__) {
      console.log('📥 API Response:', {
        status: response.status,
        url: response.config.url,
        data: response.data,
      });
    }
    return response;
  },
  async (error) => {
    // Логирование ошибок
    if (__DEV__) {
      console.error('❌ API Error:', {
        status: error.response?.status,
        url: error.config?.url,
        message: error.message,
        data: error.response?.data,
      });
    }

    // Обработка 401 (Unauthorized)
    if (error.response?.status === 401) {
      // Токен истёк или невалиден - очищаем storage
      await storage.clear();
      // Здесь можно добавить навигацию на экран логина
      // NavigationService.navigate('Login');
    }

    // Обработка 403 (Forbidden)
    if (error.response?.status === 403) {
      console.error('Access forbidden');
    }

    // Обработка 500 (Server Error)
    if (error.response?.status >= 500) {
      console.error('Server error');
    }

    // Обработка сетевых ошибок
    if (error.message === 'Network Error') {
      console.error('Network error - check your connection');
    }

    return Promise.reject(error);
  }
);

export default apiClient;
