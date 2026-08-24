import React, { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import LeaveRequestCard from "../components/LeaveRequestCard";

const MyLeavesPage = () => {
  const { employee, token } = useAuth();

  // Task 4: Maintain three states: leaves, loading, and error
  const [leaves, setLeaves] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Task 4: Client-side status filter dropdown
  const [filter, setFilter] = useState("All");

  // Task 4: Fetch leaves on component mount using useEffect
  useEffect(() => {
    const fetchMyLeaves = async () => {
      setLoading(true);
      setError("");

      try {
        const response = await fetch("http://localhost:5000/api/v1/leaves/my", {
          method: "GET",
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        });

        if (!response.ok) {
          throw new Error("Failed to load your leave history.");
        }

        const data = await response.json();
        setLeaves(data);
      } catch (err) {
        // Task 4: Display "Failed to load your leave history." if non-200 status or error
        setError("Failed to load your leave history.");
      } finally {
        setLoading(false);
      }
    };

    if (token) {
      fetchMyLeaves();
    }
  }, [token]);

  // Task 4: Filter already-fetched array without triggering a new API request
  const filteredLeaves = leaves.filter((leave) => {
    if (filter === "All") return true;
    return (leave.status || "").toLowerCase() === filter.toLowerCase();
  });

  return (
    <div className="container">
      {/* Task 2: Display "Welcome, [Name]" at the top */}
      <div className="page-header">
        <div>
          <h1 className="page-title">
            Welcome, {employee?.name || "Employee"}! 👋
          </h1>
          <p className="page-subtitle">
            Track and manage your leave requests history
          </p>
        </div>

        {/* Task 4: Client-side status filter dropdown */}
        <div className="filter-bar">
          <label className="form-label" style={{ margin: 0 }}>
            Filter Status:
          </label>
          <select
            className="form-select filter-select"
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
          >
            <option value="All" style={{ background: "#0f172a" }}>
              All Statuses
            </option>
            <option value="pending" style={{ background: "#0f172a" }}>
              Pending
            </option>
            <option value="approved" style={{ background: "#0f172a" }}>
              Approved
            </option>
            <option value="rejected" style={{ background: "#0f172a" }}>
              Rejected
            </option>
          </select>
        </div>
      </div>

      {/* Task 4: Loading state indicator */}
      {loading && (
        <div className="spinner-container">
          <div className="spinner"></div>
          <span>Loading your leave history...</span>
        </div>
      )}

      {/* Task 4: Error state display */}
      {!loading && error && (
        <div className="alert-error" style={{ textAlign: "center", padding: "2rem" }}>
          <h3>⚠️ Error</h3>
          <p style={{ marginTop: "0.5rem" }}>{error}</p>
        </div>
      )}

      {/* Task 4 & Task 1: Render leaves using LeaveRequestCard */}
      {!loading && !error && filteredLeaves.length === 0 && (
        <div className="glass-card" style={{ textAlign: "center", padding: "3rem" }}>
          <p style={{ color: "var(--text-muted)", fontSize: "1.1rem" }}>
            No leave requests found matching status: <strong>{filter}</strong>.
          </p>
        </div>
      )}

      {!loading && !error && filteredLeaves.length > 0 && (
        <div className="cards-grid">
          {filteredLeaves.map((request) => (
            <LeaveRequestCard
              key={request._id}
              fromDate={request.fromDate}
              toDate={request.toDate}
              days={request.days}
              leaveType={request.leaveTypeId}
              reason={request.reason}
              status={request.status}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default MyLeavesPage;
