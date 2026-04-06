import { useState, useContext } from "react";
import { AppContext } from "../context/AppContext";

const AddTransaction = () => {
  const { transactions, setTransactions, darkMode } = useContext(AppContext);

  const [form, setForm] = useState({
    date: "",
    amount: "",
    category: "",
    type: "expense",
  });

  const [showForm, setShowForm] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.date || !form.amount || !form.category) return;

    const newTransaction = {
      id: Date.now(),
      ...form,
      amount: Number(form.amount),
    };

    setTransactions([...transactions, newTransaction]);

    setForm({
      date: "",
      amount: "",
      category: "",
      type: "expense",
    });

    setShowForm(false);
  };

  return (
    <div className="mb-4">
      
      {/* 🔥 Add Button */}
      <button
        onClick={() => setShowForm(!showForm)}
        className="mb-3 bg-gradient-to-r from-purple-500 to-indigo-500 text-white px-4 py-2 rounded-xl shadow-md hover:scale-105 transition"
      >
        + Add Transaction
      </button>

      {/* 🔥 FORM */}
      {showForm && (
        <form onSubmit={handleSubmit} className="flex flex-col gap-3">
          
          {/* Inputs */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
            
            <input
              type="date"
              name="date"
              value={form.date}
              onChange={handleChange}
              className={`p-3 rounded-xl border ${
                darkMode
                  ? "bg-white/10 text-white border-white/20"
                  : "bg-white/70 border-gray-300"
              }`}
            />

            <input
              type="number"
              name="amount"
              placeholder="Amount"
              value={form.amount}
              onChange={handleChange}
              className={`p-3 rounded-xl border ${
                darkMode
                  ? "bg-white/10 text-white border-white/20"
                  : "bg-white/70 border-gray-300"
              }`}
            />

            <input
              type="text"
              name="category"
              placeholder="Category"
              value={form.category}
              onChange={handleChange}
              className={`p-3 rounded-xl border ${
                darkMode
                  ? "bg-white/10 text-white border-white/20"
                  : "bg-white/70 border-gray-300"
              }`}
            />

            {/* 🔥 FIXED TYPE SELECT (NO DROPDOWN BUG) */}
            <div className="flex items-center justify-between gap-2 rounded-xl p-1 
              bg-white/10 backdrop-blur-md border border-white/20">
              
              {/* Expense */}
              <button
                type="button"
                onClick={() => setForm({ ...form, type: "expense" })}
                className={`flex-1 py-2 rounded-lg text-sm transition ${
                  form.type === "expense"
                    ? "bg-red-500 text-white"
                    : "text-gray-300 hover:bg-white/10"
                }`}
              >
                Expense
              </button>

              {/* Income */}
              <button
                type="button"
                onClick={() => setForm({ ...form, type: "income" })}
                className={`flex-1 py-2 rounded-lg text-sm transition ${
                  form.type === "income"
                    ? "bg-green-500 text-white"
                    : "text-gray-300 hover:bg-white/10"
                }`}
              >
                Income
              </button>
            </div>
          </div>

          {/* 🔥 Submit Button */}
          <button
            type="submit"
            className="w-full bg-gradient-to-r from-green-400 to-blue-500 text-white py-3 rounded-xl hover:scale-[1.01] transition"
          >
            Add Transaction
          </button>
        </form>
      )}
    </div>
  );
};

export default AddTransaction;