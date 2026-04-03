import { TrendingUp, TrendingDown, Lightbulb } from "lucide-react";

export default function Insights({ data, isDark }) {
  if (!data || data.length === 0) return null;

  const expenses = data.filter(d => d.type === "expense");
  const monthlyExpenses = {};
  
  expenses.forEach(d => {
    const month = d.date.slice(0, 7); 
    monthlyExpenses[month] = (monthlyExpenses[month] || 0) + Number(d.amount);
  });

  const sortedMonths = Object.keys(monthlyExpenses).sort();

  if (sortedMonths.length < 2) {
    return (
      <div className={`border rounded-xl p-5 ${isDark ? "bg-[#131a2b] border-slate-800" : "bg-white border-slate-200 shadow-sm"}`}>
        <h3 className={`font-medium flex items-center gap-2 mb-3 ${isDark ? "text-white" : "text-slate-800"}`}>
          <Lightbulb className="w-4 h-4 text-yellow-500" /> AI Insights
        </h3>
        <p className="text-sm text-slate-500">Keep logging data! We need at least 2 months of expenses to generate trends.</p>
      </div>
    );
  }

  const currentMonthStr = sortedMonths[sortedMonths.length - 1];
  const previousMonthStr = sortedMonths[sortedMonths.length - 2];

  const currentSpent = monthlyExpenses[currentMonthStr] || 0;
  const previousSpent = monthlyExpenses[previousMonthStr] || 0;

  const hasIncreased = currentSpent > previousSpent;
  const diff = Math.abs(currentSpent - previousSpent);
  const percentage = previousSpent > 0 ? ((diff / previousSpent) * 100).toFixed(1) : 100;

  const formatMonth = (dateStr) => {
    const date = new Date(dateStr + "-01");
    return date.toLocaleString('default', { month: 'long' });
  };

  const badgeClasses = hasIncreased 
    ? "bg-rose-500/20 text-rose-500 border border-rose-500/30" 
    : "bg-emerald-500/20 text-emerald-500 border border-emerald-500/30";

  const TrendIcon = hasIncreased ? TrendingUp : TrendingDown;

  return (
    <div className={`border rounded-xl p-5 ${isDark ? "bg-[#131a2b] border-slate-800" : "bg-white border-slate-200 shadow-sm"}`}>
      <h3 className={`font-medium flex items-center gap-2 mb-4 ${isDark ? "text-white" : "text-slate-800"}`}>
        <Lightbulb className="w-4 h-4 text-yellow-500" /> AI Insights
      </h3>
      
      <div className="space-y-4">
        <div>
          <p className="text-xs text-slate-500 uppercase font-semibold tracking-wider mb-1">Month-over-Month</p>
          <p className="text-sm text-slate-400">
            You spent <span className={`font-semibold ${isDark ? 'text-white' : 'text-slate-900'}`}>₹{currentSpent.toLocaleString()}</span> in {formatMonth(currentMonthStr)}, compared to <span className="font-semibold">₹{previousSpent.toLocaleString()}</span> in {formatMonth(previousMonthStr)}.
          </p>
        </div>

        <div className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-sm font-medium ${badgeClasses}`}>
          <TrendIcon className="w-4 h-4" />
          <span>Spending {hasIncreased ? "Increased" : "Decreased"} by {percentage}%</span>
        </div>

        <div className="pt-3 mt-3 border-t border-slate-800/50">
           <p className="text-xs text-slate-500 mb-2">Past 3 Months Total Expenses:</p>
           <div className="space-y-2">
             {sortedMonths.slice(-3).reverse().map(month => (
               <div key={month} className="flex justify-between items-center text-sm">
                 <span className="text-slate-400">{formatMonth(month)}</span>
                 <span className={`font-medium ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>₹{monthlyExpenses[month].toLocaleString()}</span>
               </div>
             ))}
           </div>
        </div>
      </div>
    </div>
  );
}