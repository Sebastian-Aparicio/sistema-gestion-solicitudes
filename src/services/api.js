const API_URL = 'http://localhost:3001';

export const authAPI = {
  login: async (email, password) => {
    try {
      const response = await fetch(`${API_URL}/users?email=${email}&password=${password}`);
      const users = await response.json();
      
      if (users.length > 0) {
        return { success: true, user: users[0] };
      }
      
      return { success: false, error: 'Credenciales incorrectas' };
    } catch (error) {
      return { success: false, error: 'Error de conexión con el servidor' };
    }
  }
};

export const requestsAPI = {

  create: async (requestData) => {
    try {
      const response = await fetch(`${API_URL}/requests`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...requestData,
          createdAt: new Date().toISOString(),
          status: 'pending'
        })
      });
      return await response.json();
    } catch (error) {
      console.error('Error creando solicitud:', error);
      return null;
    }
  },

  list: async (filters = {}) => {
    try {
      const query = new URLSearchParams(filters).toString();
      const response = await fetch(`${API_URL}/requests?${query}`);
      return await response.json();
    } catch (error) {
      console.error('Error obteniendo solicitudes:', error);
      return [];
    }
  },


  update: async (id, updates) => {
    try {
      const response = await fetch(`${API_URL}/requests/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updates)
      });
      return await response.json();
    } catch (error) {
      console.error('Error actualizando solicitud:', error);
      return null;
    }
  },

 
  delete: async (id) => {
    try {
    
      const stringId = String(id);
      console.log('🗑️ Eliminando solicitud ID:', stringId);
      
      const response = await fetch(`${API_URL}/requests/${stringId}`, {
        method: 'DELETE'
      });
      
      console.log('📋 Response status:', response.status);
      
      if (response.ok) {
        console.log('✅ Solicitud eliminada del servidor');
        return true;
      } else {
        const errorText = await response.text();
        console.error('❌ Error del servidor:', response.status, errorText);
        return false;
      }
    } catch (error) {
      console.error('💥 Error de conexión:', error);
      return false;
    }
  }
};


export const adminAPI = {

  getStats: async () => {
    try {
      const response = await fetch(`${API_URL}/requests`);
      const requests = await response.json();
      
      return {
        total: requests.length,
        pending: requests.filter(req => req.status === 'pending').length,
        in_progress: requests.filter(req => req.status === 'in_progress').length,
        resolved: requests.filter(req => req.status === 'resolved').length
      };
    } catch (error) {
      console.error('Error obteniendo estadísticas:', error);
      return { total: 0, pending: 0, in_progress: 0, resolved: 0 };
    }
  },

  searchRequests: async (filters = {}) => {
    try {
      const { status, client, dateFrom, dateTo, search } = filters;
      let url = `${API_URL}/requests`;
      
      const params = [];
      if (status && status !== 'all') params.push(`status=${status}`);
      if (client) params.push(`clientName_like=${client}`);
      if (search) params.push(`q=${search}`);
      
      if (params.length > 0) {
        url += `?${params.join('&')}`;
      }
      
      const response = await fetch(url);
      let requests = await response.json();
      
     
      if (dateFrom) {
        requests = requests.filter(req => new Date(req.createdAt) >= new Date(dateFrom));
      }
      if (dateTo) {
        requests = requests.filter(req => new Date(req.createdAt) <= new Date(dateTo));
      }
      
      return requests;
    } catch (error) {
      console.error('Error buscando solicitudes:', error);
      return [];
    }
  },

  deleteRequest: async (id) => {
    try {
    
      const stringId = String(id);
      console.log('🔧 Admin eliminando solicitud ID:', stringId);
      
      const response = await fetch(`${API_URL}/requests/${stringId}`, {
        method: 'DELETE'
      });
      
      console.log('📋 Response status:', response.status);
      
      if (response.ok) {
        console.log('✅ Solicitud eliminada por admin');
        return true;
      } else {
        console.error('❌ Error del servidor:', response.status);
        return false;
      }
    } catch (error) {
      console.error('💥 Error eliminando solicitud:', error);
      return false;
    }
  }
};