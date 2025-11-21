import { useState, useEffect } from "react"; // ← AGREGAR useEffect
import { User, Mail, Lock, Shield, Save, X } from "lucide-react";

export default function UserForm({
  onSubmit,
  loading,
  allowedRoles,
  initialData = null,
  onCancel,
}) {
  const [formData, setFormData] = useState({
    name: initialData?.name || "",
    email: initialData?.email || "",
    password: "",
    role: initialData?.role || allowedRoles[0] || "client",
  });

  const [errors, setErrors] = useState({});

  // ✅ CORRECCIÓN: Resetear formulario cuando initialData cambia
  useEffect(() => {
    setFormData({
      name: initialData?.name || "",
      email: initialData?.email || "",
      password: "",
      role: initialData?.role || allowedRoles[0] || "client",
    });
    setErrors({});
  }, [initialData, allowedRoles]);

  const handleChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: "" }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "El nombre es requerido";
    }

    if (!formData.email.trim()) {
      newErrors.email = "El email es requerido";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "El email no es válido";
    }

    if (!initialData && !formData.password) {
      newErrors.password = "La contraseña es requerida";
    } else if (formData.password && formData.password.length < 3) {
      newErrors.password = "La contraseña debe tener al menos 3 caracteres";
    }

    if (!formData.role) {
      newErrors.role = "El rol es requerido";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (validateForm()) {
      const submitData = { ...formData };
      if (initialData && !formData.password) {
        delete submitData.password;
      }
      onSubmit(submitData);

      // ✅ CORRECCIÓN: Limpiar formulario después de crear (no editar)
      if (!initialData) {
        setFormData({
          name: "",
          email: "",
          password: "",
          role: allowedRoles[0] || "client",
        });
      }
    }
  };

  const getRoleDisplayName = (role) => {
    const names = {
      client: "Cliente",
      support: "Soporte Técnico",
      admin: "Administrador",
    };
    return names[role] || role;
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
       
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2 flex items-center">
            <User size={16} className="mr-2 text-gray-500" />
            Nombre completo *
          </label>
          <input
            type="text"
            value={formData.name}
            onChange={(e) => handleChange("name", e.target.value)}
            className={`w-full px-4 py-3 border-2 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition duration-200 ${
              errors.name ? "border-red-300" : "border-gray-300"
            }`}
            placeholder="Juan Pérez"
            disabled={loading}
          />
          {errors.name && (
            <p className="mt-2 text-sm text-red-600 flex items-center">
              <span className="w-2 h-2 bg-red-500 rounded-full mr-2"></span>
              {errors.name}
            </p>
          )}
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2 flex items-center">
            <Mail size={16} className="mr-2 text-gray-500" />
            Email *
          </label>
          <input
            type="email"
            value={formData.email}
            onChange={(e) => handleChange("email", e.target.value)}
            className={`w-full px-4 py-3 border-2 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition duration-200 ${
              errors.email ? "border-red-300" : "border-gray-300"
            }`}
            placeholder="usuario@empresa.com"
            disabled={loading}
          />
          {errors.email && (
            <p className="mt-2 text-sm text-red-600 flex items-center">
              <span className="w-2 h-2 bg-red-500 rounded-full mr-2"></span>
              {errors.email}
            </p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2 flex items-center">
            <Lock size={16} className="mr-2 text-gray-500" />
            Contraseña {!initialData && "*"}
          </label>
          <input
            type="password"
            value={formData.password}
            onChange={(e) => handleChange("password", e.target.value)}
            className={`w-full px-4 py-3 border-2 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition duration-200 ${
              errors.password ? "border-red-300" : "border-gray-300"
            }`}
            placeholder={
              initialData ? "Dejar en blanco para no cambiar" : "••••••••"
            }
            disabled={loading}
          />
          {errors.password && (
            <p className="mt-2 text-sm text-red-600 flex items-center">
              <span className="w-2 h-2 bg-red-500 rounded-full mr-2"></span>
              {errors.password}
            </p>
          )}
          {initialData && (
            <p className="mt-2 text-xs text-gray-500">
              Solo llena este campo si quieres cambiar la contraseña
            </p>
          )}
        </div>

     
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2 flex items-center">
            <Shield size={16} className="mr-2 text-gray-500" />
            Rol *
          </label>
          <select
            value={formData.role}
            onChange={(e) => handleChange("role", e.target.value)}
            className={`w-full px-4 py-3 border-2 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition duration-200 ${
              errors.role ? "border-red-300" : "border-gray-300"
            }`}
            disabled={loading || allowedRoles.length === 0}
          >
            {allowedRoles.map((role) => (
              <option key={role} value={role}>
                {getRoleDisplayName(role)}
              </option>
            ))}
          </select>
          {errors.role && (
            <p className="mt-2 text-sm text-red-600 flex items-center">
              <span className="w-2 h-2 bg-red-500 rounded-full mr-2"></span>
              {errors.role}
            </p>
          )}
          {allowedRoles.length === 0 && (
            <p className="mt-2 text-xs text-gray-500">
              No tienes permisos para crear usuarios
            </p>
          )}
        </div>
      </div>

      <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
        <div className="flex items-start space-x-3">
          <Shield size={16} className="text-blue-600 mt-0.5 flex-shrink-0" />
          <div>
            <p className="text-sm font-semibold text-blue-800 mb-1">
              Permisos disponibles
            </p>
            <p className="text-sm text-blue-700">
              {allowedRoles.map((role) => getRoleDisplayName(role)).join(", ")}
            </p>
          </div>
        </div>
      </div>

      <div className="flex gap-4 pt-4">
        <button
          type="submit"
          disabled={loading}
          className="flex items-center space-x-2 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 disabled:from-gray-400 disabled:to-gray-400 text-white font-semibold py-3 px-6 rounded-xl transition-all duration-200 shadow-lg hover:shadow-xl flex-1 justify-center"
        >
          {loading ? (
            <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
          ) : (
            <>
              <Save size={18} />
              <span>
                {initialData ? "Actualizar Usuario" : "Crear Usuario"}
              </span>
            </>
          )}
        </button>

        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            disabled={loading}
            className="flex items-center space-x-2 bg-slate-500 hover:bg-slate-600 disabled:bg-slate-300 text-white px-6 py-3 rounded-xl transition-colors duration-200 shadow-sm hover:shadow-md"
          >
            <X size={18} />
            <span>Cancelar</span>
          </button>
        )}
      </div>
    </form>
  );
}
