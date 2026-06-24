import { memo } from "react";
import { useTheme } from "../context/ThemeContext";

const Inventory = () => {
  const { isDarkMode } = useTheme();

  return (
    <div className="mb-[100%]">
      <h1
        className={`text-3xl font-bold mb-8 ${isDarkMode ? "text-white" : "text-gray-800"}`}
      >
        Inventory
      </h1>
      <p className={`${isDarkMode ? "text-gray-400" : "text-gray-600"}`}>
        Inventory management coming soon...
      </p>
    </div>
  );
};

export default memo(Inventory);
