import { useState, useEffect } from "react";
import { useTheme } from "../context/ThemeContext";
import { X } from "lucide-react";

const Modal = ({ isOpen, info, onClose, title, onSubmit, children }) => {
  const [form, setForm] = useState({
    supplier_name: info?.supplier_name || "",
    name: info?.name || "",
    quantity: info?.quantity || "",
    price: info?.price || "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const { isDarkMode } = useTheme();

  useEffect(() => {
    setForm({
      supplier_name: info?.supplier_name || "",
      name: info?.name || "",
      quantity: info?.quantity || "",
      price: info?.price || "",
    });
  }, [info]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!onSubmit) {
      return;
    }

    const formPayload = {
      supplier_name: form.supplier_name.trim(),
      name: form.name.trim(),
      quantity: Number(form.quantity),
      price: Number(form.price),
    };

    if (!formPayload.supplier_name || !formPayload.name) {
      console.error("Supplier name and product name are required.");
      return;
    }

    if (!Number.isFinite(formPayload.quantity) || formPayload.quantity < 0) {
      console.error("Quantity must be a valid non-negative number.");
      return;
    }

    if (!Number.isFinite(formPayload.price) || formPayload.price < 0) {
      console.error("Price must be a valid non-negative number.");
      return;
    }

    setIsSubmitting(true);
    try {
      await onSubmit(formPayload);
      setForm({
        supplier_name: "",
        name: "",
        quantity: "",
        price: "",
      });
      onClose();
    } catch (error) {
      console.error("Form submission failed:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div
        className={`${
          isDarkMode ? "bg-gray-800" : "bg-white"
        } p-8 rounded-lg shadow-xl max-w-lg w-full mx-4`}
      >
        <div className="flex justify-between items-center mb-6">
          <h2
            className={`text-2xl font-bold ${
              isDarkMode ? "text-white" : "text-gray-900"
            }`}
          >
            {title}
          </h2>
          <button
            onClick={onClose}
            className={`p-1 rounded hover:bg-gray-200 ${
              isDarkMode ? "hover:bg-gray-700" : ""
            }`}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {children ? (
          children
        ) : (
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <input
                type="text"
                name="supplier_name"
                placeholder="Supplier Name"
                value={form.supplier_name}
                onChange={handleChange}
                required
                className={`w-full px-4 py-2 border rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition duration-200 shadow-sm ${
                  isDarkMode
                    ? "bg-gray-800 border-gray-700 text-white placeholder-gray-400"
                    : "bg-white border-gray-300 text-gray-900 placeholder-gray-500"
                }`}
              />
            </div>
            <div>
              <input
                type="text"
                name="name"
                placeholder="Product Name"
                value={form.name}
                onChange={handleChange}
                required
                className={`w-full px-4 py-2 border rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition duration-200 shadow-sm ${
                  isDarkMode
                    ? "bg-gray-800 border-gray-700 text-white placeholder-gray-400"
                    : "bg-white border-gray-300 text-gray-900 placeholder-gray-500"
                }`}
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input
                type="number"
                name="quantity"
                placeholder="Quantity"
                value={form.quantity}
                onChange={handleChange}
                required
                className={`px-4 py-2 border rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition duration-200 shadow-sm ${
                  isDarkMode
                    ? "bg-gray-800 border-gray-700 text-white placeholder-gray-400"
                    : "bg-white border-gray-300 text-gray-900 placeholder-gray-500"
                }`}
              />
              <input
                type="number"
                name="price"
                placeholder="Unit Price (₦)"
                step="0.01"
                value={form.price}
                onChange={handleChange}
                required
                className={`px-4 py-2 border rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition duration-200 shadow-sm ${
                  isDarkMode
                    ? "bg-gray-800 border-gray-700 text-white placeholder-gray-400"
                    : "bg-white border-gray-300 text-gray-900 placeholder-gray-500"
                }`}
              />
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors mt-6 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSubmitting
                ? "Saving..."
                : info
                ? "Update Product"
                : "Create Product"}
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

export default Modal;
