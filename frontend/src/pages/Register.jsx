import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { registerUser } from "../firebase/auth";

function Register() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleRegister = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      await registerUser(form.email, form.password);
      navigate("/dashboard");
    } catch (error) {
      alert(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto my-16 animate-hardware-float">
      <div className="glass-panel rounded-3xl shadow-2xl relative overflow-hidden transition-all duration-500 hover:border-secondary/30">
        <div className="absolute top-0 inset-x-0 h-0.5 bg-linear-to-r from-secondary via-primary to-transparent opacity-70"></div>

        <div className="card-body p-10">
          <div className="text-center mb-6">
            <h2 className="text-3xl font-extrabold tracking-tight bg-linear-to-b from-white to-slate-400 bg-clip-text text-transparent">
              Initialize Environment
            </h2>
            <p className="text-xs text-slate-400 mt-2">
              Provision a isolated repository cloud slice for custom machine
              building.
            </p>
          </div>

          <form onSubmit={handleRegister} className="space-y-5">
            <div className="form-control">
              <input
                type="email"
                name="email"
                placeholder="Assign Administrator Email"
                className="input glass-input w-full rounded-xl text-sm placeholder:text-slate-600"
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-control">
              <input
                type="password"
                name="password"
                placeholder="Generate Secure Key Access Token"
                className="input glass-input w-full rounded-xl text-sm placeholder:text-slate-600"
                onChange={handleChange}
                required
              />
            </div>

            <button
              className="btn btn-secondary w-full text-white font-bold rounded-xl shadow-lg border-none bg-linear-to-r from-secondary to-purple-500 hover:opacity-90"
              disabled={loading}
            >
              {loading ? (
                <span className="loading loading-sm loading-spinner"></span>
              ) : (
                "Deploy Environment Workspace"
              )}
            </button>
          </form>

          <p className="text-center text-xs text-slate-400 mt-6">
            Existing Authorization Map?{" "}
            <Link
              className="text-secondary hover:text-purple-300 font-semibold transition-colors"
              to="/login"
            >
              Authorize Base Entry
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Register;
