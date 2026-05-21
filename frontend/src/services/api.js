import axios from 'axios';

const api = axios.create({
  baseURL: 'https://localhost:3000/api',
  withCredentials: true // Clave para que viajen las cookies del JWT
});

// LOGIN OAUTH GOOGLE
export const loginConGoogle = () => {
  window.location.href = "https://localhost:3000/api/auth/google/login";
};

// 🌟 NUEVO: LOGIN LOCAL (Para la Meta 4.2)
export const loginLocal = async (email, password) => {
  const res = await api.post('/auth/login', { email, password });
  return res.data;
};

// TAREAS CRUD
export const getTareas = () => api.get('/tareas').then(res => res.data);
export const crearTarea = (data) => api.post('/tareas', data).then(res => res.data);
export const eliminarTarea = (id) => api.delete(`/tareas/${id}`);