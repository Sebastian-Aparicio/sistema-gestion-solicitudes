import { useLogin } from '../hooks/useLogin';
import { RoleSelector, LoginForm, LoginInfo } from '../components/login';
import { Shield } from 'lucide-react';

export default function Login() {
  const {
    selectedRole,
    email,
    password,
    error,
    loading,
    setEmail,
    setPassword,
    handleRoleSelect,
    handleLogin,
    clearForm
  } = useLogin();

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 via-white to-blue-50/30 p-4">
      {/* Contenedor principal con profundidad */}
      <div className="bg-white/95 backdrop-blur-sm rounded-2xl shadow-2xl w-full max-w-6xl flex flex-col lg:flex-row lg:min-h-[600px] overflow-hidden border border-white/20">
        
        {/* Sección Roles - Con textura sutil */}
        <div className="lg:w-2/5 p-8 lg:pr-8 lg:border-r lg:border-gray-100 bg-gradient-to-br from-white to-gray-50/80">
          <div className="h-full flex flex-col">
            {/* Header con personalidad */}
            <div className="text-center mb-8">
              <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg border border-gray-100">
                <Shield size={28} className="text-blue-600" />
              </div>
              <h1 className="text-3xl font-bold text-gray-800 mb-3">
                Sistema de Gestión
              </h1>
              <p className="text-gray-600 text-lg font-medium">
                Selecciona tu rol
              </p>
            </div>
            
            {/* Roles con scroll suave */}
            <div className="flex-1 overflow-y-auto pr-2">
              <RoleSelector 
                selectedRole={selectedRole}
                onRoleSelect={handleRoleSelect}
              />
            </div>
          </div>
        </div>

        {/* Sección Formulario - Con efecto glass */}
        <div className="lg:w-3/5 p-8 lg:pl-8 flex flex-col flex-1 min-h-0 bg-gradient-to-b from-white to-blue-50/20">
          
          {/* Formulario con espacio optimizado */}
          <div className="flex-1 min-h-0 overflow-y-auto pr-1 mb-6 lg:mb-0">
            <LoginForm
              email={email}
              password={password}
              selectedRole={selectedRole}
              loading={loading}
              error={error}
              onEmailChange={setEmail}
              onPasswordChange={setPassword}
              onClearForm={clearForm}
              onSubmit={handleLogin}
            />
          </div>

          {/* Credenciales integradas */}
          <div className="flex-shrink-0 pt-6 border-t border-gray-100">
            <LoginInfo />
          </div>
        </div>

      </div>
    </div>
  );
}