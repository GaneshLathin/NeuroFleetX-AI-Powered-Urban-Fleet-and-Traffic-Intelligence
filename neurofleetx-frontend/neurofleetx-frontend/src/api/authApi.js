import api from "./axiosConfig";

export const AuthApi = {
  login: (body) => api.post("/api/auth/login", body),
  register: (body) => api.post("/api/auth/register", body),
};
