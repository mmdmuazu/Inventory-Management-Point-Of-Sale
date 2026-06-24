import { memo, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { useTheme } from "../context/ThemeContext";
import {
  User,
  Home,
  Bell,
  Lock,
  Users,
  ChevronRight,
  Edit3,
  Mail,
  Phone,
  MapPin,
  ShieldCheck,
  CreditCard,
} from "lucide-react";

const Profile = () => {
  const { isDarkMode } = useTheme();
  const navigate = useNavigate();

  // Profile summary data
  const profileSummary = {
    name: "Amir Khan",
    email: "amir@example.com",
    phone: "+1 555 789 1234",
    location: "Lagos, Nigeria",
    role: "Owner",
    accountType: "Premium",
    accountStatus: "Verified",
    joinDate: "Jan 2023",
  };

  const profileOptions = useMemo(
    () => [
      {
        icon: Edit3,
        label: "Edit Profile",
        description: "Update your personal information",
        path: "/profile/edit",
      },
      {
        icon: Home,
        label: "General",
        description: "Account and business settings",
        path: "/profile/general",
      },
      {
        icon: Bell,
        label: "Notifications",
        description: "Manage your alerts and channels",
        path: "/profile/notifications",
      },
      {
        icon: Lock,
        label: "Privacy & Security",
        description: "Protect your account and data",
        path: "/profile/privacy",
      },
      {
        icon: Users,
        label: "Team",
        description: "Manage team members and roles",
        path: "/profile/team",
      },
    ],
    [],
  );

  return (
    <div
      className={`min-h-screen ${isDarkMode ? "bg-gray-900 text-white" : "bg-gray-50 text-gray-900"}`}
    >
      <div className="max-w-5xl mx-auto p-4 md:p-6">
        <div className="mb-8">
          <h1 className="text-3xl font-bold">Profile</h1>
          <p
            className={`mt-2 text-sm ${isDarkMode ? "text-gray-400" : "text-gray-500"}`}
          >
            Manage your profile, account settings, and preferences.
          </p>
        </div>

        {/* Profile Summary Card */}
        <div
          className={`rounded-2xl p-6 mb-8 ${isDarkMode ? "bg-gray-800 border border-gray-700" : "bg-white border border-slate-200"}`}
        >
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
            <div className="flex items-center gap-4">
              <div
                className={`w-16 h-16 rounded-full flex items-center justify-center text-2xl font-semibold ${isDarkMode ? "bg-blue-700 text-white" : "bg-blue-500 text-white"}`}
              >
                {profileSummary.name
                  .split(" ")
                  .map((part) => part[0])
                  .join("")}
              </div>
              <div>
                <h2 className="text-xl font-bold">{profileSummary.name}</h2>
                <p
                  className={`text-sm ${isDarkMode ? "text-gray-400" : "text-gray-500"}`}
                >
                  {profileSummary.role} • Member since {profileSummary.joinDate}
                </p>
              </div>
            </div>
            <div className="flex flex-col sm:flex-row gap-2">
              <div
                className={`px-3 py-1 rounded-full text-xs font-medium ${isDarkMode ? "bg-green-900 text-green-300" : "bg-green-100 text-green-800"}`}
              >
                ✓ {profileSummary.accountStatus}
              </div>
              <div
                className={`px-3 py-1 rounded-full text-xs font-medium ${isDarkMode ? "bg-blue-900 text-blue-300" : "bg-blue-100 text-blue-800"}`}
              >
                ★ {profileSummary.accountType}
              </div>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="flex items-center gap-3">
              <Mail
                className={`w-5 h-5 ${isDarkMode ? "text-gray-400" : "text-gray-500"}`}
              />
              <div>
                <p className="text-xs text-gray-500">Email</p>
                <p className="text-sm font-medium">{profileSummary.email}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Phone
                className={`w-5 h-5 ${isDarkMode ? "text-gray-400" : "text-gray-500"}`}
              />
              <div>
                <p className="text-xs text-gray-500">Phone</p>
                <p className="text-sm font-medium">{profileSummary.phone}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <MapPin
                className={`w-5 h-5 ${isDarkMode ? "text-gray-400" : "text-gray-500"}`}
              />
              <div>
                <p className="text-xs text-gray-500">Location</p>
                <p className="text-sm font-medium">{profileSummary.location}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Profile Menu Cards */}
        <div className="space-y-3">
          {profileOptions.map((option) => {
            const Icon = option.icon;
            return (
              <button
                key={option.path}
                onClick={() => navigate(option.path)}
                className={`w-full flex items-center justify-between p-4 rounded-2xl transition-colors ${
                  isDarkMode
                    ? "bg-gray-800 hover:bg-gray-700 border border-gray-700"
                    : "bg-white hover:bg-gray-50 border border-slate-200"
                }`}
              >
                <div className="flex items-center space-x-4">
                  <div
                    className={`p-3 rounded-full ${isDarkMode ? "bg-gray-700" : "bg-blue-100"}`}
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
                      className={`text-sm ${isDarkMode ? "text-gray-400" : "text-gray-500"}`}
                    >
                      {option.description}
                    </p>
                  </div>
                </div>
                <ChevronRight
                  className={`w-5 h-5 ${isDarkMode ? "text-gray-400" : "text-gray-400"}`}
                />
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default memo(Profile);
