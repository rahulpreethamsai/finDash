export default function RoleSwitcher({ role, setRole }) {
  return (
    <select value={role} onChange={(e) => setRole(e.target.value)} className="bg-[#0b1121] border border-slate-700 text-white text-sm rounded p-2 w-full focus:outline-none focus:border-blue-500">
      <option value="viewer">Viewer (Read Only)</option>
      <option value="admin">Admin (Full Access)</option>
    </select>
  );
}