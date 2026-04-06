import { useContext } from "react";
import { AppContext } from "../context/AppContext";

const Insights = () => {
  const { transactions, darkMode } = useContext(AppContext);

  const expenses = transactions.filter((t) => t.type === "expense");

  const categoryMap = {};
  expenses.forEach((t) => {
    categoryMap[t.category] =
      (categoryMap[t.category] || 0) + t.amount;
  });

  const highest = Object.keys(categoryMap).reduce(
    (a, b) => (categoryMap[a] > categoryMap[b] ? a : b),
    ""
  );

  return (
    <div className={`p-4 rounded-2xl backdrop-blur-lg border shadow-lg ${
      darkMode
        ? "bg-white/10 border-white/20"
        : "bg-white/60 border-white/40"
    }`}>
      <h2 className="font-bold mb-2">Insights</h2>

      <p>Highest Spending: {highest || "N/A"}</p>
      <p>Total Transactions: {transactions.length}</p>
      <p>
        Total Expense: ₹
        {expenses.reduce((a, b) => a + b.amount, 0)}
      </p>

      {highest && (
        <p className="text-sm mt-2 opacity-70">
          You are spending more on <b>{highest}</b>.
        </p>
      )}
    </div>
  );
};

export default Insights;