import { useState, useEffect } from "react";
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
import {
  Heart,
  Activity,
  BarChart2,
  Shield,
  Clock,
  Smartphone,
  ArrowLeft,
  Menu,
  X,
  User,
  Bell,
  Settings,
  LogOut,
  Check,
  AlertCircle,
} from "lucide-react";

export default function DashboardPageTwo() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [healthData, setHealthData] = useState(null);
  const [ecgHistory, setEcgHistory] = useState([]);

  const fetchHealthData = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5000/api/healthdata/latest"
      );
      const data = res.data;
      console.log(data);
      setHealthData(data);

      // Smooth hospital-style waveform scaling
      const thresholdMin = 800;
      const thresholdMax = 1200;
      let raw = data?.ecgValue;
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
    <div className="min-h-screen relative bg-zinc-900 text-white flex">
      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-fuchsia-500 to-indigo-600 opacity-10 pointer-events-none min-h-full z-50"></div>

      <div className="flex-1 relative z-10">
        {/* Mobile Header */}
        <header className="lg:hidden bg-zinc-800 border-b border-zinc-700 sticky top-0 z-10">
          <div className="flex items-center justify-between p-4">
            <div className="flex items-center">
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="p-2 mr-2 rounded-md hover:bg-zinc-700 transition-colors"
              >
                {isMenuOpen ? (
                  <X className="w-6 h-6" />
                ) : (
                  <Menu className="w-6 h-6" />
                )}
              </button>
              <div className="flex items-center">
                <Heart className="w-6 h-6 text-fuchsia-500" />
                <span className="ml-2 font-bold">HealthPulse</span>
              </div>
            </div>
            <div>
              <a
                href="/"
                className="p-2 rounded-md hover:bg-zinc-700 transition-colors flex items-center"
              >
                <ArrowLeft className="w-5 h-5 mr-1" />
                <span>Home</span>
              </a>
            </div>
          </div>

          {/* Mobile Menu */}
          {isMenuOpen && (
            <div className="bg-zinc-800 border-t border-zinc-700 p-4">
              <nav>
                <p className="text-xs font-semibold text-zinc-400 uppercase mb-2">
                  Navigation
                </p>
                <ul className="space-y-2 mb-4">
                  <li>
                    <a
                      href="#"
                      className="flex items-center px-4 py-2 rounded-lg bg-gradient-to-r from-fuchsia-500/20 to-indigo-600/20 text-white"
                    >
                      <Activity className="w-5 h-5 mr-3" />
                      Dashboard
                    </a>
                  </li>
                  <li>
                    <a
                      href="#"
                      className="flex items-center px-4 py-2 rounded-lg text-zinc-400 hover:bg-zinc-700 hover:text-white transition-colors"
                    >
                      <Heart className="w-5 h-5 mr-3" />
                      Vital Signs
                    </a>
                  </li>
                  <li>
                    <a
                      href="#"
                      className="flex items-center px-4 py-2 rounded-lg text-zinc-400 hover:bg-zinc-700 hover:text-white transition-colors"
                    >
                      <Clock className="w-5 h-5 mr-3" />
                      Medication
                    </a>
                  </li>
                  <li>
                    <a
                      href="#"
                      className="flex items-center px-4 py-2 rounded-lg text-zinc-400 hover:bg-zinc-700 hover:text-white transition-colors"
                    >
                      <BarChart2 className="w-5 h-5 mr-3" />
                      Reports
                    </a>
                  </li>
                </ul>

                <p className="text-xs font-semibold text-zinc-400 uppercase mb-2">
                  Settings
                </p>
                <ul className="space-y-2">
                  <li>
                    <a
                      href="#"
                      className="flex items-center px-4 py-2 rounded-lg text-zinc-400 hover:bg-zinc-700 hover:text-white transition-colors"
                    >
                      <User className="w-5 h-5 mr-3" />
                      Profile
                    </a>
                  </li>
                  <li>
                    <a
                      href="#"
                      className="flex items-center px-4 py-2 rounded-lg text-zinc-400 hover:bg-zinc-700 hover:text-white transition-colors"
                    >
                      <LogOut className="w-5 h-5 mr-3" />
                      Log Out
                    </a>
                  </li>
                </ul>
              </nav>
            </div>
          )}
        </header>

        {/* Main Content */}
        <main className="p-6">
          <div className="max-w-7xl mx-auto">
            {/* Desktop Header with Notifications */}
            <div className="hidden lg:flex justify-between items-center mb-8">
              <div>
                <h1 className="text-3xl font-bold mb-2">Health Dashboard</h1>
                <p className="text-zinc-400">
                  Welcome back! Here's your health summary for today.
                </p>
              </div>
              <div className="flex items-center space-x-4">
                <button className="p-2 bg-zinc-800 rounded-lg hover:bg-zinc-700">
                  <Bell className="w-5 h-5" />
                </button>
                <button className="p-2 bg-zinc-800 rounded-lg hover:bg-zinc-700">
                  <Settings className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Mobile Header Content */}
            <div className="lg:hidden mb-8">
              <h1 className="text-3xl font-bold mb-2">Health Dashboard</h1>
              <p className="text-zinc-400">
                Welcome back! Here's your health summary for today.
              </p>
            </div>

            {/* Stats Overview */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              <div className="bg-zinc-800 rounded-xl p-6">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <p className="text-zinc-400 text-sm">Heart Rate</p>
                    <p className="text-3xl font-bold">
                      {healthData?.bpm ? `${healthData.bpm} BPM` : "Loading..."}
                    </p>
                  </div>
                  <div className="p-2 bg-fuchsia-500/20 rounded-lg">
                    <Heart className="w-6 h-6 text-fuchsia-500" />
                  </div>
                </div>
                <div className="flex items-center text-green-500 text-sm">
                  <span>Normal Range</span>
                </div>
              </div>

              <div className="bg-zinc-800 rounded-xl p-6">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <p className="text-zinc-400 text-sm">Fall Detected</p>
                    <p className="text-3xl font-bold">
                      <span
                        className={
                          healthData?.fallDetected
                            ? "text-red-600 font-bold"
                            : "text-green-600"
                        }
                      >
                        {healthData?.fallDetected ? "Yes" : "No"}
                      </span>
                    </p>
                  </div>
                  <div className="p-2 bg-indigo-500/20 rounded-lg">
                    <Activity className="w-6 h-6 text-indigo-500" />
                  </div>
                </div>
              </div>

              <div className="bg-zinc-800 rounded-xl p-6">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <p className="text-zinc-400 text-sm">Ambient Temperature</p>
                    <p className="text-3xl font-bold">
                      {healthData?.ambientTemp
                        ? `${healthData.ambientTemp}°C`
                        : "Loading..."}
                    </p>
                  </div>
                  <div className="p-2 bg-fuchsia-500/20 rounded-lg">
                    <BarChart2 className="w-6 h-6 text-fuchsia-500" />
                  </div>
                </div>
                <div className="flex items-center text-green-500 text-sm">
                  <span>Normal Range</span>
                </div>
              </div>

              <div className="bg-zinc-800 rounded-xl p-6">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <p className="text-zinc-400 text-sm">Body Temperature</p>
                    <p className="text-3xl font-bold">
                      {healthData?.objectTemp
                        ? `${healthData.objectTemp}°C`
                        : "Loading..."}
                    </p>
                  </div>
                  <div className="p-2 bg-indigo-500/20 rounded-lg">
                    <Clock className="w-6 h-6 text-indigo-500" />
                  </div>
                </div>
                <div className="flex items-center text-green-500 text-sm">
                  <span>Normal Range</span>
                </div>
              </div>
            </div>

            {/* ECG Chart - Modified to be full width */}
            <div className="bg-zinc-800 rounded-xl p-6 mb-8 w-full">
              <h3 className="text-lg font-medium mb-4">ECG Monitoring</h3>
              <div className="w-full">
                <ResponsiveContainer width="100%" height={300}>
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
                      stroke="#FF00FF"
                      strokeWidth={2}
                      dot={false}
                      animationDuration={300}
                      isAnimationActive={true}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Medication Tracker */}
            <div className="bg-zinc-800 rounded-xl p-6 mb-8">
              <h3 className="text-lg font-medium mb-4">Medication Schedule</h3>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-zinc-700">
                      <th className="text-left py-3 px-4 font-medium text-zinc-400">
                        Medication
                      </th>
                      <th className="text-left py-3 px-4 font-medium text-zinc-400">
                        Dosage
                      </th>
                      <th className="text-left py-3 px-4 font-medium text-zinc-400">
                        Time
                      </th>
                      <th className="text-left py-3 px-4 font-medium text-zinc-400">
                        Status
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b border-zinc-700">
                      <td className="py-3 px-4">Lisinopril</td>
                      <td className="py-3 px-4">10mg</td>
                      <td className="py-3 px-4">8:00 AM</td>
                      <td className="py-3 px-4">
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-500/20 text-green-500">
                          <Check className="w-3 h-3 mr-1" /> Taken
                        </span>
                      </td>
                    </tr>
                    <tr className="border-b border-zinc-700">
                      <td className="py-3 px-4">Metformin</td>
                      <td className="py-3 px-4">500mg</td>
                      <td className="py-3 px-4">12:30 PM</td>
                      <td className="py-3 px-4">
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-yellow-500/20 text-yellow-500">
                          <AlertCircle className="w-3 h-3 mr-1" /> Due Soon
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td className="py-3 px-4">Atorvastatin</td>
                      <td className="py-3 px-4">20mg</td>
                      <td className="py-3 px-4">8:00 PM</td>
                      <td className="py-3 px-4">
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-zinc-500/20 text-zinc-400">
                          Scheduled
                        </span>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            {/* Health Tips Section - Added */}
            <div className="bg-zinc-800 rounded-xl p-6">
              <h3 className="text-lg font-medium mb-4">Daily Health Tips</h3>
              <div className="grid md:grid-cols-3 gap-4">
                <div className="p-4 bg-gradient-to-r from-fuchsia-500/10 to-indigo-600/10 rounded-lg">
                  <div className="flex items-center mb-3">
                    <Shield className="w-5 h-5 text-fuchsia-500 mr-2" />
                    <h4 className="font-medium">Hydration</h4>
                  </div>
                  <p className="text-sm text-zinc-300">
                    Remember to drink at least 8 glasses of water today. Stay
                    hydrated!
                  </p>
                </div>
                <div className="p-4 bg-gradient-to-r from-fuchsia-500/10 to-indigo-600/10 rounded-lg">
                  <div className="flex items-center mb-3">
                    <Clock className="w-5 h-5 text-indigo-500 mr-2" />
                    <h4 className="font-medium">Stress Management</h4>
                  </div>
                  <p className="text-sm text-zinc-300">
                    Take 5 minutes to practice deep breathing exercises when
                    feeling stressed.
                  </p>
                </div>
                <div className="p-4 bg-gradient-to-r from-fuchsia-500/10 to-indigo-600/10 rounded-lg">
                  <div className="flex items-center mb-3">
                    <Activity className="w-5 h-5 text-fuchsia-500 mr-2" />
                    <h4 className="font-medium">Movement</h4>
                  </div>
                  <p className="text-sm text-zinc-300">
                    Stand up and stretch every hour to improve circulation and
                    reduce fatigue.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
