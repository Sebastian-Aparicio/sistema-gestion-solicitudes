import { useState, useCallback } from 'react';
import { adminAPI, requestsAPI } from '../services/api';

export const useAdminRequests = () => {
  const [requests, setRequests] = useState([]);
  const [stats, setStats] = useState({ total: 0, pending: 0, in_progress: 0, resolved: 0 });
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [filters, setFilters] = useState({
    status: 'all',
    client: '',
    dateFrom: '',
    dateTo: ''
  });

const deleteRequest = useCallback(async (id) => {
  console.log('🗑️ Eliminando solicitud ID:', id);
  
  try {
    setLoading(true);
    
    
    console.log('🚀 Eliminando del servidor...');
    const serverSuccess = await adminAPI.deleteRequest(id);
    
    if (!serverSuccess) {
      console.log('❌ Error al eliminar del servidor');
      return { success: false, error: 'No se pudo eliminar la solicitud del servidor' };
    }
    
    console.log('✅ Eliminación del servidor exitosa');
    

    console.log('🔄 Actualizando estado local...');
    setRequests(prev => {
      const newRequests = prev.filter(req => req.id !== id);
      console.log('📊 Requests después de eliminar:', newRequests.length);
      return newRequests;
    });
    
   
    console.log('📈 Actualizando stats...');
    const newStats = await adminAPI.getStats();
    setStats(newStats);
    
    console.log('🎯 Eliminación completada');
    return { success: true, message: 'Solicitud eliminada correctamente' };
    
  } catch (error) {
    console.error('💥 Error inesperado:', error);
    return { success: false, error: 'Error inesperado: ' + error.message };
  } finally {
    setLoading(false);
  }
}, []);
  
  const loadData = useCallback(async () => {
    try {
      setLoading(true);
      const [statsData, requestsData] = await Promise.all([
        adminAPI.getStats(),
        adminAPI.searchRequests(filters)
      ]);
      
      setStats(statsData);
      setRequests(requestsData);
    } catch (error) {
      console.error('Error cargando datos:', error);
    } finally {
      setLoading(false);
    }
  }, [filters]);

  const handleSearch = useCallback(async () => {
    try {
      setLoading(true);
      const searchFilters = {
        ...filters,
        search: searchTerm
      };
      const results = await adminAPI.searchRequests(searchFilters);
      setRequests(results);
    } catch (error) {
      console.error('Error buscando:', error);
    } finally {
      setLoading(false);
    }
  }, [filters, searchTerm]);

  const applyFilters = useCallback(async () => {
    try {
      setLoading(true);
      const results = await adminAPI.searchRequests(filters);
      setRequests(results);
    } catch (error) {
      console.error('Error aplicando filtros:', error);
    } finally {
      setLoading(false);
    }
  }, [filters]);

  const clearFilters = useCallback(() => {
    setFilters({
      status: 'all',
      client: '',
      dateFrom: '',
      dateTo: ''
    });
    setSearchTerm('');
    loadData();
  }, [loadData]);

  const updateStatus = useCallback(async (id, newStatus) => {
    try {
      setLoading(true);
      const updates = { status: newStatus };
      
      const updatedRequest = await requestsAPI.update(id, updates);
      
      if (updatedRequest) {
        setRequests(prev => prev.map(req => 
          req.id === id ? { ...req, ...updates } : req
        ));
        const newStats = await adminAPI.getStats();
        setStats(newStats);
        return { success: true, message: `Estado cambiado a: ${newStatus}` };
      }
      return { success: false, error: 'Error al actualizar estado' };
    } catch (error) {
      console.error('Error actualizando estado:', error);
      return { success: false, error: 'Error al cambiar el estado' };
    } finally {
      setLoading(false);
    }
  }, []);

  return {
    requests,
    stats,
    loading,
    searchTerm,
    filters,
    setSearchTerm,
    setFilters,
    loadData,
    handleSearch,
    applyFilters,
    clearFilters,
    deleteRequest,
    updateStatus
  };
};