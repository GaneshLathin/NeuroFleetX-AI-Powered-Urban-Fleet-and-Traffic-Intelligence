import Layout from "../components/Layout";
import { useEffect, useState } from "react";
import { Vehicles } from "../api/vehicleApi";
import { AI } from "../api/aiApi";

const VehicleStatus = () => {
  const [vehicle, setVehicle] = useState(null);
  const [maintenance, setMaintenance] = useState(null);

  const user = JSON.parse(localStorage.getItem("jwtToken"));

  useEffect(() => {
    // Assume 1 vehicle per driver
    Vehicles.getAll().then((res) => {
      const v = res.data.find((x) => x.assignedDriverId === user.userId) || res.data[0];
      setVehicle(v);

      if (v) {
        AI.predictMaintenance(v.vehicleId).then((m) => setMaintenance(m.data));
      }
    });
  }, []);

  return (
    <Layout>
      <h1 className="text-2xl font-bold mb-6">Vehicle Status</h1>

      {vehicle ? (
        <div className="bg-white shadow rounded-xl p-6">
          <h2 className="text-xl font-semibold mb-3">
            Vehicle: {vehicle.registrationNo}
          </h2>

          <p>Type: {vehicle.vehicleType}</p>
          <p>Status: {vehicle.status}</p>
          <p>Fuel Level: {vehicle.fuelLevel}%</p>
          <p>Total Distance: {vehicle.totalDistance} km</p>

          {maintenance && (
            <div className="mt-6 p-4 border rounded bg-blue-50">
              <h3 className="font-semibold text-lg">Maintenance Forecast</h3>
              <p>Next Service: {maintenance.nextServiceKm} km</p>
              <p>Urgency: {maintenance.urgency}</p>
              <p>{maintenance.recommendation}</p>
            </div>
          )}
        </div>
      ) : (
        "Loading..."
      )}
    </Layout>
  );
};

export default VehicleStatus;
