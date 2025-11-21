import { Beaker, User, Wrench, Shield } from 'lucide-react';

export default function LoginInfo() {
  const credenciales = [
    { 
      rol: 'Cliente', 
      email: 'cliente@test.com', 
      password: '123',
      color: 'green',
      icon: User
    },
    { 
      rol: 'Soporte', 
      email: 'soporte@test.com', 
      password: '123',
      color: 'blue',
      icon: Wrench
    },
    { 
      rol: 'Admin', 
      email: 'admin@test.com', 
      password: '123',
      color: 'purple',
      icon: Shield
    }
  ];

  return (
    <div className="mt-4 p-3 bg-gray-50 rounded-lg border border-gray-200">
      
      <div className="flex items-center mb-2">
        <Beaker size={14} className="text-gray-600 mr-2" />
        <h4 className="font-semibold text-gray-800 text-sm">Modo Prueba</h4>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
        {credenciales.map((credencial, index) => {
          const IconComponent = credencial.icon;
          return (
            <div 
              key={index}
              className={`bg-white p-2 rounded border-l-2 border-${credencial.color}-500 shadow-xs hover:shadow-sm transition-shadow`}
            >
             
              <div className="flex items-center space-x-1 mb-1">
                <IconComponent size={10} className={`text-${credencial.color}-600`} />
                <span className={`text-xs font-semibold text-${credencial.color}-700`}>
                  {credencial.rol}
                </span>
              </div>

            
              <div className="space-y-1">
                <div className={`font-mono text-gray-800 bg-${credencial.color}-50 px-1.5 py-0.5 rounded text-xs`}>
                  {credencial.email}
                </div>
                <div className="flex justify-between items-center">
                  <div className={`font-mono text-gray-800 bg-${credencial.color}-50 px-1.5 py-0.5 rounded text-xs`}>
                    {credencial.password}
                  </div>
                  <span className={`text-xs text-${credencial.color}-500`}>
                    pass
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}