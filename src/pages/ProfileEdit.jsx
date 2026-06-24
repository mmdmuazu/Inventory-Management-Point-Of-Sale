import { useState } from "react";
import { useTheme } from "../context/ThemeContext";
import {
  User,
  Mail,
  Phone,
  MapPin,
  ShieldCheck,
  CreditCard,
  Edit3,
  Save,
  X,
  ArrowLeft,
  Camera,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

const ProfileEdit = () => {
  const { isDarkMode } = useTheme();
  const navigate = useNavigate();
  const [isEditMode, setIsEditMode] = useState(false);

  const [profile, setProfile] = useState({
    name: "Amir Khan",
    email: "amir@example.com",
    phone: "+1 555 789 1234",
    location: "Lagos, Nigeria",
    role: "Owner",
    avatar: null,
    bio: "Business owner and entrepreneur",
    joinDate: "Jan 2023",
    accountStatus: "Verified",
    accountType: "Premium",
    billingPlan: "Professional",
  });

  const [editData, setEditData] = useState(profile);

  const handleEditChange = (key, value) => {
    setEditData((prev) => ({ ...prev, [key]: value }));
  };

  const handleSave = () => {
    setProfile(editData);
    setIsEditMode(false);
  };

  const handleCancel = () => {
    setEditData(profile);
    setIsEditMode(false);
  };

  const initials = profile.name
    .split(" ")
    .map((part) => part[0])
    .join("");

  return (
    <div
      className={`min-h-screen ${isDarkMode ? "bg-gray-900 text-white" : "bg-gray-50 text-gray-900"}`}
    >
      {/* Sticky Header */}
      <div
        className={`sticky top-0 z-10 ${isDarkMode ? "bg-gray-900 border-gray-800" : "bg-white border-gray-200"} border-b`}
      >
        <div className="flex items-center justify-between p-4">
          <button
            onClick={() => navigate(-1)}
            className={`p-2 rounded-full ${isDarkMode ? "hover:bg-gray-800" : "hover:bg-gray-100"}`}
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <h1 className="text-xl font-semibold">Edit Profile</h1>
          <button
            onClick={() => {
              if (isEditMode) handleCancel();
              else setIsEditMode(true);
            }}
            className="p-2 rounded-full text-blue-600 hover:bg-blue-50 dark:hover:bg-gray-800"
          >
            {isEditMode ? (
              <X className="w-5 h-5" />
            ) : (
              <Edit3 className="w-5 h-5" />
            )}
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="p-4 space-y-6 pb-20">
        {/* Profile Avatar & Basic Info */}
        <div
          className={`rounded-2xl p-6 ${isDarkMode ? "bg-gray-800" : "bg-white"}`}
        >
          <div className="flex flex-col items-center text-center space-y-4">
            <div className="relative">
              <div
                className={`w-24 h-24 rounded-full flex items-center justify-center text-3xl font-semibold ${isDarkMode ? "bg-blue-700 text-white" : "bg-blue-500 text-white"}`}
              >
                {isEditMode && profile.avatar ? (
                  <img
                    src={profile.avatar}
                    alt="Profile"
                    className="w-full h-full rounded-full object-cover"
                  />
                ) : (
                  initials
                )}
              </div>
              {isEditMode && (
                <label className="absolute bottom-0 right-0 bg-blue-600 text-white p-2 rounded-full cursor-pointer hover:bg-blue-700">
                  <Camera className="w-4 h-4" />
                  <input type="file" accept="image/*" className="hidden" />
                </label>
              )}
            </div>

            {isEditMode ? (
              <div className="w-full space-y-3">
                <input
                  type="text"
                  value={editData.name}
                  onChange={(e) => handleEditChange("name", e.target.value)}
                  className={`w-full p-3 rounded-xl border text-center ${
                    isDarkMode
                      ? "bg-gray-700 border-gray-600 text-white"
                      : "bg-white border-gray-300"
                  } focus:outline-none focus:ring-2 focus:ring-blue-500`}
                />
                <textarea
                  value={editData.bio}
                  onChange={(e) => handleEditChange("bio", e.target.value)}
                  placeholder="Add bio"
                  className={`w-full p-3 rounded-xl border text-center text-sm ${
                    isDarkMode
                      ? "bg-gray-700 border-gray-600 text-white"
                      : "bg-white border-gray-300"
                  } focus:outline-none focus:ring-2 focus:ring-blue-500`}
                  rows="2"
                />
              </div>
            ) : (
              <>
                <div>
                  <h2 className="text-2xl font-bold">{profile.name}</h2>
                  <p
                    className={`text-sm ${isDarkMode ? "text-gray-400" : "text-gray-500"}`}
                  >
                    {profile.bio}
                  </p>
                  <p
                    className={`text-xs mt-2 ${isDarkMode ? "text-gray-400" : "text-gray-500"}`}
                  >
                    Member since {profile.joinDate}
                  </p>
                </div>
              </>
            )}
          </div>
        </div>

        {/* Account Status Cards */}
        <div className="grid grid-cols-3 gap-3">
          <div
            className={`rounded-2xl p-4 text-center ${isDarkMode ? "bg-gray-800" : "bg-white"}`}
          >
            <div className="text-xl font-bold text-green-500">✓</div>
            <p
              className={`text-xs mt-2 ${isDarkMode ? "text-gray-400" : "text-gray-500"}`}
            >
              Verified
            </p>
          </div>
          <div
            className={`rounded-2xl p-4 text-center ${isDarkMode ? "bg-gray-800" : "bg-white"}`}
          >
            <div className="text-xl font-bold text-blue-500">★</div>
            <p
              className={`text-xs mt-2 ${isDarkMode ? "text-gray-400" : "text-gray-500"}`}
            >
              Premium
            </p>
          </div>
          <div
            className={`rounded-2xl p-4 text-center ${isDarkMode ? "bg-gray-800" : "bg-white"}`}
          >
            <div className="text-xl font-bold text-purple-500">👑</div>
            <p
              className={`text-xs mt-2 ${isDarkMode ? "text-gray-400" : "text-gray-500"}`}
            >
              Owner
            </p>
          </div>
        </div>

        {/* Contact Information */}
        <div>
          <h3
            className={`text-sm font-semibold uppercase tracking-wider mb-4 ${isDarkMode ? "text-gray-400" : "text-gray-500"}`}
          >
            Contact Information
          </h3>
          <div
            className={`rounded-2xl overflow-hidden ${isDarkMode ? "bg-gray-800" : "bg-white"}`}
          >
            {[
              { icon: Mail, label: "Email", key: "email" },
              { icon: Phone, label: "Phone", key: "phone" },
              { icon: MapPin, label: "Location", key: "location" },
            ].map((field, index) => {
              const Icon = field.icon;
              return (
                <div
                  key={field.key}
                  className={`flex items-center justify-between p-4 ${
                    index !== 2
                      ? `border-b ${isDarkMode ? "border-gray-700" : "border-gray-100"}`
                      : ""
                  }`}
                >
                  <div className="flex items-center space-x-4 flex-1">
                    <div
                      className={`p-2 rounded-full ${isDarkMode ? "bg-gray-700" : "bg-gray-100"}`}
                    >
                      <Icon
                        className={`w-5 h-5 ${isDarkMode ? "text-gray-300" : "text-gray-600"}`}
                      />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm text-gray-500">{field.label}</p>
                      {isEditMode ? (
                        <input
                          type={field.key === "email" ? "email" : "text"}
                          value={editData[field.key]}
                          onChange={(e) =>
                            handleEditChange(field.key, e.target.value)
                          }
                          className={`w-full p-2 rounded-lg border text-sm mt-1 ${
                            isDarkMode
                              ? "bg-gray-700 border-gray-600 text-white"
                              : "bg-white border-gray-300"
                          } focus:outline-none focus:ring-2 focus:ring-blue-500`}
                        />
                      ) : (
                        <p className="font-medium">{profile[field.key]}</p>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Account Details */}
        <div>
          <h3
            className={`text-sm font-semibold uppercase tracking-wider mb-4 ${isDarkMode ? "text-gray-400" : "text-gray-500"}`}
          >
            Account Details
          </h3>
          <div
            className={`rounded-2xl overflow-hidden ${isDarkMode ? "bg-gray-800" : "bg-white"}`}
          >
            {[
              { icon: User, label: "Account Type", value: profile.accountType },
              {
                icon: ShieldCheck,
                label: "Account Status",
                value: profile.accountStatus,
              },
              {
                icon: CreditCard,
                label: "Billing Plan",
                value: profile.billingPlan,
              },
            ].map((item, index) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.label}
                  className={`flex items-center justify-between p-4 ${
                    index !== 2
                      ? `border-b ${isDarkMode ? "border-gray-700" : "border-gray-100"}`
                      : ""
                  }`}
                >
                  <div className="flex items-center space-x-4">
                    <div
                      className={`p-2 rounded-full ${isDarkMode ? "bg-gray-700" : "bg-gray-100"}`}
                    >
                      <Icon
                        className={`w-5 h-5 ${isDarkMode ? "text-gray-300" : "text-gray-600"}`}
                      />
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">{item.label}</p>
                      <p className="font-medium">{item.value}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Save/Cancel Buttons */}
        {isEditMode && (
          <div className="flex space-x-4">
            <button
              onClick={handleCancel}
              className={`flex-1 py-3 px-6 rounded-xl font-semibold ${isDarkMode ? "bg-gray-700 text-white" : "bg-gray-200 text-gray-800"}`}
            >
              Cancel
            </button>
            <button
              onClick={handleSave}
              className="flex-1 py-3 px-6 rounded-xl font-semibold bg-blue-600 text-white hover:bg-blue-700"
            >
              Save Changes
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProfileEdit;
