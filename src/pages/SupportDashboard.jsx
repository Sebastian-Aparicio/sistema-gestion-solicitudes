import { useEffect, useState } from 'react';
import { useAuthStore } from '../stores/authStore';
import { useSupportRequests } from '../hooks/useSupportRequests';
import { DashboardLayout } from '../components/layout';
import { RequestList, ResponsePanel } from '../components/dashboard';
import { UserManagement } from '../components/users';
import { ClipboardList, Users, RefreshCw, Play, CheckCircle, MessageCircle, Calendar, User as UserIcon } from 'lucide-react';

export default function SupportDashboard() {
  const { user } = useAuthStore();
  const [activeTab, setActiveTab] = useState('requests');
  
  const {
    requests,
    selectedRequest,
    response,
    loading,
    loadRequests,
    updateStatus,
    sendResponse,
    setSelectedRequest,
    setResponse
  } = useSupportRequests();

  useEffect(() => {
    if (activeTab === 'requests') {
      loadRequests();
    }
  }, [loadRequests, activeTab]);

  const handleUpdateStatus = async (id, newStatus) => {
    const result = await updateStatus(id, newStatus, user);
    if (result.success) {
      alert(result.message);
    } else {
      alert(result.error);
    }
  };

  const handleSendResponse = async () => {
    const result = await sendResponse(selectedRequest.id, response);
    if (result.success) {
      alert(result.message);
    } else {
      alert(result.error);
    }
  };

  const handleCancelResponse = () => {
    setSelectedRequest(null);
    setResponse('');
  };

  const SupportRequestCard = ({ request, onDelete, loading: cardLoading }) => {
    const getStatusConfig = (status) => {
      const configs = {
        pending: {
          bgColor: 'bg-amber-50',
          textColor: 'text-amber-700',
          borderColor: 'border-amber-200',
          text: 'Pendiente'
        },
        in_progress: {
          bgColor: 'bg-blue-50',
          textColor: 'text-blue-700',
          borderColor: 'border-blue-200',
          text: 'En Progreso'
        },
        resolved: {
          bgColor: 'bg-emerald-50',
          textColor: 'text-emerald-700',
          borderColor: 'border-emerald-200',
          text: 'Resuelto'
        }
      };
      return configs[status] || configs.pending;
    };

    const statusConfig = getStatusConfig(request.status);

    return (
      <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm hover:shadow-md transition-all duration-200">

        <div className="mb-4">
          <h3 className="font-bold text-gray-800 text-lg mb-2">{request.title}</h3>
          <div className="flex items-center space-x-3">
            <div className="flex items-center space-x-1 text-gray-600 text-sm">
              <UserIcon size={14} />
              <span>Cliente: {request.clientName || 'Cliente'}</span>
            </div>
            
            {request.createdAt && (
              <div className="flex items-center space-x-1 text-gray-500 text-xs">
                <Calendar size={12} />
                <span>{new Date(request.createdAt).toLocaleDateString()}</span>
              </div>
            )}
          </div>
        </div>

      
        <p className="text-gray-600 mb-4 leading-relaxed">{request.description}</p>

        <div className="flex flex-wrap gap-2 mb-4">
          {request.status === 'pending' && (
            <button
              onClick={() => handleUpdateStatus(request.id, 'in_progress')}
              disabled={cardLoading}
              className="flex items-center space-x-1.5 bg-blue-500 hover:bg-blue-600 disabled:bg-blue-300 text-white px-3 py-2 rounded-lg text-sm transition-colors duration-200 shadow-sm hover:shadow-md"
            >
              <Play size={14} />
              <span>Tomar Solicitud</span>
            </button>
          )}
          
          {request.status === 'in_progress' && (
            <>
              <button
                onClick={() => handleUpdateStatus(request.id, 'resolved')}
                disabled={cardLoading}
                className="flex items-center space-x-1.5 bg-emerald-500 hover:bg-emerald-600 disabled:bg-emerald-300 text-white px-3 py-2 rounded-lg text-sm transition-colors duration-200 shadow-sm hover:shadow-md"
              >
                <CheckCircle size={14} />
                <span>Marcar Resuelto</span>
              </button>
              <button
                onClick={() => setSelectedRequest(request)}
                disabled={cardLoading}
                className="flex items-center space-x-1.5 bg-slate-500 hover:bg-slate-600 disabled:bg-slate-300 text-white px-3 py-2 rounded-lg text-sm transition-colors duration-200 shadow-sm hover:shadow-md"
              >
                <MessageCircle size={14} />
                <span>Responder</span>
              </button>
            </>
          )}
        </div>

      
        <div className="flex justify-between items-center pt-4 border-t border-gray-100">
          <div className={`flex items-center space-x-1.5 px-3 py-1 rounded-full text-xs font-semibold ${statusConfig.bgColor} ${statusConfig.textColor} border ${statusConfig.borderColor}`}>
            <span>{statusConfig.text}</span>
          </div>
          
          {request.supportName && (
            <div className="text-xs text-gray-500">
              Atendiendo: <span className="font-medium text-blue-600">{request.supportName}</span>
            </div>
          )}
        </div>
      </div>
    );
  };

  
  const tabs = [
    { id: 'requests', name: 'Solicitudes', icon: ClipboardList },
    { id: 'users', name: 'Clientes', icon: Users }
  ];

  const pendingCount = requests.filter(req => req.status === 'pending').length;

  return (
    <DashboardLayout 
      title="Dashboard Soporte" 
      user={user}
    >
     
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
                    ? 'bg-blue-500 text-white shadow-lg'
                    : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                }`}
              >
                <TabIcon size={18} className="mr-2" />
                {tab.name}
                {tab.id === 'requests' && pendingCount > 0 && (
                  <span className={`ml-2 px-2 py-1 rounded-full text-xs ${
                    activeTab === tab.id 
                      ? 'bg-blue-200 text-blue-800' 
                      : 'bg-amber-100 text-amber-800'
                  }`}>
                    {pendingCount}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

    
      {activeTab === 'requests' ? (
        <div className="space-y-6">
          
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
           
            <div className="bg-white/95 backdrop-blur-sm rounded-2xl shadow-lg border border-gray-100 p-6">
              <div className="h-[600px] flex flex-col">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-xl font-bold text-gray-800">Solicitudes Activas</h3>
                  <button
                    onClick={loadRequests}
                    disabled={loading}
                    className="flex items-center space-x-2 bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 text-white px-3 py-2 rounded-xl transition-all duration-200 shadow-lg hover:shadow-xl disabled:from-gray-400 disabled:to-gray-400"
                  >
                    <RefreshCw size={16} className={loading ? 'animate-spin' : ''} />
                    <span>Actualizar</span>
                  </button>
                </div>
                <div className="flex-1 overflow-y-auto">
                  <RequestList
                    requests={requests}
                    loading={loading}
                    onRefresh={loadRequests}
                    emptyMessage="No hay solicitudes por atender"
                    showDelete={false}
                    customCard={(props) => (
                      <SupportRequestCard
                        {...props}
                        onUpdateStatus={handleUpdateStatus}
                        onSelectResponse={setSelectedRequest}
                      />
                    )}
                  />
                </div>
              </div>
            </div>

            
            <div className="bg-white/95 backdrop-blur-sm rounded-2xl shadow-lg border border-gray-100 p-6">
              <div className="h-[600px] flex flex-col">
                <h3 className="text-xl font-bold text-gray-800 mb-4">
                  {selectedRequest ? `Responder: ${selectedRequest.title}` : 'Panel de Respuesta'}
                </h3>
                <div className="flex-1">
                  <ResponsePanel
                    selectedRequest={selectedRequest}
                    response={response}
                    loading={loading}
                    onChangeResponse={setResponse}
                    onSendResponse={handleSendResponse}
                    onCancel={handleCancelResponse}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <UserManagement currentUser={user} />
      )}
    </DashboardLayout>
  );
}