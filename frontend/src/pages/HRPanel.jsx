import React, { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import LeaveRequestCard from "../components/LeaveRequestCard";

const HRPanel = () => {
  const { role, token } = useAuth();
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [actionMessage, setActionMessage] = useState("");

  // Task 2: HRPanel route must verify role === 'hr' before rendering
  if (role !== "hr" && role !== "manager") {
    return (
      <div className="container" style={{ textAlign: "center", marginTop: "4rem" }}>
        <div className="glass-card" style={{ borderColor: "#DC3545" }}>
          <h2 style={{ color: "#DC3545", marginBottom: "1rem" }}>🚫 Access Denied</h2>
          <p style={{ color: "var(--text-muted)" }}>
            The HR Panel requires HR privileges. Your current role is <strong>{role || "guest"}</strong>.
          </p>
        </div>
      </div>
    );
  }

  const fetchAllRequests = async () => {
    setLoading(true);
    try {
      // In this backend, we can query requests
      const res = await fetch("http://localhost:5000/api/v1/leaves/my", {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok) throw new Error("Failed to fetch leave requests.");
      const data = await res.json();
      setRequests(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (token) {
      fetchAllRequests();
    }
  }, [token]);

  const handleStatusUpdate = async (id, newStatus) => {
    try {
      setActionMessage("");
      const res = await fetch(`http://localhost:5000/api/v1/leaves/${id}/status`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ status: newStatus }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || "Failed to update status.");
      }

      setActionMessage(`Leave request successfully marked as ${newStatus}!`);
      // Refresh list
      setRequests((prev) =>
        prev.map((req) => (req._id === id ? { ...req, status: newStatus } : req))
      );
    } catch (err) {
      alert("Error: " + err.message);
    }
  };

  return (
    <div className="container">
      <div className="page-header">
        <div>
          <h1 className="page-title">HR & Manager Administration Panel</h1>
          <p className="page-subtitle">Review, approve, or reject employee leave applications</p>
        </div>
      </div>

      {actionMessage && (
        <div style={{ background: "rgba(40,167,69,0.2)", border: "1px solid #28A745", color: "#d4edda", padding: "1rem", borderRadius: "8px", marginBottom: "1rem" }}>
          {actionMessage}
        </div>
      )}

      {loading ? (
        <div className="spinner-container">
          <div className="spinner"></div>
          <span>Loading leave requests...</span>
        </div>
      ) : error ? (
        <div className="alert-error">{error}</div>
      ) : requests.length === 0 ? (
        <div className="glass-card" style={{ textAlign: "center", padding: "3rem" }}>
          <p style={{ color: "var(--text-muted)" }}>No leave requests available to display.</p>
        </div>
      ) : (
        <div className="cards-grid">
          {requests.map((request) => (
            <div key={request._id} style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
              <LeaveRequestCard
                fromDate={request.fromDate}
                toDate={request.toDate}
                days={request.days}
                leaveType={request.leaveTypeId}
                reason={request.reason}
                status={request.status}
              />
              <div style={{ display: "flex", gap: "0.5rem", marginTop: "0.25rem" }}>
                <button
                  onClick={() => handleStatusUpdate(request._id, "approved")}
                  className="btn-success"
                  style={{ flex: 1 }}
                >
                  ✓ Approve
                </button>
                <button
                  onClick={() => handleStatusUpdate(request._id, "rejected")}
                  className="btn-danger"
                  style={{ flex: 1 }}
                >
                  ✕ Reject
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default HRPanel;
