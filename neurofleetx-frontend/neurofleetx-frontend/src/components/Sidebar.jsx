import { Link, useLocation } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import {
  Home,
  Users,
  Car,
  Map,
  Route,
  Gauge,
  Bell,
  ClipboardList,
  BarChart3,
  Activity,
  Truck,
  AlertTriangle,
  UserPlus,
  Zap,
  Globe,
  Navigation,
  TrendingUp
} from "lucide-react";

const Sidebar = () => {
  const { auth } = useAuth();
  const location = useLocation();

  const menuByRole = {
    ADMIN: [
      { label: "Dashboard", icon: Home, to: "/admin" },
      { label: "Live Command Center", icon: Globe, to: "/admin/live-map" },
      { label: "Manage Drivers", icon: Users, to: "/admin/drivers" },
      { label: "Manage Trips", icon: ClipboardList, to: "/admin/trips" },
      { label: "Manage Vehicles", icon: Truck, to: "/admin/vehicles" },
      { label: "Create User", icon: UserPlus, to: "/admin/create-user" },
      { label: "Alerts", icon: Bell, to: "/admin/alerts" },
      { label: "AI Tools", icon: Activity, to: "/admin/ai" },
      { label: "AI Analytics", icon: BarChart3, to: "/admin/ai-analytics" },
    ],

    MANAGER: [
      { label: "Dashboard", icon: Home, to: "/manager" },
      { label: "Traffic Management", icon: Navigation, to: "/manager/traffic" }, // ⭐ UPDATED
      { label: "Traffic Data", icon: Navigation, to: "/manager/traffic-data" }, // ⭐ UPDATED
      { label: "Fleet Overview", icon: Truck, to: "/manager/fleet" },
      { label: "Risk Zones", icon: Map, to: "/manager/risk-zones" },
    ],

    DRIVER: [
      { label: "Dashboard", icon: Home, to: "/driver" },
      { label: "Vehicle Status", icon: Car, to: "/driver/vehicle" },
      { label: "Trip Routes", icon: Route, to: "/driver/trips" },
      { label: "My Alerts", icon: AlertTriangle, to: "/driver/alerts" },
      { label: "GPS Logger", icon: Gauge, to: "/driver/gps" },
      { label: "Driver Check-In", icon: TrendingUp, to: "/driver/check-in" },
    ],
  };

  const roleMenu = menuByRole[auth?.role] || [];

  return (
    <div className="w-64 h-screen bg-gradient-to-b from-gray-900 via-gray-800 to-gray-900 text-white fixed left-0 top-0 shadow-2xl z-50">
      {/* Logo */}
      <div className="p-6 border-b border-gray-700/50">
        <div className="flex items-center space-x-2">
          <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
            <Zap className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-bold">
              NeuroFleet<span className="text-blue-400">X</span>
            </h1>
            <p className="text-xs text-gray-400">Smart Fleet Management</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="mt-4 px-3 space-y-1 overflow-y-auto h-[calc(100vh-120px)] pb-4">
        {roleMenu.map((item, i) => {
          const Icon = item.icon;
          const active = location.pathname === item.to;

          return (
            <Link
              key={i}
              to={item.to}
              className={`
                group flex items-center gap-3 px-4 py-3 text-sm font-medium rounded-xl
                transition-all duration-300 relative overflow-hidden
                ${active 
                  ? "bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg scale-105" 
                  : "text-gray-300 hover:bg-gray-800/50 hover:text-white hover:scale-105"
                }
              `}
            >
              {/* Active Indicator */}
              {active && (
                <div className="absolute left-0 top-0 bottom-0 w-1 bg-white rounded-r-full"></div>
              )}
              
              <Icon 
                size={20} 
                className={`flex-shrink-0 transition-transform duration-300 ${
                  active ? "scale-110" : "group-hover:scale-110"
                }`}
              />
              <span className="flex-1">{item.label}</span>
              
              {/* Hover Effect */}
              {!active && (
                <div className="absolute inset-0 bg-gradient-to-r from-blue-600/0 to-purple-600/0 group-hover:from-blue-600/10 group-hover:to-purple-600/10 transition-all duration-300 rounded-xl"></div>
              )}
            </Link>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="absolute bottom-0 left-0 right-0 p-4 bg-gray-900/50 backdrop-blur-sm border-t border-gray-700/50">
        <div className="flex items-center space-x-2 text-xs text-gray-400">
          <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
          <span>System Online</span>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;