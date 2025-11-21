const API_URL = 'http://localhost:3001';

export const usersAPI = {

  list: async (filters = {}) => {
    try {
      const query = new URLSearchParams(filters).toString();
      const response = await fetch(`${API_URL}/users?${query}`);
      return await response.json();
    } catch (error) {
      console.error('Error obteniendo usuarios:', error);
      return [];
    }
  },


  create: async (userData) => {
    try {
    
      const stringId = String(Date.now());
      
      const response = await fetch(`${API_URL}/users`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...userData,
          id: stringId,  
          createdAt: new Date().toISOString()
        })
      });
      return await response.json();
    } catch (error) {
      console.error('Error creando usuario:', error);
      return null;
    }
  },


  update: async (id, updates) => {
    try {
 
      const stringId = String(id);
      console.log('🔧 Actualizando usuario ID:', stringId);
      
      const response = await fetch(`${API_URL}/users/${stringId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updates)
      });
      
      console.log('📋 Response status:', response.status);
      
      if (response.ok) {
        try {
          const data = await response.json();
          console.log('✅ Usuario actualizado:', data);
          return data;
        } catch (jsonError) {
          console.log('⚠️ Respuesta vacía, pero operación exitosa');
          return { success: true };
        }
      } else {
        const errorText = await response.text();
        console.error('❌ Error del servidor:', response.status, errorText);
        throw new Error(`Error ${response.status}: ${errorText}`);
      }
    } catch (error) {
      console.error('💥 Error actualizando usuario:', error);
      throw error;
    }
  },

 
  delete: async (id) => {
    try {
     
      const stringId = String(id);
      console.log('🗑️ Eliminando usuario ID:', stringId);
      
      const response = await fetch(`${API_URL}/users/${stringId}`, {
        method: 'DELETE'
      });
      
      console.log('📋 Response status:', response.status);
      
      if (response.ok) {
        console.log('✅ Usuario eliminado exitosamente');
        return true;
      } else {
        const errorText = await response.text();
        console.error('❌ Error del servidor:', response.status, errorText);
        return false;
      }
    } catch (error) {
      console.error('💥 Error eliminando usuario:', error);
      throw error;
    }
  },

 
  getById: async (id) => {
    try {
   
      const stringId = String(id);
      const response = await fetch(`${API_URL}/users/${stringId}`);
      
      if (response.ok) {
        return await response.json();
      }
      return null;
    } catch (error) {
      console.error('Error obteniendo usuario:', error);
      return null;
    }
  }
};