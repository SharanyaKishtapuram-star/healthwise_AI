require("dotenv").config();
const express = require("express");
const cors = require("cors");
const axios = require("axios");

const app = express();
app.use(cors());
app.use(express.json());

app.post("/diagnose", async (req, res) => {
  try {
    const { symptoms, duration, severity, age, gender, notes } = req.body;

    const prompt = `
You are a cautious medical AI assistant.

Patient Details:
Symptoms: ${symptoms?.join(", ")}
Duration: ${duration}
Severity: ${severity}/10
Age: ${age || "Not provided"}
Gender: ${gender || "Not provided"}
Additional Notes: ${notes || "None"}

Provide:
1. Possible Conditions
2. Explanation
3. Recommended Precautions
4. When to Consult a Doctor
5. Emergency Warning Signs

IMPORTANT:
This is not a final medical diagnosis.
`;

   const response = await axios.post(
  `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${process.env.GEMINI_API_KEY}`,
  {
    contents: [
      {
        parts: [{ text: prompt }]
      }
    ]
  }
);

    const text = response.data.candidates[0].content.parts[0].text;

    res.json({
      success: true,
      result: text
    });

  } catch (error) {
    console.error(error.response?.data || error.message);

    res.status(500).json({
      success: false,
      message: "Error generating diagnosis"
    });
  }
});

app.listen(5000, () => {
  console.log("Server running on http://localhost:5000");
});