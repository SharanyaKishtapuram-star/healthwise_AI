import React, { useState } from "react";

export default function AIDiagnosis() {
  const [step, setStep] = useState(1);

  /* ---------------- STEP 1 STATE ---------------- */
  const [selectedSymptoms, setSelectedSymptoms] = useState([]);
  const [search, setSearch] = useState("");
  const [customSymptom, setCustomSymptom] = useState("");

  /* ---------------- STEP 2 STATE ---------------- */
  const [duration, setDuration] = useState("Few Days");
  const [severity, setSeverity] = useState(5);
  const [age, setAge] = useState(0);
  const [gender, setGender] = useState("");
  const [notes, setNotes] = useState("");
  const [result, setResult] = useState("");
const [loading, setLoading] = useState(false);


  const symptoms = [
    "Headache","Fever","Cough","Fatigue","Nausea","Dizziness","Chest Pain",
    "Shortness of Breath","Joint Pain","Stomach Pain","Back Pain","Sore Throat",
    "Runny Nose","Muscle Aches","Skin Rash","Difficulty Sleeping","Anxiety",
    "Loss of Appetite","Numbness","Blurred Vision"
  ];

  const toggleSymptom = (symptom) => {
    setSelectedSymptoms((prev) =>
      prev.includes(symptom)
        ? prev.filter((s) => s !== symptom)
        : [...prev, symptom]
    );
  };

  const filteredSymptoms = symptoms.filter((s) =>
    s.toLowerCase().includes(search.toLowerCase())
  );

  /* -------- Severity Label -------- */
  const severityLabel =
    severity <= 3 ? "Low" : severity <= 6 ? "Moderate" : "High";

  const severityColor =
    severity <= 3 ? "#22C55E" : severity <= 6 ? "#F59E0B" : "#EF4444";
const handleDiagnosis = async () => {
  console.log("BUTTON CLICKED");
  try {
    setLoading(true);

    const response = await fetch("http://localhost:5000/diagnose", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      bbody: JSON.stringify({
  symptoms: selectedSymptoms,
  duration: duration,
  severity: severity,
  age: age,
  gender: gender,
  notes: notes,   // ✅ add this
}),
    });

   const data = await response.json();

if (data.success) {
  setResult(data.result);
} else {
  setResult("Something went wrong. Please try again.");
}

setStep(3);


  } catch (error) {
    console.error(error);
  } finally {
    setLoading(false);
  }
};

  return (
    <div style={{ padding: 40, background: "#F6F8FB", minHeight: "100vh" }}>

      {/* ICON */}
      <div style={{ textAlign: "center", marginBottom: 16 }}>
        <div style={iconStyle}>🧠</div>
      </div>

      <h1 style={titleStyle}>AI Health Diagnosis</h1>
      <p style={subTitleStyle}>
        Get instant AI-powered health insights based on your symptoms
      </p>

      {/* STEPS */}
      <div style={stepsWrapper}>
        <Step label="Symptoms" active={step === 1} number={1} />
        <Line />
        <Step label="Details" active={step === 2} number={2} />
        <Line />
        <Step label="Results" number={3} />
      </div>

      {/* CARD */}
      <div style={cardStyle}>

        {/* ---------------- STEP 1 ---------------- */}
        {step === 1 && (
          <>
            <h3 style={cardTitle}>
              <span style={{ color: "#8FA6A4" }}>🩺</span>
              What symptoms are you experiencing?
            </h3>

            <p style={{ color: "#64748B" }}>
              Selected Symptoms ({selectedSymptoms.length})
            </p>

            <div style={chipWrap}>
              {selectedSymptoms.map((s) => (
                <span key={s} style={chip}>
                  {s}
                  <span style={chipClose} onClick={() => toggleSymptom(s)}>×</span>
                </span>
              ))}
            </div>

            <input disabled placeholder="Select symptoms below" style={inputStyle} />

            <input
              placeholder="Search symptoms..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              style={{ ...inputStyle, marginTop: 16 }}
            />

            <h4 style={{ marginTop: 28 }}>Common Symptoms</h4>

            <div style={buttonGrid}>
              {filteredSymptoms.map((s) => (
                <button
                  key={s}
                  onClick={() => toggleSymptom(s)}
                  style={symptomBtn(selectedSymptoms.includes(s))}
                >
                  + {s}
                </button>
              ))}
            </div>

            <div style={{ display: "flex", gap: 10, marginTop: 24 }}>
              <input
                placeholder="Add custom symptom..."
                value={customSymptom}
                onChange={(e) => setCustomSymptom(e.target.value)}
                style={{ ...inputStyle, flex: 1 }}
              />
              <button
                style={addBtn}
                onClick={() => {
                  if (customSymptom.trim()) {
                    toggleSymptom(customSymptom);
                    setCustomSymptom("");
                  }
                }}
              >+</button>
            </div>

            <div style={{ textAlign: "right", marginTop: 30 }}>
              <button style={primaryBtn} onClick={() => setStep(2)}>
                Continue →
              </button>
            </div>
          </>
        )}

        {/* ---------------- STEP 2 ---------------- */}
        {step === 2 && (
          <>
            <h3 style={cardTitle}>✨ Additional Details</h3>

            <p>How long have you had these symptoms?</p>
            <div style={buttonGrid}>
              {["Today","Few Days","About a Week","Over a Week"].map((d) => (
                <button
                  key={d}
                  onClick={() => setDuration(d)}
                  style={durationBtn(d === duration)}
                >
                  {d}
                </button>
              ))}
            </div>

            <p style={{ marginTop: 24 }}>
              Severity Level: {severity}/10 —{" "}
              <strong style={{ color: severityColor }}>{severityLabel}</strong>
            </p>

            <input
              type="range"
              min="1"
              max="10"
              value={severity}
              onChange={(e) => setSeverity(e.target.value)}
              style={{ width: "100%" }}
            />

            {/* AGE & GENDER */}
            <div style={{ display: "flex", gap: 20, marginTop: 24 }}>
              <div style={{ flex: 1 }}>
  <label
    style={{
      fontWeight: 600,
      marginBottom: 6,
      display: "block",
      color: "#0F172A",
    }}
  >
    Age (optional)
  </label>

  <input
    type="number"
    min="0"
    placeholder="Enter your age"
    value={age === 0 ? "" : age}
    onChange={(e) => setAge(Number(e.target.value))}
    style={{
      width: "100%",
      padding: "14px 16px",
      borderRadius: 16,
      border: "2px solid #788d8b",
      outline: "none",
      fontSize: 18,
    }}
  />
</div>

              <div style={{ flex: 1 }}>
                <label style={label}>Gender (optional)</label>
                <select value={gender} onChange={(e) => setGender(e.target.value)} style={inputStyle}>
                  <option value="">Select gender</option>
                  <option>Male</option>
                  <option>Female</option>
                  <option>Other</option>
                </select>
              </div>
            </div>

            <textarea
              placeholder="Any other relevant information..."
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              style={{ ...inputStyle, height: 100, marginTop: 20 }}
            />

           <div style={{ display: "flex", justifyContent: "space-between", marginTop: 30 }}>
  <button
    style={secondaryBtn}
    onClick={() => setStep(1)}
  >
    Back
  </button>

  <button
    style={primaryBtn}
    onClick={handleDiagnosis}
  >
    {loading ? "Analyzing..." : "Get Diagnosis ✨"}
  </button>
</div>

          </>
        )}
        
{/* ---------------- STEP 3 ---------------- */}
{step === 3 && (
  <>
    <h3 style={cardTitle}>🧾 AI Diagnosis Result</h3>

    <div
      style={{
        marginTop: 20,
        padding: 20,
        borderRadius: 12,
       background: "#E7F1F0",
      color:"#1F3F3C",
        whiteSpace: "pre-line"
      }}
    >
      {loading ? "Analyzing..." : result}
    </div>

    <div style={{ marginTop: 30 }}>
      <button
        style={secondaryBtn}
        onClick={() => setStep(1)}
      >
        Start Over
      </button>
    </div>
  </>
)}

      </div>
    </div>
  );
}

/* ---------------- STYLES ---------------- */

const iconStyle = {
  width: 64, height: 64, borderRadius: 16,
 background: "linear-gradient(135deg,#5f8f8b,#8FA6A4)",
  display: "flex", alignItems: "center", justifyContent: "center",
  color: "#fff", fontSize: 32
};

const titleStyle = { textAlign: "center", fontSize: 32, color: "#0F172A" };
const subTitleStyle = { textAlign: "center", color: "#64748B", marginBottom: 30 };

const stepsWrapper = { display: "flex", justifyContent: "center", alignItems: "center", gap: 16, marginBottom: 30 };

const Step = ({ label, active, number }) => (
  <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
    <div style={{
      width: 36, height: 36, borderRadius: "50%",
      background: active ? "#5f8f8b" : "#E5E7EB",
      color: active ? "#fff" : "#273c5a",
      display: "flex", alignItems: "center", justifyContent: "center",
      fontWeight: 700
    }}>{number}</div>
    <strong style={{ color: active ? "#0F172A" : "#94A3B8" }}>{label}</strong>
  </div>
);

const Line = () => <div style={{ width: 60, height: 2, background: "#E5E7EB" }} />;

const cardStyle = {
  background: "#fff",
  borderRadius: 18,
  padding: 30,
  maxWidth: 1000,
  margin: "0 auto",
  boxShadow: "0 20px 50px rgba(0,0,0,0.06)"
};

const cardTitle = { display: "flex", gap: 10, alignItems: "center" };
const chipWrap = { display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 12 };

const chip = {
  display: "flex", alignItems: "center", gap: 8,
  padding: "6px 14px", borderRadius: 20,
  background: "#E7F1F0", color: "#5f8f8b"
};

const chipClose = { cursor: "pointer", fontWeight: 700 };

const inputStyle = {
  width: "100%", padding: "14px 16px",
  borderRadius: 12, border: "1px solid #E2E8F0"
};

const label = { fontWeight: 600, marginBottom: 6, display: "block" };

const ageBtn = {
  width: 44,
  borderRadius: 12,
  border: "1px solid #E2E8F0",
  background: "#fff",
  fontSize: 20,
  cursor: "pointer"
};

const buttonGrid = { display: "flex", flexWrap: "wrap", gap: 10 };

const symptomBtn = (active) => ({
  padding: "8px 14px",
  borderRadius: 10,
  border: active ? "2px solid #5f8f8b" : "1px solid #E2E8F0",
background: active ? "#E7F1F0" : "#fff",
  cursor: "pointer"
});

const durationBtn = (active) => ({
  padding: "10px 18px",
  borderRadius: 12,
  border: active ? "2px solid #5f8f8b" : "1px solid #E2E8F0",
background: active ? "#E7F1F0" : "#fff",
  fontWeight: 600
});

const addBtn = {
  width: 48, borderRadius: 12, border: "1px solid #E2E8F0",
  fontSize: 22, cursor: "pointer"
};

const primaryBtn = {
  background: "linear-gradient(135deg,#5f8f8b,#8FA6A4)",
  color: "#fff", padding: "12px 28px",
  borderRadius: 12, border: "none", fontWeight: 600
};

const secondaryBtn = {
  padding: "12px 28px",
  borderRadius: 12,
  border: "1px solid #E2E8F0",
  background: "#fff"
};
