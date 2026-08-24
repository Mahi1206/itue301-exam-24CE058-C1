import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const LoginPage = () => {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email) {
      setError("Please enter your employee email address.");
      return;
    }

    setLoading(true);
    setError("");

    const result = await login(email);
    setLoading(false);

    if (result.success) {
      navigate("/my-leaves");
    } else {
      setError(result.message || "Invalid credentials. Try john@techsolutions.com");
    }
  };

  const handleQuickLogin = (demoEmail) => {
    setEmail(demoEmail);
  };

  return (
    <div className="container" style={{ maxWidth: "450px", marginTop: "4rem" }}>
      <div className="glass-card">
        <h2 className="page-title" style={{ textAlign: "center", marginBottom: "0.5rem" }}>
          Employee Login
        </h2>
        <p className="page-subtitle" style={{ textAlign: "center", marginBottom: "1.5rem" }}>
          Leave Management System Portal
        </p>

        {error && <div className="alert-error">{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Employee Email</label>
            <input
              type="email"
              className="form-control"
              placeholder="e.g. john@techsolutions.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <button type="submit" className="btn-primary" disabled={loading}>
            {loading ? "Signing in..." : "Login to Portal"}
          </button>
        </form>

        <div style={{ marginTop: "2rem", paddingTop: "1rem", borderTop: "1px solid rgba(255,255,255,0.1)" }}>
          <p style={{ fontSize: "0.85rem", color: "var(--text-muted)", marginBottom: "0.75rem" }}>
            💡 Quick Demo Accounts (Click to fill):
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
            <button
              onClick={() => handleQuickLogin("john@techsolutions.com")}
              style={{ background: "rgba(255,255,255,0.08)", border: "none", color: "#a5b4fc", padding: "0.3rem 0.6rem", borderRadius: "4px", fontSize: "0.8rem", cursor: "pointer" }}
            >
              Employee (John)
            </button>
            <button
              onClick={() => handleQuickLogin("jane@techsolutions.com")}
              style={{ background: "rgba(255,255,255,0.08)", border: "none", color: "#a5b4fc", padding: "0.3rem 0.6rem", borderRadius: "4px", fontSize: "0.8rem", cursor: "pointer" }}
            >
              Employee (Jane)
            </button>
            <button
              onClick={() => handleQuickLogin("hr@techsolutions.com")}
              style={{ background: "rgba(255,255,255,0.08)", border: "none", color: "#a5b4fc", padding: "0.3rem 0.6rem", borderRadius: "4px", fontSize: "0.8rem", cursor: "pointer" }}
            >
              HR Manager
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
