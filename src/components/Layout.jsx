// // import { useState } from 'react';
// import Sidebar from "./Sidebar";
// import { Menu } from "lucide-react";

import { useState, useCallback, useMemo } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useTheme } from "../context/ThemeContext";
import Sidebar from "./Sidebar";
import {
  Menu,
  BarChart3,
  Receipt,
  Package,
  Settings,
  Search,
  Bell,
  User,
  Sun,
  Moon,
  Home,
  ShoppingCart,
  Archive,
  Cog,
  Lock,
  Users,
} from "lucide-react";
import { Capacitor } from "@capacitor/core";
import logo from "/xxxhdpi.png";

const isNative = true;//Capacitor.isNativePlatform();

// Professional Top Bar Component
const TopBar = ({ onMenuClick }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const { isDarkMode, toggleDarkMode } = useTheme();
  const [searchQuery, setSearchQuery] = useState("");
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);

  const notifications = useMemo(
    () => [
      {
        id: 1,
        title: "New order received",
        desc: "Order #239 is ready to process",
        time: "2 min ago",
        read: false,
      },
      {
        id: 2,
        title: "Sales report ready",
        desc: "Weekly sales report is available",
        time: "1 hr ago",
        read: true,
      },
      {
        id: 3,
        title: "Security alert",
        desc: "New login from a trusted device",
        time: "3 hr ago",
        read: false,
      },
    ],
    [],
  );

  const unreadCount = notifications.filter((item) => !item.read).length;
  const handleNotificationToggle = () =>
    setIsNotificationsOpen((open) => !open);
  const openNotificationsSettings = () => {
    setIsNotificationsOpen(false);
    navigate("/profile/notifications");
  };
  const goProfile = () => navigate("/profile");

  const getPageTitle = useMemo(() => {
    const path = location.pathname;
    const titles = {
      "/": "Dashboard",
      "/transactions": "Transactions",
      "/products": "Product Catalog",
      "/profile": "Profile",
      "/profile/edit": "Edit Profile",
      "/profile/general": "General Settings",
      "/profile/notifications": "Notifications",
      "/profile/privacy": "Privacy & Security",
      "/profile/team": "Team Settings",
    };
    return titles[path] || "IMPOS";
  }, [location.pathname]);

  const getPageIcon = useMemo(() => {
    const path = location.pathname;
    const icons = {
      "/": BarChart3,
      "/transactions": Receipt,
      "/products": Package,
      "/profile": User,
      "/profile/edit": User,
      "/profile/general": Cog,
      "/profile/notifications": Bell,
      "/profile/privacy": Lock,
      "/profile/team": Users,
    };
    return icons[path] || Home;
  }, [location.pathname]);

  const PageIcon = getPageIcon;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 ${
        isDarkMode
          ? "bg-gray-800 border-b border-gray-700"
          : "bg-white border-b border-gray-200"
      } shadow-sm`}
      style={{ position: "fixed", top: 0, left: 0, right: 0, zIndex: 40 }}
    >
      <div className="flex items-center justify-between h-16 px-4 lg:px-6">
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-3">
            <img src={logo} alt="IMPOS Logo" className="w-8 h-8 rounded-lg" />
            <div className="hidden sm:block">
              <h1
                className={`text-lg font-semibold ${
                  isDarkMode ? "text-white" : "text-gray-900"
                }`}
              >
                IMPOS
              </h1>
              <p
                className={`text-xs ${
                  isDarkMode ? "text-gray-400" : "text-gray-500"
                }`}
              >
                Inventory & POS
              </p>
            </div>
          </div>
        </div>

        <div className="hidden md:flex items-center space-x-2">
          <PageIcon
            className={`w-5 h-5 ${
              isDarkMode ? "text-gray-400" : "text-gray-500"
            }`}
          />
          <span
            className={`text-sm font-medium ${
              isDarkMode ? "text-gray-300" : "text-gray-700"
            }`}
          >
            {getPageTitle}
          </span>
        </div>

        <div className="flex items-center space-x-2">
          <div className="hidden sm:flex relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search
                className={`w-4 h-4 ${
                  isDarkMode ? "text-gray-400" : "text-gray-500"
                }`}
              />
            </div>
            <input
              type="text"
              placeholder="Search orders, products, customers..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className={`pl-10 pr-4 py-2 w-64 rounded-lg border ${
                isDarkMode
                  ? "bg-gray-700 border-gray-600 text-white placeholder-gray-400 focus:border-blue-500"
                  : "bg-white border-gray-300 text-gray-900 placeholder-gray-500 focus:border-blue-500"
              } focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50`}
            />
          </div>

          <button
            onClick={toggleDarkMode}
            className={`p-2 rounded-lg ${
              isDarkMode
                ? "hover:bg-gray-700 text-gray-300"
                : "hover:bg-gray-100 text-gray-600"
            }`}
            title={isDarkMode ? "Switch to light mode" : "Switch to dark mode"}
          >
            {isDarkMode ? (
              <Sun className="w-5 h-5" />
            ) : (
              <Moon className="w-5 h-5" />
            )}
          </button>

          <div className="relative">
            <button
              onClick={handleNotificationToggle}
              className={`p-2 rounded-lg relative ${
                isDarkMode
                  ? "hover:bg-gray-700 text-gray-300"
                  : "hover:bg-gray-100 text-gray-600"
              }`}
              title="Notifications"
            >
              <Bell className="w-5 h-5" />
              {unreadCount > 0 && (
                <span className="absolute -top-1 -right-1 h-4 w-4 bg-red-500 text-white text-[10px] rounded-full flex items-center justify-center">
                  {unreadCount}
                </span>
              )}
            </button>

            {isNotificationsOpen && (
              <div
                className={`absolute right-0 mt-2 w-80 rounded-3xl shadow-xl ring-1 ring-black/5 ${
                  isDarkMode
                    ? "bg-gray-900 text-white"
                    : "bg-white text-gray-900"
                }`}
              >
                <div
                  className={`p-4 border-b ${
                    isDarkMode ? "border-gray-800" : "border-slate-200"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <p className="font-semibold">Notifications</p>
                    <span className="text-xs text-gray-400">Recent</span>
                  </div>
                </div>
                <div className="max-h-64 overflow-y-auto p-4 space-y-3">
                  {notifications.map((item) => (
                    <div
                      key={item.id}
                      className={`rounded-3xl p-3 ${
                        item.read
                          ? isDarkMode
                            ? "bg-gray-800"
                            : "bg-slate-100"
                          : "bg-blue-50 text-slate-900"
                      }`}
                    >
                      <p className="font-medium">{item.title}</p>
                      <p className="text-sm text-gray-500">{item.desc}</p>
                      <p className="mt-2 text-xs text-gray-400">{item.time}</p>
                    </div>
                  ))}
                </div>
                <div
                  className={`border-t p-3 ${
                    isDarkMode ? "border-gray-800" : "border-slate-200"
                  }`}
                >
                  <button
                    onClick={openNotificationsSettings}
                    className="w-full rounded-full bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700"
                  >
                    Manage notification settings
                  </button>
                </div>
              </div>
            )}
          </div>

          <button
            onClick={goProfile}
            className={`p-2 rounded-lg ${
              isDarkMode
                ? "hover:bg-gray-700 text-gray-300"
                : "hover:bg-gray-100 text-gray-600"
            }`}
            title="Open profile"
          >
            <User className="w-5 h-5" />
          </button>
        </div>
      </div>
    </header>
  );
};

// Bottom Navigation Component for Native Platforms
const BottomNavigation = () => {
  const location = useLocation();
  const { isDarkMode } = useTheme();

  const navItems = useMemo(
    () => [
      { to: "/", icon: BarChart3, label: "Dashboard" },
      { to: "/transactions", icon: Receipt, label: "Transactions" },
      { to: "/products", icon: Package, label: "Products" },
      { to: "/profile", icon: User, label: "Profile" },
    ],
    [],
  );

  return (
    <div
      className={`fixed  bottom-0 p-2 left-0 right-0 z-50 ${
        isDarkMode
          ? "bg-gray-800 border-t border-gray-700"
          : "bg-white border-t border-gray-200"
      } shadow-lg`}
      style={{ position: "fixed", bottom: 0, left: 0, right: 0, zIndex: 50 }}
    >
      <nav className="flex justify-around p-2 items-center py-2">
        {navItems.map(({ to, icon: Icon, label }) => (
          <Link
            key={to}
            to={to}
            className={`flex flex-col items-center justify-center p-2 rounded-lg min-w-0 flex-1 ${
              location.pathname === to
                ? isDarkMode
                  ? "text-blue-400 bg-gray-700"
                  : "text-blue-600 bg-blue-50"
                : isDarkMode
                ? "text-gray-400 hover:text-gray-200"
                : "text-gray-600 hover:text-gray-800"
            }`}
          >
            <Icon className="w-5 h-5 mb-1" />
            <span className="text-xs font-medium truncate">{label}</span>
          </Link>
        ))}
      </nav>
    </div>
  );
};

const Layout = ({ children }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { isDarkMode } = useTheme();

  // useCallback to avoid recreating handlers on each render
  const openSidebar = useCallback(() => setSidebarOpen(true), []);
  const closeSidebar = useCallback(() => setSidebarOpen(false), []);

  return (
    <div
      className={`min-h-screen ${
        isDarkMode ? "bg-gray-900 text-white" : "bg-slate-50 text-gray-900"
      }`}
    >
      {/* Professional Top Bar - only shown on native platforms */}
      {isNative && <TopBar onMenuClick={openSidebar} />}

      {isNative ? (
        // Native platform: Top bar + Bottom navigation
        <>
          <div
            className={`pt-20 pb-20 ${
              isDarkMode ? "bg-gray-900" : "bg-slate-50"
            }`}
          >
            {children}
          </div>
          <BottomNavigation />
        </>
      ) : (
        // Web platform: Sidebar navigation only
        <>
          <Sidebar isOpen={sidebarOpen} onClose={closeSidebar} />
          <div className="flex-1 md:ml-64">
            {!sidebarOpen && (
              <button
                onClick={openSidebar}
                className={`md:hidden fixed top-4 left-4 z-20 p-2 rounded shadow ${
                  isDarkMode
                    ? "bg-gray-800 text-white hover:bg-gray-700"
                    : "bg-white text-gray-900 hover:bg-gray-100"
                }`}
              >
                <Menu className="w-6 h-6" />
              </button>
            )}
            <div className="p-5 pt-16 md:pt-8">{children}</div>
          </div>
        </>
      )}
    </div>
  );
};

export default Layout;
