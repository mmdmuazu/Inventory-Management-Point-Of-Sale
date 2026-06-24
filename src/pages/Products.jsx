import { memo, useState } from "react";
import { useTheme } from "../context/ThemeContext";
import { useProducts } from "../context/ProductContext";
import Modal from "../components/Modal";
import ConfirmationModal from "../components/ConfirmationModal";
import StatCard from "../components/StatCard";
import Loader from "../components/Loader";
import { Banknote, Laptop, AlertTriangle, X, RefreshCw } from "lucide-react";

const Products = () => {
  const { isDarkMode } = useTheme();
  const {
    products,
    loading,
    error,
    addProduct,
    updateProduct,
    deleteProduct,
    refreshProducts,
    clearError,
    getTotalInventoryValue,
    getLowStockCount,
  } = useProducts();
  const [editingProduct, setEditingProduct] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [isConfirmModalOpen, setIsConfirmModalOpen] = useState(false);
  const [productToDelete, setProductToDelete] = useState(null);
  const [deleteError, setDeleteError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);

  const itemsPerPage = 10;
  const [searchTerm, setSearchTerm] = useState("");

  const normalizedSearch = searchTerm.toLowerCase();
  const filteredProducts = products.filter((product) => {
    const name = (product.name ?? "").toLowerCase();
    const supplierName = (product.supplier_name ?? "").toLowerCase();
    return (
      name.includes(normalizedSearch) || supplierName.includes(normalizedSearch)
    );
  });

  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedProducts = filteredProducts.slice(
    startIndex,
    startIndex + itemsPerPage,
  );

  const handleRefresh = () => {
    refreshProducts();
  };

  if (loading && products.length === 0) {
    return <Loader />;
  }

  return (
    <div className="mb-[50%]">
      <div className="p-5">
        <div className="flex items-center justify-between mb-6 md:mb-8">
          <h1
            className={`text-2xl md:text-3xl font-bold ${
              isDarkMode ? "text-white" : "text-gray-800"
            }`}
          >
            Products Management
          </h1>
          <button
            onClick={handleRefresh}
            disabled={loading}
            className={`p-2 rounded-lg ${
              isDarkMode
                ? "hover:bg-gray-700 text-gray-300"
                : "hover:bg-gray-100 text-gray-600"
            } disabled:opacity-50`}
            title="Refresh products"
          >
            <RefreshCw className={`w-5 h-5 ${loading ? "animate-spin" : ""}`} />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-6 md:mb-8">
          <StatCard
            title="Total Inventory Value"
            value={`₦${getTotalInventoryValue().toLocaleString()}`}
            icon={Banknote}
          />
          <StatCard
            title="Low Stock Items"
            value={getLowStockCount().toString()}
            icon={AlertTriangle}
          />
          <StatCard
            title="Total Products"
            value={products.length.toString()}
            icon={Laptop}
          />
          <StatCard
            title="In Stock Products"
            value={products.filter((p) => p.quantity > 0).length.toString()}
            icon={Laptop}
          />
        </div>

        {/* Error Messages */}
        {(error || deleteError) && (
          <div className="mb-4 p-4 bg-red-100 border border-red-400 text-red-700 rounded-lg flex items-center gap-3">
            <AlertTriangle className="w-5 h-5 flex-shrink-0" />
            <span className="text-sm">{error || deleteError}</span>
            <button
              onClick={() => {
                if (error) clearError();
                if (deleteError) setDeleteError("");
              }}
              className="ml-auto text-red-700 hover:text-red-900"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

        <div className="flex flex-col gap-3 md:gap-4 mb-6 md:flex-row md:items-center md:justify-between">
          <input
            type="text"
            placeholder="Search products..."
            value={searchTerm}
            onChange={(e) => {
              setSearchTerm(e.target.value);
              setCurrentPage(1);
            }}
            className={`w-full md:flex-1 px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none shadow-sm ${
              isDarkMode
                ? "bg-gray-700 border-gray-600 text-white placeholder-gray-400"
                : "bg-white border-gray-300 text-gray-900"
            }`}
          />
          <button
            onClick={() => {
              setIsModalOpen(true);
              setEditingProduct(null);
              setIsEditing(false);
            }}
            disabled={loading || isSubmitting}
            className="w-full md:w-auto bg-blue-500 text-white rounded-lg px-6 py-3 text-sm md:text-lg font-medium whitespace-nowrap hover:bg-blue-600 transition-colors shadow-md disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Create / Add Product
          </button>
        </div>

        <div className="mb-8">
          {!filteredProducts.length ? (
            <span className="text-gray-400">No products available</span>
          ) : (
            <>
              <div
                className={`overflow-x-auto ${
                  isDarkMode ? "bg-gray-800" : "bg-white"
                } rounded-lg shadow-md`}
              >
                <table className="w-full">
                  <thead className="bg-gray-100 border-b-2 border-gray-300">
                    <tr>
                      <th className="px-3 md:px-6 py-4 text-left text-xs md:text-sm font-semibold text-gray-700">
                        Supplier
                      </th>
                      <th className="px-3 md:px-6 py-4 text-left text-xs md:text-sm font-semibold text-gray-700">
                        Product Name
                      </th>
                      <th className="px-3 md:px-6 py-4 text-left text-xs md:text-sm font-semibold text-gray-700">
                        S/N
                      </th>
                      <th className="px-3 md:px-6 py-4 text-left text-xs md:text-sm font-semibold text-gray-700">
                        Total Qty
                      </th>
                      <th className="px-3 md:px-6 py-4 text-left text-xs md:text-sm font-semibold text-gray-700">
                        Qty Sold
                      </th>
                      <th className="px-3 md:px-6 py-4 text-left text-xs md:text-sm font-semibold text-gray-700">
                        In Stock
                      </th>
                      <th className="px-3 md:px-6 py-4 text-left text-xs md:text-sm font-semibold text-gray-700">
                        Price (₦)
                      </th>
                      <th className="px-3 md:px-6 py-4 text-center text-xs md:text-sm font-semibold text-gray-700">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {paginatedProducts.map((product, index) => {
                      const serialNumber = startIndex + index + 1;
                      const inStockQuantity = Number(product.quantity ?? 0);
                      return (
                        <tr
                          key={product.id ?? serialNumber}
                          className={`border-b hover:${
                            isDarkMode ? "bg-gray-700" : "bg-gray-50"
                          } transition-colors`}
                        >
                          <td
                            className={`px-3 md:px-6 py-4 text-xs md:text-sm font-medium ${
                              isDarkMode ? "text-white" : "text-gray-900"
                            }`}
                          >
                            {product.supplier_name}
                          </td>
                          <td
                            className={`px-3 md:px-6 py-4 text-xs md:text-sm font-medium ${
                              isDarkMode ? "text-white" : "text-gray-900"
                            }`}
                          >
                            {product.name}
                          </td>
                          <td
                            className={`px-3 md:px-6 py-4 text-xs md:text-sm ${
                              isDarkMode ? "text-gray-300" : "text-gray-600"
                            }`}
                          >
                            {serialNumber}
                          </td>
                          <td
                            className={`px-3 md:px-6 py-4 text-xs md:text-sm ${
                              isDarkMode ? "text-gray-300" : "text-gray-600"
                            }`}
                          >
                            {inStockQuantity}
                          </td>
                          <td
                            className={`px-3 md:px-6 py-4 text-xs md:text-sm font-semibold text-green-600`}
                          >
                            {product.quantitySold ?? 0}
                          </td>
                          <td className="px-3 md:px-6 py-4 text-xs md:text-sm">
                            <span
                              className={`px-2 md:px-3 py-1 text-xs font-semibold rounded-full ${
                                inStockQuantity > 0
                                  ? "bg-green-100 text-green-800"
                                  : "bg-red-100 text-red-800"
                              } whitespace-nowrap`}
                            >
                              {inStockQuantity > 0
                                ? `${inStockQuantity} in stock`
                                : "Out of stock"}
                            </span>
                          </td>
                          <td
                            className={`px-3 md:px-6 py-4 text-xs md:text-sm ${
                              isDarkMode ? "text-gray-300" : "text-gray-600"
                            }`}
                          >
                            ₦{Number(product.price ?? 0).toLocaleString()}
                          </td>
                          <td className="px-3 md:px-6 py-4 text-center space-x-1 md:space-x-2">
                            <button
                              onClick={() => {
                                setEditingProduct(product);
                                setIsModalOpen(true);
                                setIsEditing(true);
                              }}
                              className="text-blue-500 hover:text-blue-700 font-medium text-xs md:text-sm"
                            >
                              Edit
                            </button>
                            <button
                              onClick={() => {
                                if (product.quantitySold > 0) {
                                  setDeleteError(
                                    `Cannot delete "${product.name}". Product has sales history (${product.quantitySold} units sold) and cannot be removed.`,
                                  );
                                  setTimeout(() => setDeleteError(""), 5000);
                                  return;
                                }
                                setProductToDelete(product);
                                setIsConfirmModalOpen(true);
                              }}
                              className={`font-medium text-xs md:text-sm ${
                                product.quantitySold > 0
                                  ? "text-gray-400 cursor-not-allowed"
                                  : "text-red-500 hover:text-red-700"
                              }`}
                              disabled={product.quantitySold > 0}
                            >
                              Delete
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
              <div className="flex items-center justify-between mt-4">
                <button
                  onClick={() =>
                    setCurrentPage((prev) => Math.max(prev - 1, 1))
                  }
                  disabled={currentPage === 1}
                  className="px-4 py-2 bg-gray-300 text-gray-700 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-400"
                >
                  Back
                </button>
                <span className="text-sm text-gray-600">
                  Page {currentPage} of {totalPages}
                </span>
                <button
                  onClick={() =>
                    setCurrentPage((prev) => Math.min(prev + 1, totalPages))
                  }
                  disabled={currentPage === totalPages}
                  className="px-4 py-2 bg-blue-500 text-white rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-blue-600"
                >
                  Next
                </button>
              </div>
            </>
          )}
        </div>

        <Modal
          isOpen={isModalOpen}
          info={isEditing ? editingProduct : null}
          onClose={() => {
            setIsModalOpen(false);
            setIsEditing(false);
            setEditingProduct(null);
          }}
          title={isEditing ? "Edit Product" : "Create / Add Product"}
          onSubmit={async (formData) => {
            setIsSubmitting(true);
            setDeleteError("");
            try {
              if (isEditing && editingProduct) {
                await updateProduct(editingProduct.id, formData);
              } else {
                await addProduct(formData);
              }
              setIsModalOpen(false);
              setIsEditing(false);
              setEditingProduct(null);
            } catch (err) {
              setDeleteError(err.message || "Failed to save product");
            } finally {
              setIsSubmitting(false);
            }
          }}
        />

        <ConfirmationModal
          isOpen={isConfirmModalOpen}
          onClose={() => {
            setIsConfirmModalOpen(false);
            setProductToDelete(null);
          }}
          onConfirm={() => {
            if (productToDelete) {
              deleteProduct(productToDelete.id);
              setProductToDelete(null);
            }
          }}
          title="Delete Product"
          message={`Are you sure you want to delete "${productToDelete?.name}"? This action cannot be undone and will permanently remove the product from your inventory.`}
          confirmText="Delete Product"
        />
      </div>
    </div>
  );
};

export default memo(Products);
