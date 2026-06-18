import React, { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "../firebase/config";
import {
  Cpu,
  LayoutDashboard,
  Database,
  Sliders,
  CheckSquare,
  BarChart3,
  Binary,
  Menu,
} from "lucide-react";
import ThemeToggle from "./ThemeToggle";
import UserDropdown from "./UserDropdown";

function Navbar({ theme, setTheme }) {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });
    return unsubscribe;
  }, []);

  const navLinks = (
    <>
      <li>
        <NavLink
          to="/dashboard"
          className={({ isActive }) =>
            `flex items-center gap-1.5 px-3 py-1.5 rounded-xl transition-all ${isActive ? "bg-white/10 text-primary" : "text-slate-400 hover:text-white"}`
          }
        >
          <LayoutDashboard size={14} />
          <span>Dashboard</span>
        </NavLink>
      </li>
      <li>
        <NavLink
          to="/components"
          className={({ isActive }) =>
            `flex items-center gap-1.5 px-3 py-1.5 rounded-xl transition-all ${isActive ? "bg-white/10 text-primary" : "text-slate-400 hover:text-white"}`
          }
        >
          <Database size={14} />
          <span>Inventory</span>
        </NavLink>
      </li>
      <li>
        <NavLink
          to="/builds"
          className={({ isActive }) =>
            `flex items-center gap-1.5 px-3 py-1.5 rounded-xl transition-all ${isActive ? "bg-white/10 text-primary" : "text-slate-400 hover:text-white"}`
          }
        >
          <Sliders size={14} />
          <span>Builds Lab</span>
        </NavLink>
      </li>
      <li>
        <NavLink
          to="/compatibility"
          className={({ isActive }) =>
            `flex items-center gap-1.5 px-3 py-1.5 rounded-xl transition-all ${isActive ? "bg-white/10 text-primary" : "text-slate-400 hover:text-white"}`
          }
        >
          <CheckSquare size={14} />
          <span>Compatibility</span>
        </NavLink>
      </li>
      <li>
        <NavLink
          to="/comparison"
          className={({ isActive }) =>
            `flex items-center gap-1.5 px-3 py-1.5 rounded-xl transition-all ${isActive ? "bg-white/10 text-primary" : "text-slate-400 hover:text-white"}`
          }
        >
          <BarChart3 size={14} />
          <span>Compare Matrix</span>
        </NavLink>
      </li>
      <li>
        <NavLink
          to="/recommendation"
          className={({ isActive }) =>
            `flex items-center gap-1.5 px-3 py-1.5 rounded-xl transition-all ${isActive ? "bg-white/10 text-primary" : "text-slate-400 hover:text-white"}`
          }
        >
          <Binary size={14} />
          <span>AI Synthesizer</span>
        </NavLink>
      </li>
    </>
  );

  return (
    <div className="fixed top-4 left-1/2 -translate-x-1/2 w-[calc(100%-2rem)] max-w-6xl z-50 transition-all duration-300">
      <div className="navbar glass-panel bg-black/40 border border-white/10 rounded-full shadow-[0_20px_40px_rgba(0,0,0,0.7)] px-6 min-h-12 py-1">
        <div className="navbar-start">
          <div className="dropdown lg:hidden">
            <div
              tabIndex={0}
              role="button"
              className="btn btn-ghost btn-circle btn-sm text-slate-300"
            >
              <Menu size={18} />
            </div>
            <ul
              tabIndex={0}
              className="menu menu-sm dropdown-content mt-4 z-50 p-3 shadow-2xl glass-panel bg-[#07080d]/95 rounded-3xl w-64 gap-1.5 border border-white/10"
            >
              {navLinks}
            </ul>
          </div>
          <Link
            to="/dashboard"
            className="flex items-center gap-2 font-black text-sm tracking-wide text-primary uppercase ml-2 lg:ml-0"
          >
            <Cpu size={16} className="text-primary animate-pulse" />
            <span className="hidden sm:inline bg-linear-to-r from-white to-slate-400 bg-clip-text text-transparent">
              Builder.Core
            </span>
          </Link>
        </div>

        <div className="navbar-center hidden lg:flex">
          <ul className="menu menu-horizontal px-1 gap-1 text-[10px] uppercase font-bold tracking-wider">
            {navLinks}
          </ul>
        </div>

        <div className="navbar-end gap-3 pr-1">
          {/* ThemeToggle now reads and writes shared global context */}
          <ThemeToggle theme={theme} setTheme={setTheme} />
          {user ? (
            <UserDropdown user={user} />
          ) : (
            <div className="flex items-center gap-1.5">
              <Link
                to="/login"
                className="btn btn-xs btn-ghost text-slate-400 hover:text-white font-mono text-[10px]"
              >
                LOG_IN
              </Link>
              <Link
                to="/register"
                className="btn btn-xs btn-primary text-slate-900 font-bold bg-linear-to-r from-primary to-cyan-400 rounded-full px-3 border-none"
              >
                INITIALIZE
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Navbar;