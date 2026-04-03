import { useState, useEffect } from "react";

export default function TransactionForm({ onSave, editing, isDark }) {
  const [form, setForm] = useState({ date: "", amount: "", category: "", type: "expense" });

  useEffect(() => {
    if (editing) setForm(editing);
  }, [editing]);

  const handleSubmit = () => {
    if (!form.date || !form.amount || !form.category) return alert("Please fill all fields");
    
    onSave(form); 
    setForm({date:"", amount:"", category:"", type:"expense"});
  };

  const inputClass = `border rounded p-2 text-sm w-full focus:outline-none focus:border-blue-500 transition-colors ${
    isDark ? "bg-[#0b1121] border-slate-700 text-white" : "bg-white border-slate-300 text-slate-900"
  }`;

  return (
    <div className={`border p-4 rounded-xl flex flex-wrap gap-4 items-end mb-4 transition-colors ${
      isDark ? "bg-[#1e293b] border-slate-700" : "bg-slate-50 border-slate-200"
    }`}>
      <div className="flex flex-col flex-1 min-w-[120px]">
        <label className={`text-xs mb-1 ${isDark ? "text-slate-400" : "text-slate-600"}`}>Date</label>
        <input type="date" value={form.date} onChange={(e) => setForm({...form, date: e.target.value})} className={inputClass} />
      </div>
      <div className="flex flex-col flex-1 min-w-[120px]">
        <label className={`text-xs mb-1 ${isDark ? "text-slate-400" : "text-slate-600"}`}>Amount (₹)</label>
        <input type="number" placeholder="0.00" value={form.amount} onChange={(e) => setForm({...form, amount: e.target.value})} className={inputClass} />
      </div>
      <div className="flex flex-col flex-1 min-w-[120px]">
        <label className={`text-xs mb-1 ${isDark ? "text-slate-400" : "text-slate-600"}`}>Category</label>
        <input type="text" placeholder="e.g. Salary" value={form.category} onChange={(e) => setForm({...form, category: e.target.value})} className={inputClass} />
      </div>
      <div className="flex flex-col flex-1 min-w-[120px]">
        <label className={`text-xs mb-1 ${isDark ? "text-slate-400" : "text-slate-600"}`}>Type</label>
        <select value={form.type} onChange={(e) => setForm({...form, type: e.target.value})} className={inputClass}>
          <option value="expense">Expense</option>
          <option value="income">Income</option>
        </select>
      </div>
      <button 
        onClick={handleSubmit} 
        className="bg-blue-600 hover:bg-blue-500 text-white font-medium py-2 px-6 rounded transition-colors text-sm h-[38px] w-full sm:w-auto"
      >
        {editing ? "Update" : "Add"}
      </button>
    </div>
  );
}