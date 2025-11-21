import { useState, useEffect } from 'react';
import { useUsers } from '../../hooks/useUsers';
import UserForm from './UserForm';
import UserList from './UserList';
import Toast from './Toast';
import { Users, UserPlus, RefreshCw, User, Wrench, Shield, AlertCircle, Lightbulb } from 'lucide-react';

export default function UserManagement({ currentUser }) {
  const [showForm, setShowForm] = useState(false);
  const [editingUser, setEditingUser] = useState(null);
  const [activeRoleTab, setActiveRoleTab] = useState('client');
  const [toasts, setToasts] = useState([]);
  
  const {
    users,
    loading,
    error,
    allowedRoles,
    visibleRoles,
    canManageUsers,
    loadUsers,
    createUser,
    updateUser,
    deleteUser
  } = useUsers(currentUser);

  useEffect(() => {
    if (canManageUsers) {
      loadUsers();
    }
  }, [canManageUsers, loadUsers]);


  useEffect(() => {
    if (!showForm && canManageUsers) {
      loadUsers();
    }
  }, [showForm, canManageUsers, loadUsers]);


  const addToast = (message, type = 'info') => {
    const id = Date.now() + Math.random();
    const toast = { id, message, type };
    setToasts(prev => [...prev, toast]);
    
    setTimeout(() => {
      removeToast(id);
    }, 3000);
    
    return id;
  };


  const removeToast = (id) => {
    setToasts(prev => prev.filter(toast => toast.id !== id));
  };


  const filteredUsers = currentUser.role === 'support' 
    ? users.filter(user => user.role === 'client')
    : activeRoleTab === 'all' 
      ? users 
      : users.filter(user => user.role === activeRoleTab);

  const getAvailableTabs = () => {
    if (currentUser.role === 'support') {
      return [
        { 
          id: 'client', 
          name: 'Clientes',
          icon: User,
          count: users.filter(u => u.role === 'client').length 
        }
      ];
    }

    const baseTabs = [
      { id: 'all', name: 'Todos', icon: Users, count: users.length }
    ];

    if (visibleRoles.includes('client')) {
      baseTabs.push({ 
        id: 'client', 
        name: 'Clientes',
        icon: User, 
        count: users.filter(u => u.role === 'client').length 
      });
    }

    if (visibleRoles.includes('support')) {
      baseTabs.push({ 
        id: 'support', 
        name: 'Soporte',
        icon: Wrench, 
        count: users.filter(u => u.role === 'support').length 
      });
    }

    if (visibleRoles.includes('admin')) {
      baseTabs.push({ 
        id: 'admin', 
        name: 'Admin',
        icon: Shield, 
        count: users.filter(u => u.role === 'admin').length 
      });
    }

    return baseTabs;
  };

  const handleCreateUser = async (userData) => {
    const result = await createUser(userData);
    if (result.success) {
      setShowForm(false);
      addToast(result.message, 'success');
    } else {
      addToast(result.error, 'error');
    }
  };

  const handleUpdateUser = async (userData) => {
    const result = await updateUser(editingUser.id, userData);
    if (result.success) {
      setEditingUser(null);
      setShowForm(false)
      addToast(result.message, 'success');
    } else {
      addToast(result.error, 'error');
    }
  };

  const handleDeleteUser = async (userId) => {
    if (confirm('¿Estás seguro de eliminar este usuario? Esta acción no se puede deshacer.')) {
      const result = await deleteUser(userId);
      if (result.success) {
        addToast(result.message, 'success');
      } else {
        addToast(result.error, 'error');
      }
    }
  };

  const handleEditUser = (user) => {
    setEditingUser(user);
    setShowForm(true);
  };

  const handleCancelForm = () => {
    setShowForm(false);
    setEditingUser(null);
  };

  const getTabDisplayName = (tabId) => {
    const names = {
      all: 'Todos los Usuarios',
      client: 'Clientes',
      support: 'Soporte Técnico', 
      admin: 'Administradores'
    };
    return names[tabId] || tabId;
  };

  if (!canManageUsers) {
    return (
      <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6">
        <div className="flex flex-col items-center justify-center py-12 text-gray-500">
          <AlertCircle size={48} className="text-gray-300 mb-4" />
          <p className="text-lg font-medium text-gray-600">Acceso restringido</p>
          <p className="text-gray-400 text-center mt-2">
            Tu rol actual no te permite gestionar usuarios en el sistema.
          </p>
        </div>
      </div>
    );
  }

  const availableTabs = getAvailableTabs();

  return (
    <div className="space-y-6">
     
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

      
      {showForm && (
        <div className="bg-white/95 backdrop-blur-sm rounded-2xl shadow-lg border border-gray-100 p-6">
          <h3 className="text-xl font-bold text-gray-800 mb-6">
            {editingUser ? 'Editar Usuario' : 'Crear Nuevo Usuario'}
          </h3>
          <UserForm
            onSubmit={editingUser ? handleUpdateUser : handleCreateUser}
            loading={loading}
            allowedRoles={allowedRoles}
            initialData={editingUser}
            onCancel={handleCancelForm}
          />
        </div>
      )}

   
      {!showForm && (
        <div className="bg-white/95 backdrop-blur-sm rounded-2xl shadow-lg border border-gray-100 p-6">
   
          {availableTabs.length > 1 && (
            <div className="border-b border-gray-200 mb-6">
              <nav className="-mb-px flex space-x-1 overflow-x-auto">
                {availableTabs.map((tab) => {
                  const TabIcon = tab.icon;
                  return (
                    <button
                      key={tab.id}
                      onClick={() => setActiveRoleTab(tab.id)}
                      className={`
                        whitespace-nowrap py-3 px-4 border-b-2 font-medium text-sm transition-all duration-200
                        ${activeRoleTab === tab.id
                          ? 'border-blue-500 text-blue-600 bg-blue-50 rounded-t-lg'
                          : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                        }
                      `}
                    >
                      <div className="flex items-center gap-2">
                        <TabIcon size={16} />
                        <span>{tab.name}</span>
                        <span className={`px-2 py-1 rounded-full text-xs min-w-6 text-center ${
                          activeRoleTab === tab.id 
                            ? 'bg-blue-200 text-blue-700' 
                            : 'bg-gray-200 text-gray-700'
                        }`}>
                          {tab.count}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </nav>
            </div>
          )}

          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
            <div>
              <h3 className="text-xl font-bold text-gray-800">
                Gestión de Usuarios
              </h3>
              <p className="text-gray-600 mt-1">
                {currentUser.role === 'admin' 
                  ? "Administrar todos los usuarios del sistema"
                  : "Gestionar clientes del sistema"
                }
              </p>
            </div>
            
            <div className="flex gap-3">
              <button
                onClick={() => setShowForm(true)}
                disabled={loading}
                className="flex items-center space-x-2 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white px-4 py-2.5 rounded-xl transition-all duration-200 shadow-lg hover:shadow-xl"
              >
                <UserPlus size={16} />
                <span>Nuevo Usuario</span>
              </button>
              
              <button
                onClick={loadUsers}
                disabled={loading}
                className="flex items-center space-x-2 bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 text-white px-4 py-2.5 rounded-xl transition-all duration-200 shadow-lg hover:shadow-xl disabled:from-gray-400 disabled:to-gray-400"
              >
                <RefreshCw size={16} className={loading ? 'animate-spin' : ''} />
                <span>Actualizar</span>
              </button>
            </div>
          </div>

          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-4">
              <div className="flex items-center">
                <AlertCircle size={16} className="mr-2" />
                <span>{error}</span>
              </div>
            </div>
          )}

          <UserList
            users={filteredUsers}
            loading={loading}
            onEdit={handleEditUser}
            onDelete={handleDeleteUser}
            currentUserId={currentUser.id}
            showActions={true}
          />

 
          <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-xl">
            <div className="flex items-start space-x-3">
              <Lightbulb size={18} className="text-blue-600 mt-0.5 flex-shrink-0" />
              <div>
                <h4 className="text-sm font-semibold text-blue-800">
                  Información de permisos
                </h4>
                <p className="text-sm text-blue-700 mt-1">
                  {currentUser.role === 'admin' 
                    ? 'Como administrador, puedes gestionar todos los usuarios del sistema y asignar cualquier rol.'
                    : 'Como soporte técnico, solo puedes gestionar clientes del sistema.'
                  }
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}