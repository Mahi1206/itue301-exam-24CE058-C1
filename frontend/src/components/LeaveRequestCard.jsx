import React from "react";

const colors = {
  pending: "#FFC107",
  approved: "#28A745",
  rejected: "#DC3545",
  cancelled: "#6C757D",
};

const LeaveRequestCard = ({
  fromDate,
  toDate,
  days,
  leaveType,
  reason,
  status,
}) => {
  // Format dates nicely
  const formatDate = (dateStr) => {
    if (!dateStr) return "N/A";
    const date = new Date(dateStr);
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  const statusKey = (status || "pending").toLowerCase();
  const badgeColor = colors[statusKey] || colors.pending;

  // Extract leave type name if populated object or string
  const leaveTypeName =
    typeof leaveType === "object" && leaveType !== null
      ? leaveType.name
      : leaveType || "General Leave";

  return (
    <div className="leave-card">
      <div className="leave-card-header">
        <span className="leave-type-title">{leaveTypeName}</span>
        <span
          className="status-badge"
          style={{ backgroundColor: badgeColor }}
        >
          {status}
        </span>
      </div>

      <div className="leave-info">
        <div>
          <strong>From Date:</strong> {formatDate(fromDate)}
        </div>
        <div>
          <strong>To Date:</strong> {formatDate(toDate)}
        </div>
        <div>
          <strong>Duration:</strong> {days} {days === 1 ? "day" : "days"}
        </div>
        <div>
          <strong>Leave Type:</strong> {leaveTypeName}
        </div>
      </div>

      {reason && (
        <div className="leave-reason">
          <strong>Reason:</strong> "{reason}"
        </div>
      )}
    </div>
  );
};

export default LeaveRequestCard;
