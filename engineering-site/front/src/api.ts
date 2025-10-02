const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:3000/api'

export async function apiFetch(path: string, opts: RequestInit = {}) {
  const token = localStorage.getItem('token') || ''
  const headers = {
    'Content-Type': 'application/json',
    ...(opts.headers || {})
  } as any
  if (token) headers['Authorization'] = `Bearer ${token}`
  const res = await fetch(API_BASE + path, { ...opts, headers })
  if (!res.ok) {
    const text = await res.text()
    throw new Error(text || res.statusText)
  }
  return res.json()
}
export default apiFetch
