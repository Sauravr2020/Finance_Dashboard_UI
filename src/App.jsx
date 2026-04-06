import { useContext } from "react";
import { AppContext } from "./context/AppContext";
import Dashboard from "./components/Dashboard";
import RoleToggle from "./components/RoleToggle";
import DarkModeToggle from "./components/DarkModeToggle";

function App() {
  const { darkMode } = useContext(AppContext);

  return (
    <div
      className={`min-h-screen p-6 transition duration-300 ${
        darkMode
          ? "bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white"
          : "bg-gradient-to-br from-purple-100 via-blue-100 to-pink-100 text-black"
      }`}
    >
      {/* 🔥 FIXED HEADER */}
      <div className="flex items-center justify-between mb-6">
        
        {/* LEFT SIDE */}
        <div className="flex items-center gap-4">
          <RoleToggle />
        </div>

        {/* RIGHT SIDE */}
        <div>
          <DarkModeToggle />
        </div>

      </div>

      <Dashboard />
    </div>
  );
}

export default App;