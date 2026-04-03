import {
  PieChart, Pie, Cell, Tooltip as PieTooltip, Legend,
  LineChart, Line, XAxis, YAxis, Tooltip as LineTooltip, ResponsiveContainer, CartesianGrid
} from "recharts";

const COLORS = ['#3b82f6', '#10b981', '#f43f5e', '#f59e0b', '#8b5cf6', '#06b6d4'];

export default function ChartSection({ data, isDark }) {
  const expenses = data.filter(d => d.type === "expense");

  const categoryData = Object.values(
    expenses.reduce((acc, curr) => {
      acc[curr.category] = acc[curr.category] || { name: curr.category, value: 0 };
      acc[curr.category].value += Number(curr.amount);
      return acc;
    }, {})
  );

  const gridColor = isDark ? "#1e293b" : "#e2e8f0";
  const textColor = isDark ? "#94a3b8" : "#64748b";

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 h-[300px]">
      
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie 
            data={categoryData} 
            dataKey="value" 
            nameKey="name" 
            cx="50%" 
            cy="50%" 
            outerRadius={90} 
            innerRadius={60}
            stroke="none"
          >
            {categoryData.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <PieTooltip 
            contentStyle={{ backgroundColor: isDark ? '#1e293b' : '#fff', border: 'none', borderRadius: '8px', color: isDark ? '#fff' : '#000' }} 
            itemStyle={{ color: isDark ? '#fff' : '#000' }}
          />
          <Legend verticalAlign="bottom" height={36} wrapperStyle={{ color: textColor }} />
        </PieChart>
      </ResponsiveContainer>

      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke={gridColor} vertical={false} />
          <XAxis dataKey="date" stroke={textColor} fontSize={12} tickLine={false} />
          <YAxis stroke={textColor} fontSize={12} tickLine={false} axisLine={false} />
          <LineTooltip 
            contentStyle={{ backgroundColor: isDark ? '#1e293b' : '#fff', border: 'none', borderRadius: '8px', color: isDark ? '#fff' : '#000' }} 
          />
          <Line 
            type="monotone" 
            dataKey="amount" 
            stroke="#3b82f6" 
            strokeWidth={3} 
            dot={{ r: 4, fill: '#3b82f6', strokeWidth: 0 }} 
            activeDot={{ r: 6 }} 
          />
        </LineChart>
      </ResponsiveContainer>

    </div>
  );
}