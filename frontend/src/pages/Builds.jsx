import { useEffect, useState } from "react";
import api from "../services/api";
import {
  Layers,
  Cpu,
  HardDrive,
  Zap,
  Square,
  LayoutGrid,
  Settings,
  Trash2,
  Edit2,
  CheckCircle,
  Sliders,
} from "lucide-react";

function Builds() {
  const [pools, setPools] = useState({
    CPU: [],
    GPU: [],
    Motherboard: [],
    RAM: [],
    Storage: [],
    PSU: [],
    Cabinet: [],
  });
  const [builds, setBuilds] = useState([]);
  const [editingBuild, setEditingBuild] = useState(null);

  // Track which active category array slot is visible
  const [activeCategoryTab, setActiveCategoryTab] = useState("CPU");

  const [form, setForm] = useState({
    name: "",
    cpu: "",
    gpu: "",
    motherboard: "",
    ram: "",
    storage: "",
    psu: "",
    cabinet: "",
  });

  // Map slots to relevant Lucide React icons
  const categoryIcons = {
    CPU: <Cpu size={14} />,
    GPU: <Layers size={14} />,
    Motherboard: <LayoutGrid size={14} />,
    RAM: <Sliders size={14} />,
    Storage: <HardDrive size={14} />,
    PSU: <Zap size={14} />,
    Cabinet: <Square size={14} />,
  };

  useEffect(() => {
    fetchHardwareMatrix();
  }, []);

  const fetchHardwareMatrix = async () => {
    try {
      const compRes = await api.get("components/");
      const buildRes = await api.get("builds/");
      const items = compRes.data;

      setPools({
        CPU: items.filter((i) => i.category === "CPU"),
        GPU: items.filter((i) => i.category === "GPU"),
        Motherboard: items.filter((i) => i.category === "Motherboard"),
        RAM: items.filter((i) => i.category === "RAM"),
        Storage: items.filter((i) => i.category === "Storage"),
        PSU: items.filter((i) => i.category === "PSU"),
        Cabinet: items.filter((i) => i.category === "Cabinet"),
      });
      setBuilds(buildRes.data);
    } catch (err) {
      console.error("Pipeline mapping interruption:", err);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const payload = {
        name: form.name,
        cpu: form.cpu || null,
        gpu: form.gpu || null,
        motherboard: form.motherboard || null,
        ram: form.ram || null,
        storage: form.storage || null,
        psu: form.psu || null,
        cabinet: form.cabinet || null,
      };

      if (editingBuild) {
        await api.put(`builds/${editingBuild.id}/`, payload);
        setEditingBuild(null);
      } else {
        await api.post("builds/", payload);
      }
      setForm({
        name: "",
        cpu: "",
        gpu: "",
        motherboard: "",
        ram: "",
        storage: "",
        psu: "",
        cabinet: "",
      });
      fetchHardwareMatrix();
    } catch (err) {
      console.error("Failed handling build operations payload mapping:", err);
    }
  };

  const startEdit = (build) => {
    setEditingBuild(build);
    setForm({
      name: build.name,
      cpu: build.cpu?.id || build.cpu || "",
      gpu: build.gpu?.id || build.gpu || "",
      motherboard: build.motherboard?.id || build.motherboard || "",
      ram: build.ram?.id || build.ram || "",
      storage: build.storage?.id || build.storage || "",
      psu: build.psu?.id || build.psu || "",
      cabinet: build.cabinet?.id || build.cabinet || "",
    });
  };

  const handleDelete = async (id) => {
    if (
      !window.confirm(
        "Disassemble and delete this custom system rig configuration layout?",
      )
    )
      return;
    try {
      await api.delete(`builds/${id}/`);
      fetchHardwareMatrix();
    } catch (err) {
      console.error("Error destroying target assembly profile:", err);
    }
  };

  // Helper utility to read localized selection texts within the tabs view matrix
  const getSelectedPartName = (catKey) => {
    const selectedId = form[catKey.toLowerCase()];
    if (!selectedId) return "Empty Array Allocation";
    const found = pools[catKey]?.find(
      (i) => String(i.id) === String(selectedId),
    );
    return found ? `${found.brand} • ${found.name}` : "Module Linked";
  };

  return (
    <div className="space-y-10">
      <div>
        <span className="text-[10px] font-mono tracking-widest text-primary uppercase bg-primary/10 border border-primary/20 px-2.5 py-1 rounded-full">
          Holo-Deck Workspace
        </span>
        <h1 className="text-4xl font-extrabold tracking-tight bg-linear-to-b from-white to-slate-400 bg-clip-text text-transparent mt-3">
          {editingBuild
            ? "Modify Manifest Blueprint"
            : "Custom Rig Engineering"}
        </h1>
        <p className="text-sm text-slate-400 mt-1 font-sans">
          Deploy configurations step by step through isolated physical component
          arrays.
        </p>
      </div>

      {/* Main Framework Shell */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        {/* Left Column Layout: The Contextual Dynamic Selector Deck */}
        <div className="glass-panel rounded-3xl p-6 shadow-2xl lg:col-span-2 space-y-6">
          <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 border-b border-white/5 pb-4">
            <h2 className="text-sm font-mono tracking-wider uppercase text-primary flex items-center gap-2">
              <Settings
                size={14}
                className="animate-spin"
                style={{ animationDuration: "4s" }}
              />
              {editingBuild
                ? "Blueprint Override Module"
                : "Interactive Assembly Bay"}
            </h2>
            <input
              className="input glass-input rounded-xl text-xs sm:max-w-xs w-full py-1.5 h-9"
              placeholder="System Rig Identifier Label..."
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              required
            />
          </div>

          {/* Component Tabs bar */}
          <div className="flex flex-wrap gap-1 bg-black/30 p-1 rounded-2xl border border-white/5">
            {Object.keys(pools).map((catKey) => (
              <button
                key={catKey}
                type="button"
                onClick={() => setActiveCategoryTab(catKey)}
                className={`flex-1 flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl text-[10px] font-mono uppercase font-bold transition-all duration-200 ${
                  activeCategoryTab === catKey
                    ? "bg-white/10 text-primary border border-white/10 shadow-lg"
                    : "text-slate-500 hover:text-slate-300 border border-transparent"
                }`}
              >
                {categoryIcons[catKey]}
                <span className="hidden sm:inline">{catKey}</span>
              </button>
            ))}
          </div>

          {/* Context Dynamic Array Window */}
          <div className="p-5 rounded-2xl bg-white/1 border border-white/5 space-y-4">
            <div className="flex justify-between items-center">
              <div className="text-xs uppercase font-mono tracking-wider text-slate-400">
                Active Slot Array:{" "}
                <span className="text-white font-bold">
                  {activeCategoryTab}
                </span>
              </div>
              <span className="text-[10px] font-mono text-slate-500">
                {pools[activeCategoryTab]?.length || 0} Modules Indexed
              </span>
            </div>

            {/* Current Selected Value Label Pin */}
            <div className="text-xs p-3 rounded-xl bg-black/20 border border-white/5 flex items-center justify-between font-sans">
              <span className="text-slate-500 text-[10px] uppercase font-mono">
                Current Allocation:
              </span>
              <span
                className={`font-semibold ${form[activeCategoryTab.toLowerCase()] ? "text-accent" : "text-slate-400 italic"}`}
              >
                {getSelectedPartName(activeCategoryTab)}
              </span>
            </div>

            {/* Isolated Select Element for the current active tab field */}
            <div className="form-control w-full">
              <select
                className="select glass-input w-full rounded-xl text-xs h-11"
                value={form[activeCategoryTab.toLowerCase()]}
                onChange={(e) =>
                  setForm({
                    ...form,
                    [activeCategoryTab.toLowerCase()]: e.target.value,
                  })
                }
              >
                <option value="">De-allocate slot / Set Empty Array</option>
                {pools[activeCategoryTab].map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.brand} • {item.name} (₹
                    {Number(item.price).toLocaleString()})
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Control Triggers */}
          <div className="flex gap-2 justify-end pt-2">
            {editingBuild && (
              <button
                type="button"
                className="btn bg-white/5 border border-white/5 hover:bg-white/10 text-white rounded-xl text-xs px-6"
                onClick={() => {
                  setEditingBuild(null);
                  setForm({
                    name: "",
                    cpu: "",
                    gpu: "",
                    motherboard: "",
                    ram: "",
                    storage: "",
                    psu: "",
                    cabinet: "",
                  });
                }}
              >
                Cancel Overrides
              </button>
            )}
            <button
              onClick={handleSubmit}
              className="btn btn-primary text-slate-900 font-bold rounded-xl border-none bg-linear-to-r from-primary to-cyan-400 px-8 text-xs"
            >
              {editingBuild
                ? "Apply Manifest Blueprint Overrides"
                : "Commit System Infrastructure Rig"}
            </button>
          </div>
        </div>

        {/* Right Column Layout: The Target Deployment Catalog Canvas */}
        <div className="space-y-6">
          <div className="text-xs font-mono uppercase tracking-widest text-slate-500 pl-1">
            // Deployed System Matrix Vault ({builds.length})
          </div>

          <div className="space-y-4 max-h-155 overflow-y-auto pr-1">
            {builds.map((build) => (
              <div
                key={build.id}
                className="glass-panel rounded-2xl p-5 relative group flex flex-col justify-between hover:border-white/20 transition-all duration-300 shadow-md"
              >
                <div className="space-y-4">
                  <div className="flex justify-between items-start border-b border-white/5 pb-3">
                    <div>
                      <h3 className="text-sm font-bold text-white tracking-tight group-hover:text-primary transition-colors line-clamp-1">
                        {build.name}
                      </h3>
                      <span className="text-[9px] text-slate-500 font-mono tracking-widest block mt-0.5">
                        NODE REGISTRATION INDEX #{build.id}
                      </span>
                    </div>
                    <div className="flex gap-1 opacity-20 group-hover:opacity-100 transition-opacity">
                      <button
                        className="p-1.5 hover:bg-white/5 rounded-lg text-slate-400 hover:text-white"
                        onClick={() => startEdit(build)}
                      >
                        <Edit2 size={12} />
                      </button>
                      <button
                        className="p-1.5 hover:bg-error/10 text-slate-400 hover:text-error"
                        onClick={() => handleDelete(build.id)}
                      >
                        <Trash2 size={12} />
                      </button>
                    </div>
                  </div>

                  <div className="space-y-2 font-mono text-[11px]">
                    {[
                      { slot: "CPU", name: build.cpu_name || build.cpu?.name },
                      { slot: "GPU", name: build.gpu_name || build.gpu?.name },
                      {
                        slot: "MOBO",
                        name: build.motherboard_name || build.motherboard?.name,
                      },
                      { slot: "RAM", name: build.ram_name || build.ram?.name },
                      {
                        slot: "STRG",
                        name: build.storage_name || build.storage?.name,
                      },
                      { slot: "PSU", name: build.psu_name || build.psu?.name },
                      {
                        slot: "CASE",
                        name: build.cabinet_name || build.cabinet?.name,
                      },
                    ].map((row, idx) => (
                      <div
                        key={idx}
                        className="flex justify-between items-center py-0.5"
                      >
                        <span className="text-slate-500 tracking-wider text-[9px] uppercase font-bold">
                          {row.slot}
                        </span>
                        <span className="text-slate-300 font-sans font-medium max-w-37.5 truncate">
                          {row.name || "—"}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Builds;
