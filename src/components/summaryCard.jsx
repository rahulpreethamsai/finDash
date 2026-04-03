export default function SummaryCard({ title, value, type, isDark }) {
  const colorMap = {
    neutral: isDark ? "text-white" : "text-slate-800",
    success: "text-emerald-500",
    danger: "text-rose-500"
  };

  return (
    <div className={`border rounded-xl p-5 ${isDark ? "bg-[#131a2b] border-slate-800" : "bg-white border-slate-200 shadow-sm"}`}>
      <h2 className="text-slate-400 text-sm font-medium">{title}</h2>
      <p className={`text-2xl font-bold mt-2 ${colorMap[type]}`}>₹{value.toLocaleString()}</p>
    </div>
  );
}