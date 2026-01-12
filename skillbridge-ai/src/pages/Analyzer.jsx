import { useState } from "react";

export default function Analyzer() {
  const [resume, setResume] = useState("");
  const [role, setRole] = useState("Frontend Developer");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);

  const analyze = async () => {
    if (!resume) {
      alert("Paste resume first");
      return;
    }

    setLoading(true);
    setResult("");

    try {
      const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash-latest:generateContent?key=${import.meta.env.VITE_GEMINI_API_KEY}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            contents: [
              {
                parts: [
                  {
                    text: `
You are a senior technical recruiter.

Analyze the resume for the role of ${role}.

Return your response EXACTLY in this format:

CAREER READINESS SCORE (0-100):
HIRING VERDICT (Hire / Shortlist / Reject):

WHY THIS DECISION:
- Point 1
- Point 2
- Point 3

STRONG SKILLS:
- Skill list

WEAK / MISSING SKILLS:
- Skill list

30-DAY IMPROVEMENT PLAN:
Week 1:
Week 2:
Week 3:
Week 4:

Resume:
${resume}
                    `,
                  },
                ],
              },
            ],
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        console.error("Gemini API error:", data);
        setResult("AI request failed. Check console.");
      } else {
        setResult(data.candidates[0].content.parts[0].text);
      }
    } catch (error) {
      console.error("Network error:", error);
      setResult("Network error occurred.");
    }

    setLoading(false);
  };

  return (
    <section className="page">
      <h1>Resume Analyzer</h1>

      <select value={role} onChange={(e) => setRole(e.target.value)}>
        <option>Frontend Developer</option>
        <option>Backend Developer</option>
        <option>Full Stack Developer</option>
        <option>Data Analyst</option>
      </select>

      <textarea
        placeholder="Paste resume here..."
        value={resume}
        onChange={(e) => setResume(e.target.value)}
      />

      <button onClick={analyze} disabled={loading}>
        {loading ? "Analyzing..." : "Run AI Evaluation"}
      </button>

      {result && <pre>{result}</pre>}
    </section>
  );
}
