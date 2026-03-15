import React, { useState } from "react";

export default function HealthTracker() {
  const [activeTab, setActiveTab] = useState("Blood Pressure");
  const [showModal, setShowModal] = useState(false);
  const [selectedMetric, setSelectedMetric] = useState(null);
  const [source, setSource] = useState("Manual");

  /* ---------------- METRICS ---------------- */
  const metrics = [
    { name: "Blood Pressure", icon: "💓", color: "#d7bbc0ff", unit: "mmHg" },
    { name: "Heart Rate", icon: "❤️", color: "#22C55E", unit: "bpm" },
    { name: "Weight", icon: "⚖️", color: "#3730A3", unit: "kg" },
    { name: "Blood Sugar", icon: "💧", color: "#3B82F6", unit: "mg/dL" },
    { name: "Sleep", icon: "🌙", color: "#8B5CF6", unit: "hrs" },
    { name: "Steps", icon: "👣", color: "#22C55E", unit: "steps" },
    { name: "Oxygen Level", icon: "💨", color: "#2563EB", unit: "%" },
    { name: "Temperature", icon: "🌡️", color: "#F97316", unit: "°C" }
  ];

  /* ---------------- TREND TABS ---------------- */
  const tabs = metrics.map(m => m.name);

  return (
    <div style={{ padding: 40, background: "#F6F8FB", minHeight: "100vh" }}>
      
      {/* HEADER */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div>
          <h1 style={{ fontSize: 32, fontWeight: 700 }}>Health Tracker</h1>
          <p style={{ color: "#64748B", marginTop: 6 }}>
            Monitor and track your vital health metrics
          </p>
        </div>

        <button
          onClick={() => {
            setShowModal(true);
            setSelectedMetric(null);
          }}
          style={primaryBtn}
        >
          + Log Metric
        </button>
      </div>

      {/* METRIC CARDS */}
      <div style={grid4}>
        {metrics.map(m => (
          <div
            key={m.name}
            onClick={() => setActiveTab(m.name)}
            style={card}
          >
            <div style={{ ...iconBox, background: m.color }}>{m.icon}</div>
            <p style={{ marginTop: 12, fontWeight: 600 }}>{m.name}</p>
            <h3>—</h3>
            <p style={{ color: "#94A3B8" }}>No data</p>
          </div>
        ))}
      </div>

      {/* TREND ANALYSIS */}
      <div style={panel}>
        <h3>📈 Trend Analysis</h3>

        <div style={{ display: "flex", gap: 10, marginTop: 16, flexWrap: "wrap" }}>
          {tabs.map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              style={{
                ...tabBtn,
                background: activeTab === tab ? "#E7F1F0" : "#F1F5F9",
                color: activeTab === tab ? "#5f8f8b" : "#64748B"
              }}
            >
              {tab}
            </button>
          ))}
        </div>

        <div style={emptyBox}>
          No data available for <strong>{activeTab}</strong>
        </div>
      </div>

      {/* RECENT ENTRIES */}
      <div style={panel}>
        <h3>Recent Entries</h3>

        <div style={emptyBox}>
          <p>No health metrics recorded yet</p>

          <button
            onClick={() => {
              setShowModal(true);
              setSelectedMetric(null);
            }}
            style={secondaryBtn}
          >
            Log Your First Metric
          </button>
        </div>
      </div>

      {/* ================= MODAL ================= */}
      {showModal && (
        <div style={overlay}>
          <div style={modal}>

            {/* HEADER */}
            <div style={modalHeader}>
              <h2>Log Health Metric</h2>
              <span
                onClick={() => {
                  setShowModal(false);
                  setSelectedMetric(null);
                }}
                style={{ cursor: "pointer", fontSize: 22 }}
              >
                ×
              </span>
            </div>

            {/* STEP 1: METRIC SELECTION */}
            {!selectedMetric && (
              <div style={metricGrid}>
                {metrics.map(m => (
                  <div
                    key={m.name}
                    style={metricCard}
                    onClick={() => setSelectedMetric(m)}
                  >
                    <div style={{ ...iconBox, background: m.color }}>{m.icon}</div>
                    <strong>{m.name}</strong>
                  </div>
                ))}
              </div>
            )}

            {/* STEP 2: METRIC FORM */}
            {selectedMetric && (
              <>
                <div style={metricHeader}>
                  <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
                    <div style={{ ...iconBox, background: selectedMetric.color }}>
                      {selectedMetric.icon}
                    </div>
                    <strong style={{ fontSize: 18 }}>{selectedMetric.name}</strong>
                  </div>
                  <span
                    style={{ color: "#5f8f8b", cursor: "pointer" }}
                    onClick={() => setSelectedMetric(null)}
                  >
                    Change
                  </span>
                </div>

                {/* BLOOD PRESSURE SPECIAL CASE */}
                {selectedMetric.name === "Blood Pressure" ? (
                  <>
                    <label style={label}>Systolic (top number)</label>
                    <div style={inputRow}>
                      <input style={input} placeholder="Enter blood pressure" />
                      <div style={unitBox}>mmHg</div>
                    </div>

                    <label style={label}>Diastolic (bottom number)</label>
                    <div style={inputRow}>
                      <input style={input} placeholder="Enter diastolic" />
                      <div style={unitBox}>mmHg</div>
                    </div>
                  </>
                ) : (
                  <>
                    <label style={label}>Value</label>
                    <div style={inputRow}>
                      <input
                        style={input}
                        placeholder={`Enter ${selectedMetric.name.toLowerCase()}`}
                      />
                      <div style={unitBox}>{selectedMetric.unit}</div>
                    </div>
                  </>
                )}

                {/* SOURCE */}
                <label style={label}>Source</label>
                <div style={{ display: "flex", gap: 12 }}>
                  {["Manual", "Wearable", "Device"].map(s => (
                    <button
                      key={s}
                      onClick={() => setSource(s)}
                      style={{
                        ...sourceBtn,
                        background: source === s ? "#5f8f8b" : "#fff",
                        color: source === s ? "#fff" : "#1F2937"
                      }}
                    >
                      {s}
                    </button>
                  ))}
                </div>

                {/* ACTIONS */}
                <div style={actions}>
                  <button
                    style={secondaryBtn}
                    onClick={() => setShowModal(false)}
                  >
                    Cancel
                  </button>
                  <button style={saveBtn}>Save Metric</button>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

/* ================= STYLES ================= */

const grid4 = {
  display: "grid",
  gridTemplateColumns: "repeat(4, 1fr)",
  gap: 24,
  marginTop: 32
};

const card = {
  background: "#fff",
  borderRadius: 16,
  padding: 20,
  boxShadow: "0 10px 30px rgba(0,0,0,0.06)",
  cursor: "pointer"
};

const iconBox = {
  width: 44,
  height: 44,
  borderRadius: 12,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  color: "#fff",
  fontSize: 22
};

const panel = {
  background: "#fff",
  marginTop: 40,
  borderRadius: 18,
  padding: 24,
  boxShadow: "0 20px 40px rgba(0,0,0,0.06)"
};

const emptyBox = {
  height: 220,
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
  color: "#94A3B8"
};

const tabBtn = {
  padding: "8px 14px",
  borderRadius: 10,
  border: "none",
  fontWeight: 600,
  cursor: "pointer"
};

const primaryBtn = {
 background: "linear-gradient(135deg,#5f8f8b,#8FA6A4)",
  color: "#fff",
  border: "none",
  padding: "12px 18px",
  borderRadius: 10,
  fontWeight: 600,
  cursor: "pointer"
};

const secondaryBtn = {
  padding: "12px 28px",
  borderRadius: 12,
  border: "1px solid #E5E7EB",
  background: "#fff",
  fontWeight: 600,
  cursor: "pointer"
};

const overlay = {
  position: "fixed",
  inset: 0,
  background: "rgba(0,0,0,0.4)",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  zIndex: 999
};

const modal = {
  width: 760,
  background: "#fff",
  borderRadius: 16,
  padding: 24
};

const modalHeader = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  marginBottom: 24
};

const metricGrid = {
  display: "grid",
  gridTemplateColumns: "1fr 1fr",
  gap: 20
};

const metricCard = {
  border: "1px solid #E5E7EB",
  borderRadius: 14,
  padding: 20,
  display: "flex",
  alignItems: "center",
  gap: 14,
  cursor: "pointer"
};

const metricHeader = {
  background: "#F8FAFC",
  padding: 16,
  borderRadius: 14,
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  marginBottom: 20
};

const label = {
  fontWeight: 600,
  marginTop: 18,
  marginBottom: 6
};

const inputRow = {
  display: "flex",
  gap: 10
};

const input = {
  flex: 1,
  padding: "14px 16px",
  borderRadius: 12,
  border: "1px solid #E5E7EB",
  fontSize: 16
};

const unitBox = {
  padding: "14px 16px",
  borderRadius: 12,
  background: "#F1F5F9",
  fontWeight: 600,
  minWidth: 64,
  textAlign: "center"
};

const sourceBtn = {
  flex: 1,
  padding: "12px 0",
  borderRadius: 12,
  border: "1px solid #E5E7EB",
  fontWeight: 600,
  cursor: "pointer"
};

const actions = {
  display: "flex",
  justifyContent: "space-between",
  marginTop: 28
};

const saveBtn = {
  padding: "12px 28px",
  borderRadius: 12,
  border: "none",
  background: "linear-gradient(135deg,#5f8f8b,#8FA6A4)",
  color: "#fff",
  fontWeight: 600
};
