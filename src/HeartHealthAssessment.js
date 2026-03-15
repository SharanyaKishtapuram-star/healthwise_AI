import React, { useState } from "react";
import "./riskAssessment.css";

const questions = [
  { question: "What is your age?", type: "input" },
  {
    question: "Do you smoke?",
    options: ["Never", "Former smoker", "Current smoker"],
  },
  {
    question: "How often do you exercise?",
    options: ["Daily", "3-4 times/week", "1-2 times/week", "Rarely", "Never"],
  },
  {
    question: "Family history of heart disease?",
    options: ["No", "Yes - distant relative", "Yes - immediate family"],
  },
  {
    question: "Do you have high blood pressure?",
    options: ["No", "Borderline", "Yes", "Unknown"],
  },
  {
    question: "Do you have high cholesterol?",
    options: ["No", "Borderline", "Yes", "Unknown"],
  },
];

export default function HeartHealthAssessment() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState({});
  const [result, setResult] = useState(null);

  const total = questions.length;
  const isAnswered = answers[step] !== undefined && answers[step] !== "";
  const handleOptionClick = (value) => {
    setAnswers({ ...answers, [step]: value });
  };

  const handleInput = (e) => {
    setAnswers({ ...answers, [step]: e.target.value });
  };

  const calculateRisk = () => {
    let score = 0;
    const age = parseInt(answers[0]);

    if (age > 45) score += 2;
    else if (age > 30) score += 1;

    if (answers[1] === "Current smoker") score += 2;
    if (answers[1] === "Former smoker") score += 1;

    if (answers[2] === "Rarely" || answers[2] === "Never") score += 2;
    if (answers[2] === "1-2 times/week") score += 1;

    if (answers[3] === "Yes - immediate family") score += 2;
    if (answers[3] === "Yes - distant relative") score += 1;

    if (answers[4] === "Yes") score += 2;
    if (answers[4] === "Borderline") score += 1;

    if (answers[5] === "Yes") score += 2;
    if (answers[5] === "Borderline") score += 1;

    if (score <= 2) setResult("Low Risk");
    else if (score <= 6) setResult("Moderate Risk");
    else setResult("High Risk");
  };

  if (result) {
    return (
      <div className="ra-question-page">
        <h1>Heart Health Result</h1>

        <div className="ra-question-card">
          <h2>{result}</h2>

          {result === "Low Risk" && (
            <p>Maintain a healthy lifestyle and regular exercise.</p>
          )}

          {result === "Moderate Risk" && (
            <p>Improve diet, exercise regularly, and monitor health.</p>
          )}

          {result === "High Risk" && (
            <p>Please consult a doctor and monitor your health closely.</p>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="ra-question-page">
      <h1>Health Risk Assessment</h1>

      <div className="ra-question-card">

        <div className="ra-top">
          <h3>Heart Health</h3>
          <span>
            Question {step + 1} of {total}
          </span>
        </div>

        <div className="ra-progress">
          <div
            className="ra-progress-fill"
            style={{ width: `${((step + 1) / total) * 100}%` }}
          ></div>
        </div>

        <h2>{questions[step].question}</h2>

        {questions[step].type === "input" ? (
          <input
            type="number"
            className="ra-input"
            placeholder="Enter age"
            value={answers[step] || ""}
            onChange={handleInput}
          />
        ) : (
          <div className="ra-options">
            {questions[step].options.map((opt) => (
              <div
                key={opt}
                className={`ra-option ${answers[step] === opt ? "active" : ""}`}
                onClick={() => handleOptionClick(opt)}
              >
                {opt}
              </div>
            ))}
          </div>
        )}

        <div className="ra-actions">
  <button
    onClick={() => setStep(step - 1)}
    disabled={step === 0}
  >
    ← Back
  </button>

  {step < total - 1 ? (
    <button
      className="primary"
      onClick={() => {
        if (!answers[step] || answers[step].toString().trim() === "") {
          return;
        }
        setStep(step + 1);
      }}
    >
      Next →
    </button>
  ) : (
    <button
      className="primary"
      onClick={() => {
        if (!answers[step] || answers[step].toString().trim() === "") {
          return;
        }
        calculateRisk();
      }}
    >
      Get Results →
    </button>
  )}
</div>

      </div>
    </div>
  );
}