import { useAuth } from "../hooks/useAuth";
import { useNavigate } from "react-router-dom";
import { LogOut, User, Shield } from "lucide-react";

const Navbar = () => {
  const { auth, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const getRoleBadgeColor = (role) => {
    switch (role) {
      case "ADMIN": return "bg-gradient-to-r from-purple-500 to-purple-600";
      case "MANAGER": return "bg-gradient-to-r from-blue-500 to-blue-600";
      case "DRIVER": return "bg-gradient-to-r from-green-500 to-green-600";
      default: return "bg-gradient-to-r from-gray-500 to-gray-600";
    }
  };

  return (
    <header className="ml-64 h-16 bg-white/80 backdrop-blur-lg shadow-sm border-b border-gray-200 flex items-center justify-between px-6 fixed top-0 right-0 left-64 z-40">
      {/* Left Side */}
      <div className="flex items-center space-x-4">
        <div>
          <h2 className="text-lg font-bold text-gray-800">
            {auth?.role ?? "User"} Dashboard
          </h2>
          <p className="text-xs text-gray-500">Welcome back to NeuroFleetX</p>
        </div>
      </div>

      {/* Right Side */}
      <div className="flex items-center gap-4">
        {/* User Info */}
        <div className="flex items-center gap-3 px-4 py-2 bg-gray-50 rounded-xl border border-gray-200">
          <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
            <User className="w-4 h-4 text-white" />
          </div>
          <div className="text-sm">
            <p className="font-semibold text-gray-800">{auth?.email || "User"}</p>
            <span className={`inline-flex items-center px-2 py-0.5 rounded-lg text-xs font-semibold text-white ${getRoleBadgeColor(auth?.role)}`}>
              <Shield className="w-3 h-3 mr-1" />
              {auth?.role}
            </span>
          </div>
        </div>

        {/* Logout Button */}
        <button 
          onClick={handleLogout} 
          className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 rounded-xl text-white text-sm font-semibold shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
        >
          <LogOut className="w-4 h-4" />
          Logout
        </button>
      </div>
    </header>
  );
};

export default Navbar;
