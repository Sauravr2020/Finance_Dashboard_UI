import { useContext } from "react";
import { AppContext } from "../context/AppContext";

const DarkModeToggle = () => {
  const { darkMode, setDarkMode } = useContext(AppContext);

  return (
    <div
      onClick={() => setDarkMode(!darkMode)}
      className={`w-20 h-10 flex items-center rounded-full p-1 cursor-pointer transition
      ${
        darkMode
          ? "bg-gradient-to-r from-green-400 to-blue-500"
          : "bg-gray-300"
      }`}
    >
      <div
        className={`bg-white w-8 h-8 rounded-full shadow-md transform transition duration-300
        ${darkMode ? "translate-x-10" : "translate-x-0"}`}
      ></div>
    </div>
  );
};

export default DarkModeToggle;