import { useState, useEffect } from "react";
import { v4 as uuid } from "uuid";
import { Search, Bell, Home, DollarSign, PieChart as ChartIcon, Settings, Sun, Moon, CreditCard} from "lucide-react";

import SummaryCard from "./components/summaryCard";
import TransactionTable from "./components/transactionTable";
import TransactionForm from "./components/transactionForm";
import RoleSwitcher from "./components/roleSwitcher";
import Insights from "./components/insights";
import ChartSection from "./components/chartSection";
import AdvancedFilters from "./components/advancedFilters";
import { loadData, saveData } from "./utils/storage";

export default function App() {
  const [transactions, setTransactions] = useState([]);
  const [role, setRole] = useState("admin");
  const [editing, setEditing] = useState(null);
  const [isDark, setIsDark] = useState(true);
  const [activeTab, setActiveTab] = useState("Dashboard");
  const [searchTerm, setSearchTerm] = useState("");
  const [filters, setFilters] = useState({ start: "", end: "", type: "", category: "" });

  useEffect(() => {
    localStorage.removeItem("transactions");

      setTransactions([
        { id: uuid(), date: "2026-01-01", amount: 45000, category: "Salary", type: "income" },
        { id: uuid(), date: "2026-01-15", amount: 1200, category: "Transport", type: "expense" },
        { id: uuid(), date: "2026-01-20", amount: 4000, category: "Food", type: "expense" },
        { id: uuid(), date: "2026-01-28", amount: 2500, category: "Utilities", type: "expense" },

        { id: uuid(), date: "2026-02-01", amount: 45000, category: "Salary", type: "income" },
        { id: uuid(), date: "2026-02-10", amount: 1800, category: "Transport", type: "expense" },
        { id: uuid(), date: "2026-02-14", amount: 6500, category: "Food", type: "expense" },

        { id: uuid(), date: "2026-03-01", amount: 45000, category: "Salary", type: "income" },
        { id: uuid(), date: "2026-03-05", amount: 2000, category: "Transport", type: "expense" },
        { id: uuid(), date: "2026-03-18", amount: 3500, category: "Food", type: "expense" },
        { id: uuid(), date: "2026-03-25", amount: 1500, category: "Transport", type: "expense" },

        { id: uuid(), date: "2026-04-01", amount: 45000, category: "Salary", type: "income" },
        { id: uuid(), date: "2026-04-02", amount: 5000, category: "Freelance", type: "income" },
        { id: uuid(), date: "2026-04-03", amount: 2200, category: "Transport", type: "expense" },
        { id: uuid(), date: "2026-04-05", amount: 4200, category: "Food", type: "expense" },
      ]);
  }, []);

  useEffect(() => {
    saveData(transactions);
  }, [transactions]);

  const handleSave = (data) => {
    if (editing) {
      setTransactions(transactions.map(t => t.id === editing.id ? { ...data, id: t.id } : t));
      setEditing(null);
    } else {
      setTransactions([...transactions, { ...data, id: uuid() }]);
    }
  };

  const handleDelete = (id) => setTransactions(transactions.filter(t => t.id !== id));

  const filteredData = transactions.filter(t => {
    const matchesSearch =
      t.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
      t.type.toLowerCase().includes(searchTerm.toLowerCase()) ||
      t.amount.toString().includes(searchTerm);

    return (
      matchesSearch &&
      (!filters.type || t.type === filters.type) &&
      (!filters.category || t.category.toLowerCase().includes(filters.category.toLowerCase())) &&
      (!filters.start || t.date >= filters.start) &&
      (!filters.end || t.date <= filters.end)
    );
  });

  const income = filteredData.filter(t => t.type === "income").reduce((a, b) => a + Number(b.amount), 0);
  const expenses = filteredData.filter(t => t.type === "expense").reduce((a, b) => a + Number(b.amount), 0);
  const balance = income - expenses;

  const navItems = [
    { name: "Dashboard", icon: Home },
    { name: "Transactions", icon: CreditCard },
    { name: "Analytics", icon: ChartIcon },
    { name: "Settings", icon: Settings },
  ];

  return (
    <div className={`flex h-screen font-sans overflow-hidden transition-colors duration-300 ${isDark ? "bg-[#0b1121] text-slate-300" : "bg-slate-50 text-slate-800"}`}>

      
      <aside className={`hidden md:flex w-64 flex-col border-r transition-colors z-20 ${isDark ? "bg-[#0b1121] border-slate-800" : "bg-white border-slate-200"}`}>
        <div className={`h-16 flex items-center px-6 font-black text-3xl tracking-tighter ${isDark ? "text-white" : "text-blue-600"}`}>
          FIN<span className="text-blue-500 text-xl">Dash</span>
        </div>
        <nav className="flex-1 px-3 py-4 space-y-2 overflow-y-auto">
          {navItems.map((item) => (
            <button
              key={item.name}
              onClick={() => setActiveTab(item.name)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-md text-sm font-medium transition-colors ${activeTab === item.name
                  ? (isDark ? "bg-blue-600 text-white" : "bg-blue-100 text-blue-700")
                  : (isDark ? "hover:bg-slate-800 text-slate-400" : "hover:bg-slate-100 text-slate-600")
                }`}
            >
              <item.icon className="w-4 h-4" /> {item.name}
            </button>
          ))}
        </nav>
      </aside>

      <div className="flex-1 flex flex-col min-w-0">

      
        <header className={`h-16 border-b flex items-center justify-between px-6 transition-colors ${isDark ? "bg-[#0b1121] border-slate-800" : "bg-white border-slate-200"}`}>
          <div className="text-sm font-medium">
            Financial Overview
          </div>
          <div className="flex items-center gap-4">

            <div className="relative">
              <Search className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-500" />
              <input
                type="text"
                placeholder="Search amount, category..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className={`border text-sm rounded-md pl-9 pr-4 py-1.5 focus:outline-none focus:ring-2 focus:ring-blue-500 w-64 transition-colors ${isDark
                    ? "bg-[#131a2b] border-slate-700 text-white placeholder-slate-500"
                    : "bg-slate-100 border-slate-300 text-slate-900 placeholder-slate-400"
                  }`}
              />
            </div>

            <button
              onClick={() => setIsDark(!isDark)}
              className={`p-2 rounded-md border transition-colors ${isDark ? "hover:bg-slate-800 border-slate-700 text-yellow-400" : "hover:bg-slate-100 border-slate-300 text-slate-600"}`}
            >
              {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            <button className={`p-2 rounded-md border transition-colors ${isDark ? "hover:bg-slate-800 border-slate-700" : "hover:bg-slate-100 border-slate-300"}`}>
              <Bell className="w-4 h-4" />
            </button>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto p-6">
          <h1 className={`text-2xl font-bold mb-6 ${isDark ? "text-white" : "text-slate-800"}`}>{activeTab}</h1>

          {activeTab === "Dashboard" && (
            <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
              <div className="xl:col-span-2 space-y-6">

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  <SummaryCard title="Total Balance" value={balance} type="neutral" isDark={isDark} />
                  <SummaryCard title="Total Income" value={income} type="success" isDark={isDark} />
                  <SummaryCard title="Total Expenses" value={expenses} type="danger" isDark={isDark} />
                </div>

                <div className={`border rounded-xl p-5 ${isDark ? "bg-[#131a2b] border-slate-800" : "bg-white border-slate-200 shadow-sm"}`}>
                  <h2 className={`font-medium mb-4 ${isDark ? "text-white" : "text-slate-800"}`}>Analytics Overview</h2>
                  <ChartSection data={filteredData} isDark={isDark} />
                </div>
              </div>

              <div className="space-y-6">
                <div className={`border rounded-xl p-5 ${isDark ? "bg-[#131a2b] border-slate-800" : "bg-white border-slate-200 shadow-sm"}`}>
                  <h3 className={`font-medium mb-3 ${isDark ? "text-white" : "text-slate-800"}`}>User Role Access</h3>
                  <RoleSwitcher role={role} setRole={setRole} isDark={isDark} />
                </div>
                <Insights data={filteredData} isDark={isDark} />
              </div>
            </div>
          )}

          {activeTab === "Transactions" && (
            <div className="space-y-4">
              <AdvancedFilters filters={filters} setFilters={setFilters} isDark={isDark} />
              {role === "admin" && <TransactionForm onSave={handleSave} editing={editing} isDark={isDark} />}
              <TransactionTable data={filteredData} role={role} onDelete={handleDelete} onEdit={setEditing} isDark={isDark} />
            </div>
          )}

          {activeTab === "Analytics" && (
            <div className={`border rounded-xl p-5 ${isDark ? "bg-[#131a2b] border-slate-800" : "bg-white border-slate-200 shadow-sm"}`}>
              <h2 className={`font-medium mb-4 ${isDark ? "text-white" : "text-slate-800"}`}>Deep Dive Analytics</h2>
              <ChartSection data={filteredData} isDark={isDark} />
            </div>
          )}

          {activeTab === "Settings" && (
            <div className="text-slate-500 p-10 text-center">Settings configuration coming soon.</div>
          )}

        </main>
      </div>
    </div>
  );
}