import api from "./axiosConfig";

export const Trips = {
  getAll: () => api.get("/api/trips"),
  getById: (id) => api.get(`/api/trips/${id}`),

  // Only CREATE is supported
  create: (body) => api.post("/api/trips", body),

  // --- NEW: Full Update (for all fields) ---
  update: (id, body) => api.put(`/api/trips/${id}`, body),

  // Only STATUS update is supported
  updateStatus: (id, status) =>
    api.put(`/api/trips/${id}/status?status=${status}`),

  // DELETE endpoint now supported by backend
  delete: (id) => api.delete(`/api/trips/${id}`),
};