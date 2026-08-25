const API_ORIGIN = 'https://nyrabackendtest.onrender.com';
const BASE = `${API_ORIGIN}/api/projects`;

export function mediaUrl(path) {
  if (!path) return '';
  if (/^https?:\/\//.test(path)) return path;
  return `${API_ORIGIN}${path}`;
}

async function handle(res) {
  if (!res.ok) {
    let message = `Request failed (${res.status})`;
    try {
      const body = await res.json();
      if (body.message) message = body.message;
      else if (body.error) message = body.error;
    } catch (_) { /* non-JSON error body */ }
    throw new Error(message);
  }
  const ct = res.headers.get('content-type') || '';
  if (ct.includes('application/json')) return res.json();
  return null;
}

export const api = {
  listProjects(page = 0, size = 50) {
    const qs = new URLSearchParams({ page: String(page), size: String(size) });
    return fetch(`${BASE}?${qs.toString()}`, { headers: { Accept: 'application/json' } }).then(handle);
  },
  getProject(id) {
    return fetch(`${BASE}/${id}`, { headers: { Accept: 'application/json' } }).then(handle);
  },
  createProject(payload) {
    return fetch(BASE, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(payload),
    }).then(handle);
  },
  updateProject(id, payload) {
    return fetch(`${BASE}/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(payload),
    }).then(handle);
  },
  deleteProject(id) {
    return fetch(`${BASE}/${id}`, { method: 'DELETE' }).then(handle);
  },
  listMedia(id) {
    return fetch(`${BASE}/${id}/media`, { headers: { Accept: 'application/json' } }).then(handle);
  },
  uploadMedia(id, file, type) {
    const form = new FormData();
    form.append('file', file);
    form.append('type', type);
    return fetch(`${BASE}/${id}/media`, { method: 'POST', body: form }).then(handle);
  },
  deleteMedia(mediaId) {
    return fetch(`${BASE}/media/${mediaId}`, { method: 'DELETE' }).then(handle);
  },
};
