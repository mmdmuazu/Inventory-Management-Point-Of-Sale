import { useState } from "react";
import { useTheme } from "../../context/ThemeContext";
import {
  Bell,
  Mail,
  Smartphone,
  MessageSquare,
  Volume2,
  VolumeX,
  ChevronRight,
  ArrowLeft,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

const Notifications = () => {
  const { isDarkMode } = useTheme();
  const navigate = useNavigate();
  const [settings, setSettings] = useState({
    pushNotifications: true,
    emailNotifications: true,
    smsNotifications: false,
    soundEnabled: true,
    vibrationEnabled: true,
    orderAlerts: true,
    paymentAlerts: true,
    inventoryAlerts: false,
    marketingEmails: false,
    systemUpdates: true,
  });

  const updateSetting = (key, value) => {
    setSettings((prev) => ({ ...prev, [key]: value }));
  };

  const notificationSections = [
    {
      title: "Alert Types",
      items: [
        {
          key: "orderAlerts",
          label: "New Orders",
          description: "Get notified when new orders come in",
          icon: Bell,
        },
        {
          key: "paymentAlerts",
          label: "Payment Updates",
          description: "Settlement and payment notifications",
          icon: Bell,
        },
        {
          key: "inventoryAlerts",
          label: "Low Stock Alerts",
          description: "When inventory runs low",
          icon: Bell,
        },
        {
          key: "systemUpdates",
          label: "System Updates",
          description: "App updates and maintenance",
          icon: Bell,
        },
      ],
    },
    {
      title: "Notification Channels",
      items: [
        {
          key: "pushNotifications",
          label: "Push Notifications",
          description: "Receive notifications on your device",
          icon: Smartphone,
        },
        {
          key: "emailNotifications",
          label: "Email Notifications",
          description: "Receive updates via email",
          icon: Mail,
        },
        {
          key: "smsNotifications",
          label: "SMS Notifications",
          description: "Critical alerts via text message",
          icon: MessageSquare,
        },
      ],
    },
    {
      title: "Sound & Haptics",
      items: [
        {
          key: "soundEnabled",
          label: "Notification Sounds",
          description: "Play sounds for notifications",
          icon: Volume2,
        },
        {
          key: "vibrationEnabled",
          label: "Vibration",
          description: "Vibrate on notifications",
          icon: VolumeX,
        },
      ],
    },
    {
      title: "Marketing",
      items: [
        {
          key: "marketingEmails",
          label: "Marketing Emails",
          description: "Promotional offers and updates",
          icon: Mail,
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
          <h1 className="text-xl font-semibold">Notifications</h1>
          <div className="w-9" /> {/* Spacer for centering */}
        </div>
      </div>

      {/* Content */}
      <div className="p-4 space-y-6">
        {notificationSections.map((section) => (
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
                      <button
                        onClick={() =>
                          updateSetting(item.key, !settings[item.key])
                        }
                        className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                          settings[item.key]
                            ? "bg-blue-600"
                            : isDarkMode
                              ? "bg-gray-600"
                              : "bg-gray-300"
                        }`}
                      >
                        <span
                          className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                            settings[item.key]
                              ? "translate-x-6"
                              : "translate-x-1"
                          }`}
                        />
                      </button>
                      <ChevronRight
                        className={`w-5 h-5 ${isDarkMode ? "text-gray-400" : "text-gray-400"}`}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ))}

        {/* Test Notification */}
        <div
          className={`rounded-2xl p-4 ${isDarkMode ? "bg-gray-800" : "bg-white"}`}
        >
          <h3 className="font-semibold mb-2">Test Notifications</h3>
          <p
            className={`text-sm mb-4 ${isDarkMode ? "text-gray-400" : "text-gray-500"}`}
          >
            Send a test notification to verify your settings are working.
          </p>
          <button className="w-full bg-blue-600 text-white py-3 rounded-xl font-medium hover:bg-blue-700 transition-colors">
            Send Test Notification
          </button>
        </div>

        {/* Notification History */}
        <div
          className={`rounded-2xl p-4 ${isDarkMode ? "bg-gray-800" : "bg-white"}`}
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold">Recent Notifications</h3>
            <button
              className={`text-sm ${isDarkMode ? "text-blue-400" : "text-blue-600"}`}
            >
              View All
            </button>
          </div>
          <div className="space-y-3">
            {[
              { title: "New order received", time: "2 min ago", type: "order" },
              {
                title: "Payment processed",
                time: "1 hour ago",
                type: "payment",
              },
              {
                title: "Low stock alert",
                time: "3 hours ago",
                type: "inventory",
              },
            ].map((notification, index) => (
              <div
                key={index}
                className={`flex items-center space-x-3 p-3 rounded-xl ${isDarkMode ? "bg-gray-700" : "bg-gray-50"}`}
              >
                <div
                  className={`w-2 h-2 rounded-full ${notification.type === "order" ? "bg-green-500" : notification.type === "payment" ? "bg-blue-500" : "bg-orange-500"}`}
                />
                <div className="flex-1">
                  <p className="text-sm font-medium">{notification.title}</p>
                  <p
                    className={`text-xs ${isDarkMode ? "text-gray-400" : "text-gray-500"}`}
                  >
                    {notification.time}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Notifications;
