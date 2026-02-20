import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import LandingPage from "./pages/LandingPage";
import DashboardPage from "./pages/DashboardPage";
import MissionSelectionPage from "./pages/MissionSelectionPage";
import CreateMissionPage from "./pages/CreateMissionPage";
import { MissionsProvider } from "./context/MissionsContext";

function App() {
  return (
    <MissionsProvider>
      <Router>
        <div className="min-h-screen bg-[#0B0B0B] text-[#F5F5F5] font-sans relative overflow-x-hidden">
          {/* Subtle Grid Background */}
          <div className="absolute inset-0 pointer-events-none z-0 grid-pattern opacity-10"></div>

          <div className="relative z-10 flex flex-col min-h-screen">
            <Navbar />
            <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
              <Routes>
                <Route path="/" element={<LandingPage />} />
                <Route path="/dashboard" element={<DashboardPage />} />
                <Route path="/missions" element={<MissionSelectionPage />} />
                <Route path="/create-mission" element={<CreateMissionPage />} />
              </Routes>
            </main>
          </div>
        </div>
      </Router>
    </MissionsProvider>
  );
}

export default App;
