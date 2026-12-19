import { env } from '../config/env'

export function apiRequest(path: `/${string}`, options?: RequestInit) {
  if (!env.apiUrl) throw new Error('Falta configurar VITE_API_URL')

  return fetch(env.apiUrl.replace(/\/+$/, '') + path, options)
}
