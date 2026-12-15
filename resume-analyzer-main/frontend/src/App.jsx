import { useState } from "react";
import {
  Routes,
  Route,
  useNavigate
} from "react-router-dom";

import ReportPage from "./ReportPage";
import "./App.css";

const API = `http://${window.location.hostname}:8000`;

function App() {
  const navigate = useNavigate();
  const [resumeName, setResumeName] = useState("");
  const [originalName, setOriginalName] = useState("");
  const [jobDescription, setJobDescription] = useState("");
  const [analysis, setAnalysis] = useState(null);
  const [question, setQuestion] = useState("");
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");

  // Upload resume
  async function uploadResume(e) {
    const file = e.target.files[0];

    if (!file) return;

    setUploading(true);
    setError("");
    setAnalysis(null);
    setResumeName("");
    setOriginalName("");
    setMessages([]);

    const formData = new FormData();
    formData.append("file", file);

    try {
      const response = await fetch(`${API}/upload`, {
        method: "POST",
        body: formData,
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.detail || "Upload failed");
      }

      if (!data.filename) {
        throw new Error("Backend did not return a filename");
      }

      // Store the actual filename returned by backend
      setResumeName(data.filename);
      setOriginalName(file.name);

      console.log("Stored resume:", data.filename);

    } catch (err) {
      setError(err.message);
      e.target.value = "";
    } finally {
      setUploading(false);
    }
  }

  // Analyse resume
  async function analyzeResume() {
    if (!resumeName) {
      setError("Please upload your resume first.");
      return;
    }

    setLoading(true);
    setError("");
    setAnalysis(null);

    try {
      const response = await fetch(`${API}/analyze`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          resume_name: resumeName,
          job_description: jobDescription,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.detail || "Analysis failed");
      }

      if (!data.analysis || typeof data.analysis !== "object") {
        throw new Error("Invalid analysis report format");
      }

      setAnalysis(data.analysis);
      navigate("/report");

    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  // AI Career Assistant
  async function askQuestion() {
    if (!resumeName || !question.trim()) return;

    const currentQuestion = question;

    setMessages((old) => [
      ...old,
      { role: "user", text: currentQuestion },
    ]);

    setQuestion("");
    setLoading(true);
    setError("");

    try {
      const response = await fetch(`${API}/ask`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          question: currentQuestion,
          resume_name: resumeName,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.detail || "Request failed");
      }

      setMessages((old) => [
        ...old,
        { role: "bot", text: data.answer },
      ]);

    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
  <Routes>
    <Route
      path="/report"
      element={<ReportPage analysis={analysis} />}
    />

    <Route
      path="/"
      element={
        <div className="app">

      <header>
        <h1>ResumeIQ AI</h1>
        <p>Analyse. Improve. Get Hired.</p>
      </header>

      <section className="panel">

        <h2>Resume Analysis</h2>

        <label>Upload your resume</label>

        <input
          type="file"
          accept=".pdf"
          onChange={uploadResume}
          disabled={uploading || loading}
        />

        {uploading && (
          <p style={{ color: "#6544ce" }}>
            Uploading resume... Please wait.
          </p>
        )}

        {resumeName && (
          <p style={{ color: "green" }}>
            ✓ Resume uploaded successfully: {originalName}
          </p>
        )}

        <label>Job Description (Optional)</label>

        <textarea
          placeholder="Enter your target job role..."
          value={jobDescription}
          onChange={(e) =>
            setJobDescription(e.target.value)
          }
        />

        <button
          onClick={analyzeResume}
          disabled={loading || uploading || !resumeName}
        >
          {loading ? "Analysing..." : "Analyse Resume"}
        </button>

        {error && <p className="error">{error}</p>}

      </section>

      

      <section className="panel">

        <h2>AI Career Assistant</h2>

        <div className="chat">

          {messages.length === 0 && (
            <p>Ask anything about your resume.</p>
          )}

          {messages.map((m, i) => (
            <div key={i} className={`msg ${m.role}`}>
              <p>{m.text}</p>
            </div>
          ))}

        </div>

        <div className="ask-box">

          <input
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            placeholder="What are my technical skills?"
            disabled={!resumeName || loading || uploading}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !loading && !uploading) {
                askQuestion();
              }
            }}
          />

          <button
            onClick={askQuestion}
            disabled={loading || uploading || !resumeName}
          >
            Ask AI
          </button>

        </div>

      </section>

            </div>
      }
    />
  </Routes>
  );
}

export default App;
