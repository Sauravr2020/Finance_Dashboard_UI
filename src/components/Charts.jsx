import { useContext } from "react";
import { motion } from "framer-motion";
import { AppContext } from "../context/AppContext";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";

const Charts = () => {
  const { transactions, darkMode } = useContext(AppContext);

  const lineData = transactions.map((t) => ({
    date: t.date,
    amount: t.amount,
  }));

  const expenseData = {};

  transactions
    .filter((t) => t.type === "expense")
    .forEach((t) => {
      expenseData[t.category] =
        (expenseData[t.category] || 0) + t.amount;
    });

  const pieData = Object.keys(expenseData).map((key) => ({
    name: key,
    value: expenseData[key],
  }));

  const COLORS = ["#6366f1", "#22c55e", "#f97316", "#ec4899"];

  const cardStyle = `p-4 rounded-2xl backdrop-blur-lg border shadow-lg ${
    darkMode
      ? "bg-white/10 border-white/20 text-white"
      : "bg-white/60 border-white/40 text-black"
  }`;

  return (
    <div className="grid md:grid-cols-2 gap-6">

      {/* 🔥 LINE CHART */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className={cardStyle}
      >
        <h2 className="font-semibold mb-3">Balance Trend</h2>

        <ResponsiveContainer width="100%" height={260}>
          <LineChart data={lineData}>
            <XAxis dataKey="date" stroke={darkMode ? "#ccc" : "#000"} />
            <YAxis stroke={darkMode ? "#ccc" : "#000"} />

            <Tooltip
              contentStyle={{
                backgroundColor: darkMode ? "#1f2937" : "#fff",
                border: "none",
                borderRadius: "10px",
              }}
            />

            <Line
              type="monotone"
              dataKey="amount"
              stroke="#6366f1"
              strokeWidth={3}
              dot={{ r: 5 }}
              activeDot={{ r: 7 }}
              isAnimationActive={true}
            />
          </LineChart>
        </ResponsiveContainer>
      </motion.div>

      {/* 🔥 PIE CHART */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8, rotate: -10 }}
        animate={{ opacity: 1, scale: 1, rotate: 0 }}
        transition={{ duration: 0.6 }}
        className={cardStyle}
      >
        <h2 className="font-semibold mb-3">Spending Breakdown</h2>

        <ResponsiveContainer width="100%" height={260}>
          <PieChart>
            <Pie
              data={pieData}
              dataKey="value"
              innerRadius={60}
              outerRadius={90}
              paddingAngle={5}
              isAnimationActive={true}
            >
              {pieData.map((_, index) => (
                <Cell
                  key={index}
                  fill={COLORS[index % COLORS.length]}
                />
              ))}
            </Pie>

            <Tooltip
              contentStyle={{
                backgroundColor: darkMode ? "#1f2937" : "#fff",
                border: "none",
                borderRadius: "10px",
              }}
            />
          </PieChart>
        </ResponsiveContainer>

        <p className="text-center mt-2 text-sm opacity-70">
          Expense Distribution
        </p>
      </motion.div>

    </div>
  );
};

export default Charts;