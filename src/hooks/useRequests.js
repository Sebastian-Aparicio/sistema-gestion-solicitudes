import { useState, useCallback } from 'react';
import { requestsAPI } from '../services/api';

export const useRequests = (userId) => {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);


  const loadRequests = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const clientRequests = await requestsAPI.list({ clientId: userId });
      setRequests(clientRequests);
    } catch (err) {
      console.error('Error cargando solicitudes:', err);
      setError('Error al cargar las solicitudes');
    } finally {
      setLoading(false);
    }
  }, [userId]);

 
  const createRequest = useCallback(async (requestData) => {
    try {
      setLoading(true);
      setError(null);
      const newRequest = {
        ...requestData,
        clientId: userId,
        status: 'pending',
        response: '',
        supportId: null,
        supportName: ''
      };

      const createdRequest = await requestsAPI.create(newRequest);
      if (createdRequest) {
        setRequests(prev => [createdRequest, ...prev]);
        return { success: true, data: createdRequest };
      }
      return { success: false, error: 'Error al crear la solicitud' };
    } catch (err) {
      console.error('Error creando solicitud:', err);
      setError('Error al crear la solicitud');
      return { success: false, error: err.message };
    } finally {
      setLoading(false);
    }
  }, [userId]);

 
  const deleteRequest = useCallback(async (id) => {
    try {
      setLoading(true);
      setError(null);
      const success = await requestsAPI.delete(id);
      
      if (success) {
        setRequests(prev => prev.filter(req => req.id !== id));
        return { success: true };
      }
      return { success: false, error: 'Error al eliminar la solicitud' };
    } catch (err) {
      console.error('Error eliminando solicitud:', err);
      setError('Error al eliminar la solicitud');
      return { success: false, error: err.message };
    } finally {
      setLoading(false);
    }
  }, []);

  return {
    requests,
    loading,
    error,
    loadRequests,
    createRequest,
    deleteRequest,
    setError
  };
};