import {
  Mail,
  Lock,
  Rocket,
  Loader2,
  AlertTriangle,
  AlertCircle,
} from "lucide-react";

export default function LoginForm({
  email,
  password,
  selectedRole,
  loading,
  error,
  onEmailChange,
  onPasswordChange,
  onClearForm,
  onSubmit,
}) {
  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(email, password);
  };

  const getRoleColors = (role) => {
    const colors = {
      client: {
        button:
          "from-green-500 to-green-600 hover:from-green-600 hover:to-green-700",
        ring: "focus:ring-green-500",
        error: "bg-green-50 border-green-200 text-green-700",
        icon: "text-green-600",
      },
      support: {
        button:
          "from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700",
        ring: "focus:ring-blue-500",
        error: "bg-blue-50 border-blue-200 text-blue-700",
        icon: "text-blue-600",
      },
      admin: {
        button:
          "from-purple-500 to-purple-600 hover:from-purple-600 hover:to-purple-700",
        ring: "focus:ring-purple-500",
        error: "bg-purple-50 border-purple-200 text-purple-700",
        icon: "text-purple-600",
      },
    };
    return colors[role] || colors.support;
  };

  const colors = getRoleColors(selectedRole);

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2 flex items-center">
            <Mail size={16} className="mr-2 text-gray-500" />
            Email
          </label>
          <input
            type="email"
            value={email}
            onChange={(e) => onEmailChange(e.target.value)}
            className={`w-full px-4 py-3 border-2 border-gray-300 rounded-lg outline-none transition duration-200 ${colors.ring}`}
            placeholder="usuario@ejemplo.com"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2 flex items-center">
            <Lock size={16} className="mr-2 text-gray-500" />
            Contraseña
          </label>
          <input
            type="password"
            value={password}
            onChange={(e) => onPasswordChange(e.target.value)}
            className={`w-full px-4 py-3 border-2 border-gray-300 rounded-lg outline-none transition duration-200 ${colors.ring}`}
            placeholder="••••••••"
            required
          />
        </div>
      </div>

      {error && (
        <div
          className={`p-4 rounded-lg border-l-4 ${
            error.includes("corresponden a")
              ? colors.error
              : "bg-red-50 border-red-500 text-red-700"
          }`}
        >
          <div className="flex items-start">
            {error.includes("corresponden a") ? (
              <AlertTriangle
                size={20}
                className={`mr-2 mt-0.5 ${colors.icon}`}
              />
            ) : (
              <AlertCircle size={20} className="mr-2 mt-0.5 text-red-600" />
            )}
            <div>
              <p className="font-medium">{error}</p>
            </div>
          </div>
        </div>
      )}

      <button
        type="submit"
        disabled={loading || !email || !password}
        className={`w-full bg-gradient-to-r ${colors.button} disabled:from-gray-400 disabled:to-gray-400 disabled:cursor-not-allowed text-white font-semibold py-3 px-4 rounded-lg transition-all duration-300 shadow-lg hover:shadow-xl flex items-center justify-center`}
      >
        {loading ? (
          <>
            <Loader2 size={20} className="animate-spin mr-3" />
            <span>Verificando credenciales...</span>
          </>
        ) : (
          <span className="flex items-center">
            <Rocket size={18} className="mr-2" />
            Acceder al Sistema
          </span>
        )}
      </button>
    </form>
  );
}
