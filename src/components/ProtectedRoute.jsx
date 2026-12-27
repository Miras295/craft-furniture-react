import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export function ProtectedRoute({ children }) {
  const { isAuthenticated, isCheckingSession } = useAuth();
  const location = useLocation();

  if (isCheckingSession) {
    return <p>Проверка сессии...</p>;
  }

  if (!isAuthenticated) {
    return <Navigate to="/about" state={{ from: location.pathname, needAuth: true }} replace />;
  }

  return children;
}