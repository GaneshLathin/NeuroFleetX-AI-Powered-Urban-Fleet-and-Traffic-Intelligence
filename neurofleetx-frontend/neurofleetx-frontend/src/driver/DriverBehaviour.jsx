import { useEffect, useState } from "react";
import Layout from "../components/Layout";
import { AI } from "../api/aiApi";

const DriverBehavior = () => {
  const [score, setScore] = useState(null);
  const tokenObj = JSON.parse(localStorage.getItem("jwtToken") || "null");
  const driverId = tokenObj?.userId ?? null;

  useEffect(() => {
    // For demo, pick tripId param 1. Ideally pass trip selected by driver.
    if (!driverId) return;
    AI.analyzeDriverBehavior(driverId, 1).then(r => {
      setScore(r.data.behaviorScore);
    }).catch(()=>{});
  }, [driverId]);

  return (
    <Layout>
      <h1 className="text-2xl font-semibold mb-4">Driver Behavior</h1>
      <div className="bg-white p-6 rounded shadow">
        <div className="text-lg">Behavior Score: <span className="font-bold">{score ?? "—"}</span></div>
        <p className="text-sm text-gray-500 mt-2">Higher is better. This is calculated from harsh braking, acceleration and overspeed events.</p>
      </div>
    </Layout>
  );
};

export default DriverBehavior;
