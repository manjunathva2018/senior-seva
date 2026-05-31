import axios from 'axios';

const getAuthHeader = () => {
  const token = localStorage.getItem('token');
  return token ? { Authorization: `Bearer ${token}` } : {};
};

// Medicine API
export const medicineAPI = {
  create: (data: any) =>
    axios.post('/api/medicine', data, { headers: getAuthHeader() }),
  getAll: () =>
    axios.get('/api/medicine', { headers: getAuthHeader() }),
  update: (id: string, data: any) =>
    axios.put(`/api/medicine/${id}`, data, { headers: getAuthHeader() }),
  delete: (id: string) =>
    axios.delete(`/api/medicine/${id}`, { headers: getAuthHeader() }),
};

// Emergency API
export const emergencyAPI = {
  create: (data: any) =>
    axios.post('/api/emergency', data, { headers: getAuthHeader() }),
  getAll: () =>
    axios.get('/api/emergency', { headers: getAuthHeader() }),
  getUserAlerts: () =>
    axios.get('/api/emergency/user/alerts', { headers: getAuthHeader() }),
  acknowledge: (id: string) =>
    axios.put(`/api/emergency/${id}/acknowledge`, {}, { headers: getAuthHeader() }),
  resolve: (id: string) =>
    axios.put(`/api/emergency/${id}/resolve`, {}, { headers: getAuthHeader() }),
};

// Video Call API
export const videoCallAPI = {
  initiate: (data: any) =>
    axios.post('/api/calls', data, { headers: getAuthHeader() }),
  accept: (id: string) =>
    axios.put(`/api/calls/${id}/accept`, {}, { headers: getAuthHeader() }),
  end: (id: string) =>
    axios.put(`/api/calls/${id}/end`, {}, { headers: getAuthHeader() }),
  reject: (id: string) =>
    axios.put(`/api/calls/${id}/reject`, {}, { headers: getAuthHeader() }),
  getHistory: () =>
    axios.get('/api/calls/history/all', { headers: getAuthHeader() }),
};

// Assistance API
export const assistanceAPI = {
  create: (data: any) =>
    axios.post('/api/assistance', data, { headers: getAuthHeader() }),
  getOpen: () =>
    axios.get('/api/assistance/open/requests', { headers: getAuthHeader() }),
  getUserRequests: () =>
    axios.get('/api/assistance/user/requests', { headers: getAuthHeader() }),
  accept: (id: string) =>
    axios.put(`/api/assistance/${id}/accept`, {}, { headers: getAuthHeader() }),
  complete: (id: string, data: any) =>
    axios.put(`/api/assistance/${id}/complete`, data, { headers: getAuthHeader() }),
  cancel: (id: string) =>
    axios.put(`/api/assistance/${id}/cancel`, {}, { headers: getAuthHeader() }),
};

// Guide API
export const guideAPI = {
  getAll: (category?: string) =>
    axios.get(`/api/guides${category ? `?category=${category}` : ''}`),
  getById: (id: string) =>
    axios.get(`/api/guides/${id}`),
  create: (data: any) =>
    axios.post('/api/guides', data, { headers: getAuthHeader() }),
  update: (id: string, data: any) =>
    axios.put(`/api/guides/${id}`, data, { headers: getAuthHeader() }),
  delete: (id: string) =>
    axios.delete(`/api/guides/${id}`, { headers: getAuthHeader() }),
};

// Notification API
export const notificationAPI = {
  getAll: () =>
    axios.get('/api/notifications', { headers: getAuthHeader() }),
  getUnreadCount: () =>
    axios.get('/api/notifications/unread/count', { headers: getAuthHeader() }),
  markAsRead: (id: string) =>
    axios.put(`/api/notifications/${id}/read`, {}, { headers: getAuthHeader() }),
  markAllAsRead: () =>
    axios.put('/api/notifications/read/all', {}, { headers: getAuthHeader() }),
  delete: (id: string) =>
    axios.delete(`/api/notifications/${id}`, { headers: getAuthHeader() }),
};
