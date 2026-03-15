import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Login from "./login";
import Dashboard from "./Dashboard";
import HealthTracker from "./HealthTracker";
import AIDiagnosis from "./AIDiagnosis";
import Appointments from "./Appointments";
import RiskAssessment from "./RiskAssessment";
import HeartHealthAssessment from "./HeartHealthAssessment";

export default function App() {
  return (
    <Router>
      <Routes>
        {/* ✅ LOGIN FIRST */}
        <Route path="/" element={<Login />} />

        {/* ✅ MAIN APP ROUTES */}
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/ai-diagnosis" element={<AIDiagnosis />} />
        <Route path="/health-tracker" element={<HealthTracker />} />
        <Route path="/appointments" element={<Appointments />} />
        <Route path="/risk-assessment" element={<RiskAssessment />} />
        <Route
          path="/risk-assessment/heart-health"
          element={<HeartHealthAssessment />}
        />
      </Routes>
    </Router>
  );
}
