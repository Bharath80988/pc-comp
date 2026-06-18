import { useEffect, useState } from "react";
import api, { getComponents } from "../services/api";

function Components() {
  const [components, setComponents] = useState([]);
  const [selectedComponent, setSelectedComponent] = useState(null);
  const [editingComponent, setEditingComponent] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("");

  const categories = [
    "CPU",
    "GPU",
    "Motherboard",
    "RAM",
    "Storage",
    "PSU",
    "Cabinet",
  ];

  const [form, setForm] = useState({
    name: "",
    brand: "",
    category: "CPU",
    price: "",
    socket: "",
    memory_type: "",
    wattage: "",
    capacity: "",
    form_factor: "",
    series: "",
    generation: "",
    specs: "",
  });

  useEffect(() => {
    loadComponents();
  }, [searchQuery, activeCategory]);

  const loadComponents = async () => {
    try {
      const params = {};
      if (searchQuery) params.search = searchQuery;
      if (activeCategory) params.category = activeCategory;
      const res = await getComponents(params);
      setComponents(res.data);
    } catch (err) {
      console.error("Error loading component inventory:", err);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const processedSpecs =
        typeof form.specs === "string" ? { notes: form.specs } : form.specs;
      const payload = {
        ...form,
        wattage: form.wattage ? Number(form.wattage) : null,
        specs: processedSpecs,
      };

      if (editingComponent) {
        await api.put(`components/${editingComponent.id}/`, payload);
        setEditingComponent(null);
      } else {
        await api.post("components/", payload);
      }
      resetForm();
      loadComponents();
    } catch (err) {
      console.error("Error committing component updates:", err);
    }
  };

  const resetForm = () => {
    setForm({
      name: "",
      brand: "",
      category: "CPU",
      price: "",
      socket: "",
      memory_type: "",
      wattage: "",
      capacity: "",
      form_factor: "",
      series: "",
      generation: "",
      specs: "",
    });
  };

  const handleDelete = async (id, e) => {
    e.stopPropagation();
    if (
      !window.confirm(
        "Delete this hardware component from the pool permanently?",
      )
    )
      return;
    try {
      await api.delete(`components/${id}/`);
      loadComponents();
    } catch (err) {
      console.error("Error deleting component:", err);
    }
  };

  const startEdit = (item, e) => {
    e.stopPropagation();
    setEditingComponent(item);
    setForm({
      ...item,
      specs:
        item.specs?.notes ||
        (typeof item.specs === "object"
          ? JSON.stringify(item.specs)
          : item.specs) ||
        "",
    });
  };

  return (
    <div className="space-y-10 max-w-7xl mx-auto">
      {/* Top Header */}
      <div>
        <span className="text-[10px] font-mono tracking-widest text-primary uppercase bg-primary/10 border border-primary/20 px-2.5 py-1 rounded-full">
          Hardware Ledger
        </span>
        <h1 className="text-4xl font-extrabold tracking-tight bg-linear-to-b from-white to-slate-400 bg-clip-text text-transparent mt-3">
          {editingComponent
            ? "Modify Component Node"
            : "Module Inventory Vault"}
        </h1>
        <p className="text-sm text-slate-400 mt-1">
          Manage structural technical data matrices across system module nodes.
        </p>
      </div>

      {/* Dynamic Entry Form Sheet */}
      <div className="glass-panel rounded-3xl p-8 relative overflow-hidden shadow-2xl">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="form-control">
              <label className="text-[10px] font-mono tracking-wider uppercase text-slate-500 mb-1 pl-1">
                Module Variant Category
              </label>
              <select
                className="select glass-input w-full rounded-xl text-xs"
                value={form.category}
                onChange={(e) =>
                  setForm({
                    ...form,
                    category: e.target.value,
                    socket: "",
                    memory_type: "",
                    wattage: "",
                    capacity: "",
                    form_factor: "",
                    series: "",
                    generation: "",
                  })
                }
              >
                {categories.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-control">
              <label className="text-[10px] font-mono uppercase text-slate-500 mb-1 pl-1">
                Model Array Name
              </label>
              <input
                className="input glass-input w-full rounded-xl text-xs"
                placeholder="Ex: Core i9-14900K"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                required
              />
            </div>
            <div className="form-control">
              <label className="text-[10px] font-mono uppercase text-slate-500 mb-1 pl-1">
                Vendor Brand
              </label>
              <input
                className="input glass-input w-full rounded-xl text-xs"
                placeholder="Ex: Intel"
                value={form.brand}
                onChange={(e) => setForm({ ...form, brand: e.target.value })}
                required
              />
            </div>
            <div className="form-control">
              <label className="text-[10px] font-mono uppercase text-slate-500 mb-1 pl-1">
                MSRP Valuation (₹)
              </label>
              <input
                type="number"
                className="input glass-input w-full rounded-xl text-xs font-mono"
                placeholder="Ex: 52000"
                value={form.price}
                onChange={(e) => setForm({ ...form, price: e.target.value })}
                required
              />
            </div>
          </div>

          <div className="grid md:grid-cols-4 gap-4 pt-2 border-t border-white/5">
            {form.category === "CPU" && (
              <>
                <input
                  className="input glass-input w-full rounded-xl text-xs"
                  placeholder="Series Line (Ryzen 9)"
                  value={form.series}
                  onChange={(e) => setForm({ ...form, series: e.target.value })}
                />
                <input
                  className="input glass-input w-full rounded-xl text-xs"
                  placeholder="Gen Architecture"
                  value={form.generation}
                  onChange={(e) =>
                    setForm({ ...form, generation: e.target.value })
                  }
                />
                <input
                  className="input glass-input w-full rounded-xl text-xs"
                  placeholder="Socket Type (LGA1700)"
                  value={form.socket}
                  onChange={(e) => setForm({ ...form, socket: e.target.value })}
                />
                <input
                  type="number"
                  className="input glass-input w-full rounded-xl text-xs font-mono"
                  placeholder="TDP Watts"
                  value={form.wattage}
                  onChange={(e) =>
                    setForm({ ...form, wattage: e.target.value })
                  }
                />
              </>
            )}

            {form.category === "GPU" && (
              <>
                <input
                  className="input glass-input w-full rounded-xl text-xs"
                  placeholder="Series (GeForce RTX)"
                  value={form.series}
                  onChange={(e) => setForm({ ...form, series: e.target.value })}
                />
                <input
                  className="input glass-input w-full rounded-xl text-xs"
                  placeholder="Architecture (Ada)"
                  value={form.generation}
                  onChange={(e) =>
                    setForm({ ...form, generation: e.target.value })
                  }
                />
                <input
                  className="input glass-input w-full rounded-xl text-xs"
                  placeholder="VRAM Capacity"
                  value={form.capacity}
                  onChange={(e) =>
                    setForm({ ...form, capacity: e.target.value })
                  }
                />
                <input
                  type="number"
                  className="input glass-input w-full rounded-xl text-xs font-mono"
                  placeholder="Board Power (W)"
                  value={form.wattage}
                  onChange={(e) =>
                    setForm({ ...form, wattage: e.target.value })
                  }
                />
              </>
            )}

            {form.category === "Motherboard" && (
              <>
                <input
                  className="input glass-input w-full rounded-xl text-xs"
                  placeholder="Socket (AM5)"
                  value={form.socket}
                  onChange={(e) => setForm({ ...form, socket: e.target.value })}
                />
                <input
                  className="input glass-input w-full rounded-xl text-xs"
                  placeholder="Memory Standard (DDR5)"
                  value={form.memory_type}
                  onChange={(e) =>
                    setForm({ ...form, memory_type: e.target.value })
                  }
                />
                <input
                  className="input glass-input w-full rounded-xl text-xs"
                  placeholder="Form Factor (ATX)"
                  value={form.form_factor}
                  onChange={(e) =>
                    setForm({ ...form, form_factor: e.target.value })
                  }
                />
              </>
            )}

            {form.category === "RAM" && (
              <>
                <input
                  className="input glass-input w-full rounded-xl text-xs"
                  placeholder="Type (DDR5)"
                  value={form.memory_type}
                  onChange={(e) =>
                    setForm({ ...form, memory_type: e.target.value })
                  }
                />
                <input
                  className="input glass-input w-full rounded-xl text-xs"
                  placeholder="Density Module (32GB)"
                  value={form.capacity}
                  onChange={(e) =>
                    setForm({ ...form, capacity: e.target.value })
                  }
                />
              </>
            )}

            {form.category === "Storage" && (
              <input
                className="input glass-input w-full rounded-xl text-xs"
                placeholder="Density Capacity (2TB)"
                value={form.capacity}
                onChange={(e) => setForm({ ...form, capacity: e.target.value })}
              />
            )}

            {form.category === "PSU" && (
              <>
                <input
                  type="number"
                  className="input glass-input w-full rounded-xl text-xs font-mono"
                  placeholder="Output Power (W)"
                  value={form.wattage}
                  onChange={(e) =>
                    setForm({ ...form, wattage: e.target.value })
                  }
                />
                <input
                  className="input glass-input w-full rounded-xl text-xs"
                  placeholder="Form Factor (SFX)"
                  value={form.form_factor}
                  onChange={(e) =>
                    setForm({ ...form, form_factor: e.target.value })
                  }
                />
              </>
            )}

            {form.category === "Cabinet" && (
              <input
                className="input glass-input w-full rounded-xl text-xs"
                placeholder="Chassis Profile Factor"
                value={form.form_factor}
                onChange={(e) =>
                  setForm({ ...form, form_factor: e.target.value })
                }
              />
            )}
          </div>

          <textarea
            className="textarea glass-input w-full rounded-xl text-xs"
            rows={2}
            placeholder="Additional technical system configuration notes..."
            value={form.specs}
            onChange={(e) => setForm({ ...form, specs: e.target.value })}
          />

          <div className="flex gap-2 justify-end">
            {editingComponent && (
              <button
                type="button"
                className="btn bg-white/5 border border-white/5 text-white rounded-xl text-xs px-5"
                onClick={() => {
                  setEditingComponent(null);
                  resetForm();
                }}
              >
                Cancel
              </button>
            )}
            <button className="btn btn-primary text-slate-900 font-bold border-none rounded-xl text-xs bg-linear-to-r from-primary to-cyan-400 px-6">
              {editingComponent
                ? "Commit Ledger Matrix"
                : "Record Component Node"}
            </button>
          </div>
        </form>
      </div>

      {/* Filter Toolbar Deck */}
      <div className="flex flex-col lg:flex-row gap-4 items-center justify-between bg-white/1 p-4 rounded-2xl border border-white/5 backdrop-blur-md">
        <input
          className="input glass-input w-full lg:max-w-xs rounded-xl text-xs"
          placeholder="Filter parameters (Ex: ASUS, DDR5)..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
        <div className="flex flex-wrap gap-1.5 justify-center">
          <button
            className={`btn btn-xs rounded-lg px-3 ${activeCategory === "" ? "bg-primary text-slate-900 font-bold" : "bg-white/5 text-slate-400 border-none"}`}
            onClick={() => setActiveCategory("")}
          >
            Full Ledger
          </button>
          {categories.map((cat) => (
            <button
              key={cat}
              className={`btn btn-xs rounded-lg px-3 ${activeCategory === cat ? "bg-primary text-slate-900 font-bold" : "bg-white/5 text-slate-400 border-none"}`}
              onClick={() => setActiveCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Asset Inventory Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {components.map((item) => (
          <div
            key={item.id}
            onClick={() => setSelectedComponent(item)}
            className="glass-panel rounded-2xl p-5 hover:border-white/20 transition-all duration-300 cursor-pointer flex flex-col justify-between group"
          >
            <div className="space-y-4">
              <div className="flex justify-between items-start">
                <div>
                  <span className="text-[9px] font-mono tracking-widest text-primary uppercase font-bold">
                    {item.category} Module
                  </span>
                  <h3 className="font-bold text-base text-white mt-1 group-hover:text-primary transition-colors truncate max-w-45">
                    {item.name}
                  </h3>
                </div>
                <span className="text-[9px] font-mono text-slate-500 tracking-wider">
                  TAG #{item.id}
                </span>
              </div>

              <div className="flex flex-wrap gap-1">
                <span className="bg-white/5 px-2 py-0.5 rounded text-[10px] text-slate-400 border border-white/5 font-medium">
                  {item.brand}
                </span>
                {item.capacity && (
                  <span className="bg-white/5 px-2 py-0.5 rounded text-[10px] text-slate-400 border border-white/5 font-medium">
                    {item.capacity}
                  </span>
                )}
                {item.socket && (
                  <span className="bg-white/5 px-2 py-0.5 rounded text-[10px] text-slate-400 border border-white/5 font-medium">
                    {item.socket}
                  </span>
                )}
              </div>
            </div>

            <div className="flex justify-between items-center mt-6 pt-3 border-t border-white/5">
              <span className="font-mono font-bold text-primary text-sm">
                ₹{Number(item.price).toLocaleString()}
              </span>
              <div className="flex gap-1">
                <button
                  className="p-1 hover:bg-white/5 rounded text-xs"
                  onClick={(e) => startEdit(item, e)}
                >
                  ✏️
                </button>
                <button
                  className="p-1 hover:bg-error/10 text-error rounded text-xs"
                  onClick={(e) => handleDelete(item.id, e)}
                >
                  🗑️
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Specifications Overlay Modal */}
      {selectedComponent && (
        <div className="modal modal-open backdrop-blur-md">
          <div className="modal-box glass-panel rounded-3xl p-6 overflow-hidden max-w-sm border border-white/10 shadow-2xl relative">
            <span className="text-[10px] font-mono tracking-widest text-primary uppercase block mb-1">
              {selectedComponent.category} Data Deck
            </span>
            <h3 className="text-xl font-extrabold text-white tracking-wide">
              {selectedComponent.name}
            </h3>

            <div className="space-y-2 mt-4 font-mono text-[11px] bg-white/1 p-4 rounded-xl border border-white/5">
              <div className="flex justify-between py-1">
                <span className="text-slate-500">MSRP Core</span>
                <span className="text-accent font-bold">
                  ₹{Number(selectedComponent.price).toLocaleString()}
                </span>
              </div>
              <div className="flex justify-between py-1">
                <span className="text-slate-500">Vendor</span>
                <span className="text-slate-300 font-sans">
                  {selectedComponent.brand}
                </span>
              </div>
              {selectedComponent.socket && (
                <div className="flex justify-between py-1">
                  <span className="text-slate-500">Pin Socket</span>
                  <span className="text-slate-300">
                    {selectedComponent.socket}
                  </span>
                </div>
              )}
              {selectedComponent.wattage && (
                <div className="flex justify-between py-1">
                  <span className="text-slate-500">Overhead</span>
                  <span className="text-slate-300">
                    {selectedComponent.wattage}W
                  </span>
                </div>
              )}
              {selectedComponent.capacity && (
                <div className="flex justify-between py-1">
                  <span className="text-slate-500">Density</span>
                  <span className="text-slate-300">
                    {selectedComponent.capacity}
                  </span>
                </div>
              )}
            </div>

            <button
              className="btn bg-white/5 border border-white/5 hover:bg-white/10 text-white w-full rounded-xl text-xs font-semibold mt-5"
              onClick={() => setSelectedComponent(null)}
            >
              De-Authorize Link
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default Components;
