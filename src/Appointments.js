import React, { useState } from "react";
import BookAppointmentModal from "./BookAppointmentModal";
import "./appointments.css";



export default function Appointments() {
const [open, setOpen] = useState(false);
  return (
    <div className="ap-root">

      {/* HEADER */}
      <div className="ap-header">
        <div>
          <h1>Appointments</h1>
          <p>Manage your telemedicine and in-person visits</p>
        </div>

        <button className="ap-primary-btn">
          + Book Appointment
        </button>
      </div>

      {/* STATS */}
      <div className="ap-stats-grid">
        <div className="ap-stat-card">
          <div className="ap-icon blue">📅</div>
          <div>
            <h3>0</h3>
            <span>Upcoming</span>
          </div>
        </div>

        <div className="ap-stat-card">
          <div className="ap-icon green">🕒</div>
          <div>
            <h3>0</h3>
            <span>Completed</span>
          </div>
        </div>

        <div className="ap-stat-card">
          <div className="ap-icon purple">🎥</div>
          <div>
            <h3>0</h3>
            <span>Total</span>
          </div>
        </div>
      </div>

      {/* APPOINTMENTS LIST */}
      <div className="ap-card">
        <div className="ap-card-header">
          <div className="ap-title">
            📅 <strong>Your Appointments</strong>
          </div>

          <div className="ap-filters">
            <span className="active">All</span>
            <span>Upcoming</span>
            <span>Past</span>
            <span>Cancelled</span>
          </div>
        </div>

        <div className="ap-empty">
          <div className="ap-empty-icon">📅</div>
          <p>No appointments found</p>

          <button className="ap-outline-btn"  onClick={() => setOpen(true)}>
            Book Your First Appointment
          </button>
          {open && <BookAppointmentModal onClose={() => setOpen(false)} />}
        </div>
      </div>
      
    </div>
  );
}
