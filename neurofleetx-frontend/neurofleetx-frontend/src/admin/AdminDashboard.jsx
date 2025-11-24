import { useEffect, useState } from "react";
import Layout from "../components/Layout";
import StatsCard from "../components/StatsCard";
import { Vehicles } from "../api/vehicleApi";
import { Alerts } from "../api/alertApi";
import { Trips } from "../api/tripApi";
import { AI } from "../api/aiApi";
import { Drivers } from "../api/driverApi";
import { Car, AlertTriangle, Users, MapPin, Activity, TrendingUp } from "lucide-react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
  AreaChart,
  Area
} from "recharts";

const AdminDashboard = () => {
  const [vehicles, setVehicles] = useState([]);
  const [alerts, setAlerts] = useState([]);
  const [trips, setTrips] = useState([]);
  const [drivers, setDrivers] = useState([]);
  const [riskZones, setRiskZones] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      try {
        const [vehiclesRes, alertsRes, tripsRes, driversRes, riskZonesRes] = await Promise.all([
          Vehicles.getAll(),
          Alerts.unresolved(),
          Trips.getAll(),
          Drivers.getAll(),
          AI.riskZones()
        ]);
        
        setVehicles(vehiclesRes.data || []);
        setAlerts(alertsRes.data || []);
        setTrips(tripsRes.data || []);
        setDrivers(driversRes.data || []);
        setRiskZones(riskZonesRes.data || []);
      } catch (error) {
        console.error("Error loading data:", error);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  const chartData = trips.slice(0, 10).map((t, i) => ({
    label: `Trip-${t.tripId || i}`,
    distance: t.distance || 0,
  }));

  const getRiskColor = (level) => {
    switch (level) {
      case "HIGH": return "bg-red-100 text-red-700 border-red-200";
      case "MEDIUM": return "bg-yellow-100 text-yellow-700 border-yellow-200";
      default: return "bg-green-100 text-green-700 border-green-200";
    }
  };

  if (loading) {
    return (
      <Layout>
        <div className="flex items-center justify-center min-h-[70vh]">
          <div className="relative">
            <div className="w-16 h-16 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin"></div>
            <Activity className="w-8 h-8 text-blue-600 absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2" />
          </div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-2">
          Admin Dashboard
        </h1>
        <p className="text-gray-600">Welcome back! Here's your fleet overview</p>
      </div>

      {/* Top Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-8">
        <div className="group bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 hover:scale-105">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 rounded-xl bg-gradient-to-br from-blue-500 to-blue-600 shadow-md group-hover:scale-110 transition-transform duration-300">
              <Car className="w-6 h-6 text-white" />
            </div>
          </div>
          <h3 className="text-gray-500 text-sm font-medium mb-1">Total Vehicles</h3>
          <p className="text-3xl font-bold text-gray-800">{vehicles.length}</p>
        </div>

        <div className="group bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 hover:scale-105">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 rounded-xl bg-gradient-to-br from-green-500 to-green-600 shadow-md group-hover:scale-110 transition-transform duration-300">
              <MapPin className="w-6 h-6 text-white" />
            </div>
          </div>
          <h3 className="text-gray-500 text-sm font-medium mb-1">Active Trips</h3>
          <p className="text-3xl font-bold text-gray-800">{trips.filter((t) => t.status === "ONGOING").length}</p>
        </div>

        <div className="group bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 hover:scale-105">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 rounded-xl bg-gradient-to-br from-red-500 to-red-600 shadow-md group-hover:scale-110 transition-transform duration-300">
              <AlertTriangle className="w-6 h-6 text-white" />
            </div>
          </div>
          <h3 className="text-gray-500 text-sm font-medium mb-1">Unresolved Alerts</h3>
          <p className="text-3xl font-bold text-gray-800">{alerts.length}</p>
        </div>

        <div className="group bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 hover:scale-105">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 rounded-xl bg-gradient-to-br from-purple-500 to-purple-600 shadow-md group-hover:scale-110 transition-transform duration-300">
              <Users className="w-6 h-6 text-white" />
            </div>
          </div>
          <h3 className="text-gray-500 text-sm font-medium mb-1">Active Drivers</h3>
          <p className="text-3xl font-bold text-gray-800">{drivers.length}</p>
        </div>
      </div>

      {/* Graph + Risk Zones */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        {/* Trip Chart */}
        <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-shadow duration-300">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-gray-800 flex items-center">
              <Activity className="w-5 h-5 mr-2 text-blue-600" />
              Recent Trips Overview
            </h2>
            <div className="px-3 py-1 bg-blue-50 text-blue-600 rounded-lg text-sm font-semibold">
              Last 10
            </div>
          </div>

          {chartData.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-64 text-gray-400">
              <MapPin className="w-16 h-16 mb-3 opacity-50" />
              <p className="text-lg">No trips available</p>
            </div>
          ) : (
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="colorDistance" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="label" stroke="#6b7280" style={{ fontSize: '12px' }} />
                <YAxis stroke="#6b7280" style={{ fontSize: '12px' }} />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#fff', 
                    border: '1px solid #e5e7eb',
                    borderRadius: '12px',
                    boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="distance"
                  stroke="#3b82f6"
                  strokeWidth={3}
                  fill="url(#colorDistance)"
                />
              </AreaChart>
            </ResponsiveContainer>
          )}
        </div>

        {/* Risk Zone List */}
        <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-shadow duration-300">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-gray-800 flex items-center">
              <AlertTriangle className="w-5 h-5 mr-2 text-orange-600" />
              Top Risk Zones
            </h2>
            <div className="px-3 py-1 bg-orange-50 text-orange-600 rounded-lg text-sm font-semibold">
              Live
            </div>
          </div>

          {riskZones.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-64 text-gray-400">
              <MapPin className="w-16 h-16 mb-3 opacity-50" />
              <p className="text-lg">No traffic data available</p>
            </div>
          ) : (
            <div className="space-y-3 max-h-[300px] overflow-y-auto pr-2">
              {riskZones.slice(0, 5).map((z, i) => (
                <div
                  key={i}
                  className="group flex items-center justify-between p-4 border-2 rounded-xl hover:shadow-md transition-all duration-300 hover:scale-[1.02] bg-gradient-to-r from-white to-gray-50"
                >
                  <div className="flex items-center space-x-4 flex-1">
                    <div className="bg-gray-100 p-3 rounded-lg group-hover:bg-gray-200 transition-colors">
                      <MapPin className="w-5 h-5 text-gray-600" />
                    </div>
                    <div className="flex-1">
                      <p className="font-semibold text-gray-800">{z.location}</p>
                      <p className="text-sm text-gray-500 flex items-center mt-1">
                        <Activity className="w-3 h-3 mr-1" />
                        Density: {z.density}
                      </p>
                    </div>
                  </div>
                  <span className={`px-4 py-2 rounded-full text-sm font-semibold border-2 ${getRiskColor(z.riskLevel)}`}>
                    {z.riskLevel}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
};

export default AdminDashboard;