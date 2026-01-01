import React, { useState } from "react";
import "./bookAppointment.css";

export default function BookAppointmentModal({ onClose }) {
  const [type, setType] = useState("telemedicine");

  return (
    <div className="ba-overlay">
      <div className="ba-modal">

        <h2>Book an Appointment</h2>

        {/* Appointment Type */}
        <div className="ba-section">
          <label>Appointment Type</label>

          <div className="ba-type-grid">
            <div
              className={`ba-type-card ${type === "telemedicine" ? "active" : ""}`}
              onClick={() => setType("telemedicine")}
            >
              <div className="ba-icon blue">🎥</div>
              <div>
                <strong>Telemedicine</strong>
                <span>Video consultation</span>
              </div>
            </div>

            <div
              className={`ba-type-card ${type === "inperson" ? "active" : ""}`}
              onClick={() => setType("inperson")}
            >
              <div className="ba-icon gray">📍</div>
              <div>
                <strong>In-Person</strong>
                <span>Visit clinic</span>
              </div>
            </div>
          </div>
        </div>

        {/* Medical Specialty */}
        <div className="ba-section">
          <label>Medical Specialty</label>
         <select>
  <option>Select a specialty</option>
  <option>General Practice</option>
  <option>Cardiology</option>
  <option>Dermatology</option>
  <option>Neurology</option>
  <option>Orthopedics</option>
  <option>Pediatrics</option>
  <option>Psychiatry</option>
  <option>Gynecology</option>
</select>

        </div>

        {/* Preferred Doctor */}
        <div className="ba-section">
          <label>Preferred Doctor (optional)</label>
          <input placeholder="Choose a Doctor" />
        </div>

        {/* Date & Time */}
        <div className="ba-row">
          <div className="ba-section">
            <label>Date</label>
            <input type="date" />
          </div>

          <div className="ba-section">
            <label>Time</label>
            <select>
  <option>Select time</option>
  <option>09:00 AM</option>
  <option>09:30 AM</option>
  <option>10:00 AM</option>
  <option>10:30 AM</option>
  <option>11:00 AM</option>
  <option>11:30 AM</option>
  <option>02:00 PM</option>
  <option>02:30 PM</option>
  <option>03:00 PM</option>
  <option>03:30 PM</option>
  <option>04:00 PM</option>
</select>

          </div>
        </div>

        {/* Reason */}
        <div className="ba-section">
          <label>Reason for Visit</label>
          <textarea placeholder="Briefly describe your symptoms or reason for the appointment..." />
        </div>

        {/* Actions */}
        <div className="ba-actions">
          <button className="ba-cancel" onClick={onClose}>
            Cancel
          </button>
          <button className="ba-primary">
            Book Appointment
          </button>
        </div>

      </div>
    </div>
  );
}
