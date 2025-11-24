import { useState } from "react";
import Layout from "../components/Layout";
import { GPS } from "../api/gpsApi";
import { toast, ToastContainer } from "react-toastify";

const DriverLocationUpdate = () => {
  const [registrationNo, setRegistrationNo] = useState("");
  const [location, setLocation] = useState("");
  const [speed, setSpeed] = useState("");
  const [loading, setLoading] = useState(false);

  const handleCheckIn = async (e) => {
    e.preventDefault();

    if (!registrationNo.trim() || !location.trim() || !speed.trim()) {
      toast.error("All fields are required.");
      return;
    }

    setLoading(true);
    try {
      await GPS.logByLocation(registrationNo, location, speed);
      toast.success(`Updated location to "${location}"`);
      setLocation("");
      setSpeed("");
    } catch (error) {
      toast.error("Update failed. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Layout>
      <ToastContainer position="top-center" />
      <div className="min-h-[80vh] flex justify-center items-center p-4">
        <div className="w-full max-w-md bg-white rounded-3xl shadow-lg border p-6 space-y-6">
          <h1 className="text-2xl font-bold text-center text-blue-600">
            Manual Check-In
          </h1>

          <input
            type="text"
            placeholder="Vehicle Registration No (e.g. TN09AB1234)"
            value={registrationNo}
            onChange={(e) => setRegistrationNo(e.target.value)}
            className="w-full p-4 border rounded-xl bg-gray-50"
          />

          <input
            type="text"
            placeholder="Location (e.g. Coimbatore Gandhipuram)"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            className="w-full p-4 border rounded-xl bg-gray-50"
          />

          <input
            type="number"
            placeholder="Speed (km/h)"
            value={speed}
            onChange={(e) => setSpeed(e.target.value)}
            className="w-full p-4 border rounded-xl bg-gray-50"
          />

          <button
            onClick={handleCheckIn}
            disabled={loading}
            className="w-full bg-blue-600 text-white py-4 rounded-xl font-bold"
          >
            {loading ? "Updating..." : "Update Location"}
          </button>
        </div>
      </div>
    </Layout>
  );
};

export default DriverLocationUpdate;
