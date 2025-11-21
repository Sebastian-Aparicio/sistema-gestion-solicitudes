import { useState, useCallback } from 'react';
import { requestsAPI } from '../services/api';

export const useSupportRequests = () => {
  const [requests, setRequests] = useState([]);
  const [selectedRequest, setSelectedRequest] = useState(null);
  const [response, setResponse] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Cargar solicitudes para soporte
  const loadRequests = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const allRequests = await requestsAPI.list();
      const supportRequests = allRequests.filter(
        req => req.status === 'pending' || req.status === 'in_progress'
      );
      setRequests(supportRequests);
    } catch (err) {
      console.error('Error cargando solicitudes:', err);
      setError('Error al cargar las solicitudes');
    } finally {
      setLoading(false);
    }
  }, []);

  // Actualizar estado de solicitud
  const updateStatus = useCallback(async (id, newStatus, user) => {
    try {
      setLoading(true);
      setError(null);
      const updates = { 
        status: newStatus,
        supportId: user.id,
        supportName: user.name
      };
      
      const updatedRequest = await requestsAPI.update(id, updates);
      
      if (updatedRequest) {
        setRequests(prev => prev.map(req => 
          req.id === id ? { ...req, ...updates } : req
        ));
        return { success: true, message: `Estado cambiado a: ${newStatus}` };
      }
      return { success: false, error: 'Error al actualizar estado' };
    } catch (err) {
      console.error('Error actualizando estado:', err);
      setError('Error al cambiar el estado');
      return { success: false, error: err.message };
    } finally {
      setLoading(false);
    }
  }, []);

  // Enviar respuesta
  const sendResponse = useCallback(async (requestId, responseText) => {
    if (!responseText.trim()) {
      return { success: false, error: 'Por favor escribe una respuesta' };
    }

    try {
      setLoading(true);
      setError(null);
      const updates = { 
        response: responseText,
        status: 'resolved'
      };
      
      const updatedRequest = await requestsAPI.update(requestId, updates);
      
      if (updatedRequest) {
        setRequests(prev => prev.filter(req => req.id !== requestId));
        setResponse('');
        setSelectedRequest(null);
        return { success: true, message: 'Respuesta enviada y solicitud marcada como resuelta!' };
      }
      return { success: false, error: 'Error al enviar respuesta' };
    } catch (err) {
      console.error('Error enviando respuesta:', err);
      setError('Error al enviar la respuesta');
      return { success: false, error: err.message };
    } finally {
      setLoading(false);
    }
  }, []);

  return {
    requests,
    selectedRequest,
    response,
    loading,
    error,
    loadRequests,
    updateStatus,
    sendResponse,
    setSelectedRequest,
    setResponse,
    setError
  };
};