import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../../services/api";
import DescriptionIcon from "@mui/icons-material/Description";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import WarningAmberIcon from "@mui/icons-material/WarningAmber";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline";

const AddReport = () => {
  const { appointmentId } = useParams();
  const navigate = useNavigate();
  const [diagnosis, setDiagnosis] = useState("");
  const [testRecommended, setTestRecommended] = useState("");
  const [remarks, setRemarks] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (!diagnosis.trim()) {
      const msg = "Diagnosis is required";
      setError(msg);
      setTimeout(() => setError(""), 4000);
      return;
    }

    setSubmitting(true);
    try {
      const payload = {
        diagnosis: diagnosis.trim(),
        testRecommended: testRecommended.trim(),
        remarks: remarks.trim(),
      };
      console.log("Sending report data:", { appointmentId, payload });
      const response = await api.post(`/reports/${appointmentId}`, payload);
      console.log("Report response:", response.data);
      setSuccess("Report added successfully!");
      setTimeout(() => navigate("/doctor/queue"), 1500);
    } catch (err) {
      console.error("Report error:", err);
      console.error("Error response data:", err.response?.data);
      const errorMsg = err.response?.data?.message || err.message || "Failed to add report";
      const fullError = `${errorMsg} (Status: ${err.response?.status || 'unknown'})`;
      setError(fullError);
      setTimeout(() => setError(""), 4000);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <h1><DescriptionIcon style={{ verticalAlign: "middle", marginRight: 8 }} />Add Report</h1>
          <p>Appointment #{appointmentId}</p>
        </div>
        <button className="btn btn-secondary" onClick={() => navigate("/doctor/queue")}>
          <ArrowBackIcon fontSize="small" /> Back
        </button>
      </div>

      <div className="card" style={{ maxWidth: 600 }}>
        {error && <div className="alert alert-error"><WarningAmberIcon fontSize="small" /> {error}</div>}
        {success && <div className="alert alert-success"><CheckCircleOutlineIcon fontSize="small" /> {success}</div>}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Diagnosis *</label>
            <textarea
              className="form-textarea"
              placeholder="e.g. Viral Fever"
              value={diagnosis}
              onChange={(e) => setDiagnosis(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label className="form-label">Test Recommended</label>
            <input
              className="form-input"
              placeholder="e.g. Blood Test"
              value={testRecommended}
              onChange={(e) => setTestRecommended(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label className="form-label">Remarks</label>
            <textarea
              className="form-textarea"
              placeholder="e.g. Rest for 3 days"
              value={remarks}
              onChange={(e) => setRemarks(e.target.value)}
            />
          </div>

          <button type="submit" className="btn btn-primary btn-block" disabled={submitting}>
            {submitting ? "Saving..." : "Save Report"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddReport;
