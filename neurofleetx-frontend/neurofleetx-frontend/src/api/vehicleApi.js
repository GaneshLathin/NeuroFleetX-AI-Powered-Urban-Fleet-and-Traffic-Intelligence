import api from "./axiosConfig";

export const Vehicles = {
  getAll: () => api.get("/api/vehicles"),
  getById: (id) => api.get(`/api/vehicles/${id}`),
  create: (body) => api.post("/api/vehicles", body),
  update: (id, body) => api.put(`/api/vehicles/${id}`, body),
  delete: (id) => api.delete(`/api/vehicles/${id}`),
};
