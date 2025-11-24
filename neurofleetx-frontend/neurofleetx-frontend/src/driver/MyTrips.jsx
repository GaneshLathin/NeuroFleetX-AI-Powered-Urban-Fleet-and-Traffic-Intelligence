import { useEffect, useState } from "react";
import Layout from "../components/Layout";
import { Trips } from "../api/tripApi";

const MyTrips = () => {
  const [trips, setTrips] = useState([]);
  const tokenObj = JSON.parse(localStorage.getItem("jwtToken") || "null");
  const driverId = tokenObj?.userId ?? null;

  useEffect(() => {
    Trips.getAll().then(r => {
      const my = r.data.filter(t => t.driver?.driverId === driverId);
      setTrips(my);
    }).catch(()=>{});
  }, [driverId]);

  return (
    <Layout>
      <h1 className="text-2xl font-semibold mb-4">My Trips</h1>
      <div className="bg-white p-4 rounded shadow">
        <table className="w-full">
          <thead className="text-xs text-gray-500">
            <tr><th>Trip</th><th>Distance</th><th>Status</th><th>ETA</th></tr>
          </thead>
          <tbody>
            {trips.map(t => (
              <tr key={t.tripId} className="border-t">
                <td className="py-2">{t.startLocation} → {t.endLocation}</td>
                <td>{t.distance} km</td>
                <td>{t.status}</td>
                <td>{t.eta ? new Date(t.eta).toLocaleString() : "—"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Layout>
  );
};

export default MyTrips;
