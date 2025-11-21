import { useState, useCallback } from 'react';
import { useAuthStore } from '../stores/authStore';
import { authAPI } from '../services/api';
import { useNavigate } from 'react-router-dom';

export const useLogin = () => {
  const [selectedRole, setSelectedRole] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  
  const { login } = useAuthStore();
  const navigate = useNavigate();

  // Credenciales sugeridas por rol
  const roleCredentials = useCallback({
    client: { email: 'cliente@test.com', password: '123', role: 'client' },
    support: { email: 'soporte@test.com', password: '123', role: 'support' },
    admin: { email: 'admin@test.com', password: '123', role: 'admin' }
  }, []);

  const handleRoleSelect = useCallback((role) => {
    setSelectedRole(role);
    setEmail(roleCredentials[role]?.email || '');
    setPassword(roleCredentials[role]?.password || '');
    setError('');
  }, [roleCredentials]);

  const handleLogin = useCallback(async (email, password) => {
    setError('');
    setLoading(true);

    try {
      const result = await authAPI.login(email, password);
      
      if (result.success) {
        // ✅ NUEVA VALIDACIÓN: Verificar que el rol coincida
        if (selectedRole && result.user.role !== selectedRole) {
          const roleNames = {
            client: 'Cliente',
            support: 'Soporte Técnico', 
            admin: 'Administrador'
          };
          setError(`Las credenciales corresponden a ${roleNames[result.user.role]}, pero seleccionaste ${roleNames[selectedRole]}. Por favor verifica.`);
          return { success: false, error: 'Rol no coincide' };
        }

        login(result.user);
        
        // Redirigir según el rol
        switch(result.user.role) {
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
        return { success: true };
      } else {
        setError(result.error);
        return { success: false, error: result.error };
      }
    } catch (error) {
      const errorMsg = 'Error de conexión. Asegúrate que JSON Server esté corriendo.';
      setError(errorMsg);
      return { success: false, error: errorMsg };
    } finally {
      setLoading(false);
    }
  }, [login, navigate, selectedRole]);

  const clearForm = useCallback(() => {
    setEmail('');
    setPassword('');
    setSelectedRole('');
    setError('');
  }, []);

  return {
    selectedRole,
    email,
    password,
    error,
    loading,
    setEmail,
    setPassword,
    setSelectedRole,
    handleRoleSelect,
    handleLogin,
    clearForm,
    roleCredentials
  };
};