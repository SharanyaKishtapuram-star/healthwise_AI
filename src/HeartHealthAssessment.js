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
    options: [
      "Daily",
      "3-4 times/week",
      "1-2 times/week",
      "Rarely",
      "Never",
    ],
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
  const total = questions.length;

  return (
    <div className="ra-question-page">
      <h1>Health Risk Assessment</h1>
      <p>Evaluate your health risks with AI-powered analysis</p>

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
          />
        </div>

        <h2>{questions[step].question}</h2>

        {questions[step].type === "input" ? (
          <input className="ra-input" placeholder="Enter your answer" />
        ) : (
          <div className="ra-options">
            {questions[step].options.map((opt) => (
              <div key={opt} className="ra-option">
                {opt}
              </div>
            ))}
          </div>
        )}

        <div className="ra-actions">
          {step > 0 && (
            <button onClick={() => setStep(step - 1)}>← Back</button>
          )}

          {step < total - 1 ? (
            <button className="primary" onClick={() => setStep(step + 1)}>
              Next →
            </button>
          ) : (
            <button className="primary">Get Results →</button>
          )}
        </div>
      </div>
    </div>
  );
}
