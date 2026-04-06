import { createContext, useState, useEffect } from "react";


export const AppContext = createContext();

export const AppProvider = ({ children }) => {

  // 🌙 Dark Mode (Load from localStorage)
  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem("darkMode") === "true";
  });

  // 👤 Role
  const [role, setRole] = useState("viewer");

  // 💾 Transactions (Load from localStorage)
  const [transactions, setTransactions] = useState(() => {
    const saved = localStorage.getItem("transactions");
    return saved
      ? JSON.parse(saved)
      : [
          {
            id: 1,
            date: "2026-04-01",
            amount: 5000,
            category: "Salary",
            type: "income",
          },
          {
            id: 2,
            date: "2026-04-02",
            amount: 1200,
            category: "Food",
            type: "expense",
          },
        ];
  });

  // 🔥 Save Dark Mode
  useEffect(() => {
    localStorage.setItem("darkMode", darkMode);
  }, [darkMode]);

  // 🔥 Save Transactions
  useEffect(() => {
    localStorage.setItem("transactions", JSON.stringify(transactions));
  }, [transactions]);

  return (
    <AppContext.Provider
      value={{
        transactions,
        setTransactions,
        role,
        setRole,
        darkMode,
        setDarkMode,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};