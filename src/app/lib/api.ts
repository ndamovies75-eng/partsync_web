import axios from 'axios';

const API_BASE = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:5000';

const api = axios.create({
  baseURL: `${API_BASE}/api`,
  headers: { 'Content-Type': 'application/json' },
});

// ---- helper functions ----
export async function getBuild(id: string) {
  const res = await api.get(`/builds/${id}`);
  return res.data;
}

export async function saveBuild(payload: any) {
  const res = await api.post('/builds', payload);
  return res.data;
}

export default api;
