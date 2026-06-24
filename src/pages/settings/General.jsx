import { useState } from "react";
import { useTheme } from "../../context/ThemeContext";
import {
  User,
  Building,
  Clock,
  CreditCard,
  Globe,
  Phone,
  Mail,
  MapPin,
  ChevronRight,
  ArrowLeft,
  Edit3,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

const General = () => {
  const { isDarkMode } = useTheme();
  const navigate = useNavigate();

  const [businessInfo, setBusinessInfo] = useState({
    name: "My Business",
    description: "Retail store and point of sale",
    email: "contact@mybusiness.com",
    phone: "+1 (555) 123-4567",
    address: "123 Main St, City, State 12345",
    website: "www.mybusiness.com",
    timezone: "America/New_York",
    currency: "USD",
    taxId: "12-3456789",
  });

  const [preferences, setPreferences] = useState({
    autoSave: true,
    backupFrequency: "daily",
    language: "English",
    dateFormat: "MM/DD/YYYY",
    timeFormat: "12-hour",
  });

  const businessSections = [
    {
      title: "Business Information",
      items: [
        {
          key: "name",
          label: "Business Name",
          value: businessInfo.name,
          icon: Building,
          editable: true,
        },
        {
          key: "description",
          label: "Description",
          value: businessInfo.description,
          icon: Building,
          editable: true,
        },
        {
          key: "email",
          label: "Email",
          value: businessInfo.email,
          icon: Mail,
          editable: true,
        },
        {
          key: "phone",
          label: "Phone",
          value: businessInfo.phone,
          icon: Phone,
          editable: true,
        },
        {
          key: "address",
          label: "Address",
          value: businessInfo.address,
          icon: MapPin,
          editable: true,
        },
        {
          key: "website",
          label: "Website",
          value: businessInfo.website,
          icon: Globe,
          editable: true,
        },
      ],
    },
    {
      title: "Business Settings",
      items: [
        {
          key: "timezone",
          label: "Timezone",
          value: businessInfo.timezone,
          icon: Clock,
          editable: true,
        },
        {
          key: "currency",
          label: "Currency",
          value: businessInfo.currency,
          icon: CreditCard,
          editable: true,
        },
        {
          key: "taxId",
          label: "Tax ID",
          value: businessInfo.taxId,
          icon: Building,
          editable: true,
        },
      ],
    },
    {
      title: "Preferences",
      items: [
        {
          key: "language",
          label: "Language",
          value: preferences.language,
          icon: Globe,
          editable: true,
        },
        {
          key: "dateFormat",
          label: "Date Format",
          value: preferences.dateFormat,
          icon: Clock,
          editable: true,
        },
        {
          key: "timeFormat",
          label: "Time Format",
          value: preferences.timeFormat,
          icon: Clock,
          editable: true,
        },
        {
          key: "autoSave",
          label: "Auto Save",
          value: preferences.autoSave ? "Enabled" : "Disabled",
          icon: Edit3,
          editable: false,
          toggle: true,
        },
        {
          key: "backupFrequency",
          label: "Backup Frequency",
          value: preferences.backupFrequency,
          icon: Edit3,
          editable: true,
        },
      ],
    },
  ];

  const updateBusinessInfo = (key, value) => {
    setBusinessInfo((prev) => ({ ...prev, [key]: value }));
  };

  const updatePreference = (key, value) => {
    setPreferences((prev) => ({ ...prev, [key]: value }));
  };

  return (
    <div
      className={`min-h-screen ${isDarkMode ? "bg-gray-900 text-white" : "bg-gray-50 text-gray-900"}`}
    >
      {/* Header */}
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
          <h1 className="text-xl font-semibold">General Settings</h1>
          <div className="w-9" /> {/* Spacer for centering */}
        </div>
      </div>

      {/* Content */}
      <div className="p-4 space-y-6">
        {businessSections.map((section) => (
          <div key={section.title}>
            <h2
              className={`text-sm font-semibold uppercase tracking-wider mb-4 ${isDarkMode ? "text-gray-400" : "text-gray-500"}`}
            >
              {section.title}
            </h2>
            <div
              className={`rounded-2xl overflow-hidden ${isDarkMode ? "bg-gray-800" : "bg-white"}`}
            >
              {section.items.map((item, index) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.key}
                    className={`flex items-center justify-between p-4 ${
                      index !== section.items.length - 1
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
                        <p className="font-medium">{item.label}</p>
                        <p
                          className={`text-sm ${isDarkMode ? "text-gray-400" : "text-gray-500"}`}
                        >
                          {item.value}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3">
                      {item.toggle && (
                        <button
                          onClick={() =>
                            updatePreference(item.key, !preferences[item.key])
                          }
                          className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                            preferences[item.key]
                              ? "bg-blue-600"
                              : isDarkMode
                                ? "bg-gray-600"
                                : "bg-gray-300"
                          }`}
                        >
                          <span
                            className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                              preferences[item.key]
                                ? "translate-x-6"
                                : "translate-x-1"
                            }`}
                          />
                        </button>
                      )}
                      {item.editable && !item.toggle && (
                        <ChevronRight
                          className={`w-5 h-5 ${isDarkMode ? "text-gray-400" : "text-gray-400"}`}
                        />
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ))}

        {/* Quick Actions */}
        <div
          className={`rounded-2xl p-4 ${isDarkMode ? "bg-gray-800" : "bg-white"}`}
        >
          <h3 className="font-semibold mb-4">Quick Actions</h3>
          <div className="grid grid-cols-2 gap-3">
            <button className="flex flex-col items-center p-4 rounded-xl bg-blue-50 text-blue-700 hover:bg-blue-100 transition-colors">
              <CreditCard className="w-6 h-6 mb-2" />
              <span className="text-sm font-medium">Payment Methods</span>
            </button>
            <button className="flex flex-col items-center p-4 rounded-xl bg-green-50 text-green-700 hover:bg-green-100 transition-colors">
              <Clock className="w-6 h-6 mb-2" />
              <span className="text-sm font-medium">Business Hours</span>
            </button>
          </div>
        </div>

        {/* Account Status */}
        <div
          className={`rounded-2xl p-4 ${isDarkMode ? "bg-gray-800" : "bg-white"}`}
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold">Account Status</h3>
            <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm font-medium">
              Active
            </span>
          </div>
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span
                className={`text-sm ${isDarkMode ? "text-gray-400" : "text-gray-500"}`}
              >
                Plan
              </span>
              <span className="font-medium">Professional</span>
            </div>
            <div className="flex justify-between items-center">
              <span
                className={`text-sm ${isDarkMode ? "text-gray-400" : "text-gray-500"}`}
              >
                Next billing
              </span>
              <span className="font-medium">Dec 15, 2024</span>
            </div>
            <div className="flex justify-between items-center">
              <span
                className={`text-sm ${isDarkMode ? "text-gray-400" : "text-gray-500"}`}
              >
                Storage used
              </span>
              <span className="font-medium">2.4 GB / 10 GB</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default General;
