import { useState } from "react";
import Layout from "../components/Layout";
import { GPS } from "../api/gpsApi";
import { toast } from "react-toastify";

const GPSLogger = () => {
  const [vehicleId, setVehicleId] = useState("");
  const [lat, setLat] = useState("");
  const [lng, setLng] = useState("");
  const [speed, setSpeed] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    try {
      await GPS.log(vehicleId, Number(lat), Number(lng), Number(speed));
      toast.success("GPS logged");
    } catch {
      toast.error("Failed to log GPS");
    }
  };

  return (
    <Layout>
      <h1 className="text-2xl font-semibold mb-4">GPS Logger</h1>
      <div className="bg-white p-6 rounded shadow">
        <form onSubmit={submit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input required placeholder="Vehicle ID" value={vehicleId} onChange={e => setVehicleId(e.target.value)} className="px-3 py-2 border rounded" />
          <input required placeholder="Latitude" value={lat} onChange={e => setLat(e.target.value)} className="px-3 py-2 border rounded" />
          <input required placeholder="Longitude" value={lng} onChange={e => setLng(e.target.value)} className="px-3 py-2 border rounded" />
          <input required placeholder="Speed" value={speed} onChange={e => setSpeed(e.target.value)} className="px-3 py-2 border rounded" />
          <div className="md:col-span-2 flex justify-end">
            <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded">Send</button>
          </div>
        </form>
      </div>
    </Layout>
  );
};

export default GPSLogger;
