import { getToken } from './auth'

const BASE_URL = 'http://localhost:8000'

export async function getMediaItems(filters = {}) {
  const params = new URLSearchParams(filters)
  const response = await fetch(`${BASE_URL}/media?${params}`, {
    headers: {
      'Authorization': `Bearer ${getToken()}`
    }
  })
  return response.json()
}