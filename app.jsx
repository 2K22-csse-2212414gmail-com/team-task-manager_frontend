import React, { useEffect, useState } from "react";
import { Routes, Route, Navigate, useNavigate } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Projects from "./pages/Projects";
import ProjectDetails from "./pages/ProjectsDetails";
import { getCurrentUser } from "./api/authApi";

function PrivateRoute({ children }) {
  const token = localStorage.getItem("ttm_token");
  if (!token) {
    return <Navigate to="/login" replace />;
  }
  return children;
}

function App() {
  const [user, setUser] = useState(null);
  const [checkingAuth, setCheckingAuth] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("ttm_token");
    if (!token) {
      setCheckingAuth(false);
      return;
    }
    getCurrentUser()
      .then((res) => {
        setUser(res.data.user);
      })
      .catch(() => {
        localStorage.removeItem("ttm_token");
        navigate("/login");
      })
      .finally(() => {
        setCheckingAuth(false);
      });
  }, [navigate]);

  if (checkingAuth) {
    return <div style={{ padding: 24 }}>Checking session...</div>;
  }

  return (
    <Routes>
      <Route
        path="/"
        element={
          <PrivateRoute>
            <Dashboard user={user} />
          </PrivateRoute>
        }
      />
      <Route path="/login" element={<Login setUser={setUser} />} />
      <Route path="/register" element={<Register setUser={setUser} />} />
      <Route
        path="/projects"
        element={
          <PrivateRoute>
            <Projects user={user} />
          </PrivateRoute>
        }
      />
      <Route
        path="/projects/:id"
        element={
          <PrivateRoute>
            <ProjectDetails user={user} />
          </PrivateRoute>
        }
      />
    </Routes>
  );
}

export default App;