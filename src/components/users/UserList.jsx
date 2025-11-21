import { User, Mail, Calendar, UserCog, Trash2, Loader2, Users } from 'lucide-react';

export default function UserList({ 
  users, 
  loading, 
  onEdit, 
  onDelete,
  currentUserId,
  showActions = true 
}) {
  const getRoleConfig = (role) => {
    const configs = {
      client: {
        bgColor: 'bg-emerald-50',
        textColor: 'text-emerald-700',
        borderColor: 'border-emerald-200',
        icon: User,
        text: 'Cliente'
      },
      support: {
        bgColor: 'bg-blue-50',
        textColor: 'text-blue-700',
        borderColor: 'border-blue-200',
        icon: UserCog,
        text: 'Soporte'
      },
      admin: {
        bgColor: 'bg-purple-50',
        textColor: 'text-purple-700',
        borderColor: 'border-purple-200',
        icon: UserCog,
        text: 'Admin'
      }
    };
    return configs[role] || configs.client;
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('es-ES');
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-12">
        <Loader2 size={48} className="text-gray-400 animate-spin mb-4" />
        <p className="text-gray-600 text-lg">Cargando usuarios...</p>
      </div>
    );
  }

  if (users.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-gray-500">
        <Users size={64} className="text-gray-300 mb-4" />
        <p className="text-xl font-medium text-gray-600 mb-2">No hay usuarios</p>
        <p className="text-gray-400 text-center max-w-md">
          No se encontraron usuarios en esta categoría
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {users.map((user) => {
        const roleConfig = getRoleConfig(user.role);
        const RoleIcon = roleConfig.icon;
        
        return (
          <div key={user.id} className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm hover:shadow-md transition-all duration-200">
            <div className="flex justify-between items-start">
              {/* Información del usuario */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center space-x-3 mb-3">
                  <div className="w-10 h-10 bg-gray-100 rounded-xl flex items-center justify-center">
                    <User size={20} className="text-gray-600" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <h3 className="font-bold text-gray-800 text-lg truncate">{user.name}</h3>
                    <div className="flex items-center space-x-2 text-gray-600 text-sm mt-1">
                      <Mail size={14} />
                      <span className="truncate">{user.email}</span>
                    </div>
                  </div>
                </div>

                {/* Metadatos */}
                <div className="flex flex-wrap items-center gap-3">
                  {/* Badge de rol */}
                  <div className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-full text-xs font-semibold ${roleConfig.bgColor} ${roleConfig.textColor} border ${roleConfig.borderColor}`}>
                    <RoleIcon size={12} />
                    <span>{roleConfig.text}</span>
                  </div>

                  {/* Fecha de creación */}
                  <div className="flex items-center space-x-1 text-gray-500 text-sm">
                    <Calendar size={12} />
                    <span>{formatDate(user.createdAt)}</span>
                  </div>

                  {/* Creado por */}
                  {user.createdByName && (
                    <div className="text-xs text-gray-400">
                      por {user.createdByName}
                    </div>
                  )}
                </div>
              </div>

              {/* Acciones */}
              {showActions && (
                <div className="flex items-center space-x-2 ml-4 flex-shrink-0">
                  {user.id === currentUserId ? (
                    <div className="px-3 py-1.5 bg-blue-50 text-blue-600 rounded-lg text-sm font-medium border border-blue-200">
                      Tú
                    </div>
                  ) : (
                    <>
                      <button
                        onClick={() => onEdit(user)}
                        disabled={loading}
                        className="flex items-center space-x-1.5 bg-blue-500 hover:bg-blue-600 disabled:bg-blue-300 text-white px-3 py-1.5 rounded-lg text-sm transition-colors duration-200 disabled:cursor-not-allowed"
                      >
                        <UserCog size={14} />
                        <span>Editar</span>
                      </button>
                      
                      <button
                        onClick={() => onDelete(user.id)}
                        disabled={loading}
                        className="flex items-center space-x-1.5 bg-rose-500 hover:bg-rose-600 disabled:bg-rose-300 text-white px-3 py-1.5 rounded-lg text-sm transition-colors duration-200 disabled:cursor-not-allowed"
                      >
                        {loading ? (
                          <div className="animate-spin rounded-full h-3 w-3 border-b-2 border-white"></div>
                        ) : (
                          <>
                            <Trash2 size={14} />
                            <span>Eliminar</span>
                          </>
                        )}
                      </button>
                    </>
                  )}
                </div>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}