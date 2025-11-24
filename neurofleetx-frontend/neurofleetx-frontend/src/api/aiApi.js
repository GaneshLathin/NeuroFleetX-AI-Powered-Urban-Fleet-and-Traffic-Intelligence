import api from "./axiosConfig";

export const AI = {
  // Predict congestion at a location
  predictCongestion: (location) =>
    api.get(
      `/api/ai/predict-congestion?location=${encodeURIComponent(location)}`
    ),

  // Suggest the best route (Python ML)
  suggestRoute: (start, end, vehicleId) =>
    api.get(`/api/ai/suggest-route`, {
      params: {
        start: start,
        end: end,
        vehicleId: vehicleId,
      },
    }),

  // Incident detection
  detectIncidents: (vehicleId) =>
    api.post(`/api/ai/detect-incidents/${vehicleId}`),

  // Driver behavior analytics
  analyzeDriverBehavior: (driverId, tripId) =>
    api.get(`/api/ai/driver-behavior`, {
      params: { driverId, tripId },
    }),

  // Predict maintenance needs
  predictMaintenance: (vehicleId) =>
    api.get(`/api/ai/predict-maintenance/${vehicleId}`),

  // *** OPTION 1 FEATURE: Risk Zones ***
  riskZones: () => api.get(`/api/ai/risk-zones`),

  // Predict ETA
  predictETA: (tripId, currentDistance, totalDistance) =>
    api.get(`/api/ai/predict-eta`, {
      params: { tripId, currentDistance, totalDistance },
    }),
};
