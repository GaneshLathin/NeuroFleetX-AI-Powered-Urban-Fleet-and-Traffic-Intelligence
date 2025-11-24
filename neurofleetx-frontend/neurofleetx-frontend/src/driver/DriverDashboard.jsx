import { useEffect, useState } from "react";
import Layout from "../components/Layout";
import StatsCard from "../components/StatsCard";
import { Trips } from "../api/tripApi";
import { Alerts } from "../api/alertApi";
import { AI } from "../api/aiApi";
import { MapPin, AlertTriangle, Route } from "lucide-react";

const DriverDashboard = () => {
  const [trips, setTrips] = useState([]);
  const [alerts, setAlerts] = useState([]);
  const [behavior, setBehavior] = useState(0);

  // extract user id from token if present
  const tokenObj = JSON.parse(localStorage.getItem("jwtToken") || "null");
  const driverId = tokenObj?.userId ?? null;

  useEffect(() => {
    Trips.getAll().then(r => {
      const my = r.data.filter(t => t.driver?.driverId === driverId);
      setTrips(my);
    }).catch(()=>{});

    Alerts.unresolved().then(r => setAlerts(r.data)).catch(()=>{});

    if (driverId) {
      // pick a recent trip id if available to analyze behavior
      if (trips[0]?.tripId) {
        AI.analyzeDriverBehavior(driverId, trips[0].tripId)
          .then(res => setBehavior(res.data.behaviorScore || 0))
          .catch(()=>{});
      }
    }
  }, [driverId]);

  return (
    <Layout>
      <h1 className="text-3xl font-bold mb-6">Driver Dashboard</h1>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <StatsCard title="My Trips" value={trips.length} icon={Route} />
        <StatsCard title="Unresolved Alerts" value={alerts.length} icon={AlertTriangle} />
        <StatsCard title="Nearby" value={"—"} icon={MapPin} />
        <StatsCard title="Behavior Score" value={Math.round(behavior)} icon={Route} />
      </div>

      <div className="bg-white p-6 rounded-xl shadow">
        <h2 className="font-semibold mb-4">Recent Trips</h2>
        <ul>
          {trips.map(t => (
            <li key={t.tripId} className="py-2 border-b">
              <div className="font-medium">{t.startLocation} → {t.endLocation}</div>
              <div className="text-sm text-gray-500">Distance: {t.distance} km — Status: {t.status}</div>
            </li>
          ))}
        </ul>
      </div>
    </Layout>
  );
};

export default DriverDashboard;
