import { useContext } from "react";
import { motion } from "framer-motion";
import { AppContext } from "../context/AppContext";

const SummaryCards = () => {
  const { transactions, darkMode } = useContext(AppContext);

  const income = transactions
    .filter((t) => t.type === "income")
    .reduce((a, b) => a + b.amount, 0);

  const expense = transactions
    .filter((t) => t.type === "expense")
    .reduce((a, b) => a + b.amount, 0);

  const balance = income - expense;

  const cardStyle = `p-4 rounded-2xl backdrop-blur-lg border shadow-lg ${
    darkMode
      ? "bg-white/10 border-white/20 text-white"
      : "bg-white/60 border-white/40 text-black"
  }`;

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      
      {/* 💰 Balance */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className={cardStyle}
      >
        <p className="text-sm opacity-70">Balance</p>
        <h2 className="text-xl font-bold">₹{balance}</h2>
      </motion.div>

      {/* 🟢 Income */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className={`${cardStyle} ${
          darkMode ? "text-green-400" : "text-green-600"
        }`}
      >
        <p className="text-sm opacity-70">Income</p>
        <h2 className="text-xl font-bold">₹{income}</h2>
      </motion.div>

      {/* 🔴 Expense */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className={`${cardStyle} ${
          darkMode ? "text-red-400" : "text-red-600"
        }`}
      >
        <p className="text-sm opacity-70">Expense</p>
        <h2 className="text-xl font-bold">₹{expense}</h2>
      </motion.div>

    </div>
  );
};

export default SummaryCards;