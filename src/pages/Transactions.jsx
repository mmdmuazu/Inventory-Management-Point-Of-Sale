import { useState } from "react";
import { useTransactions } from "../context/TransactionContext";
import { useProducts } from "../context/ProductContext";
import { useContacts } from "../context/ContactContext";
import { useTheme } from "../context/ThemeContext";
import Modal from "../components/Modal";
import Loader from "../components/Loader";
import {
  Plus,
  Search,
  Banknote,
  CreditCard,
  Laptop,
  AlertTriangle,
  RefreshCw,
  X,
} from "lucide-react";

const Transactions = () => {
  const {
    transactions,
    loading,
    error,
    addTransaction,
    updateTransactionStatus,
    refreshTransactions,
    clearError,
  } = useTransactions();
  const { products, getAvailableProducts, updateStock } = useProducts();
  const { contacts } = useContacts();
  const { isDarkMode } = useTheme();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [transactionType, setTransactionType] = useState("Sale");
  const [selectedProduct, setSelectedProduct] = useState("");
  const [stockError, setStockError] = useState("");
  const [total, setTotal] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const itemsPerPage = 10;

  const filteredTransactions = transactions.filter((t) => {
    return (
      (t.customer_name || "").toLowerCase().includes(search.toLowerCase()) ||
      (t.product_name || "").toLowerCase().includes(search.toLowerCase()) ||
      (t.counterparty || "").toLowerCase().includes(search.toLowerCase())
    );
  });

  const paginatedTransactions = filteredTransactions.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage,
  );

  const handleRefresh = () => {
    refreshTransactions();
  };

  const handleAddTransaction = async (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const transactionType = formData.get("transaction_type") || "Sale";
    const isSale = transactionType === "Sale";

    let amount = 0;
    let productId = null;
    let selectedProductData = null;
    let quantity = 0;
    let price = 0;

    if (isSale) {
      quantity = parseInt(formData.get("quantity"), 10);
      productId = parseInt(formData.get("product_id"), 10);
      selectedProductData = products.find((p) => p.id === productId);

      if (!selectedProductData) {
        setStockError("Please select a valid product");
        return;
      }

      if (quantity <= 0 || selectedProductData.stock < quantity) {
        setStockError("Insufficient stock for this product");
        return;
      }

      price = selectedProductData.price;
      amount = Number((price * quantity).toFixed(2));
    } else {
      amount = Number(formData.get("amount"));
      if (!Number.isFinite(amount) || amount <= 0) {
        setStockError("Please enter a valid amount for this transaction");
        return;
      }
    }

    setStockError("");
    setIsSubmitting(true);

    try {
      const transaction = {
        type: isSale ? "sale" : "transfer",
        customer_name: formData.get("customer_name"),
        product_name: isSale ? selectedProductData.name : "Money movement",
        product_id: productId,
        quantity: isSale ? quantity : 0,
        price: isSale ? price : amount,
        amount,
        total: amount,
        status: formData.get("status"),
        payment_method: formData.get("payment_method"),
        notes: formData.get("info") || "",
        counterparty: formData.get("counterparty") || null,
      };

      const response = await addTransaction(transaction);
      if (response.success && isSale) {
        await updateStock(productId, quantity);
      }
      e.target.reset();
      setSelectedProduct("");
      setTransactionType("Sale");
      setTotal(null);
      setStockError("");
    } catch (err) {
      setStockError(err.message || "Failed to create transaction");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleProductChange = (e) => {
    const productId = parseInt(e.target.value, 10);
    setSelectedProduct(productId);
    setStockError("");
    setTotal(null);
  };

  const handleTransactionTypeChange = (e) => {
    setTransactionType(e.target.value);
    setSelectedProduct("");
    setTotal(null);
    setStockError("");
  };

  const handleAmountChange = (e) => {
    const value = Number(e.target.value);
    if (!Number.isFinite(value) || value <= 0) {
      setTotal(null);
      return;
    }
    setTotal(Number(value.toFixed(2)));
  };

  const handleTotalChange = (e) => {
    const quantity = Number(e.target.value);
    const price = products.find(
      (product) => product.id === selectedProduct,
    )?.price;

    if (!Number.isFinite(price) || quantity <= 0) {
      setTotal(null);
      return;
    }

    setTotal(Number((price * quantity).toFixed(2)));
  };

  const availableProducts = getAvailableProducts();

  const getStatusColor = (status) => {
    switch (status) {
      case "Paid":
        return isDarkMode
          ? "bg-green-900 text-green-300 border-green-700"
          : "bg-green-100 text-green-800 border-green-200";
      case "Pending":
        return isDarkMode
          ? "bg-yellow-900 text-yellow-300 border-yellow-700"
          : "bg-yellow-100 text-yellow-800 border-yellow-200";
      case "Refunded":
        return isDarkMode
          ? "bg-red-900 text-red-300 border-red-700"
          : "bg-red-100 text-red-800 border-red-200";
      default:
        return isDarkMode
          ? "bg-gray-900 text-gray-300 border-gray-700"
          : "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  return (
    <div className="mb-[100%] inset-0 p-4 md:p-0 max-w-full overflow-hidden">
      <h1
        className={`text-2xl md:text-3xl font-bold mb-6 md:mb-8 ${
          isDarkMode ? "text-white" : "text-gray-800"
        }`}
      >
        Transactions
      </h1>

      {/* Search and Add Button */}
      <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-4 mb-6">
        <div className="relative flex-1 md:max-w-md">
          <Search
            className={`absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 ${
              isDarkMode ? "text-gray-400" : "text-gray-400"
            }`}
          />
          <input
            type="text"
            placeholder="Search customer or product..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className={`w-full pl-10 pr-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none ${
              isDarkMode
                ? "bg-gray-700 border-gray-600 text-white placeholder-gray-400"
                : "bg-white border-gray-300 text-gray-900"
            }`}
          />
        </div>
        <div className="flex gap-2">
          <button
            onClick={handleRefresh}
            disabled={loading}
            className="bg-gray-600 text-white px-4 py-2.5 rounded-lg hover:bg-gray-700 flex items-center justify-center transition-colors disabled:opacity-50"
          >
            <RefreshCw className={`w-5 h-5 ${loading ? "animate-spin" : ""}`} />
          </button>
          <button
            onClick={() => setIsModalOpen(true)}
            className="bg-blue-600 text-white px-5 py-2.5 rounded-lg hover:bg-blue-700 flex items-center justify-center transition-colors"
          >
            <Plus className="w-5 h-5 mr-2" />
            <span>New Transaction</span>
          </button>
        </div>
      </div>

      {/* Error Display */}
      {error && (
        <div className="mb-4 p-4 bg-red-100 border border-red-400 text-red-700 rounded-lg flex items-center justify-between">
          <div className="flex items-center gap-2">
            <AlertTriangle className="w-5 h-5" />
            <span>{error}</span>
          </div>
          <button
            onClick={clearError}
            className="text-red-700 hover:text-red-900"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      )}

      {/* Table Container */}
      <div className="relative">
        {loading && (
          <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center z-10 rounded-md">
            <Loader />
          </div>
        )}
        <div
          className={`overflow-x-auto ${
            isDarkMode ? "bg-gray-800" : "bg-white"
          } rounded-md shadow-sm border ${
            isDarkMode ? "border-gray-700" : "border-gray-200"
          } `}
        >
          {/* <div className="w-full"> */}
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase">
                  Customer
                </th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase">
                  Product
                </th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase">
                  Qty
                </th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase">
                  Total
                </th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase">
                  Method
                </th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase">
                  Status
                </th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase">
                  Date
                </th>
              </tr>
            </thead>

            <tbody
              className={`divide-y ${
                isDarkMode ? "divide-gray-700" : "divide-gray-100"
              }`}
            >
              {paginatedTransactions.map((t) => (
                <tr
                  key={t.id}
                  className={`hover:${
                    isDarkMode ? "bg-gray-700" : "bg-gray-50"
                  } transition-colors`}
                >
                  <td
                    className={`px-4 py-3 text-sm font-medium ${
                      isDarkMode ? "text-white" : "text-gray-900"
                    } whitespace-nowrap`}
                  >
                    {t.customer_name}
                  </td>

                  <td
                    className={`px-4 py-3 text-sm ${
                      isDarkMode ? "text-gray-300" : "text-gray-600"
                    } whitespace-nowrap`}
                  >
                    {t.product_name}
                  </td>

                  <td
                    className={`px-4 py-3 text-sm ${
                      isDarkMode ? "text-gray-300" : "text-gray-600"
                    }`}
                  >
                    {t.quantity}
                  </td>

                  <td
                    className={`px-4 py-3 text-sm font-bold ${
                      isDarkMode ? "text-white" : "text-gray-900"
                    } whitespace-nowrap`}
                  >
                    ₦{t.total?.toFixed(2) || (t.price * t.quantity).toFixed(2)}
                  </td>

                  <td className="px-4 py-3 text-sm text-gray-600 whitespace-nowrap">
                    <span className="flex items-center gap-1">
                      {t.payment_method === "Cash" && (
                        <Banknote className="w-4 h-4 text-green-600" />
                      )}
                      {t.payment_method === "POS" && (
                        <CreditCard className="w-4 h-4 text-blue-600" />
                      )}
                      {t.payment_method === "Transfer" && (
                        <Laptop className="w-4 h-4 text-purple-600" />
                      )}
                      {t.payment_method}
                    </span>
                  </td>

                  <td className="px-4 py-3">
                    <select
                      value={t.status}
                      onChange={(e) =>
                        updateTransactionStatus(t.id, e.target.value)
                      }
                      className={`text-xs font-bold py-1 px-2 rounded-full border cursor-pointer outline-none ${getStatusColor(
                        t.status,
                      )}`}
                    >
                      <option value="Paid">Paid</option>
                      <option value="Pending">Pending</option>
                      <option value="Refunded">Refunded</option>
                    </select>
                  </td>

                  <td className="px-4 py-3 text-sm text-gray-500 whitespace-nowrap">
                    {t.date}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {/* </div> */}
        </div>
      </div>
      {/* Pagination (Keeping your existing logic) */}
      <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-4 mt-6 px-2">
        <p className="text-sm text-gray-500">
          Showing{" "}
          {filteredTransactions.length > 0
            ? (currentPage - 1) * itemsPerPage + 1
            : 0}{" "}
          to {Math.min(currentPage * itemsPerPage, filteredTransactions.length)}{" "}
          of {filteredTransactions.length} entries
        </p>
        <div className="flex gap-2">
          <button
            onClick={() => setCurrentPage((prev) => Math.max(1, prev - 1))}
            disabled={currentPage === 1}
            className="px-4 py-2 text-sm border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50"
          >
            Previous
          </button>
          <button
            onClick={() =>
              setCurrentPage((prev) =>
                Math.min(
                  Math.ceil(filteredTransactions.length / itemsPerPage),
                  prev + 1,
                ),
              )
            }
            disabled={
              currentPage ===
                Math.ceil(filteredTransactions.length / itemsPerPage) ||
              filteredTransactions.length === 0
            }
            className="px-4 py-2 text-sm border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50"
          >
            Next
          </button>
        </div>
      </div>

      {/* Modal with New Fields */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setSelectedProduct("");
          setStockError("");
        }}
        title="New Transaction"
      >
        {/* <h2 className="text-xl font-bold mb-4">New Sales Record</h2> */}
        <form onSubmit={handleAddTransaction} className="space-y-4">
          {stockError && (
            <div className="flex items-center gap-2 p-3 bg-red-100 border border-red-400 text-red-700 rounded-md">
              <AlertTriangle className="w-5 h-5" />
              <span className="text-sm">{stockError}</span>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label
                className={`block text-sm font-medium mb-1 ${
                  isDarkMode ? "text-gray-300" : "text-gray-700"
                }`}
              >
                Transaction Type
              </label>
              <select
                name="transaction_type"
                value={transactionType}
                onChange={(e) => {
                  handleTransactionTypeChange(e);
                }}
                className={`w-full px-3 py-2 border rounded-md focus:ring-2 focus:ring-blue-500 outline-none ${
                  isDarkMode
                    ? "bg-gray-700 border-gray-600 text-white"
                    : "bg-white border-gray-300 text-gray-900"
                }`}
              >
                <option value="Sale">Sale</option>
                <option value="Transfer">Transfer</option>
              </select>
            </div>

            {transactionType === "Sale" ? (
              <div>
                <label
                  className={`block text-sm font-medium mb-1 ${
                    isDarkMode ? "text-gray-300" : "text-gray-700"
                  }`}
                >
                  Product
                </label>
                <select
                  name="product_id"
                  value={selectedProduct}
                  onChange={handleProductChange}
                  required
                  className={`w-full px-3 py-2 border rounded-md focus:ring-2 focus:ring-blue-500 outline-none ${
                    isDarkMode
                      ? "bg-gray-700 border-gray-600 text-white"
                      : "bg-white border-gray-300 text-gray-900"
                  }`}
                >
                  <option value="">Select a product</option>
                  {products.map((product) => (
                    <option key={product.id} value={product.id}>
                      {product.name} (Stock: {product.stock})
                    </option>
                  ))}
                </select>
              </div>
            ) : (
              <div>
                <label
                  className={`block text-sm font-medium mb-1 ${
                    isDarkMode ? "text-gray-300" : "text-gray-700"
                  }`}
                >
                  Amount (₦)
                </label>
                <input
                  type="number"
                  name="amount"
                  onChange={handleAmountChange}
                  min="1"
                  required
                  className={`w-full px-3 py-2 border rounded-md focus:ring-2 focus:ring-blue-500 outline-none ${
                    isDarkMode
                      ? "bg-gray-700 border-gray-600 text-white"
                      : "bg-white border-gray-300 text-gray-900"
                  }`}
                />
              </div>
            )}
          </div>

          {transactionType === "Sale" ? (
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label
                  className={`block text-sm font-medium mb-1 ${
                    isDarkMode ? "text-gray-300" : "text-gray-700"
                  }`}
                >
                  Quantity
                </label>
                <input
                  type="number"
                  name="quantity"
                  onChange={handleTotalChange}
                  min="1"
                  required
                  className={`w-full px-3 py-2 border rounded-md focus:ring-2 focus:ring-blue-500 outline-none ${
                    isDarkMode
                      ? "bg-gray-700 border-gray-600 text-white"
                      : "bg-white border-gray-300 text-gray-900"
                  }`}
                />
              </div>
              <div>
                <label
                  className={`block text-sm font-medium mb-1 ${
                    isDarkMode ? "text-gray-300" : "text-gray-700"
                  }`}
                >
                  Unit Price (₦)
                </label>
                <input
                  type="number"
                  name="price"
                  value={
                    selectedProduct
                      ? availableProducts.find((p) => p.id === selectedProduct)
                          ?.price || ""
                      : ""
                  }
                  readOnly
                  className={`w-full px-3 py-2 border rounded-md bg-gray-100 cursor-not-allowed ${
                    isDarkMode
                      ? "bg-gray-600 border-gray-500 text-gray-300"
                      : "bg-gray-100 border-gray-300 text-gray-600"
                  }`}
                />
              </div>
            </div>
          ) : null}

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label
                className={`block text-sm font-medium mb-1 ${
                  isDarkMode ? "text-gray-300" : "text-gray-700"
                }`}
              >
                Payment Method
              </label>
              <select
                name="payment_method"
                className={`w-full px-3 py-2 border rounded-md outline-none ${
                  isDarkMode
                    ? "bg-gray-700 border-gray-600 text-white"
                    : "bg-white border-gray-300 text-gray-900"
                }`}
              >
                <option value="Cash">Cash</option>
                <option value="Transfer">Transfer</option>
                <option value="POS">POS</option>
              </select>
            </div>
            <div>
              <label
                className={`block text-sm font-medium mb-1 ${
                  isDarkMode ? "text-gray-300" : "text-gray-700"
                }`}
              >
                Status
              </label>
              <select
                name="status"
                className={`w-full px-3 py-2 border rounded-md outline-none ${
                  isDarkMode
                    ? "bg-gray-700 border-gray-600 text-white"
                    : "bg-white border-gray-300 text-gray-900"
                }`}
              >
                <option value="Paid">Paid</option>
                <option value="Pending">Pending</option>
              </select>
            </div>
            <div>
              <label
                className={`block text-sm font-medium mb-1 ${
                  isDarkMode ? "text-gray-300" : "text-gray-700"
                }`}
              >
                Counterparty
              </label>
              <select
                name="counterparty"
                className={`w-full px-3 py-2 border rounded-md outline-none ${
                  isDarkMode
                    ? "bg-gray-700 border-gray-600 text-white"
                    : "bg-white border-gray-300 text-gray-900"
                }`}
              >
                <option value="">None</option>
                {contacts.map((contact) => (
                  <option key={contact.id} value={contact.name}>
                    {contact.name}
                  </option>
                ))}
              </select>
            </div>
          </div>
          {total ? (
            <div className="text-sm font-semibold mt-2">Total: ₦{total}</div>
          ) : null}
          <div>
            <label
              className={`block text-sm font-medium mb-1 ${
                isDarkMode ? "text-gray-300" : "text-gray-700"
              }`}
            >
              Info
            </label>
            <textarea
              name="info"
              required
              className={`w-full px-3 py-2 border rounded-md focus:ring-2 focus:ring-blue-500 outline-none ${
                isDarkMode
                  ? "bg-gray-700 border-gray-600 text-white"
                  : "bg-white border-gray-300 text-gray-900"
              }`}
            />
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-blue-600 text-white py-3 rounded-lg font-bold hover:bg-blue-700 transition-colors mt-4 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
          >
            {isSubmitting ? (
              <>
                <RefreshCw className="w-5 h-5 mr-2 animate-spin" />
                Recording transaction...
              </>
            ) : (
              "Record Transaction"
            )}
          </button>
        </form>
      </Modal>
    </div>
  );
};

export default Transactions;
