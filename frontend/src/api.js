const BASE = `${(import.meta.env.VITE_API_URL || '').replace(/\/+$/, '')}/api`;

async function request(path, options = {}) {
  const res = await fetch(BASE + path, { headers: { 'Content-Type': 'application/json' }, ...options });
  if (res.status === 204) return null;
  const data = await res.json().catch(() => null);
  if (!res.ok) {
    const err = new Error(data?.error || `Request failed (${res.status})`);
    err.details = data?.details || [];
    throw err;
  }
  return data;
}

export const api = {
  listEndpoints: () => request('/endpoints'),
  createEndpoint: (body) => request('/endpoints', { method: 'POST', body: JSON.stringify(body) }),
  updateEndpoint: (id, body) => request(`/endpoints/${id}`, { method: 'PUT', body: JSON.stringify(body) }),
  deleteEndpoint: (id) => request(`/endpoints/${id}`, { method: 'DELETE' }),
  getStats: () => request('/stats'),
  listIncidents: () => request('/incidents'),
};
