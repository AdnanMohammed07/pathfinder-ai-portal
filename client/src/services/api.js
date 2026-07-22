import axios from 'axios';

const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
  headers: { 'Content-Type': 'application/json' }
});

API.interceptors.request.use((config) => {
  const token = localStorage.getItem('pathfinder_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

API.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('pathfinder_token');
      localStorage.removeItem('pathfinder_user');
      if (window.location.pathname !== '/login' && window.location.pathname !== '/register' && window.location.pathname !== '/') {
        window.location.href = '/login';
      }
    }
    return Promise.reject(error);
  }
);

// Auth
export const authAPI = {
  register: (data) => API.post('/auth/register', data),
  login: (data) => API.post('/auth/login', data),
  getMe: () => API.get('/auth/me'),
};

// Profile
export const profileAPI = {
  get: () => API.get('/profile'),
  update: (data) => API.put('/profile', data),
};

// AI
export const aiAPI = {
  analyze: () => API.post('/ai/analyze'),
  skillGap: (targetCareer) => API.post('/ai/skill-gap', { targetCareer }),
  recommendations: () => API.get('/ai/recommendations'),
  mentor: (message, conversationHistory) => API.post('/ai/mentor', { message, conversationHistory }),
};

// Courses
export const courseAPI = {
  getAll: () => API.get('/courses'),
  getOne: (id) => API.get(`/courses/${id}`),
  enroll: (id) => API.post(`/courses/${id}/enroll`),
};

// Progress
export const progressAPI = {
  getAll: () => API.get('/progress'),
  getStats: () => API.get('/progress/stats'),
  completeModule: (courseId, moduleIndex, studyMinutes) =>
    API.put(`/progress/${courseId}/complete-module`, { moduleIndex, studyMinutes }),
};

// Achievements
export const achievementAPI = {
  getAll: () => API.get('/achievements'),
};

export default API;
