import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
  Label,
} from "recharts";

function DashboardPage() {
  const [healthData, setHealthData] = useState(null);
  const [ecgHistory, setEcgHistory] = useState([]);

  const fetchHealthData = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5000/api/healthdata/latest"
      );
      const data = res.data;
      setHealthData(data);

      // Smooth hospital-style waveform scaling
      const thresholdMin = 800;
      const thresholdMax = 1200;
      let raw = data.ecgValue;
      let scaled = Math.min(Math.max(raw, thresholdMin), thresholdMax);
      scaled =
        ((scaled - thresholdMin) / (thresholdMax - thresholdMin)) * 1000 + 1500;

      setEcgHistory((prev) => {
        const updated = [
          ...prev,
          { time: new Date().toLocaleTimeString(), ecg: scaled },
        ];
        return updated.length > 100 ? updated.slice(-100) : updated;
      });
    } catch (error) {
      console.error("Error fetching health data:", error);
    }
  };

  useEffect(() => {
    fetchHealthData();
    const interval = setInterval(fetchHealthData, 1000); // update every second
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center p-6">
      <h1 className="text-3xl font-bold text-blue-700 mb-6">
        🩺 IoT Health Monitoring Dashboard
      </h1>

      {healthData ? (
        <>
          <div className="bg-white shadow-xl rounded-2xl p-6 w-full max-w-md mb-8">
            <p className="mb-2">
              <span className="font-semibold">ECG Value:</span>{" "}
              {healthData.ecgValue}
            </p>
            <p className="mb-2">
              <span className="font-semibold">Heart Rate:</span>{" "}
              {healthData.bpm} BPM
            </p>
            <p className="mb-2">
              <span className="font-semibold">Fall Detected:</span>{" "}
              <span
                className={
                  healthData.fallDetected
                    ? "text-red-600 font-bold"
                    : "text-green-600"
                }
              >
                {healthData.fallDetected ? "⚠️ Yes" : "✅ No"}
              </span>
            </p>
            <p className="mb-2">
              <span className="font-semibold">Ambient Temp:</span>{" "}
              {healthData.ambientTemp} °C
            </p>
            <p className="mb-2">
              <span className="font-semibold">Body Temp:</span>{" "}
              {healthData.objectTemp} °C
            </p>
            <p className="text-sm text-gray-500 mt-4">
              📅 Last Updated: {new Date(healthData.createdAt).toLocaleString()}
            </p>
          </div>

          <div className="w-full max-w-4xl bg-white p-4 rounded-xl shadow-lg">
            <h2 className="text-xl font-semibold text-gray-700 mb-4">
              📉 ECG Real-time Graph
            </h2>
            <ResponsiveContainer width="100%" height={200}>
              <LineChart data={ecgHistory}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis
                  dataKey="time"
                  interval="preserveStartEnd"
                  tick={{ fontSize: 10 }}
                >
                  <Label
                    value="Time"
                    offset={-5}
                    position="insideBottom"
                    style={{ fontSize: 12 }}
                  />
                </XAxis>
                <YAxis
                  domain={[1400, 2600]}
                  tick={{ fontSize: 10 }}
                  tickCount={6}
                >
                  <Label
                    value="ECG Value"
                    angle={-90}
                    position="insideLeft"
                    style={{ textAnchor: "middle", fontSize: 12 }}
                  />
                </YAxis>
                <Tooltip />
                <Line
                  type="monotone"
                  dataKey="ecg"
                  stroke="#ef4444"
                  strokeWidth={2}
                  dot={false}
                  animationDuration={300}
                  isAnimationActive={true}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </>
      ) : (
        <p className="text-gray-600">Loading data...</p>
      )}
    </div>
  );
}

export default DashboardPage;
