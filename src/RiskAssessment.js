import { useNavigate } from "react-router-dom";
import "./riskAssessment.css";

export default function RiskAssessment() {
  const navigate = useNavigate();
  return (
    <div className="ra-container">
      {/* Header */}
      <div className="ra-header">
        <div className="ra-icon">❤</div>
        <h1>Health Risk Assessment</h1>
        <p>Evaluate your health risks with AI-powered analysis</p>
      </div>
      {/* Cards */}
      <div className="ra-grid">
        <div className="ra-card">
          <div className="ra-card-icon red">❤</div>
          <h3>Heart Health</h3>
          <p>Assess your heart disease risk factors</p>
          <span
  className="ra-start"
  onClick={() => navigate("/risk-assessment/heart-health")}
>
  Start Assessment →
</span>
        </div>

        <div className="ra-card">
          <div className="ra-card-icon blue">📈</div>
          <h3>Diabetes Risk</h3>
          <p>Evaluate your diabetes risk level</p>
          <span>Start Assessment →</span>
        </div>

        <div className="ra-card">
          <div className="ra-card-icon purple">🧠</div>
          <h3>Mental Wellness</h3>
          <p>Check your mental wellness status</p>
          <span>Start Assessment →</span>
        </div>

        <div className="ra-card">
          <div className="ra-card-icon green">🩺</div>
          <h3>General Health</h3>
          <p>Overall health and lifestyle assessment</p>
          <span>Start Assessment →</span>
        </div>
      </div>
    </div>
  );
}