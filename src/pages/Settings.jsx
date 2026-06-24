import { memo, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useTheme } from "../context/ThemeContext";
import { useAuth } from "../context/AuthContext";
import {
  Moon,
  Sun,
  Upload,
  ChevronRight,
  Home,
  Bell,
  Lock,
  Users,
  LogOut,
} from "lucide-react";

const Settings = () => {
  const { isDarkMode, toggleDarkMode } = useTheme();
  const { logout } = useAuth();
  const navigate = useNavigate();
  const [businessName, setBusinessName] = useState("My Business");
  const [profilePhoto, setProfilePhoto] = useState(null);

  const handlePhotoUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setProfilePhoto(reader.result);
      reader.readAsDataURL(file);
    }
  };

  const handleLogout = async () => {
    await logout();
    navigate("/login");
  };

  const settingsOptions = useMemo(
    () => [
      {
        icon: Home,
        label: "General",
        description: "Account and business settings",
        path: "/settings/general",
      },
      {
        icon: Bell,
        label: "Notifications",
        description: "Manage your alerts and channels",
        path: "/settings/notifications",
      },
      {
        icon: Lock,
        label: "Privacy & Security",
        description: "Protect your account and data",
        path: "/settings/privacy",
      },
      {
        icon: Users,
        label: "Team",
        description: "Manage team members and roles",
        path: "/settings/team",
      },
      {
        icon: LogOut,
        label: "Logout",
        description: "Sign out of your account",
        action: "logout",
      },
    ],
    [],
  );

  return (
    <div
      className={`min-h-screen ${
        isDarkMode ? "bg-gray-900 text-white" : "bg-gray-50 text-gray-900"
      }`}
    >
      <div className="max-w-5xl mx-auto p-4 md:p-6">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold">Settings</h1>
            <p
              className={`mt-2 text-sm ${
                isDarkMode ? "text-gray-400" : "text-gray-500"
              }`}
            >
              Manage your account, preferences, security and team settings.
            </p>
          </div>
          <button
            onClick={toggleDarkMode}
            className={`rounded-full px-4 py-2 text-sm font-semibold flex items-center gap-2 ${
              isDarkMode
                ? "bg-gray-700 text-white hover:bg-gray-600"
                : "bg-slate-100 text-slate-900 hover:bg-slate-200"
            }`}
          >
            {isDarkMode ? <Sun size={18} /> : <Moon size={18} />}
            {isDarkMode ? "Light Mode" : "Dark Mode"}
          </button>
        </div>

        {/* Business Info Card */}
        <div
          className={`rounded-2xl p-6 mb-8 ${
            isDarkMode
              ? "bg-gray-800 border border-gray-700"
              : "bg-white border border-slate-200"
          }`}
        >
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex items-center gap-5">
              <div
                className={`w-20 h-20 rounded-2xl flex items-center justify-center text-3xl font-semibold ${
                  isDarkMode
                    ? "bg-blue-700 text-white"
                    : "bg-blue-500 text-white"
                }`}
              >
                {businessName
                  .split(" ")
                  .map((part) => part[0])
                  .join("")}
              </div>
              <div>
                <p
                  className={`text-sm ${
                    isDarkMode ? "text-gray-400" : "text-gray-500"
                  }`}
                >
                  Business
                </p>
                <h2 className="text-2xl font-semibold">{businessName}</h2>
              </div>
            </div>
            <label
              className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold cursor-pointer ${
                isDarkMode
                  ? "bg-gray-700 text-white hover:bg-gray-600"
                  : "bg-blue-600 text-white hover:bg-blue-700"
              }`}
            >
              <Upload size={16} />
              <input
                type="file"
                accept="image/*"
                onChange={handlePhotoUpload}
                className="hidden"
              />
              {profilePhoto ? "Update logo" : "Upload logo"}
            </label>
          </div>
        </div>

        {/* Settings Menu Cards */}
        <div className="space-y-3">
          <h3
            className={`text-sm font-semibold uppercase tracking-wider mb-4 ${
              isDarkMode ? "text-gray-400" : "text-gray-500"
            }`}
          >
            Settings
          </h3>
          {settingsOptions.map((option) => {
            const Icon = option.icon;
            return (
              <button
                key={option.path || option.action}
                onClick={() => {
                  if (option.action === "logout") {
                    handleLogout();
                  } else {
                    navigate(option.path);
                  }
                }}
                className={`w-full flex items-center justify-between p-4 rounded-2xl transition-colors ${
                  isDarkMode
                    ? "bg-gray-800 hover:bg-gray-700 border border-gray-700"
                    : "bg-white hover:bg-gray-50 border border-slate-200"
                }`}
              >
                <div className="flex items-center space-x-4">
                  <div
                    className={`p-3 rounded-full ${
                      isDarkMode ? "bg-gray-700" : "bg-blue-100"
                    }`}
                  >
                    <Icon
                      className={`w-6 h-6 ${
                        isDarkMode ? "text-blue-400" : "text-blue-600"
                      }`}
                    />
                  </div>
                  <div className="text-left">
                    <h3 className="font-semibold">{option.label}</h3>
                    <p
                      className={`text-sm ${
                        isDarkMode ? "text-gray-400" : "text-gray-500"
                      }`}
                    >
                      {option.description}
                    </p>
                  </div>
                </div>
                <ChevronRight
                  className={`w-5 h-5 ${
                    isDarkMode ? "text-gray-400" : "text-gray-400"
                  }`}
                />
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default memo(Settings);
