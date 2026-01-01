import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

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
        <Route path="/" element={<Dashboard />} />
        <Route path="/ai-diagnosis" element={<AIDiagnosis />} />
        <Route path="/health-tracker" element={<HealthTracker />} />
        <Route path="/appointments" element={<Appointments />} />
        <Route path="/risk-assessment" element={<RiskAssessment />} />
        <Route
          path="/risk-assessment/heart-health"
          element={<HeartHealthAssessment />}
        />
      
      </Routes>
    </Router>
  );
}
