import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { loginUser, googleLogin } from "../firebase/auth";

function Login() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      await loginUser(form.email, form.password);
      navigate("/dashboard");
    } catch (error) {
      alert(error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    try {
      await googleLogin();
      navigate("/dashboard");
    } catch (error) {
      alert(error.message);
    }
  };

  return (
    <div className="max-w-md mx-auto my-16 animate-hardware-float">
      <div className="glass-panel rounded-3xl shadow-2xl relative overflow-hidden transition-all duration-500 hover:border-primary/30">
        {/* Subtle accent glow strip */}
        <div className="absolute top-0 inset-x-0 h-0.5 bg-linear-to-r from-primary via-secondary to-transparent opacity-70"></div>

        <div className="card-body p-10">
          <div className="text-center mb-6">
            <h2 className="text-3xl font-extrabold tracking-tight bg-linear-to-b from-white to-slate-400 bg-clip-text text-transparent">
              Access Terminal
            </h2>
            <p className="text-xs text-slate-400 mt-2">
              Authorize connection to hardware layout configuration arrays.
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-5">
            <div className="form-control">
              <input
                type="email"
                name="email"
                placeholder="User Identifier / System Email"
                className="input glass-input w-full rounded-xl text-sm placeholder:text-slate-600"
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-control">
              <input
                type="password"
                name="password"
                placeholder="Secure Access Passkey"
                className="input glass-input w-full rounded-xl text-sm placeholder:text-slate-600"
                onChange={handleChange}
                required
              />
            </div>

            <button
              className="btn btn-primary w-full text-slate-900 font-bold rounded-xl shadow-lg border-none bg-linear-to-r from-primary to-cyan-400 hover:opacity-90"
              disabled={loading}
            >
              {loading ? (
                <span className="loading loading-sm loading-spinner"></span>
              ) : (
                "Initialize Session Link"
              )}
            </button>
          </form>

          <div className="divider text-[10px] tracking-widest text-slate-500 my-6 uppercase">
            Co-Auth Protocol
          </div>

          <button
            onClick={handleGoogleLogin}
            className="btn bg-white/2 border border-white/5 hover:bg-white/[0.07] text-slate-300 w-full rounded-xl transition-all duration-300 flex items-center justify-center gap-2"
          >
            <svg className="h-4 w-4" viewBox="0 0 24 24">
              <path
                fill="currentColor"
                d="M12.24 10.285V13.4h6.887c-.275 1.565-1.88 4.604-6.887 4.604-4.33 0-7.866-3.577-7.866-8s3.536-8 7.866-8c2.46 0 4.105 1.025 5.047 1.926l2.427-2.334C17.955 2.192 15.34 1 12.24 1 6.033 1 1 6.033 1 12.24s5.033 11.24 11.24 11.24c6.478 0 10.793-4.537 10.793-10.997 0-.746-.08-1.32-.176-1.885H12.24z"
              />
            </svg>
            Sign In with Google Cloud
          </button>

          <p className="text-center text-xs text-slate-400 mt-6">
            Unregistered Node Architecture?{" "}
            <Link
              className="text-primary hover:text-cyan-300 font-semibold transition-colors"
              to="/register"
            >
              Provision New Profile
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Login;
