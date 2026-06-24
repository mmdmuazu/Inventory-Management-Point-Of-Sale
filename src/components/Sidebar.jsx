import { memo, useMemo } from "react";
import { Link, useLocation } from "react-router-dom";
import { useTheme } from "../context/ThemeContext";
import {
  BarChart3,
  Receipt,
  Package,
  User,
  X,
  Sun,
  Moon,
  Users,
  Cog,
} from "lucide-react";
import logo from "/xxxhdpi.png";

const Sidebar = ({ isOpen, onClose }) => {
  const location = useLocation();
  const { isDarkMode, toggleDarkMode } = useTheme();

  const navItems = useMemo(
    () => [
      { to: "/", icon: BarChart3, label: "Dashboard" },
      { to: "/transactions", icon: Receipt, label: "Transactions" },
      { to: "/products", icon: Package, label: "Products" },
      { to: "/contacts", icon: Users, label: "Contacts" },
      { to: "/tools/pricing", icon: Cog, label: "Pricing" },
      { to: "/profile", icon: User, label: "Profile" },
    ],
    [],
  );

  return (
    <div
      className={`${
        isDarkMode ? "bg-gray-800 shadow-lg" : "bg-white shadow-lg"
      } h-full w-64 fixed left-0 top-0 z-10 transform ${
        isOpen ? "translate-x-0" : "-translate-x-full"
      } transition-transform duration-300 ease-in-out md:translate-x-0`}
    >
      <div className="p-4">
        <div className="flex items-center space-x-3">
          <img src={logo} alt="IMPOS Logo" className="w-8 h-8 rounded-lg" />
          <h2
            className={`text-xl font-bold ${
              isDarkMode ? "text-white" : "text-gray-800"
            }`}
          >
            IMPOS
          </h2>
        </div>
      </div>
      <button
        onClick={onClose}
        className={`md:hidden absolute top-4 right-4 ${
          isDarkMode
            ? "text-gray-400 hover:text-gray-200"
            : "text-gray-500 hover:text-gray-700"
        }`}
      >
        <X className="w-6 h-6" />
      </button>
      <nav className="mt-8">
        {navItems.map(({ to, icon: Icon, label }) => (
          <Link
            key={to}
            to={to}
            onClick={onClose}
            className={`flex items-center px-4 py-3 ${
              isDarkMode
                ? "text-gray-300 hover:bg-gray-700"
                : "text-gray-700 hover:bg-gray-100"
            } ${
              location.pathname === to
                ? isDarkMode
                  ? "bg-blue-900 text-blue-300"
                  : "bg-blue-100 text-blue-600"
                : ""
            }`}
          >
            <Icon className="w-5 h-5 mr-3" />
            {label}
          </Link>
        ))}
      </nav>

      {/* Theme Toggle */}
      <div className="absolute bottom-4 left-4 right-4">
        <button
          onClick={toggleDarkMode}
          className={`w-full flex items-center justify-center px-4 py-3 rounded-lg font-medium transition-colors ${
            isDarkMode
              ? "bg-gray-700 text-gray-300 hover:bg-gray-600"
              : "bg-gray-100 text-gray-700 hover:bg-gray-200"
          }`}
          title={isDarkMode ? "Switch to light mode" : "Switch to dark mode"}
        >
          {isDarkMode ? (
            <Sun className="w-5 h-5 mr-2" />
          ) : (
            <Moon className="w-5 h-5 mr-2" />
          )}
          {isDarkMode ? "Light Mode" : "Dark Mode"}
        </button>
      </div>
    </div>
  );
};

export default memo(Sidebar);
