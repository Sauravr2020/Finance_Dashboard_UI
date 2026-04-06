import { useContext } from "react";
import { AppContext } from "../context/AppContext";

const RoleToggle = () => {
  const { role, setRole, darkMode } = useContext(AppContext);

  return (
    <div
      className={`flex p-1 rounded-full ${
        darkMode
          ? "bg-white/10 backdrop-blur-md"
          : "bg-white/60 backdrop-blur-md"
      }`}
    >
      {/* Viewer */}
      <button
        onClick={() => setRole("viewer")}
        className={`px-4 py-2 rounded-full text-sm font-medium transition ${
          role === "viewer"
            ? "bg-gradient-to-r from-purple-500 to-indigo-500 text-white shadow-md"
            : darkMode
            ? "text-gray-300 hover:text-white"
            : "text-gray-600 hover:text-black"
        }`}
      >
        Viewer
      </button>

      {/* Admin */}
      <button
        onClick={() => setRole("admin")}
        className={`px-4 py-2 rounded-full text-sm font-medium transition ${
          role === "admin"
            ? "bg-gradient-to-r from-purple-500 to-indigo-500 text-white shadow-md"
            : darkMode
            ? "text-gray-300 hover:text-white"
            : "text-gray-600 hover:text-black"
        }`}
      >
        Admin
      </button>
    </div>
  );
};

export default RoleToggle;