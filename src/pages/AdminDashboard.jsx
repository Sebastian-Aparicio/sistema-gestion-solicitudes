import { useEffect, useState } from 'react';
import { useAuthStore } from '../stores/authStore';
import { useAdminRequests } from '../hooks/useAdminRequests';
import { DashboardLayout, PageHeader } from '../components/layout';
import { AdminStats, AdvancedFilters, AdminRequestCard } from '../components/dashboard';
import { UserManagement } from '../components/users';
import Toast from '../components/users/Toast';
import { ClipboardList, Users } from 'lucide-react';

export default function AdminDashboard() {
  const { user } = useAuthStore();
  const [activeTab, setActiveTab] = useState('requests');
  const [toasts, setToasts] = useState([]);
  
  const {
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
  } = useAdminRequests();

  useEffect(() => {
    if (activeTab === 'requests') {
      loadData();
    }
  }, [loadData, activeTab]);

  const addToast = (message, type = 'info', duration = 5000) => {
    const id = Date.now() + Math.random();
    const toast = { id, message, type, duration };
    setToasts(prev => [...prev, toast]);
    
    if (duration > 0) {
      setTimeout(() => {
        removeToast(id);
      }, duration);
    }
    
    return id;
  };


  const removeToast = (id) => {
    setToasts(prev => prev.filter(toast => toast.id !== id));
  };


  const confirmAction = (message, onConfirm, confirmText = 'Confirmar', cancelText = 'Cancelar') => {
    const toastId = addToast(
      {
        message,
        confirmText,
        cancelText,
        onConfirm: () => {
          onConfirm();
          removeToast(toastId);
        },
        onCancel: () => removeToast(toastId)
      },
      'confirmation',
      0 
    );
  };

  const handleFilterChange = (key, value) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

const handleDelete = async (id) => {
  
  const result = await deleteRequest(id);
  if (result.success) {
    addToast(result.message, 'success');
  } else {
    addToast(result.error, 'error');
  }
};



  const handleStatusUpdate = async (id, newStatus) => {
    const result = await updateStatus(id, newStatus);
    if (result.success) {
      addToast(result.message, 'success');
    } else {
      addToast(result.error, 'error');
    }
  };


  const tabs = [
    { id: 'requests', name: 'Solicitudes', icon: ClipboardList },
    { id: 'users', name: 'Usuarios', icon: Users }
  ];

  return (
    <DashboardLayout 
      title="Dashboard Administrador" 
      user={user}
    >

      <div className="fixed top-4 right-4 z-50 space-y-2 max-w-sm w-full">
        {toasts.map((toast) => (
          <Toast
            key={toast.id}
            message={toast.message}
            type={toast.type}
            duration={toast.duration}
            onClose={() => removeToast(toast.id)}
            {...(toast.type === 'confirmation' && {
              confirmText: toast.confirmText,
              cancelText: toast.cancelText,
              onConfirm: toast.onConfirm,
              onCancel: toast.onCancel
            })}
          />
        ))}
      </div>

      <div className="bg-white/95 backdrop-blur-sm rounded-2xl shadow-lg border border-gray-100 p-6 mb-6">
        <div className="flex space-x-2">
          {tabs.map((tab) => {
            const TabIcon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center px-4 py-3 rounded-xl font-medium transition-all duration-200 ${
                  activeTab === tab.id
                    ? 'bg-purple-500 text-white shadow-lg'
                    : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                }`}
              >
                <TabIcon size={18} className="mr-2" />
                {tab.name}
              </button>
            );
          })}
        </div>
      </div>


      {activeTab === 'requests' ? (
        <>
        
          <AdminStats stats={stats} />

          <AdvancedFilters
            filters={filters}
            searchTerm={searchTerm}
            loading={loading}
            onFilterChange={handleFilterChange}
            onSearchChange={setSearchTerm}
            onSearch={handleSearch}
            onApplyFilters={applyFilters}
            onClearFilters={clearFilters}
            onRefresh={loadData}
          />

    
          <div className="bg-white/95 backdrop-blur-sm rounded-2xl shadow-lg border border-gray-100 p-6">
            <PageHeader 
              title={`Gestión de Solicitudes (${requests.length} resultados)`}
            />
            
            {loading ? (
              <div className="text-center py-8">
                <p className="text-gray-600">Cargando solicitudes...</p>
              </div>
            ) : (
              <div className="overflow-x-auto mt-4">
                <table className="w-full">
                  <thead>
                    <tr className="bg-gray-50">
                      <th className="p-3 text-left">ID</th>
                      <th className="p-3 text-left">Título</th>
                      <th className="p-3 text-left">Cliente</th>
                      <th className="p-3 text-left">Soporte</th>
                      <th className="p-3 text-left">Estado</th>
                      <th className="p-3 text-left">Fecha</th>
                      <th className="p-3 text-left">Acciones</th>
                    </tr>
                  </thead>
                  <tbody>
                    {requests.map(request => (
                      <AdminRequestCard
                        key={request.id}
                        request={request}
                        onDelete={handleDelete}
                        onUpdateStatus={handleStatusUpdate}
                        loading={loading}
                      />
                    ))}
                  </tbody>
                </table>
                {requests.length === 0 && (
                  <div className="text-center py-8 text-gray-500">
                    <p>No se encontraron solicitudes con los filtros aplicados</p>
                  </div>
                )}
              </div>
            )}
          </div>
        </>
      ) : (
        <UserManagement currentUser={user} />
      )}
    </DashboardLayout>
  );
}