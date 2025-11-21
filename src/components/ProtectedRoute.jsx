import { useAuthStore } from '../stores/authStore';
import { useEffect, useState } from 'react';

export default function ProtectedRoute({ children, allowedRoles = [] }) {
  const { user, isAuthenticated, initializeAuth } = useAuthStore();
  const [isChecking, setIsChecking] = useState(true);

  useEffect(() => {
    const checkAuth = async () => {
     
      await new Promise(resolve => setTimeout(resolve, 100));
      
      const hasValidAuth = initializeAuth && initializeAuth();
      
      if (!isAuthenticated && !hasValidAuth) {
        console.log('No autenticado, redirigiendo...');
        window.location.href = '/';
        return;
      }

      if (user && allowedRoles.length > 0 && !allowedRoles.includes(user.role)) {
        console.log('Rol no permitido, redirigiendo...');
        switch(user.role) {
          case 'client':
            window.location.href = '/cliente';
            break;
          case 'support':
            window.location.href = '/soporte';
            break;
          case 'admin':
            window.location.href = '/admin';
            break;
          default:
            window.location.href = '/';
        }
        return;
      }

      setIsChecking(false);
    };

    checkAuth();
  }, [isAuthenticated, user, allowedRoles, initializeAuth]);


  if (isChecking) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto"></div>
          <p className="mt-4 text-gray-600">Verificando acceso...</p>
        </div>
      </div>
    );
  }

 
  if (allowedRoles.length > 0 && user && !allowedRoles.includes(user.role)) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-red-600 mb-2">Acceso denegado</h1>
          <p className="text-gray-600 mb-4">No tienes permisos para acceder a esta página</p>
          <button 
            onClick={() => window.location.href = '/'}
            className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded"
          >
            Volver al Login
          </button>
        </div>
      </div>
    );
  }

  return children;
}