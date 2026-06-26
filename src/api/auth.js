const BASE_URL = 'http://localhost:8000'

export async function register(email, password) {
  const response = await fetch(`${BASE_URL}/auth/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password })
  })
  return response.json()
}

export async function login(email, password) {
  const formData = new URLSearchParams()
formData.append('username', email)
formData.append('password', password)

const response = await fetch(`${BASE_URL}/auth/login`, {
  method: 'POST',
  headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
  body: formData.toString()
})
  const data = await response.json()
  if (data.access_token) {
    localStorage.setItem('token', data.access_token)
  }
  return data
}

export function logout() {
  localStorage.removeItem('token')
}

export function getToken() {
  return localStorage.getItem('token')
}