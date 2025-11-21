import { useState, useCallback } from 'react';
import { usersAPI } from '../services/usersAPI';

export const useUsers = (currentUser) => {
  const [users, setUsers] = useState([]);
  const [filteredUsers, setFilteredUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  
  const getAllowedRoles = useCallback(() => {
    if (!currentUser) return [];
    
    switch(currentUser.role) {
      case 'admin':
        return ['client', 'support', 'admin'];
      case 'support':
        return ['client']; 
      default:
        return [];
    }
  }, [currentUser]);

  
  const getVisibleRoles = useCallback(() => {
    if (!currentUser) return [];
    
    switch(currentUser.role) {
      case 'admin':
        return ['client', 'support', 'admin']; 
      case 'support':
        return ['client']; 
      default:
        return [];
    }
  }, [currentUser]);

  const canManageUsers = useCallback(() => {
    return getAllowedRoles().length > 0;
  }, [getAllowedRoles]);


  const filterUsersByPermission = useCallback((usersList) => {
    const visibleRoles = getVisibleRoles();
    return usersList.filter(user => visibleRoles.includes(user.role));
  }, [getVisibleRoles]);


  const loadUsers = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const userList = await usersAPI.list();
      setUsers(userList);
      setFilteredUsers(filterUsersByPermission(userList));
    } catch (err) {
      console.error('Error cargando usuarios:', err);
      setError('Error al cargar usuarios');
    } finally {
      setLoading(false);
    }
  }, [filterUsersByPermission]);


  const createUser = useCallback(async (userData) => {
    try {
      setLoading(true);
      setError(null);
      
      const allowedRoles = getAllowedRoles();
      if (!allowedRoles.includes(userData.role)) {
        return { 
          success: false, 
          error: 'No tienes permisos para crear usuarios con este rol' 
        };
      }


      const existingUsers = await usersAPI.list({ email: userData.email });
      if (existingUsers.length > 0) {
        return { 
          success: false, 
          error: 'Ya existe un usuario con este email' 
        };
      }

      const newUser = {
        ...userData,
        createdBy: currentUser.id,
        createdByName: currentUser.name
      };

      const createdUser = await usersAPI.create(newUser);
      
      if (createdUser) {
       
        setUsers(prev => {
          const newUsers = [...prev, createdUser];
         
          setFilteredUsers(filterUsersByPermission(newUsers));
          return newUsers;
        });
        return { success: true, data: createdUser, message: 'Usuario creado exitosamente' };
      }
      return { success: false, error: 'Error al crear usuario' };
    } catch (err) {
      console.error('Error creando usuario:', err);
      setError('Error al crear usuario');
      return { success: false, error: err.message };
    } finally {
      setLoading(false);
    }
  }, [currentUser, getAllowedRoles, filterUsersByPermission]);

  const deleteUser = useCallback(async (id) => {
    try {
      setLoading(true);
      setError(null);
      
      
      if (id === currentUser.id) {
        return { success: false, error: 'No puedes eliminar tu propio usuario' };
      }

      
      const userToDelete = users.find(user => user.id === id);
      const visibleRoles = getVisibleRoles();
      if (!userToDelete || !visibleRoles.includes(userToDelete.role)) {
        return { success: false, error: 'No tienes permisos para eliminar este usuario' };
      }

      const success = await usersAPI.delete(id);
      
      if (success) {
        setUsers(prev => prev.filter(user => user.id !== id));
        setFilteredUsers(prev => prev.filter(user => user.id !== id));
        return { success: true, message: 'Usuario eliminado correctamente' };
      }
      return { success: false, error: 'Error al eliminar usuario' };
    } catch (err) {
      console.error('Error eliminando usuario:', err);
      
    
      let errorMessage = 'Error al eliminar usuario';
      if (err.message.includes('404')) {
        errorMessage = 'Usuario no encontrado en el servidor';
      } else if (err.message.includes('No tienes permisos')) {
        errorMessage = err.message;
      }
      
      setError(errorMessage);
      return { success: false, error: errorMessage };
    } finally {
      setLoading(false);
    }
  }, [currentUser, users, getVisibleRoles]);

  const updateUser = useCallback(async (id, updates) => {
    try {
      setLoading(true);
      setError(null);

      const userToUpdate = users.find(user => user.id === id);
      const visibleRoles = getVisibleRoles();
      if (!userToUpdate || !visibleRoles.includes(userToUpdate.role)) {
        return { success: false, error: 'No tienes permisos para editar este usuario' };
      }

      const allowedRoles = getAllowedRoles();
      if (updates.role && !allowedRoles.includes(updates.role)) {
        return { 
          success: false, 
          error: 'No tienes permisos para asignar este rol' 
        };
      }

      const updatedUser = await usersAPI.update(id, updates);
      
      if (updatedUser) {
        setUsers(prev => prev.map(user => 
          user.id === id ? { ...user, ...updates } : user
        ));
        setFilteredUsers(prev => prev.map(user => 
          user.id === id ? { ...user, ...updates } : user
        ));
        return { success: true, data: updatedUser, message: 'Usuario actualizado exitosamente' };
      }
      return { success: false, error: 'Error al actualizar usuario' };
    } catch (err) {
      console.error('Error actualizando usuario:', err);
      
      
      let errorMessage = 'Error al actualizar usuario';
      if (err.message.includes('404')) {
        errorMessage = 'Usuario no encontrado en el servidor';
      } else if (err.message.includes('No tienes permisos')) {
        errorMessage = err.message;
      }
      
      setError(errorMessage);
      return { success: false, error: errorMessage };
    } finally {
      setLoading(false);
    }
  }, [users, getAllowedRoles, getVisibleRoles]);

  return {
    users: filteredUsers,
    allUsers: users, 
    loading,
    error,
    allowedRoles: getAllowedRoles(),
    visibleRoles: getVisibleRoles(),
    canManageUsers: canManageUsers(),
    loadUsers,
    createUser,
    updateUser,
    deleteUser,
    setError
  };
};