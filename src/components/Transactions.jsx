import { useContext, useState } from "react";
import { AppContext } from "../context/AppContext";
import AddTransaction from "./AddTransaction";
import ExportButtons from "./ExportButtons";

const Transactions = () => {
  const { transactions, role, setTransactions, darkMode } =
    useContext(AppContext);

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");

  // 🔍 Filter Logic
  const filteredData = transactions.filter((t) => {
    const matchSearch = t.category
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchFilter =
      filter === "all" ? true : t.type === filter;

    return matchSearch && matchFilter;
  });

  // ❌ Delete
  const deleteItem = (id) => {
    if (role !== "admin") return;
    setTransactions(transactions.filter((t) => t.id !== id));
  };

  return (
    <div
      className={`p-4 rounded-2xl backdrop-blur-lg border shadow-lg transition ${
        darkMode
          ? "bg-white/10 border-white/20 text-white"
          : "bg-white/60 border-white/40 text-black"
      }`}
    >
      <h2 className="font-bold text-lg mb-4">Transactions</h2>

      {/* ➕ Add Transaction */}
      {role === "admin" && <AddTransaction />}

      {/* 📤 Export Buttons */}
      <ExportButtons />

      {/* 🔍 Search + Filter */}
      <div className="flex flex-col md:flex-row gap-3 mb-4">
        
        {/* Search */}
        <input
          type="text"
          placeholder="Search category..."
          className={`p-3 rounded-xl border outline-none transition ${
            darkMode
              ? "bg-white/10 text-white placeholder-gray-300 border-white/20"
              : "bg-white/70 border-gray-300"
          }`}
          onChange={(e) => setSearch(e.target.value)}
        />

        {/* Filter Dropdown */}
        <div className="relative w-full md:w-44">
          <select
            className={`appearance-none w-full px-4 py-3 pr-10 rounded-xl border cursor-pointer outline-none transition ${
              darkMode
                ? "bg-gray-800 text-white border-white/20"
                : "bg-white text-black border-gray-300"
            }`}
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
          >
            <option value="all" style={{ background: "#1f2937", color: "white" }}>
              All
            </option>
            <option value="income" style={{ background: "#1f2937", color: "white" }}>
              Income
            </option>
            <option value="expense" style={{ background: "#1f2937", color: "white" }}>
              Expense
            </option>
          </select>

          {/* Custom Arrow */}
          <span className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400">
            ▼
          </span>
        </div>
      </div>

      {/* 📋 Table */}
      {filteredData.length === 0 ? (
        <p className="text-center opacity-70">
          No transactions found
        </p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-center rounded-xl overflow-hidden">
            
            {/* Header */}
            <thead className="bg-white/20 backdrop-blur-md">
              <tr>
                <th className="p-2">Date</th>
                <th className="p-2">Amount</th>
                <th className="p-2">Category</th>
                <th className="p-2">Type</th>
                {role === "admin" && (
                  <th className="p-2">Action</th>
                )}
              </tr>
            </thead>

            {/* Body */}
            <tbody>
              {filteredData.map((t) => (
                <tr
                  key={t.id}
                  className="border-t hover:bg-white/10 transition"
                >
                  <td className="p-2">{t.date}</td>

                  <td className="p-2 font-medium">
                    ₹{t.amount}
                  </td>

                  <td className="p-2">{t.category}</td>

                  <td
                    className={`p-2 ${
                      t.type === "income"
                        ? "text-green-400"
                        : "text-red-400"
                    }`}
                  >
                    {t.type}
                  </td>

                  {role === "admin" && (
                    <td className="p-2">
                      <button
                        onClick={() => deleteItem(t.id)}
                        className="text-red-400 hover:underline"
                      >
                        Delete
                      </button>
                    </td>
                  )}
                </tr>
              ))}
            </tbody>

          </table>
        </div>
      )}
    </div>
  );
};

export default Transactions;