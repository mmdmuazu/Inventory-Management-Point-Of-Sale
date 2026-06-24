import { memo } from "react";
import { useTheme } from "../context/ThemeContext";

const StatCard = memo(({ title, value, icon: Icon }) => {
  const { isDarkMode } = useTheme();

  return (
    <div
      className={`${isDarkMode ? "bg-gray-800" : "bg-white"} p-6 rounded-lg shadow-md`}
    >
      <div className="flex items-center justify-between">
        <div>
          <p
            className={`${isDarkMode ? "text-gray-400" : "text-gray-600"} text-sm`}
          >
            {title}
          </p>
          <p
            className={`text-2xl font-bold ${isDarkMode ? "text-white" : "text-gray-800"}`}
          >
            {value}
          </p>
        </div>
        <Icon className="w-8 h-8 text-blue-600" />
      </div>
    </div>
  );
});

export default StatCard;
