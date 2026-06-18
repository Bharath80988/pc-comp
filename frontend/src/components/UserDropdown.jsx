import { useNavigate } from "react-router-dom";
import { logoutUser } from "../firebase/auth";
import { LogOut, ShieldAlert } from "lucide-react";

function UserDropdown({ user }) {
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await logoutUser();
      navigate("/login");
    } catch (err) {
      console.error("Logout error: ", err);
    }
  };

  return (
    <div className="dropdown dropdown-end flex items-center">
      <div tabIndex={0} role="button" className="w-8 h-8 rounded-full border border-white/20 bg-linear-to-br from-primary/30 to-cyan-500/30 text-white flex items-center justify-center font-mono font-bold text-xs transition-all hover:border-primary/50 shadow-inner">
        <span>{user?.email?.charAt(0).toUpperCase() || "U"}</span>
      </div>

      <ul tabIndex={0} className="menu menu-sm dropdown-content glass-panel bg-[#07080d]/95 border border-white/10 rounded-2xl z-50 mt-36 w-56 p-2 shadow-2xl">
        <li className="menu-title border-b border-white/5 pb-1.5 mb-1 text-[10px] font-mono tracking-wide text-slate-500 flex flex-row items-center gap-1 truncate">
          <ShieldAlert size={10} />
          <span className="truncate max-w-45">{user?.email}</span>
        </li>
        <li>
          <button onClick={handleLogout} className="text-error hover:bg-error/10 font-mono text-[10px] uppercase font-bold tracking-wider flex items-center gap-1.5 py-2">
            <LogOut size={12} />
            <span>Terminate Link</span>
          </button>
        </li>
      </ul>
    </div>
  );
}

export default UserDropdown;