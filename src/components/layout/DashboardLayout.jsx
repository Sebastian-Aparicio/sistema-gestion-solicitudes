import { useAuthStore } from "../../stores/authStore";
import { useNavigate } from "react-router-dom";
import { LogOut, User } from "lucide-react";

export default function DashboardLayout({ children, title, user, onLogout }) {
  const { logout } = useAuthStore();
  const navigate = useNavigate();

  const handleLogout = () => {
    sessionStorage.removeItem("auth-storage");
    logout();
    navigate("/");
  };

  const getRoleColor = (role) => {
    const colors = {
      client: "green",
      support: "blue",
      admin: "purple",
    };
    return colors[role] || "gray";
  };

  const roleColor = getRoleColor(user?.role);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50/30 p-6">
      <div className="max-w-7xl mx-auto h-full">
       
        <div className="bg-white/95 backdrop-blur-sm rounded-2xl shadow-lg border border-gray-100 p-6 mb-6">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-4">
              <div
                className={`w-12 h-12 bg-${roleColor}-100 rounded-xl flex items-center justify-center`}
              >
                <User size={24} className={`text-${roleColor}-600`} />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-800">{title}</h1>
                <p className="text-gray-600">
                  Bienvenido,{" "}
                  <span className="font-semibold">{user?.name}</span>
                </p>
              </div>
            </div>

            <button
              onClick={onLogout || handleLogout}
              className="flex items-center space-x-2 bg-slate-500 hover:bg-slate-600 text-white p-3 rounded-xl transition-all duration-200 shadow-sm hover:shadow-md group"
            >
              <LogOut size={18} />
              <span className="max-w-0 group-hover:max-w-[100px] group-hover:ml-2 overflow-hidden transition-all duration-300 whitespace-nowrap">
                Cerrar Sesión
              </span>
            </button>
          </div>
        </div>

        <div className="h-[calc(100vh-180px)]">{children}</div>
      </div>
    </div>
  );
}
