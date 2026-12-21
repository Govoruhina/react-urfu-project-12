import { Navigate } from 'react-router-dom'
import { useAuthStore } from '../stores/services.js'

const PrivateRoute = ({ children }) => {
  const token = useAuthStore((state) => state.token)

  if (!token) {
    return <Navigate to="/login" replace />
  }

  return children
}

export default PrivateRoute