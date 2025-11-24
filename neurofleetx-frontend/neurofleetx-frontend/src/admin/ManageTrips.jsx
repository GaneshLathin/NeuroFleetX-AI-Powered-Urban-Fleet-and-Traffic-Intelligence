import { useEffect, useState } from "react";
import Layout from "../components/Layout";
import { Trips } from "../api/tripApi";
import api from "../api/axiosConfig";
import { toast } from "react-toastify";
import { MapPin, Plus, Edit2, Trash2, X, Navigation, Flag, Route, Clock, Search } from "lucide-react";

const emptyForm = {
  driverId: "",
  vehicleId: "",
  startLocation: "",
  endLocation: "",
  distance: "",
  status: "PENDING",
};

const ManageTrips = () => {
  const [trips, setTrips] = useState([]);
  const [drivers, setDrivers] = useState([]);
  const [vehicles, setVehicles] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [show, setShow] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");

  const loadTrips = async () => {
    try {
      const res = await Trips.getAll();
      setTrips(res.data || []);
    } catch {
      toast.error("❌ Error loading trips", {
        position: "top-right",
        autoClose: 3000,
      });
    }
  };

  const loadDrivers = async () => {
    try {
      const res = await api.get("/api/drivers");
      setDrivers(res.data || []);
    } catch {
      toast.error("❌ Failed to load drivers", {
        position: "top-right",
        autoClose: 3000,
      });
    }
  };

  const loadVehicles = async () => {
    try {
      const res = await api.get("/api/vehicles");
      const normalized = (res.data || []).map((v) => ({
        ...v,
        registrationNo:
          v.registrationNo ?? v.registrationNumber ?? v.registration,
      }));
      setVehicles(normalized);
    } catch {
      toast.error("❌ Failed to load vehicles", {
        position: "top-right",
        autoClose: 3000,
      });
    }
  };

  useEffect(() => {
    const loadAll = async () => {
      setLoading(true);
      await Promise.all([loadTrips(), loadDrivers(), loadVehicles()]);
      setLoading(false);
    };
    loadAll();
  }, []);

  const openCreate = () => {
    setForm(emptyForm);
    setEditingId(null);
    setShow(true);
  };

  const openEdit = (t) => {
    setForm({
      driverId: String(t.driver?.driverId ?? t.driverId ?? ""),
      vehicleId: String(t.vehicle?.vehicleId ?? t.vehicleId ?? ""),
      startLocation: t.startLocation ?? "",
      endLocation: t.endLocation ?? "",
      distance: t.distance ?? "",
      status: t.status ?? "PENDING",
    });

    setEditingId(t.tripId);
    setShow(true);
  };

  const save = async (e) => {
    e.preventDefault();

    const payload = {
      driverId: Number(form.driverId),
      vehicleId: Number(form.vehicleId),
      startLocation: form.startLocation,
      endLocation: form.endLocation,
      distance: Number(form.distance),
      status: form.status,
    };

    try {
      if (!editingId) {
        await Trips.create(payload);
        toast.success("✅ Trip created successfully", {
          position: "top-right",
          autoClose: 2000,
        });
      } else {
        await Trips.update(editingId, payload);
        toast.success("✅ Trip updated successfully", {
          position: "top-right",
          autoClose: 2000,
        });
      }

      setShow(false);
      loadTrips();
    } catch (err) {
      if (err?.response?.status === 403) {
        toast.error("🚫 Forbidden — your role cannot perform this action", {
          position: "top-right",
          autoClose: 3000,
        });
      } else {
        toast.error(`❌ Error saving trip: ${err?.response?.data || "Unknown error"}`, {
          position: "top-right",
          autoClose: 3000,
        });
      }
    }
  };

  const handleDelete = async (id) => {
    if (!confirm("Are you sure you want to delete this trip?")) return;

    try {
      await Trips.delete(id);
      toast.success("✅ Trip deleted successfully", {
        position: "top-right",
        autoClose: 2000,
      });
      loadTrips();
    } catch (err) {
      if (err?.response?.status === 403) {
        toast.error("🚫 Forbidden — your role cannot perform this action", {
          position: "top-right",
          autoClose: 3000,
        });
      } else {
        toast.error(`❌ Error deleting trip: ${err?.response?.data || "Unknown error"}`, {
          position: "top-right",
          autoClose: 3000,
        });
      }
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "ONGOING": return "bg-blue-100 text-blue-700 border-blue-200";
      case "COMPLETED": return "bg-green-100 text-green-700 border-green-200";
      case "CANCELLED": return "bg-red-100 text-red-700 border-red-200";
      default: return "bg-yellow-100 text-yellow-700 border-yellow-200";
    }
  };

  const filteredTrips = trips.filter(t => 
    t.driver?.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    t.vehicle?.registrationNo?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    t.startLocation?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    t.endLocation?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading) {
    return (
      <Layout>
        <div className="flex items-center justify-center min-h-[70vh]">
          <div className="relative">
            <div className="w-16 h-16 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin"></div>
          </div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
        <div>
          <h2 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent flex items-center">
            <Route className="w-8 h-8 mr-3 text-green-600" />
            Manage Trips
          </h2>
          <p className="text-gray-600 mt-2">Create, monitor, and manage all trips</p>
        </div>

        <button
          className="flex items-center justify-center px-6 py-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-xl shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300 font-semibold"
          onClick={openCreate}
        >
          <Plus className="w-5 h-5 mr-2" />
          Add Trip
        </button>
      </div>

      {/* Search Bar */}
      <div className="mb-6">
        <div className="relative">
          <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input
            type="text"
            placeholder="Search trips by driver, vehicle, or location..."
            className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all duration-300"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      {/* Trips Table */}
      <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gradient-to-r from-gray-50 to-gray-100 border-b-2 border-gray-200">
              <tr>
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">Driver</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">Vehicle</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">Start</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">End</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">Distance</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">Status</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">ETA</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100">
              {filteredTrips.length === 0 ? (
                <tr>
                  <td colSpan="8" className="px-6 py-12 text-center">
                    <Route className="w-16 h-16 mx-auto text-gray-300 mb-3" />
                    <p className="text-gray-500 text-lg">No trips found</p>
                  </td>
                </tr>
              ) : (
                filteredTrips.map((t) => (
                  <tr key={t.tripId} className="hover:bg-gray-50 transition-colors duration-200">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-blue-500 rounded-full flex items-center justify-center text-white font-bold mr-3">
                          {t.driver?.name?.charAt(0).toUpperCase() || "?"}
                        </div>
                        <span className="font-semibold text-gray-800">{t.driver?.name ?? "—"}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="px-3 py-1 bg-blue-50 text-blue-700 rounded-lg text-sm font-medium">
                        {t.vehicle?.registrationNo ?? "—"}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center text-gray-700">
                        <Navigation className="w-4 h-4 mr-2 text-green-500" />
                        <span className="max-w-xs truncate">{t.startLocation}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center text-gray-700">
                        <Flag className="w-4 h-4 mr-2 text-red-500" />
                        <span className="max-w-xs truncate">{t.endLocation}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="font-semibold text-gray-700">{t.distance} km</span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`px-3 py-1 rounded-lg text-sm font-semibold border-2 ${getStatusColor(t.status)}`}>
                        {t.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center text-gray-700">
                        <Clock className="w-4 h-4 mr-2 text-gray-400" />
                        {t.eta ?? "—"}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center space-x-2">
                        <button
                          className="flex items-center px-3 py-2 bg-gradient-to-r from-yellow-400 to-yellow-500 text-white rounded-lg hover:shadow-lg hover:scale-105 transition-all duration-300 font-medium"
                          onClick={() => openEdit(t)}
                        >
                          <Edit2 className="w-4 h-4 mr-1" />
                          Edit
                        </button>
                        <button
                          className="flex items-center px-3 py-2 bg-gradient-to-r from-red-500 to-red-600 text-white rounded-lg hover:shadow-lg hover:scale-105 transition-all duration-300 font-medium"
                          onClick={() => handleDelete(t.tripId)}
                        >
                          <Trash2 className="w-4 h-4 mr-1" />
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal */}
      {show && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4 backdrop-blur-sm">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl transform transition-all duration-300 scale-100 max-h-[90vh] overflow-y-auto">
            <div className="bg-gradient-to-r from-green-600 to-blue-600 px-6 py-4 rounded-t-2xl flex items-center justify-between sticky top-0 z-10">
              <h3 className="text-2xl font-bold text-white flex items-center">
                {editingId ? <Edit2 className="w-6 h-6 mr-2" /> : <Plus className="w-6 h-6 mr-2" />}
                {editingId ? "Edit Trip" : "Add Trip"}
              </h3>
              <button
                onClick={() => setShow(false)}
                className="text-white hover:bg-white hover:bg-opacity-20 p-2 rounded-lg transition-all duration-300"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <form onSubmit={save} className="p-6 space-y-4">
              {/* Driver */}
              <div>
                <label className="text-sm font-semibold text-gray-700 mb-2 block">Select Driver *</label>
                <select
                  className="w-full border-2 border-gray-200 px-4 py-3 rounded-xl focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all duration-300"
                  value={form.driverId}
                  onChange={(e) => setForm({ ...form, driverId: e.target.value })}
                  required
                >
                  <option value="">Choose a driver...</option>
                  {drivers.map((d) => (
                    <option key={d.driverId} value={d.driverId}>
                      {d.name}
                    </option>
                  ))}
                </select>
              </div>

              {/* Vehicle */}
              <div>
                <label className="text-sm font-semibold text-gray-700 mb-2 block">Select Vehicle *</label>
                <select
                  className="w-full border-2 border-gray-200 px-4 py-3 rounded-xl focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all duration-300"
                  value={form.vehicleId}
                  onChange={(e) => setForm({ ...form, vehicleId: e.target.value })}
                  required
                >
                  <option value="">Choose a vehicle...</option>
                  {vehicles.map((v) => (
                    <option key={v.vehicleId} value={v.vehicleId}>
                      {v.registrationNo}
                    </option>
                  ))}
                </select>
              </div>

              {/* Start Location */}
              <div>
                <label className="text-sm font-semibold text-gray-700 mb-2 block">Start Location *</label>
                <input
                  className="w-full border-2 border-gray-200 px-4 py-3 rounded-xl focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all duration-300"
                  placeholder="e.g. Downtown Center"
                  value={form.startLocation}
                  onChange={(e) => setForm({ ...form, startLocation: e.target.value })}
                  required
                />
              </div>

              {/* End Location */}
              <div>
                <label className="text-sm font-semibold text-gray-700 mb-2 block">End Location *</label>
                <input
                  className="w-full border-2 border-gray-200 px-4 py-3 rounded-xl focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all duration-300"
                  placeholder="e.g. Airport"
                  value={form.endLocation}
                  onChange={(e) => setForm({ ...form, endLocation: e.target.value })}
                  required
                />
              </div>

              {/* Distance */}
              <div>
                <label className="text-sm font-semibold text-gray-700 mb-2 block">Distance (km) *</label>
                <input
                  className="w-full border-2 border-gray-200 px-4 py-3 rounded-xl focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all duration-300"
                  placeholder="e.g. 25"
                  type="number"
                  value={form.distance}
                  onChange={(e) => setForm({ ...form, distance: e.target.value })}
                  required
                />
              </div>

              {/* Status */}
              <div>
                <label className="text-sm font-semibold text-gray-700 mb-2 block">Status *</label>
                <select
                  className="w-full border-2 border-gray-200 px-4 py-3 rounded-xl focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all duration-300"
                  value={form.status}
                  onChange={(e) => setForm({ ...form, status: e.target.value })}
                  required
                >
                  <option value="PENDING">⏳ PENDING</option>
                  <option value="ONGOING">🚗 ONGOING</option>
                  <option value="COMPLETED">✅ COMPLETED</option>
                  <option value="CANCELLED">❌ CANCELLED</option>
                </select>
              </div>

              <div className="flex justify-end gap-3 pt-4">
                <button
                  type="button"
                  className="px-6 py-3 bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold rounded-xl transition-all duration-300"
                  onClick={() => setShow(false)}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="px-6 py-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white font-semibold rounded-xl hover:shadow-lg hover:scale-105 transition-all duration-300"
                >
                  {editingId ? "Update Trip" : "Create Trip"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </Layout>
  );
};

export default ManageTrips;