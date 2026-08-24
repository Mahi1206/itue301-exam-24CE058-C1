import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const ApplyLeavePage = () => {
  const [leaveTypeId, setLeaveTypeId] = useState("");
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const [reason, setReason] = useState("");
  
  const [leaveTypes, setLeaveTypes] = useState([]);
  const [calculatedDays, setCalculatedDays] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const { token, employee } = useAuth();
  const navigate = useNavigate();

  // Fetch available leave types from backend
  useEffect(() => {
    const fetchLeaveTypes = async () => {
      try {
        const res = await fetch("http://localhost:5000/api/v1/leave-types");
        const data = await res.json();
        if (res.ok) {
          setLeaveTypes(data);
          if (data.length > 0) {
            setLeaveTypeId(data[0]._id);
          }
        }
      } catch (err) {
        console.error("Failed to load leave types:", err);
      }
    };
    fetchLeaveTypes();
  }, []);

  // Compute number of days meaningfully whenever fromDate or toDate changes
  useEffect(() => {
    if (fromDate && toDate) {
      const start = new Date(fromDate);
      const end = new Date(toDate);
      const diffTime = end.getTime() - start.getTime();
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1;
      
      if (diffDays > 0) {
        setCalculatedDays(diffDays);
        setError("");
      } else {
        setCalculatedDays(0);
        setError("To Date cannot be earlier than From Date.");
      }
    } else {
      setCalculatedDays(0);
    }
  }, [fromDate, toDate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!fromDate || !toDate || calculatedDays <= 0) {
      setError("Please select valid From and To dates.");
      return;
    }

    setLoading(true);
    setError("");
    setSuccess("");

    try {
      const res = await fetch("http://localhost:5000/api/v1/leaves", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          leaveTypeId,
          fromDate,
          toDate,
          days: calculatedDays,
          reason,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || "Failed to submit leave request.");
      }

      setSuccess("Leave request submitted successfully!");
      setTimeout(() => {
        navigate("/my-leaves");
      }, 1500);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container" style={{ maxWidth: "600px" }}>
      <div className="page-header">
        <div>
          <h1 className="page-title">Apply for Leave</h1>
          <p className="page-subtitle">Submit a new leave application</p>
        </div>
      </div>

      <div className="glass-card">
        {employee && (
          <div style={{ marginBottom: "1.25rem", padding: "0.75rem 1rem", background: "rgba(255,255,255,0.05)", borderRadius: "8px", border: "1px solid var(--border-color)", display: "flex", justifyContent: "space-between", fontSize: "0.9rem" }}>
            <span>Available Balance: <strong>{employee.leaveBalance} days</strong></span>
            <span>Department: <strong>{employee.department}</strong></span>
          </div>
        )}

        {error && <div className="alert-error">{error}</div>}
        {success && (
          <div style={{ background: "rgba(40,167,69,0.2)", border: "1px solid #28A745", color: "#d4edda", padding: "1rem", borderRadius: "8px", marginBottom: "1rem" }}>
            {success}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Leave Type</label>
            <select
              className="form-select"
              value={leaveTypeId}
              onChange={(e) => setLeaveTypeId(e.target.value)}
              required
            >
              {leaveTypes.map((type) => (
                <option key={type._id} value={type._id} style={{ background: "#0f172a" }}>
                  {type.name} (Max {type.maxDaysPerYear} days/year)
                </option>
              ))}
            </select>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
            <div className="form-group">
              <label className="form-label">From Date</label>
              <input
                type="date"
                className="form-control"
                value={fromDate}
                onChange={(e) => setFromDate(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label">To Date</label>
              <input
                type="date"
                className="form-control"
                value={toDate}
                onChange={(e) => setToDate(e.target.value)}
                required
              />
            </div>
          </div>

          {calculatedDays > 0 && (
            <div style={{ marginBottom: "1.25rem", color: "#a5b4fc", fontWeight: "600", fontSize: "0.95rem" }}>
              ⏱️ Total Leave Duration: {calculatedDays} {calculatedDays === 1 ? "day" : "days"}
            </div>
          )}

          <div className="form-group">
            <label className="form-label">Reason for Leave</label>
            <textarea
              className="form-control"
              rows="4"
              placeholder="Provide reason for leave (max 500 characters)..."
              maxLength="500"
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              required
            ></textarea>
          </div>

          <button type="submit" className="btn-primary" disabled={loading}>
            {loading ? "Submitting Request..." : "Submit Leave Application"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default ApplyLeavePage;
