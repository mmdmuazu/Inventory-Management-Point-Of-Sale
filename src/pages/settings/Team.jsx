import { useState } from "react";
import { useTheme } from "../../context/ThemeContext";
import {
  Users,
  Plus,
  ShieldCheck,
  MessageSquare,
  Mail,
  Phone,
  MoreVertical,
  ArrowLeft,
  UserPlus,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

const Team = () => {
  const { isDarkMode } = useTheme();
  const navigate = useNavigate();
  const [inviteEmail, setInviteEmail] = useState("");
  const [showInviteModal, setShowInviteModal] = useState(false);

  const members = [
    {
      id: 1,
      name: "Sarah Johnson",
      role: "Manager",
      status: "Active",
      email: "sarah@company.com",
      phone: "+1 (555) 123-4567",
      avatar: "SJ",
      permissions: ["orders", "inventory", "reports"],
    },
    {
      id: 2,
      name: "Peter Adams",
      role: "Sales",
      status: "Active",
      email: "peter@company.com",
      phone: "+1 (555) 234-5678",
      avatar: "PA",
      permissions: ["orders", "customers"],
    },
    {
      id: 3,
      name: "Lydia Parker",
      role: "Support",
      status: "Pending",
      email: "lydia@company.com",
      phone: "+1 (555) 345-6789",
      avatar: "LP",
      permissions: ["customers", "support"],
    },
  ];

  const roles = [
    {
      name: "Manager",
      permissions: ["orders", "inventory", "reports", "team", "settings"],
    },
    { name: "Sales", permissions: ["orders", "customers", "reports"] },
    { name: "Support", permissions: ["customers", "support", "orders"] },
    { name: "Warehouse", permissions: ["inventory", "orders"] },
  ];

  const handleInvite = () => {
    if (inviteEmail.trim()) {
      // Handle invite logic
      console.log("Inviting:", inviteEmail);
      setInviteEmail("");
      setShowInviteModal(false);
    }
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
          <h1 className="text-xl font-semibold">Team Management</h1>
          <button
            onClick={() => setShowInviteModal(true)}
            className="p-2 rounded-full bg-blue-600 text-white hover:bg-blue-700"
          >
            <UserPlus className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="p-4 space-y-6">
        {/* Team Stats */}
        <div
          className={`rounded-2xl p-4 ${isDarkMode ? "bg-gray-800" : "bg-white"}`}
        >
          <div className="grid grid-cols-3 gap-4 text-center">
            <div>
              <p className="text-2xl font-bold text-blue-600">
                {members.filter((m) => m.status === "Active").length}
              </p>
              <p
                className={`text-sm ${isDarkMode ? "text-gray-400" : "text-gray-500"}`}
              >
                Active
              </p>
            </div>
            <div>
              <p className="text-2xl font-bold text-orange-600">
                {members.filter((m) => m.status === "Pending").length}
              </p>
              <p
                className={`text-sm ${isDarkMode ? "text-gray-400" : "text-gray-500"}`}
              >
                Pending
              </p>
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-600">{roles.length}</p>
              <p
                className={`text-sm ${isDarkMode ? "text-gray-400" : "text-gray-500"}`}
              >
                Roles
              </p>
            </div>
          </div>
        </div>

        {/* Team Members */}
        <div>
          <h2
            className={`text-lg font-semibold mb-4 ${isDarkMode ? "text-gray-200" : "text-gray-800"}`}
          >
            Team Members
          </h2>
          <div
            className={`rounded-2xl overflow-hidden ${isDarkMode ? "bg-gray-800" : "bg-white"}`}
          >
            {members.map((member, index) => (
              <div
                key={member.id}
                className={`flex items-center p-4 ${
                  index !== members.length - 1
                    ? `border-b ${isDarkMode ? "border-gray-700" : "border-gray-100"}`
                    : ""
                }`}
              >
                <div
                  className={`w-12 h-12 rounded-full flex items-center justify-center text-white font-semibold mr-4 ${
                    member.status === "Active"
                      ? "bg-green-500"
                      : "bg-orange-500"
                  }`}
                >
                  {member.avatar}
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-semibold">{member.name}</p>
                      <p
                        className={`text-sm ${isDarkMode ? "text-gray-400" : "text-gray-500"}`}
                      >
                        {member.role}
                      </p>
                    </div>
                    <div className="flex items-center space-x-2">
                      <span
                        className={`px-2 py-1 rounded-full text-xs font-medium ${
                          member.status === "Active"
                            ? "bg-green-100 text-green-800"
                            : "bg-orange-100 text-orange-800"
                        }`}
                      >
                        {member.status}
                      </span>
                      <button
                        className={`p-1 rounded-full ${isDarkMode ? "hover:bg-gray-700" : "hover:bg-gray-100"}`}
                      >
                        <MoreVertical className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                  <div className="flex items-center space-x-4 mt-2">
                    <div className="flex items-center space-x-1">
                      <Mail
                        className={`w-4 h-4 ${isDarkMode ? "text-gray-400" : "text-gray-500"}`}
                      />
                      <span
                        className={`text-sm ${isDarkMode ? "text-gray-400" : "text-gray-500"}`}
                      >
                        {member.email}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Roles & Permissions */}
        <div>
          <h2
            className={`text-lg font-semibold mb-4 ${isDarkMode ? "text-gray-200" : "text-gray-800"}`}
          >
            Roles & Permissions
          </h2>
          <div className="space-y-3">
            {roles.map((role) => (
              <div
                key={role.name}
                className={`rounded-2xl p-4 ${isDarkMode ? "bg-gray-800" : "bg-white"}`}
              >
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-semibold">{role.name}</h3>
                  <ShieldCheck className="w-5 h-5 text-blue-500" />
                </div>
                <div className="flex flex-wrap gap-2">
                  {role.permissions.map((permission) => (
                    <span
                      key={permission}
                      className={`px-2 py-1 rounded-full text-xs font-medium ${
                        isDarkMode
                          ? "bg-gray-700 text-gray-300"
                          : "bg-gray-100 text-gray-700"
                      }`}
                    >
                      {permission}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Team Communication */}
        <div
          className={`rounded-2xl p-4 ${isDarkMode ? "bg-gray-800" : "bg-white"}`}
        >
          <div className="flex items-center space-x-3 mb-4">
            <MessageSquare className="w-6 h-6 text-blue-500" />
            <div>
              <h3 className="font-semibold">Team Communication</h3>
              <p
                className={`text-sm ${isDarkMode ? "text-gray-400" : "text-gray-500"}`}
              >
                Keep your team aligned with updates and announcements
              </p>
            </div>
          </div>
          <div className="space-y-3">
            <button className="w-full bg-blue-600 text-white py-3 rounded-xl font-medium hover:bg-blue-700 transition-colors">
              Send Team Message
            </button>
            <button
              className={`w-full py-3 rounded-xl font-medium border transition-colors ${
                isDarkMode
                  ? "border-gray-600 text-gray-300 hover:bg-gray-700"
                  : "border-gray-300 text-gray-700 hover:bg-gray-50"
              }`}
            >
              View Message History
            </button>
          </div>
        </div>
      </div>

      {/* Invite Modal */}
      {showInviteModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-end justify-center p-4 z-50">
          <div
            className={`w-full max-w-md rounded-t-3xl p-6 ${isDarkMode ? "bg-gray-800" : "bg-white"}`}
          >
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold">Invite Team Member</h3>
              <button
                onClick={() => setShowInviteModal(false)}
                className={`p-2 rounded-full ${isDarkMode ? "hover:bg-gray-700" : "hover:bg-gray-100"}`}
              >
                ✕
              </button>
            </div>
            <div className="space-y-4">
              <div>
                <label
                  className={`block text-sm font-medium mb-2 ${isDarkMode ? "text-gray-300" : "text-gray-700"}`}
                >
                  Email Address
                </label>
                <input
                  type="email"
                  value={inviteEmail}
                  onChange={(e) => setInviteEmail(e.target.value)}
                  placeholder="Enter email address"
                  className={`w-full p-3 rounded-xl border ${
                    isDarkMode
                      ? "bg-gray-700 border-gray-600 text-white"
                      : "bg-white border-gray-300"
                  } focus:outline-none focus:ring-2 focus:ring-blue-500`}
                />
              </div>
              <div>
                <label
                  className={`block text-sm font-medium mb-2 ${isDarkMode ? "text-gray-300" : "text-gray-700"}`}
                >
                  Role
                </label>
                <select
                  className={`w-full p-3 rounded-xl border ${
                    isDarkMode
                      ? "bg-gray-700 border-gray-600 text-white"
                      : "bg-white border-gray-300"
                  } focus:outline-none focus:ring-2 focus:ring-blue-500`}
                >
                  {roles.map((role) => (
                    <option key={role.name} value={role.name}>
                      {role.name}
                    </option>
                  ))}
                </select>
              </div>
              <button
                onClick={handleInvite}
                disabled={!inviteEmail.trim()}
                className="w-full bg-blue-600 text-white py-3 rounded-xl font-medium hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Send Invitation
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Team;
