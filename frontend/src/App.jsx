import { useEffect, useState } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Components from "./pages/Components";
import Builds from "./pages/Builds";
import Compatibility from "./pages/Compatibility";
import Comparison from "./pages/Comparison";
import Recommendation from "./pages/Recommendation";

function App() {
  // Lift theme state up from LocalStorage globally
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem("theme") || "pcbuilder";
  });

  useEffect(() => {
    localStorage.setItem("theme", theme);
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  return (
    <div
      data-theme={theme}
      className="min-h-screen bg-base-100 text-base-content relative overflow-x-hidden transition-colors duration-300"
    >
      {/* Background Ambient Spotlights */}
      <div className="absolute top-[-10%] left-[-10%] w-150 h-150 bg-primary/10 blur-[150px] rounded-full pointer-events-none opacity-40 dark:opacity-100"></div>
      <div className="absolute bottom-[20%] right-[-10%] w-125 h-125 bg-secondary/10 blur-[130px] rounded-full pointer-events-none opacity-40 dark:opacity-100"></div>

      {/* Forward theme props down */}
      <Navbar theme={theme} setTheme={setTheme} />

      <main className="container mx-auto px-4 pt-28 pb-10 relative z-10">
        <Routes>
          <Route path="/" element={<Navigate to="/dashboard" />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            }
          />

          <Route
            path="/components"
            element={
              <ProtectedRoute>
                <Components />
              </ProtectedRoute>
            }
          />

          <Route
            path="/builds"
            element={
              <ProtectedRoute>
                <Builds />
              </ProtectedRoute>
            }
          />

          <Route path="*" element={<Navigate to="/dashboard" />} />

          <Route path="/compatibility" element={<Compatibility />} />
          <Route path="/comparison" element={<Comparison />} />
          <Route path="/recommendation" element={<Recommendation />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;