export default function TransactionTable({ data, onDelete, onEdit, role, isDark }) {
  return (
    <div className={`border rounded-xl overflow-hidden transition-colors ${isDark ? "bg-[#131a2b] border-slate-800" : "bg-white border-slate-200"}`}>
      <div className="overflow-x-auto">
        <table className={`w-full text-left text-sm ${isDark ? "text-slate-300" : "text-slate-600"}`}>
          <thead className={`uppercase text-xs font-semibold ${isDark ? "bg-[#1e293b] text-slate-400" : "bg-slate-100 text-slate-500"}`}>
            <tr>
              <th className="px-5 py-3 whitespace-nowrap">Date</th>
              <th className="px-5 py-3 whitespace-nowrap">Amount</th>
              <th className="px-5 py-3 whitespace-nowrap">Category</th>
              <th className="px-5 py-3 whitespace-nowrap">Type</th>
              {role === "admin" && <th className="px-5 py-3 text-right">Actions</th>}
            </tr>
          </thead>
          <tbody className={`divide-y ${isDark ? "divide-slate-800" : "divide-slate-100"}`}>
            {data.map((t) => (
              <tr key={t.id} className={`transition-colors ${isDark ? "hover:bg-slate-800/50" : "hover:bg-slate-50"}`}>
                <td className="px-5 py-3">{t.date}</td>
                <td className={`px-5 py-3 font-medium ${
                  t.type === 'income' ? 'text-emerald-500' : (isDark ? 'text-white' : 'text-slate-900')
                }`}>
                  {t.type === 'income' ? '+' : '-'}₹{Number(t.amount).toLocaleString()}
                </td>
                <td className="px-5 py-3">{t.category}</td>
                <td className="px-5 py-3">
                  <span className={`px-2 py-1 rounded text-xs whitespace-nowrap ${
                    t.type === 'income' 
                      ? 'bg-emerald-500/10 text-emerald-500' 
                      : (isDark ? 'bg-slate-700 text-slate-300' : 'bg-slate-200 text-slate-600')
                  }`}>
                    {t.type}
                  </span>
                </td>
                {role === "admin" && (
                  <td className="px-5 py-3 text-right space-x-3 whitespace-nowrap">
                    <button onClick={() => onEdit(t)} className="text-blue-500 hover:text-blue-400 font-medium">Edit</button>
                    <button onClick={() => onDelete(t.id)} className="text-rose-500 hover:text-rose-400 font-medium">Delete</button>
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}