import { useContext } from "react";
import { AppContext } from "../context/AppContext";

const ExportButtons = () => {
  const { transactions, darkMode } = useContext(AppContext);

  // 📤 CSV Export
  const exportCSV = () => {
    if (!transactions.length) return;

    const headers = ["Date", "Amount", "Category", "Type"];

    const rows = transactions.map((t) =>
      [t.date, t.amount, t.category, t.type].join(",")
    );

    const csvContent = [headers.join(","), ...rows].join("\n");

    const blob = new Blob([csvContent], { type: "text/csv" });
    const url = window.URL.createObjectURL(blob);

    const a = document.createElement("a");
    a.href = url;
    a.download = "transactions.csv";
    a.click();
  };

  // 📤 JSON Export
  const exportJSON = () => {
    if (!transactions.length) return;

    const blob = new Blob(
      [JSON.stringify(transactions, null, 2)],
      { type: "application/json" }
    );

    const url = window.URL.createObjectURL(blob);

    const a = document.createElement("a");
    a.href = url;
    a.download = "transactions.json";
    a.click();
  };

  return (
    <div className="flex gap-3 mb-4 flex-wrap">
      
      {/* CSV Button */}
      <button
        onClick={exportCSV}
        className={`px-4 py-2 rounded-xl shadow-md transition hover:scale-105 ${
          darkMode
            ? "bg-green-500 text-white"
            : "bg-green-600 text-white"
        }`}
      >
        Export CSV
      </button>

      {/* JSON Button */}
      <button
        onClick={exportJSON}
        className={`px-4 py-2 rounded-xl shadow-md transition hover:scale-105 ${
          darkMode
            ? "bg-blue-500 text-white"
            : "bg-blue-600 text-white"
        }`}
      >
        Export JSON
      </button>

    </div>
  );
};

export default ExportButtons;