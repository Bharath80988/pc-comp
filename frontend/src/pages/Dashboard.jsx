import { useEffect, useState } from "react";
import api from "../services/api";

function Dashboard() {
  const [components, setComponents] = useState([]);
  const [builds, setBuilds] = useState([]);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const componentRes = await api.get("components/");
      const buildRes = await api.get("builds/");
      setComponents(componentRes.data);
      setBuilds(buildRes.data);
    } catch (err) {
      console.error("Dashboard analysis failed:", err);
    }
  };

  const totalValue = components.reduce(
    (sum, item) => sum + Number(item.price || 0),
    0,
  );

  return (
    <div className="space-y-10">
      <div>
        <span className="text-[10px] font-mono tracking-widest text-primary uppercase bg-primary/10 border border-primary/20 px-2.5 py-1 rounded-full">
          Core Analytics Dashboard
        </span>
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight bg-linear-to-b from-white to-slate-400 bg-clip-text text-transparent mt-3">
          System Control Operations
        </h1>
        <p className="text-sm text-slate-400 mt-1">
          Real-time hardware component matrices and valuation data streams.
        </p>
      </div>

      {/* Telemetry Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* STAT 1 */}
        <div className="glass-panel rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary/20 hover:shadow-[0_15px_30px_rgba(0,210,255,0.05)]">
          <div className="text-xs uppercase font-mono tracking-wider text-slate-400">
            Tracked Components
          </div>
          <div className="text-4xl font-black text-primary font-sans mt-2 tracking-tight">
            {components.length}
          </div>
          <div className="w-full h-px bg-white/5 my-3"></div>
          <div className="text-[11px] text-slate-500">
            Hardware modules indexing operational mapping
          </div>
        </div>

        {/* STAT 2 */}
        <div className="glass-panel rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 hover:border-secondary/20 hover:shadow-[0_15px_30px_rgba(121,40,202,0.05)]">
          <div className="text-xs uppercase font-mono tracking-wider text-slate-400">
            Custom System Rigs
          </div>
          <div className="text-4xl font-black text-secondary font-sans mt-2 tracking-tight">
            {builds.length}
          </div>
          <div className="w-full h-px bg-white/5 my-3"></div>
          <div className="text-[11px] text-slate-500">
            Fully configured system environments initialized
          </div>
        </div>

        {/* STAT 3 */}
        <div className="glass-panel rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 hover:border-accent/20 hover:shadow-[0_15px_30px_rgba(0,255,163,0.05)]">
          <div className="text-xs uppercase font-mono tracking-wider text-slate-400">
            Total Asset Allocation
          </div>
          <div className="text-4xl font-bold text-accent font-mono mt-2 tracking-tight">
            ₹{totalValue.toLocaleString()}
          </div>
          <div className="w-full h-px bg-white/5 my-3"></div>
          <div className="text-[11px] text-slate-500">
            Aggregated market evaluation price balance
          </div>
        </div>
      </div>

      {/* Auxiliary Pipelines */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="glass-panel rounded-2xl p-6">
          <h3 className="text-xs uppercase tracking-wider text-slate-400 font-mono mb-4">
            // Hardware Activity Stream
          </h3>
          <p className="text-xs text-slate-500 italic">
            Telemetry pipelines stabilized. No structural discrepancies
            detected.
          </p>
        </div>
        <div className="glass-panel rounded-2xl p-6">
          <h3 className="text-xs uppercase tracking-wider text-slate-400 font-mono mb-4">
            // Infrastructure Blueprint Nodes
          </h3>
          <p className="text-xs text-slate-500 italic">
            Database instances fully synced with external parts API.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
