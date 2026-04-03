export default function ExportButton({ data }) {
  const handleExport = () => {
    const csv = [
      ["Date","Amount","Category","Type"],
      ...data.map(d => [d.date, d.amount, d.category, d.type])
    ]
    .map(row => row.join(","))
    .join("\n");

    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);

    const a = document.createElement("a");
    a.href = url;
    a.download = "transactions.csv";
    a.click();
  };

  return (
    <button onClick={handleExport} className="bg-black text-white px-4 py-2 rounded">
      Export CSV
    </button>
  );
}