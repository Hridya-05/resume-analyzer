import { useNavigate } from "react-router-dom";
import { ArrowLeft, FileText } from "lucide-react";
import ResumeReport from "./ResumeReport";
import "./ReportPage.css";

function ReportPage({ analysis }) {
  const navigate = useNavigate();

  if (!analysis) {
    return (
      <div className="empty-report">
        <FileText size={65} />

        <h2>No Resume Report Available</h2>

        <p>Please upload and analyse your resume first.</p>

        <button onClick={() => navigate("/")}>
          Back to Home
        </button>
      </div>
    );
  }

  return (
    <div className="report-page">

      <nav className="report-navbar">

        <div className="report-brand">
          ResumeIQ AI
        </div>

        <button
          className="back-button"
          onClick={() => navigate("/")}
        >
          <ArrowLeft size={20} />
          Back to Home
        </button>

      </nav>

      <main className="report-page-content">
        <ResumeReport data={analysis} />
      </main>

    </div>
  );
}

export default ReportPage;