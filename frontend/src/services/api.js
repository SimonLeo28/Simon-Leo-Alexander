import axios from 'axios';

const getBaseUrl = () => {
  const envUrl = import.meta.env.VITE_API_URL;
  if (!envUrl) return '/api';
  const clean = envUrl.trim().replace(/\/+$/, '');
  return clean.endsWith('/api') ? clean : `${clean}/api`;
};

const api = axios.create({
  baseURL: getBaseUrl(),
  timeout: 10000,
});

export const getProjects       = () => api.get('/projects');
export const getSkills         = () => api.get('/skills');
export const getExperiences    = () => api.get('/experiences');
export const getCertifications = () => api.get('/certifications');
export const submitContact     = (data) => api.post('/contact', data);

export default api;
