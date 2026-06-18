import { Sun, Moon } from "lucide-react";

function ThemeToggle({ theme, setTheme }) {
  const toggleTheme = () => {
    const nextTheme = theme === "pcbuilder" ? "light" : "pcbuilder";
    setTheme(nextTheme);
  };

  return (
    <button 
      className="btn btn-circle btn-sm btn-ghost text-slate-400 hover:text-white transition-colors duration-200" 
      onClick={toggleTheme} 
      aria-label="Toggle Theme"
    >
      {theme === "pcbuilder" ? <Sun size={14} /> : <Moon size={14} />}
    </button>
  );
}

export default ThemeToggle;