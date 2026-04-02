import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { LightboxProvider } from "./context/LightBoxContext";
import Navbar from "./components/NavBar";
import SkillPassbook from "./pages/SkillPassbook";
import SurakshitMazdoor from "./pages/SurakshitMazdoor";

export default function App() {
  return (
    <LightboxProvider>
      <Router>
        <div className="min-h-screen text-slate-800 selection:bg-blue-200 selection:text-blue-900">
          <Navbar />
          <Routes>
            <Route path="/" element={<SkillPassbook />} />
            <Route path="/surakshit-mazdoor" element={<SurakshitMazdoor />} />
          </Routes>

          <footer className="border-t border-slate-200 bg-white py-8 text-center text-slate-500 font-medium text-sm">
            <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-4">
              <p>© 2026 Skill Passbook & Surakshit Mazdoor</p>
              <p>Recognising skills and restoring dignity to labour.</p>
            </div>
          </footer>
        </div>
      </Router>
    </LightboxProvider>
  );
}
