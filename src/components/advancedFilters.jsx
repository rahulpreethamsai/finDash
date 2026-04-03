export default function AdvancedFilters({ filters, setFilters }) {
  return (
    <div className="bg-transparent border p-3 rounded-xl shadow mb-4 flex gap-4 flex-wrap">

      <input type="date" onChange={(e) => setFilters({...filters, start: e.target.value})} className="text-white bg-black p-1 rounded-xl"/>

      <input type="date" onChange={(e) => setFilters({...filters, end: e.target.value})} className="text-white bg-black p-1 rounded-xl"/>

      <select
        onChange={(e) => setFilters({...filters, type: e.target.value})} className="text-white bg-black p-1 rounded-xl">
        <option value="">All</option>
        <option value="income">Income</option>
        <option value="expense">Expense</option>
      </select>

      <input placeholder="Category" onChange={(e) => setFilters({...filters, category: e.target.value})} className="text-white bg-black p-1 rounded-xl" />

    </div>
  );
}