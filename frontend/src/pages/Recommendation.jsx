import { useState } from "react";
import { recommendBuild, createBuild } from "../services/api";

function Recommendation() {
  const [inputs, setInputs] = useState({ budget: "", purpose: "Gaming" });
  const [suggestion, setSuggestion] = useState(null);
  const [loading, setLoading] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);

  const handleGenerate = async (e) => {
    e.preventDefault();
    setLoading(true);
    setSaveSuccess(false);
    try {
      const res = await recommendBuild(inputs);
      setSuggestion(res.data);
    } catch (err) {
      console.error("Recommender system interrupt:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleSaveBuild = async () => {
    if (!suggestion || !suggestion.components) return;
    setIsSaving(true);

    try {
      const numericBudget = Number(inputs.budget);
      let tierLabel = "Enthusiast";

      if (numericBudget <= 50000) tierLabel = "Beginner";
      else if (numericBudget <= 100000) tierLabel = "Mid-Range";
      else if (numericBudget <= 180000) tierLabel = "High-End";

      const purposeMapping = {
        Gaming: "Gaming",
        Workstation: "Production Workstation",
        AI_ML: "AI & Deep Learning Node",
        Budget: "Value Efficiency Blueprint",
      };
      const friendlyPurpose = purposeMapping[inputs.purpose] || inputs.purpose;
      const dynamicBuildName = `${tierLabel} ${friendlyPurpose} Rig`;

      const payload = {
        name: dynamicBuildName,
        cpu: null,
        gpu: null,
        motherboard: null,
        ram: null,
        storage: null,
        psu: null,
        cabinet: null,
      };

      suggestion.components.forEach((part) => {
        const key = part.category.toLowerCase();
        if (key in payload) payload[key] = part.id;
      });

      await createBuild(payload);
      setSaveSuccess(true);
    } catch (err) {
      console.error("Failed saving generated architecture setup:", err);
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-10">
      <div>
        <span className="text-[10px] font-mono tracking-widest text-accent uppercase bg-accent/10 border border-accent/20 px-2.5 py-1 rounded-full">
          AI Architecture Synthesizer
        </span>
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight bg-linear-to-b from-white to-slate-400 bg-clip-text text-transparent mt-3">
          Compute Core Assembly Recommender
        </h1>
        <p className="text-sm text-slate-400 mt-1">
          Algorithmic logic calculating balanced system component matrices
          optimized for target resource profiles.
        </p>
      </div>

      {/* Control Input Console */}
      <div className="glass-panel rounded-2xl max-w-xl mx-auto p-8 shadow-2xl">
        <form onSubmit={handleGenerate} className="space-y-6">
          <div className="form-control">
            <label className="text-[11px] font-mono uppercase tracking-wider text-slate-400 mb-2 block">
              Budget Constraints Ceiling (INR ₹)
            </label>
            <input
              type="number"
              className="input glass-input w-full rounded-xl text-sm"
              placeholder="Ex: 95000"
              value={inputs.budget}
              onChange={(e) => setInputs({ ...inputs, budget: e.target.value })}
              required
            />
          </div>

          <div className="form-control">
            <label className="text-[11px] font-mono uppercase tracking-wider text-slate-400 mb-2 block">
              Primary System Operational Load Vector
            </label>
            <select
              className="select glass-input w-full rounded-xl text-sm"
              value={inputs.purpose}
              onChange={(e) =>
                setInputs({ ...inputs, purpose: e.target.value })
              }
            >
              <option value="Gaming">
                Ray-Traced Graphics Fidelity Processing
              </option>
              <option value="Workstation">
                Multithreaded Asset Rendering & Data Synthesis
              </option>
              <option value="AI_ML">
                Neural Modeling & Deep Learning Tensor Vectors
              </option>
              <option value="Budget">
                Maximized Fiscal Performance Efficiency Ratios
              </option>
            </select>
          </div>

          <button
            className="btn btn-primary w-full text-slate-900 font-bold border-none rounded-xl bg-linear-to-r from-primary to-cyan-400 hover:opacity-90"
            disabled={loading}
          >
            {loading
              ? "Parsing Balance Parameter Matrices..."
              : "Synthesize Balanced Assembly Matrix"}
          </button>
        </form>
      </div>

      {/* System Generated Blueprint Result */}
      {suggestion && (
        <div className="max-w-2xl mx-auto glass-panel rounded-2xl shadow-2xl p-6 space-y-6 animate-hardware-float">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b border-white/5 pb-4 gap-4">
            <div>
              <div className="text-xs font-mono text-slate-400 uppercase tracking-widest">
                // Synthesized Topology Matrix
              </div>
              <div className="text-2xl font-mono font-bold text-accent mt-1">
                ₹{Number(suggestion.total_calculated).toLocaleString()}
              </div>
            </div>

            <button
              className={`btn btn-sm rounded-xl px-4 font-bold border-none ${saveSuccess ? "bg-accent text-slate-900 hover:bg-accent" : "bg-white/5 hover:bg-white/10 text-white"}`}
              onClick={handleSaveBuild}
              disabled={isSaving || saveSuccess}
            >
              {isSaving
                ? "Writing Array..."
                : saveSuccess
                  ? "✓ Matrix Saved to Cloud Lab"
                  : "💾 Map configuration to Profile"}
            </button>
          </div>

          <div className="space-y-3">
            {suggestion.components?.map((part, index) => (
              <div
                key={index}
                className="flex justify-between items-center bg-white/1 hover:bg-white/3 border border-white/5 p-3 rounded-xl transition-colors duration-200"
              >
                <div className="flex items-center gap-3">
                  <span className="bg-white/5 text-slate-300 border border-white/10 text-[9px] font-mono uppercase tracking-wider px-2 py-0.5 rounded-md">
                    {part.category}
                  </span>
                  <span className="font-semibold text-slate-200 text-sm">
                    {part.brand} {part.name}
                  </span>
                </div>
                <span className="font-mono text-accent text-xs font-medium">
                  ₹{Number(part.price).toLocaleString()}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default Recommendation;
