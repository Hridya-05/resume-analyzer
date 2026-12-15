import {
  Bot,
  UserRound,
  Mail,
  BriefcaseBusiness,
  GraduationCap,
  Star,
  CheckCircle,
  Lightbulb,
  Scale,
  Trophy,
  CalendarDays,
  Download,
  CircleAlert
} from "lucide-react";

import "./ResumeReport.css";

function ResumeReport({ data }) {
  if (!data) return null;

  const score = Math.max(
    0,
    Math.min(100, Number(data.score) || 0)
  );

  const color =
    score >= 75 ? "#16a36a" :
    score >= 50 ? "#f59e0b" : "#ef4444";

  const status =
    score >= 75 ? "Strong Resume" :
    score >= 50 ? "Good Resume" :
    "Needs Improvement";

  const asList = (value) =>
    Array.isArray(value)
      ? value.filter(item => typeof item === "string")
      : [];

  return (
    <div className="resume-report">

      {/* Report Header */}

      <div className="report-header">
        <Bot size={54} />

        <div>
          <h1>Resume Analysis Report</h1>
          <p>AI-Powered Resume Evaluation</p>
        </div>

        <span className="report-date">
          <CalendarDays size={16} />
          {data.analyzed_on}
        </span>
      </div>

      {/* Candidate Details */}

      <div className="candidate-card">

        <div className="candidate-avatar">
          <UserRound size={65} />
        </div>

        <div className="candidate-details">

          <h3>
            <UserRound size={20} />
            Candidate Details
          </h3>

          <h2>{data.name || "Not mentioned"}</h2>

          <p>
            <Mail size={18} />
            {data.email || "Not mentioned"}
          </p>

          <p>
            <BriefcaseBusiness size={18} />
            Target Role: {data.target_role}
          </p>

          <p>
            <GraduationCap size={18} />
            Experience: {data.experience}
          </p>

        </div>

        {/* Circular Score */}

        <div className="score-section">

          <div
            className="score-circle"
            style={{
              background: `conic-gradient(
                ${color} ${score}%,
                #e5e7eb ${score}%
              )`
            }}
          >
            <div className="score-inner">
              <strong>{score}%</strong>
              <span>Overall Score</span>
            </div>
          </div>

        </div>

        <div className="resume-status">
          <CheckCircle size={32} color={color} />
          <h3 style={{ color }}>{status}</h3>
          <p>Based on resume content and completeness.</p>
        </div>

      </div>

      {/* Report Grid */}

      <div className="report-grid">

        {/* Skills */}

        <div className="report-card skills-card">
          <h3>
            <Star size={24} />
            Key Skills Found
          </h3>

          <div className="skill-tags">
            {asList(data.skills).map((skill, index) => (
              <span key={index}>{skill}</span>
            ))}
          </div>
        </div>

        {/* Experience */}

        <div className="report-card experience-card">
          <h3>
            <BriefcaseBusiness size={24} />
            Experience Summary
          </h3>

          <div className="experience-content">
            <h2>{data.experience}</h2>

            <p>Total Experience</p>

            <h4>Key Roles</h4>

            {asList(data.key_roles).map((role, index) => (
              <p key={index}>{role}</p>
            ))}
          </div>
        </div>

        {/* Strengths */}

        <div className="report-card strengths-card">

          <h3>
            <CheckCircle size={24} />
            Strengths
          </h3>

          <div className="report-list">

            {asList(data.strengths).map((item, index) => (
              <div className="list-item" key={index}>
                <CheckCircle size={19} color="#16a34a" />
                <span>{item}</span>
              </div>
            ))}

          </div>
        </div>

        {/* Improvements */}

        <div className="report-card improvements-card">

          <h3>
            <Lightbulb size={24} />
            Areas for Improvement
          </h3>

          <div className="report-list">

            {asList(data.improvements).map((item, index) => (
              <div className="list-item" key={index}>
                <CircleAlert size={19} color="#f59e0b" />
                <span>{item}</span>
              </div>
            ))}

          </div>
        </div>

        {/* Missing Skills */}

        <div className="report-card improvements-card">
          <h3>
            <CircleAlert size={24} />
            Recommended Skills to Learn
          </h3>

          <div className="skill-tags missing-tags">
            {asList(data.missing_skills).map((skill, index) => (
              <span key={index}>{skill}</span>
            ))}
          </div>
        </div>

        {/* Career Recommendations */}

        <div className="report-card skills-card">
          <h3>
            <BriefcaseBusiness size={24} />
            Career Recommendations
          </h3>

          <div className="skill-tags">
            {asList(data.career_recommendations).map(
              (role, index) => (
                <span key={index}>{role}</span>
              )
            )}
          </div>
        </div>

      </div>

      {/* Final Verdict */}

      <div className="verdict-card">

        <div className="verdict-content">
          <h3>
            <Scale size={28} />
            Final Verdict
          </h3>

          <p>{data.final_verdict}</p>
        </div>

        <div className="recommendation-box">
          <Trophy size={36} color="#ffd36a" />

          <div>
            <small>Recommendation</small>
            <h3>{data.recommendation}</h3>
          </div>
        </div>

      </div>

      <p className="score-disclaimer">
        This score is an estimated resume quality
        indicator, not an employer ATS result or
        guarantee of employment.
      </p>

      <button
        className="download-report"
        onClick={() => window.print()}
      >
        <Download size={20} />
        Download Report
      </button>

    </div>
  );
}

export default ResumeReport;