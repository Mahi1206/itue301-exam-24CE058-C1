import React from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Navigation = () => {
  const { employee, isAuthenticated, role, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <nav className="navbar">
      <NavLink to="/" className="nav-brand">
        🌴 LeavePortal
      </NavLink>

      <div className="nav-links">
        {isAuthenticated ? (
          <>
            <NavLink
              to="/my-leaves"
              className={({ isActive }) =>
                isActive ? "nav-link active" : "nav-link"
              }
            >
              My Leaves
            </NavLink>
            <NavLink
              to="/apply"
              className={({ isActive }) =>
                isActive ? "nav-link active" : "nav-link"
              }
            >
              Apply Leave
            </NavLink>
            <NavLink
              to="/hr"
              className={({ isActive }) =>
                isActive ? "nav-link active" : "nav-link"
              }
            >
              HR Panel
            </NavLink>

            <div className="user-badge">
              <span>{employee?.name}</span>
              <span className="role-pill">{role}</span>
            </div>

            <button onClick={handleLogout} className="btn-logout">
              Logout
            </button>
          </>
        ) : (
          <NavLink
            to="/"
            className={({ isActive }) =>
              isActive ? "nav-link active" : "nav-link"
            }
          >
            Login
          </NavLink>
        )}
      </div>
    </nav>
  );
};

export default Navigation;
