import React, { createContext, useContext, useState, useEffect } from "react";

const TransactionContext = createContext();

export const useTransactions = () => {
  const context = useContext(TransactionContext);
  if (!context) {
    throw new Error(
      "useTransactions must be used within a TransactionProvider",
    );
  }
  return context;
};

export const TransactionProvider = ({ children }) => {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Load transactions on mount
  useEffect(() => {
    fetchTransactions();
  }, []);

  const fetchTransactions = async () => {
    setLoading(true);
    setError(null);
    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 500));

      // Mock data
      const mockTransactions = [
        {
          id: 1,
          type: "sale",
          amount: 1029.98,
          total: 1029.98,
          date: new Date().toISOString(),
          items: [
            { productId: 1, name: "Laptop", quantity: 1, price: 999.99 },
            { productId: 2, name: "Mouse", quantity: 1, price: 29.99 },
          ],
          customer_name: "John Doe",
          counterparty: null,
          payment_method: "credit_card",
          status: "Paid",
        },
        {
          id: 2,
          type: "sale",
          amount: 79.99,
          total: 79.99,
          date: new Date(Date.now() - 86400000).toISOString(),
          items: [
            { productId: 3, name: "Keyboard", quantity: 1, price: 79.99 },
          ],
          customer_name: "Jane Smith",
          counterparty: null,
          payment_method: "cash",
          status: "Pending",
        },
      ];

      setTransactions(mockTransactions);
    } catch (err) {
      setError(err.message || "Failed to fetch transactions");
    } finally {
      setLoading(false);
    }
  };

  const addTransaction = async (transactionData) => {
    setLoading(true);
    setError(null);
    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 500));

      const newTransaction = {
        id: Date.now(),
        date: new Date().toISOString(),
        ...transactionData,
        // support counterparty info for money transfers
        counterparty: transactionData.counterparty || null,
      };

      setTransactions((prev) => [newTransaction, ...prev]);
      return { success: true, transaction: newTransaction };
    } catch (err) {
      setError(err.message || "Failed to add transaction");
      return { success: false, error: err.message };
    } finally {
      setLoading(false);
    }
  };

  // update status helper used by UI
  const updateTransactionStatus = async (id, status) => {
    setLoading(true);
    try {
      setTransactions((prev) =>
        prev.map((t) => (t.id === id ? { ...t, status } : t)),
      );
      return { success: true };
    } catch (err) {
      setError(err.message || "Failed to update status");
      return { success: false, error: err.message };
    } finally {
      setLoading(false);
    }
  };

  // refresh alias
  const refreshTransactions = () => fetchTransactions();

  const getTransactionById = (id) => {
    return transactions.find((transaction) => transaction.id === id);
  };

  const getTransactionsByDateRange = (startDate, endDate) => {
    return transactions.filter((transaction) => {
      const transactionDate = new Date(transaction.date);
      return transactionDate >= startDate && transactionDate <= endDate;
    });
  };

  const getTotalRevenue = () => {
    return transactions
      .filter((t) => t.type === "sale")
      .reduce((total, t) => total + t.amount, 0);
  };

  const getTransactionStats = () => {
    const sales = transactions.filter((t) => t.type === "sale");
    const totalRevenue = sales.reduce((total, t) => total + t.amount, 0);
    const totalTransactions = sales.length;
    const averageTransaction =
      totalTransactions > 0 ? totalRevenue / totalTransactions : 0;

    return {
      totalRevenue,
      totalTransactions,
      averageTransaction,
      todayTransactions: sales.filter(
        (t) => new Date(t.date).toDateString() === new Date().toDateString(),
      ).length,
    };
  };

  const clearError = () => {
    setError(null);
  };

  const value = {
    transactions,
    loading,
    error,
    fetchTransactions,
    addTransaction,
    updateTransactionStatus,
    refreshTransactions,
    getTransactionById,
    getTransactionsByDateRange,
    getTotalRevenue,
    getTransactionStats,
    clearError,
  };

  return (
    <TransactionContext.Provider value={value}>
      {children}
    </TransactionContext.Provider>
  );
};
