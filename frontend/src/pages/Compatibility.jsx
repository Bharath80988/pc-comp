import { useEffect, useState } from "react";
import api, { checkCompatibility } from "../services/api";

function Compatibility() {
  const [pools, setPools] = useState({
    CPU: [],
    Motherboard: [],
    RAM: [],
    GPU: [],
    PSU: [],
    Storage: [],
    Cabinet: [],
  });
  const [form, setForm] = useState({
    cpu: "",
    motherboard: "",
    ram: "",
    gpu: "",
    psu: "",
    storage: "",
    cabinet: "",
  });
  const [report, setReport] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    api.get("components/").then((res) => {
      const items = res.data;
      setPools({
        CPU: items.filter((i) => i.category === "CPU"),
        Motherboard: items.filter((i) => i.category === "Motherboard"),
        RAM: items.filter((i) => i.category === "RAM"),
        GPU: items.filter((i) => i.category === "GPU"),
        PSU: items.filter((i) => i.category === "PSU"),
        Storage: items.filter((i) => i.category === "Storage"),
        Cabinet: items.filter((i) => i.category === "Cabinet"),
      });
    });
  }, []);

  const handleCheck = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await checkCompatibility(form);
      setReport(res.data);
    } catch (err) {
      console.error("Compatibility matrix calculation failure:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-10">
      <div>
        <span className="text-[10px] font-mono tracking-widest text-accent uppercase bg-accent/10 border border-accent/20 px-2.5 py-1 rounded-full">
          Data Rail Verification
        </span>
        <h1 className="text-4xl font-extrabold tracking-tight bg-linear-to-b from-white to-slate-400 bg-clip-text text-transparent mt-3">
          Architecture Pin-Match Diagnostics
        </h1>
        <p className="text-sm text-slate-400 mt-1">
          Cross-check bus lines, power metrics, and mechanical parameters across
          arrays.
        </p>
      </div>

      <div className="grid lg:grid-cols-3 gap-8 items-start">
        {/* Dropdown Selectors */}
        <div className="glass-panel rounded-2xl lg:col-span-2 p-6 shadow-xl">
          <form onSubmit={handleCheck} className="grid sm:grid-cols-2 gap-5">
            {Object.keys(pools).map((key) => (
              <div key={key} className="form-control w-full">
                <label className="text-[10px] font-mono uppercase tracking-wider font-bold text-slate-400 pl-1 mb-1.5">
                  {key} Vector Array
                </label>
                <select
                  className="select glass-input w-full rounded-xl text-xs"
                  value={form[key.toLowerCase()]}
                  onChange={(e) =>
                    setForm({ ...form, [key.toLowerCase()]: e.target.value })
                  }
                >
                  <option value="">Vacant Bus Port...</option>
                  {pools[key].map((i) => (
                    <option key={i.id} value={i.id}>
                      {i.brand} • {i.name}
                    </option>
                  ))}
                </select>
              </div>
            ))}
            <button
              className="btn btn-primary text-slate-900 font-bold border-none sm:col-span-2 rounded-xl mt-4 bg-linear-to-r from-primary to-cyan-400"
              disabled={loading}
            >
              {loading
                ? "Analyzing Array Buses..."
                : "Run Compatibility Diagnostic Scan"}
            </button>
          </form>
        </div>

        {/* Results Readout Console Terminal */}
        <div className="lg:sticky lg:top-28">
          {report ? (
            <div
              className={`glass-panel rounded-2xl p-6 shadow-xl transition-all duration-300 relative overflow-hidden border-t-2 ${report.is_compatible ? "border-t-accent" : "border-t-error"}`}
            >
              <h3
                className={`text-xl font-black ${report.is_compatible ? "text-accent" : "text-error"} flex items-center gap-2`}
              >
                {report.is_compatible
                  ? "✓ Array Operational"
                  : "✗ Framework Variance"}
              </h3>

              {report.power_estimate && (
                <div className="mt-4 p-3 rounded-xl bg-white/2 border border-white/5 flex justify-between items-center text-xs font-mono">
                  <span className="text-slate-500 uppercase tracking-wide font-bold">
                    Estimated Power Draw
                  </span>
                  <span className="font-bold text-accent text-sm">
                    {report.power_estimate}W
                  </span>
                </div>
              )}

              <div className="w-full h-px bg-white/5 my-4"></div>

              {report.issues && report.issues.length > 0 ? (
                <div className="space-y-2">
                  <span className="text-[10px] font-mono tracking-wider text-slate-500 uppercase block font-bold">
                    Trace Interruption Logs:
                  </span>
                  <ul className="space-y-2 text-xs font-medium">
                    {report.issues.map((issue, idx) => (
                      <li
                        key={idx}
                        className="p-2.5 rounded-xl bg-error/5 border border-error/10 text-error flex items-start gap-2"
                      >
                        <span>⚠️</span>{" "}
                        <span className="font-sans text-[11px] leading-relaxed">
                          {issue}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : (
                <p className="text-xs text-slate-400 font-sans leading-relaxed">
                  All chosen module metrics clear standard socket protocols,
                  electrical rails, and thermal overhead requirements safely.
                </p>
              )}
            </div>
          ) : (
            <div className="glass-panel rounded-2xl border-dashed text-center p-10 text-slate-500 text-xs font-mono leading-relaxed">
              // Map module interfaces inside the canvas to inspect system
              infrastructure constraints.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Compatibility;
