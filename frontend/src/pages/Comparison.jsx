import { useEffect, useState } from "react";
import api, { compareBuilds } from "../services/api";

function Comparison() {
  const [builds, setBuilds] = useState([]);
  const [selected, setSelected] = useState({ buildA: "", buildB: "" });
  const [matrix, setMatrix] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    api.get("builds/").then((res) => setBuilds(res.data));
  }, []);

  const handleCompare = async () => {
    if (!selected.buildA || !selected.buildB) return;
    setLoading(true);
    try {
      const payload = { build_a: selected.buildA, build_b: selected.buildB };
      const res = await compareBuilds(payload);
      setMatrix(res.data);
    } catch (err) {
      console.error("Matrix compilation crash:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-10 max-w-5xl mx-auto">
      <div>
        <span className="text-[10px] font-mono tracking-widest text-secondary uppercase bg-secondary/10 border border-secondary/20 px-2.5 py-1 rounded-full">
          Delta Cross-Analysis
        </span>
        <h1 className="text-4xl font-extrabold tracking-tight bg-linear-to-b from-white to-slate-400 bg-clip-text text-transparent mt-3">
          Rig Specs Matrix Delta
        </h1>
        <p className="text-sm text-slate-400 mt-1">
          Juxtapose dual independent hardware environments to analyze structural
          deviations.
        </p>
      </div>

      {/* Selector Array Panels */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 bg-white/1 border border-white/5 p-4 rounded-2xl items-end backdrop-blur-md">
        <div className="form-control w-full">
          <label className="text-[10px] font-mono tracking-widest text-slate-500 uppercase mb-2 block pl-1">
            Configuration Deck Alpha
          </label>
          <select
            className="select glass-input w-full rounded-xl text-sm"
            value={selected.buildA}
            onChange={(e) =>
              setSelected({ ...selected, buildA: e.target.value })
            }
          >
            <option value="">Select target build profile...</option>
            {builds.map((b) => (
              <option key={b.id} value={b.id}>
                {b.name}
              </option>
            ))}
          </select>
        </div>

        <div className="form-control w-full">
          <label className="text-[10px] font-mono tracking-widest text-slate-500 uppercase mb-2 block pl-1">
            Configuration Deck Beta
          </label>
          <select
            className="select glass-input w-full rounded-xl text-sm"
            value={selected.buildB}
            onChange={(e) =>
              setSelected({ ...selected, buildB: e.target.value })
            }
          >
            <option value="">Select comparison target...</option>
            {builds.map((b) => (
              <option key={b.id} value={b.id}>
                {b.name}
              </option>
            ))}
          </select>
        </div>

        <button
          className="btn btn-secondary text-white w-full rounded-xl border-none bg-linear-to-r from-secondary to-purple-600 font-bold"
          onClick={handleCompare}
          disabled={loading}
        >
          {loading
            ? "Compiling Vector Array..."
            : "Compute Architectural Delta"}
        </button>
      </div>

      {/* Futuristic Side-by-Side Comparison Panels */}
      {matrix && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {matrix.rows?.map((row, i) => {
            const isMatch = row.a === row.b;
            return (
              <div
                key={i}
                className={`glass-panel rounded-2xl p-5 relative overflow-hidden transition-colors ${!isMatch && row.a && row.b ? "border-amber-500/10 bg-amber-500/1" : ""}`}
              >
                <div className="flex justify-between items-center mb-3">
                  <span className="text-[10px] font-mono tracking-widest font-bold text-slate-400 bg-white/5 px-2 py-0.5 rounded border border-white/5 uppercase">
                    {row.feature}
                  </span>
                  {!isMatch && row.a && row.b ? (
                    <span className="text-[9px] font-mono uppercase bg-amber-500/10 text-amber-400 border border-amber-500/20 px-1.5 py-0.5 rounded">
                      Delta Shift Detected
                    </span>
                  ) : (
                    <span className="text-[9px] font-mono uppercase bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-1.5 py-0.5 rounded">
                      Synchronized
                    </span>
                  )}
                </div>

                <div className="grid grid-cols-2 gap-4 divide-x divide-white/5 pt-1">
                  <div className="pr-2">
                    <span className="text-[9px] uppercase font-mono text-slate-500 block">
                      Alpha Core
                    </span>
                    <span className="text-xs font-semibold text-slate-200 mt-1 block truncate">
                      {row.a || "Vacant"}
                    </span>
                  </div>
                  <div className="pl-4">
                    <span className="text-[9px] uppercase font-mono text-slate-500 block">
                      Beta Core
                    </span>
                    <span className="text-xs font-semibold text-slate-200 mt-1 block truncate">
                      {row.b || "Vacant"}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default Comparison;
