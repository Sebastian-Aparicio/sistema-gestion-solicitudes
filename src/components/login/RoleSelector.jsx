import { User, Wrench, Shield } from 'lucide-react';

export default function RoleSelector({ 
  selectedRole, 
  onRoleSelect 
}) {
  const roles = [
    { 
      id: 'client', 
      name: 'Cliente', 
      icon: User,
      description: 'Crear y consultar solicitudes',
      colors: {
        selected: {
          border: 'border-green-500',
          bg: 'bg-green-50',
          text: 'text-green-700',
          icon: 'text-green-600'
        },
        hover: {
          border: 'hover:border-green-400',
          bg: 'hover:bg-green-50',
          icon: 'group-hover:text-green-600'
        }
      }
    },
    { 
      id: 'support', 
      name: 'Soporte Técnico', 
      icon: Wrench,
      description: 'Atender y responder solicitudes',
      colors: {
        selected: {
          border: 'border-blue-500',
          bg: 'bg-blue-50',
          text: 'text-blue-700',
          icon: 'text-blue-600'
        },
        hover: {
          border: 'hover:border-blue-400',
          bg: 'hover:bg-blue-50',
          icon: 'group-hover:text-blue-600'
        }
      }
    },
    { 
      id: 'admin', 
      name: 'Administrador', 
      icon: Shield,
      description: 'Gestionar todo el sistema',
      colors: {
        selected: {
          border: 'border-purple-500',
          bg: 'bg-purple-50',
          text: 'text-purple-700',
          icon: 'text-purple-600'
        },
        hover: {
          border: 'hover:border-purple-400',
          bg: 'hover:bg-purple-50',
          icon: 'group-hover:text-purple-600'
        }
      }
    }
  ];

  return (
    <div className="flex flex-col gap-2 lg:gap-3">
      {roles.map((role) => {
        const IconComponent = role.icon;
        return (
          <div
            key={role.id}
            onClick={() => onRoleSelect(role.id)}
            className={`p-3 lg:p-4 border-2 rounded-xl cursor-pointer transition-all duration-200 group ${
              selectedRole === role.id
                ? `${role.colors.selected.border} ${role.colors.selected.bg} shadow-md`
                : `border-gray-200 ${role.colors.hover.border} ${role.colors.hover.bg}`
            }`}
          >
            {/* Layout responsive */}
            <div className="flex items-center justify-between lg:items-start">
              {/* Icono y contenido principal */}
              <div className="flex items-center space-x-3 lg:space-x-4 flex-1 min-w-0">
                <div className={`flex-shrink-0 transition-all duration-200 ${
                  selectedRole === role.id 
                    ? `scale-110 ${role.colors.selected.icon}` 
                    : `text-gray-500 ${role.colors.hover.icon}`
                }`}>
                  <IconComponent size={20} className="lg:w-6 lg:h-6" />
                </div>
                
                <div className="flex-1 min-w-0">
                  {/* Nombre */}
                  <h3 className={`font-semibold text-sm lg:text-base transition-colors duration-200 truncate ${
                    selectedRole === role.id ? role.colors.selected.text : 'text-gray-800'
                  }`}>
                    {role.name}
                  </h3>
                  
                  {/* Descripción solo en desktop */}
                  <p className="hidden lg:block text-sm text-gray-600 mt-1">
                    {role.description}
                  </p>
                </div>
              </div>

              {/* Indicador de selección */}
              {selectedRole === role.id && (
                <div className={`w-2 h-2 lg:w-3 lg:h-3 rounded-full flex-shrink-0 animate-pulse ${
                  role.id === 'client' ? 'bg-green-500' :
                  role.id === 'support' ? 'bg-blue-500' : 'bg-purple-500'
                }`}></div>
              )}
            </div>

            {/* Descripción en móvil (debajo) */}
            <p className="lg:hidden text-xs text-gray-600 mt-2 ml-9">
              {role.description}
            </p>
          </div>
        );
      })}
    </div>
  );
}