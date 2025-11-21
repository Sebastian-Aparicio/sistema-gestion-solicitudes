import { useEffect } from 'react';
import { useAuthStore } from '../stores/authStore';
import { useNavigate } from 'react-router-dom';

export const useAuthCheck = (allowedRole) => {
  const { user, isAuthenticated, checkAuth } = useAuthStore();
  const navigate = useNavigate();

  useEffect(() => {
    const verifyAuth = () => {
      const { user: currentUser, isAuthenticated: currentAuth } = checkAuth();
      
      if (!currentAuth || !currentUser) {
        console.log('No autenticado, redirigiendo...');
        navigate('/');
        return;
      }

      if (currentUser.role !== allowedRole) {
        console.log(`Rol incorrecto. Esperado: ${allowedRole}, Actual: ${currentUser.role}`);
        switch(currentUser.role) {
          case 'client':
            navigate('/cliente');
            break;
          case 'support':
            navigate('/soporte');
            break;
          case 'admin':
            navigate('/admin');
            break;
          default:
            navigate('/');
        }
        return;
      }
    };

    verifyAuth();
  }, [user, isAuthenticated, allowedRole, navigate, checkAuth]);

  // Retornar si es válido en lugar de usar estado
  const { user: currentUser, isAuthenticated: currentAuth } = checkAuth();
  return currentAuth && currentUser && currentUser.role === allowedRole;
};