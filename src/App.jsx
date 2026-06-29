import { BrowserRouter, Routes, Route } from "react-router-dom";

import LandingPage from "./pages/LandingPage";
import LoginPage from "./pages/LoginPage";
import DashboardPage from "./pages/DashboardPage";
import DataSantriPage from "./pages/DataSantriPage";
import InputHafalanPage from "./pages/InputHafalanPage";
import MonitoringPage from "./pages/MonitoringPage";
import LaporanPage from "./pages/LaporanPage";
import ProfilePage from "./pages/ProfilePage";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/data-santri" element={<DataSantriPage />} />
        <Route path="/input-hafalan" element={<InputHafalanPage />} />
        <Route path="/monitoring" element={<MonitoringPage />} />
        <Route path="/laporan" element={<LaporanPage />} />
        <Route path="/profile" element={<ProfilePage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;