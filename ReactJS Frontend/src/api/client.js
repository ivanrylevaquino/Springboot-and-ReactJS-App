const BACKEND_URL = 'http://localhost:8080/api'

// Every authenticated call goes through here so the JWT is attached
// consistently — no component ever builds its own fetch() with headers.
async function request(path, { method = 'GET', body, auth = true } = {}) {
  const headers = { 'Content-Type': 'application/json' }

  if (auth) {
    const token = localStorage.getItem('token')
    if (token) {
      headers['Authorization'] = `Bearer ${token}`
    }
  }

  let response
  try {
    response = await fetch(`${BACKEND_URL}${path}`, {
      method,
      headers,
      body: body ? JSON.stringify(body) : undefined,
    })
  } catch (err) {
    throw new Error('Cannot connect to the Spring Boot server.')
  }

  // A 401 here means the JWT is missing, expired, or invalid.
  if (response.status === 401) {
    localStorage.removeItem('token')
    localStorage.removeItem('username')
    localStorage.removeItem('userId')
    throw new Error('Your session has expired. Please log in again.')
  }

  const contentType = response.headers.get('content-type') || ''
  const payload = contentType.includes('application/json')
    ? await response.json()
    : await response.text()

  if (!response.ok) {
    const message = typeof payload === 'string' ? payload : payload?.error || 'Request failed.'
    throw new Error(message)
  }

  return payload
}

export const authApi = {
  register: (username, password) =>
    request('/register', { method: 'POST', body: { username, password }, auth: false }),
  login: (username, password) =>
    request('/login', { method: 'POST', body: { username, password }, auth: false }),
}

export const serviceRequestApi = {
  list: () => request('/requests'),
  get: (id) => request(`/requests/${id}`),
  create: (payload) => request('/requests', { method: 'POST', body: payload }),
  update: (id, payload) => request(`/requests/${id}`, { method: 'PUT', body: payload }),
  remove: (id) => request(`/requests/${id}`, { method: 'DELETE' }),
}
