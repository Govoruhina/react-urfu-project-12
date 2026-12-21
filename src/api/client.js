const createApiClient = (authStore) => {
  const apiRequest = async (path, options = {}) => {
    const token = authStore.getState().token

    const response = await fetch(`/api/v1${path}`, {
      ...options,
      headers: {
        Authorization: `Bearer ${token}`,
        ...(options.body
          ? { 'Content-Type': 'application/json' }
          : {}),
        ...options.headers,
      },
    })

    if (!response.ok) {
      throw new Error(`HTTP error: ${response.status}`)
    }

    return response.json()
  }

  return apiRequest
}

export default createApiClient