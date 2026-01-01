import React from "react";
import { useNavigate } from "react-router-dom";
import "./dashboard.css";

/* ICONS (exact style, all defined) */
const Icons = {
  Home: () => (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
      <path
        d="M3 10.5L12 3l9 7.5V21a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1v-10.5z"
        stroke="#5B6EF5"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    </svg>
  ),

  Stethoscope: () => (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
      <path d="M6 3v5a6 6 0 0 0 12 0V3" stroke="#6D7CFF" strokeWidth="1.6" />
      <circle cx="12" cy="16" r="4" stroke="#6D7CFF" strokeWidth="1.6" />
    </svg>
  ),

  Pulse: () => (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
      <path
        d="M3 12h4l2-4 3 8 2-3h4"
        stroke="#22C55E"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  ),

  Calendar: () => (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
      <rect x="3" y="5" width="18" height="16" rx="2" stroke="#8B5CF6" strokeWidth="1.6" />
      <path d="M8 3v4M16 3v4" stroke="#8B5CF6" strokeWidth="1.6" />
    </svg>
  ),

  Article: () => (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
      <rect x="4" y="3" width="16" height="18" rx="2" stroke="#64748B" strokeWidth="1.6" />
      <path d="M8 7h8M8 11h8M8 15h5" stroke="#64748B" strokeWidth="1.6" />
    </svg>
  ),

  Heart: () => (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
      <path
        d="M12 21s-7-4.35-9-7.1C-0.05 10.6 3.4 5 8.5 6.6
           10 7.2 12 9.3 12 9.3s2-2.1 3.5-2.7
           C20.6 5 24.05 10.6 21 13.9
           19 16.65 12 21 12 21z"
        stroke="#EC4899"
        strokeWidth="1.6"
        fill="none"
      />
    </svg>
  ),

  TrendUp: () => (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
      <path
        d="M3 17l6-6 4 4 7-7"
        stroke="#E11D48"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path d="M17 3h4v4" stroke="#E11D48" strokeWidth="1.6" />
    </svg>
  ),
};

export default function Dashboard() {
  const navigate = useNavigate();

  const user = {
    name: "Sharanya",
    email: "sharanyakishtapuram@gmail.com",
    initial: "S",
  };

  return (
    <div className="dw-root">

      {/* SIDEBAR */}
      <aside className="dw-sidebar">
        <div>
          <div className="dw-brand">
            <div className="dw-logo">♡</div>
            <div>
              <div className="dw-title">HealthAI</div>
              <div className="dw-sub">SMART DIAGNOSTICS</div>
            </div>
          </div>

          <nav className="dw-nav">
            <div className="dw-nav-item active">Dashboard</div>
            <div className="dw-nav-item" onClick={() => navigate("/ai-diagnosis")}>
              AI Diagnosis
            </div>
            <div
  className="dw-nav-item"
  onClick={() => navigate("/health-tracker")}
>
  Health Tracker
</div>

           <div
  className="dw-nav-item"
  onClick={() => navigate("/appointments")}
>
  Appointments
</div>

            <div className="dw-nav-item">Health Articles</div>
           <div
  className="dw-nav-item"
  onClick={() => navigate("/risk-assessment")}
>
  Risk Assessment
</div>

          </nav>
        </div>

        <div className="dw-sidebar-footer">
          <div className="dw-avatar">{user.initial}</div>
          <div>
            <div className="dw-user-name">{user.name}</div>
            <div className="dw-user-email">{user.email}</div>
          </div>
        </div>
      </aside>

      {/* MAIN */}
      <main className="dw-main">

        {/* TOP BAR */}
        <header className="dw-topbar">
          <input className="dw-search" placeholder="Search anything..." />
          <div className="dw-profile">{user.initial}</div>
        </header>

        {/* BANNER */}
        <section className="dw-banner">
          <h2>Welcome back, {user.name}! 👋</h2>
          <p>
            Your AI-powered health companion is ready to help. Check your health
            score, get AI diagnoses, and manage your wellness journey.
          </p>
        </section>

        {/* QUICK ACTIONS */}
        <h3 className="dw-section-title">Quick Actions</h3>
        <div className="dw-quick-grid">

          <div className="dw-card">
            <div className="dw-icon"><Icons.Stethoscope /></div>
            <h4>AI Symptom Check</h4>
            <p>Get instant AI-powered diagnosis</p>
            <span onClick={() => navigate("/ai-diagnosis")}>Start →</span>
          </div>

          <div className="dw-card">
            <div className="dw-icon"><Icons.Pulse /></div>
            <h4>Log Vitals</h4>
            <p>Track your health metrics</p>
            <span onClick={() => navigate("/health-tracker")}>Start →</span>

          </div>

          <div className="dw-card">
            <div className="dw-icon"><Icons.Calendar /></div>
            <h4>Book Appointment</h4>
            <p>Schedule telemedicine visit</p>
            <span onClick={() => navigate("/appointments")}>Start →</span>

          </div>

          <div className="dw-card">
            <div className="dw-icon"><Icons.Heart /></div>
            <h4>Risk Assessment</h4>
            <p>Evaluate your health risks</p>
            <span onClick={() => navigate("/risk-assessment")}>
  Start →
</span>
          </div>

        </div>

        {/* STATS */}
        <div className="dw-stats-grid">
          <div className="dw-stat"><Icons.Pulse /> <strong>0</strong><span>Health Records</span></div>
          <div className="dw-stat"><Icons.Calendar /> <strong>0</strong><span>Appointments</span></div>
          <div className="dw-stat"><Icons.Stethoscope /> <strong>0</strong><span>Diagnoses</span></div>
          <div className="dw-stat"><Icons.TrendUp /> <strong>1</strong><span>Metrics Logged</span></div>
        </div>

        {/* BOTTOM SECTION */}
        <div className="dw-bottom-grid">

          {/* HEALTH SCORE */}
          <div className="dw-large-card">
            <h4 className="dw-large-title">Your Health Score</h4>

            <div className="dw-donut">
              <svg className="circular-chart" viewBox="0 0 36 36">
                <path
                  className="circle-bg"
                  d="M18 2.0845
                     a 15.9155 15.9155 0 0 1 0 31.831
                     a 15.9155 15.9155 0 0 1 0 -31.831"
                />
                <path
                  className="circle"
                  strokeDasharray="100, 100"
                  d="M18 2.0845
                     a 15.9155 15.9155 0 0 1 0 31.831
                     a 15.9155 15.9155 0 0 1 0 -31.831"
                />
                <text x="18" y="20.5" className="chart-text">100</text>
              </svg>

              <div className="dw-score-label">Health Score</div>
            </div>

            <p className="dw-score-sub">
              Based on your recent health metrics
            </p>
          </div>

          {/* RECENT ACTIVITY */}
          <div className="dw-large-card center">
            <h4 className="dw-large-title">Recent Activity</h4>
            <div className="dw-empty">No recent activity</div>
          </div>

          {/* UPCOMING APPOINTMENTS */}
          <div className="dw-large-card center">
            <div className="dw-appointments-header">
              <h4 className="dw-large-title">Upcoming Appointments</h4>
              <span
  className="dw-view-all"
  onClick={() => navigate("/appointments")}
>
  View All
</span>

            </div>

            <div className="dw-calendar-icon">
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none">
                <rect x="3" y="5" width="18" height="16" rx="2" stroke="#CBD5E1" strokeWidth="1.6" />
                <path d="M16 3v4M8 3v4" stroke="#CBD5E1" strokeWidth="1.6" />
              </svg>
            </div>

            <p className="dw-muted">No upcoming appointments</p>
            <button
  className="dw-book-btn"
  onClick={() => navigate("/appointments")}
>
  Book Appointment
</button>

          </div>

        </div>

      </main>
    </div>
  );
}
