import DashboardPage from "./pages/DashboardPage";
import LandingPage from "./pages/LandingPage";
import DashboardPageTwo from "./pages/DashboardPageTwo";
import "./App.css";
import { Route, Routes } from "react-router-dom";
const App = () => {
  return (
    <>
      <div className="bg-zinc-900 h-screen">
        <Routes>
          <Route path="/" element={<LandingPage />} />
          {/* <Route path="/dashboard" element={<DashboardPage />} /> */}
          <Route path="/dashboard" element={<DashboardPageTwo />} />
        </Routes>
      </div>
    </>
  );
};
export default App;
