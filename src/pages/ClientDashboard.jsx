import { useEffect, useState } from 'react';
import { useAuthStore } from '../stores/authStore';
import { useRequests } from '../hooks/useRequests';
import { useRequestForm } from '../hooks/useRequestForm';
import { DashboardLayout } from '../components/layout';
import { RequestForm, RequestList } from '../components/dashboard';
import Toast from '../components/users/Toast'; // Asegúrate de que esta ruta sea correcta
import { Plus, RefreshCw, List } from 'lucide-react';

export default function ClientDashboard() {
  const { user } = useAuthStore();
  const [toasts, setToasts] = useState([]);
  
  const { 
    requests, 
    loading, 
    loadRequests, 
    createRequest, 
    deleteRequest 
  } = useRequests(user?.id);

  // Función para agregar toasts
  const addToast = (message, type = 'info') => {
    const id = Date.now() + Math.random();
    const toast = { id, message, type };
    setToasts(prev => [...prev, toast]);
    
    setTimeout(() => {
      removeToast(id);
    }, 4000);
    
    return id;
  };

  // Función para remover toasts
  const removeToast = (id) => {
    setToasts(prev => prev.filter(toast => toast.id !== id));
  };

  const { 
    formData, 
    submitting, 
    handleChange, 
    handleSubmit 
  } = useRequestForm(async (formData) => {
    const result = await createRequest({
      title: formData.title,
      description: formData.description,
      clientName: user.name
    });
    
    if (result.success) {
      addToast('¡Solicitud creada exitosamente!', 'success');
    } else {
      addToast(result.error, 'error');
    }
    
    return result;
  });

  useEffect(() => {
    if (user?.id) {
      loadRequests();
    }
  }, [user?.id, loadRequests]);

  return (
    <DashboardLayout 
      title="Dashboard Cliente" 
      user={user}
    >
      {/* Sistema de Toasts Elegantes */}
      <div className="fixed top-4 right-4 z-50 space-y-2 max-w-sm w-full">
        {toasts.map((toast) => (
          <Toast
            key={toast.id}
            message={toast.message}
            type={toast.type}
            onClose={() => removeToast(toast.id)}
          />
        ))}
      </div>

      {/* Grid Layout normal */}
      <div className="flex flex-col lg:flex-row gap-6">
        
        {/* Panel Izquierdo - Formulario normal */}
        <div className="lg:w-2/5">
          <div className="bg-white/95 backdrop-blur-sm rounded-2xl shadow-xl border border-gray-100 p-6">
            {/* Header con ícono */}
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-12 h-12 bg-emerald-100 rounded-xl flex items-center justify-center shadow-sm">
                <Plus size={24} className="text-emerald-600" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-gray-800">Nueva Solicitud</h2>
                <p className="text-gray-600">Describe tu problema o solicitud de soporte</p>
              </div>
            </div>
            
            {/* Formulario */}
            <RequestForm
              formData={formData}
              submitting={submitting}
              onChange={handleChange}
              onSubmit={handleSubmit}
              submitText="Crear Solicitud"
            />
          </div>
        </div>

        {/* Panel Derecho - Lista con SCROLL INDIVIDUAL */}
        <div className="lg:w-3/5">
          <div className="bg-white/95 backdrop-blur-sm rounded-2xl shadow-xl border border-gray-100 p-6 h-[600px] flex flex-col">
            {/* Header con acciones */}
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center shadow-sm">
                  <List size={24} className="text-blue-600" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-gray-800">Mis Solicitudes</h2>
                  <p className="text-gray-600">Gestiona y revisa el estado de tus solicitudes</p>
                </div>
              </div>
              
              {/* Botón de actualizar */}
              <button
                onClick={loadRequests}
                disabled={loading}
                className="flex items-center space-x-2 bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 text-white px-4 py-2.5 rounded-xl transition-all duration-200 shadow-lg hover:shadow-xl disabled:from-gray-400 disabled:to-gray-400"
              >
                <RefreshCw size={18} className={loading ? 'animate-spin' : ''} />
                <span>Actualizar</span>
              </button>
            </div>
            
            {/* Lista de solicitudes CON SCROLL INDIVIDUAL */}
            <div className="flex-1 overflow-y-auto">
              <RequestList
                requests={requests}
                loading={loading}
                onRefresh={loadRequests}
                onDelete={deleteRequest}
                emptyMessage="No tienes solicitudes creadas"
                showDelete={true}
              />
            </div>
          </div>
        </div>

      </div>
    </DashboardLayout>
  );
}