import apiClient from './client';

// ============================================
// AUTH API - mobile endpoints
// ============================================
export const authAPI = {
  register: async (email, password, name) => {
    const response = await apiClient.post('/mobile/register', {
      email,
      password,
      name,
    });
    return response.data;
  },

  login: async (email, password) => {
    const response = await apiClient.post('/mobile/login', {
      email,
      password,
    });
    return response.data;
  },

  getProfile: async () => {
    const response = await apiClient.get('/mobile/profile');
    return response.data;
  },
changePassword: async (data) => {
    const response = await apiClient.put('/mobile/change-password', data);
    return response.data;
  }
};

// ============================================
// TRANSACTIONS API
// ============================================
export const transactionsAPI = {
  getAll: async (params = {}) => {
    const response = await apiClient.get('/transactions', { params });
    return response.data;
  },

  getById: async (id) => {
    const response = await apiClient.get(`/transactions/${id}`);
    return response.data;
  },

  create: async (data) => {
    const response = await apiClient.post('/transactions', data);
    return response.data;
  },

  update: async (id, data) => {
    const response = await apiClient.put(`/transactions/${id}`, data);
    return response.data;
  },

  delete: async (id) => {
    const response = await apiClient.delete(`/transactions/${id}`);
    return response.data;
  },

  getStats: async (params = {}) => {
    const response = await apiClient.get('/transactions/stats', { params });
    return response.data;
  },
};

// ============================================
// CATEGORIES API
// ============================================
export const categoriesAPI = {
  getAll: async () => {
    const response = await apiClient.get('/categories');
    return response.data;
  },

  getById: async (id) => {
    const response = await apiClient.get(`/categories/${id}`);
    return response.data;
  },

  create: async (data) => {
    const response = await apiClient.post('/categories', data);
    return response.data;
  },

  update: async (id, data) => {
    const response = await apiClient.put(`/categories/${id}`, data);
    return response.data;
  },

  delete: async (id) => {
    const response = await apiClient.delete(`/categories/${id}`);
    return response.data;
  },
};

export const profileAPI = {
  getMe: () => apiClient.get('/mobile/profile'),
  update: (data) => apiClient.put('/mobile/profile', data),
  changePassword: (data) => apiClient.put('/mobile/change-password', data),
};

export const exportAPI = {
  pdf: async () => {
    const res = await apiClient.get('/mobile/export/pdf');
    return res.data;
  },
};

export const importAPI = {
  importCsv: (formData) =>
    apiClient.post('/mobile/import/csv', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    }),
};

// в конец файла, рядом с exportAPI / importAPI

export const maintenanceAPI = {
  clearAll: () => apiClient.delete('/mobile/clear'),
};
