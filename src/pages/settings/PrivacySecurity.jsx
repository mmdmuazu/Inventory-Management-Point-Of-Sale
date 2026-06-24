import { useState } from "react";
import { useTheme } from "../../context/ThemeContext";
import {
  Lock,
  Shield,
  KeyRound,
  Eye,
  EyeOff,
  Smartphone,
  Mail,
  Clock,
  Database,
  ChevronRight,
  ArrowLeft,
  AlertTriangle,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

const PrivacySecurity = () => {
  const { isDarkMode } = useTheme();
  const navigate = useNavigate();

  const [securitySettings, setSecuritySettings] = useState({
    twoFactorEnabled: true,
    biometricEnabled: false,
    autoLock: true,
    sessionTimeout: "30 minutes",
    passwordExpiry: "90 days",
    loginAlerts: true,
    suspiciousActivity: true,
  });

  const [privacySettings, setPrivacySettings] = useState({
    dataCollection: true,
    analytics: false,
    marketingEmails: false,
    dataRetention: "2 years",
    dataExport: true,
    thirdPartySharing: false,
  });

  const updateSecuritySetting = (key, value) => {
    setSecuritySettings((prev) => ({ ...prev, [key]: value }));
  };

  const updatePrivacySetting = (key, value) => {
    setPrivacySettings((prev) => ({ ...prev, [key]: value }));
  };

  const securitySections = [
    {
      title: "Account Security",
      items: [
        {
          key: "twoFactorEnabled",
          label: "Two-Factor Authentication",
          description: "Add SMS or app-based 2FA",
          icon: KeyRound,
          toggle: true,
        },
        {
          key: "biometricEnabled",
          label: "Biometric Login",
          description: "Use fingerprint or face ID",
          icon: Smartphone,
          toggle: true,
        },
        {
          key: "autoLock",
          label: "Auto-Lock",
          description: "Lock app after inactivity",
          icon: Lock,
          toggle: true,
        },
        {
          key: "sessionTimeout",
          label: "Session Timeout",
          description: securitySettings.sessionTimeout,
          icon: Clock,
          editable: true,
        },
        {
          key: "passwordExpiry",
          label: "Password Expiry",
          description: securitySettings.passwordExpiry,
          icon: Clock,
          editable: true,
        },
      ],
    },
    {
      title: "Security Alerts",
      items: [
        {
          key: "loginAlerts",
          label: "Login Notifications",
          description: "Get notified of new logins",
          icon: Mail,
          toggle: true,
        },
        {
          key: "suspiciousActivity",
          label: "Suspicious Activity",
          description: "Alert on unusual behavior",
          icon: AlertTriangle,
          toggle: true,
        },
      ],
    },
  ];

  const privacySections = [
    {
      title: "Data & Privacy",
      items: [
        {
          key: "dataCollection",
          label: "Usage Analytics",
          description: "Help improve the app",
          icon: Database,
          toggle: true,
        },
        {
          key: "analytics",
          label: "Performance Analytics",
          description: "Track app performance",
          icon: Database,
          toggle: true,
        },
        {
          key: "marketingEmails",
          label: "Marketing Communications",
          description: "Receive promotional emails",
          icon: Mail,
          toggle: true,
        },
        {
          key: "dataRetention",
          label: "Data Retention",
          description: privacySettings.dataRetention,
          icon: Clock,
          editable: true,
        },
        {
          key: "dataExport",
          label: "Data Export",
          description: "Download your data anytime",
          icon: Database,
          toggle: true,
        },
        {
          key: "thirdPartySharing",
          label: "Third-Party Sharing",
          description: "Share data with partners",
          icon: Eye,
          toggle: true,
        },
      ],
    },
  ];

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
          <h1 className="text-xl font-semibold">Privacy & Security</h1>
          <div className="w-9" /> {/* Spacer for centering */}
        </div>
      </div>

      {/* Content */}
      <div className="p-4 space-y-6">
        {/* Security Status */}
        <div
          className={`rounded-2xl p-4 ${isDarkMode ? "bg-gray-800" : "bg-white"}`}
        >
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                <Shield className="w-6 h-6 text-green-600" />
              </div>
              <div>
                <h3 className="font-semibold">Security Status</h3>
                <p
                  className={`text-sm ${isDarkMode ? "text-gray-400" : "text-gray-500"}`}
                >
                  Your account is well protected
                </p>
              </div>
            </div>
            <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm font-medium">
              Secure
            </span>
          </div>
          <div className="grid grid-cols-3 gap-4 text-center">
            <div>
              <p className="text-lg font-bold text-green-600">2FA</p>
              <p
                className={`text-xs ${isDarkMode ? "text-gray-400" : "text-gray-500"}`}
              >
                Enabled
              </p>
            </div>
            <div>
              <p className="text-lg font-bold text-blue-600">Auto</p>
              <p
                className={`text-xs ${isDarkMode ? "text-gray-400" : "text-gray-500"}`}
              >
                Lock
              </p>
            </div>
            <div>
              <p className="text-lg font-bold text-orange-600">30m</p>
              <p
                className={`text-xs ${isDarkMode ? "text-gray-400" : "text-gray-500"}`}
              >
                Timeout
              </p>
            </div>
          </div>
        </div>

        {/* Security Settings */}
        {securitySections.map((section) => (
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
                          {item.description}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3">
                      {item.toggle && (
                        <button
                          onClick={() =>
                            updateSecuritySetting(
                              item.key,
                              !securitySettings[item.key],
                            )
                          }
                          className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                            securitySettings[item.key]
                              ? "bg-blue-600"
                              : isDarkMode
                                ? "bg-gray-600"
                                : "bg-gray-300"
                          }`}
                        >
                          <span
                            className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                              securitySettings[item.key]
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

        {/* Privacy Settings */}
        {privacySections.map((section) => (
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
                          {item.description}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3">
                      {item.toggle && (
                        <button
                          onClick={() =>
                            updatePrivacySetting(
                              item.key,
                              !privacySettings[item.key],
                            )
                          }
                          className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                            privacySettings[item.key]
                              ? "bg-blue-600"
                              : isDarkMode
                                ? "bg-gray-600"
                                : "bg-gray-300"
                          }`}
                        >
                          <span
                            className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                              privacySettings[item.key]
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
          <div className="space-y-3">
            <button className="w-full bg-blue-600 text-white py-3 rounded-xl font-medium hover:bg-blue-700 transition-colors">
              Change Password
            </button>
            <button
              className={`w-full py-3 rounded-xl font-medium border transition-colors ${
                isDarkMode
                  ? "border-gray-600 text-gray-300 hover:bg-gray-700"
                  : "border-gray-300 text-gray-700 hover:bg-gray-50"
              }`}
            >
              Download My Data
            </button>
            <button
              className={`w-full py-3 rounded-xl font-medium border transition-colors ${
                isDarkMode
                  ? "border-red-600 text-red-400 hover:bg-red-900"
                  : "border-red-300 text-red-700 hover:bg-red-50"
              }`}
            >
              Delete Account
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PrivacySecurity;
