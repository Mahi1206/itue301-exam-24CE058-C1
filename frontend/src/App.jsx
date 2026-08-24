import React, { lazy, Suspense } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Navigation from "./components/Navigation";
import LoginPage from "./pages/LoginPage";
import ApplyLeavePage from "./pages/ApplyLeavePage";
import MyLeavesPage from "./pages/MyLeavesPage";
import { useAuth } from "./context/AuthContext";

// Task 2: Lazy-loaded route for an HR Panel using React.lazy + Suspense
const HRPanel = lazy(() => import("./pages/HRPanel"));

// Protected Route Wrapper Component
const ProtectedRoute = ({ children }) => {
  const { isAuthenticated } = useAuth();
  if (!isAuthenticated) {
    return <Navigate to="/" replace />;
  }
  return children;
};

function App() {
  return (
    <>
      <Navigation />
      <main>
        <Routes>
          {/* Task 2 Routes */}
          <Route path="/" element={<LoginPage />} />
          
          <Route
            path="/apply"
            element={
              <ProtectedRoute>
                <ApplyLeavePage />
              </ProtectedRoute>
            }
          />
          
          <Route
            path="/my-leaves"
            element={
              <ProtectedRoute>
                <MyLeavesPage />
              </ProtectedRoute>
            }
          />
          
          {/* Task 2: HRPanel lazy loaded with React.lazy + Suspense */}
          <Route
            path="/hr"
            element={
              <ProtectedRoute>
                <Suspense
                  fallback={
                    <div className="spinner-container">
                      <div className="spinner"></div>
                      <span>Loading HR Module...</span>
                    </div>
                  }
                >
                  <HRPanel />
                </Suspense>
              </ProtectedRoute>
            }
          />

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    </>
  );
}

export default App;
