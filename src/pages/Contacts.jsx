import { useState } from "react";
import { useContacts } from "../context/ContactContext";
import { useTheme } from "../context/ThemeContext";
import Modal from "../components/Modal";
import { Plus, Trash, Edit } from "lucide-react";

const Contacts = () => {
  const { contacts, addContact, deleteContact } = useContacts();
  const { isDarkMode } = useTheme();
  const [isOpen, setIsOpen] = useState(false);
  const [form, setForm] = useState({ name: "", phone: "", notes: "" });

  const handleSubmit = async (e) => {
    e.preventDefault();
    await addContact(form);
    setForm({ name: "", phone: "", notes: "" });
    setIsOpen(false);
  };

  const inputClasses = `w-full px-4 py-3 border rounded-xl transition duration-200 outline-none shadow-sm focus:ring-2 focus:ring-blue-500 ${
    isDarkMode
      ? "bg-gray-800 border-gray-700 text-white placeholder-gray-400"
      : "bg-white border-gray-300 text-gray-900 placeholder-gray-500"
  }`;

  const textareaClasses = `w-full px-4 py-3 border rounded-xl transition duration-200 outline-none shadow-sm focus:ring-2 focus:ring-blue-500 ${
    isDarkMode
      ? "bg-gray-800 border-gray-700 text-white placeholder-gray-400"
      : "bg-white border-gray-300 text-gray-900 placeholder-gray-500"
  }`;

  return (
    <div className={`p-4 ${isDarkMode ? "text-white" : "text-gray-900"}`}>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">Contacts</h1>
        <button
          onClick={() => setIsOpen(true)}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center gap-2"
        >
          <Plus className="w-4 h-4" /> New Contact
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {contacts.map((c) => (
          <div
            key={c.id}
            className={`p-4 rounded-lg ${
              isDarkMode ? "bg-gray-800" : "bg-white"
            } border`}
          >
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-semibold">{c.name}</h3>
                <p className="text-sm text-gray-400">{c.phone}</p>
                <p className="text-sm mt-2">{c.notes}</p>
              </div>
              <div className="flex flex-col gap-2">
                <button
                  onClick={() => deleteContact(c.id)}
                  className="text-red-500"
                >
                  <Trash className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <Modal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        title="New Contact"
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">Name</label>
            <input
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className={inputClasses}
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Phone</label>
            <input
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              className={inputClasses}
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Notes</label>
            <textarea
              value={form.notes}
              onChange={(e) => setForm({ ...form, notes: e.target.value })}
              className={textareaClasses}
            />
          </div>
          <button className="w-full bg-blue-600 text-white py-2 rounded-md">
            Save Contact
          </button>
        </form>
      </Modal>
    </div>
  );
};

export default Contacts;
