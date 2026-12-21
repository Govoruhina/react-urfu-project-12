import useAuthStore from '../stores/authStore.js'

const apiRequest = async (path, options = {}) => {
  const token = useAuthStore.getState().token

  const response = await fetch(`/api/v1${path}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
      ...options.headers,
    },
  })

  if (!response.ok) {
    throw new Error(`HTTP error: ${response.status}`)
  }

  return response.json()
}

export default apiRequest