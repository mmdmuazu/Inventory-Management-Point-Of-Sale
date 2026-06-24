import React, { createContext, useContext, useState, useEffect } from "react";
import { calculateSellingPrice } from "../utils/pricing";

const ProductContext = createContext();

export const useProducts = () => {
  const context = useContext(ProductContext);
  if (!context) {
    throw new Error("useProducts must be used within a ProductProvider");
  }
  return context;
};

export const ProductProvider = ({ children }) => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Load products on mount
  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    setLoading(true);
    setError(null);
    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 500));

      // Mock data
      const mockProducts = [
        {
          id: 1,
          name: "Laptop",
          category: "Electronics",
          price: 999.99,
          stock: 50,
          description: "High-performance laptop",
          image: "/api/placeholder/150/150",
        },
        {
          id: 2,
          name: "Mouse",
          category: "Electronics",
          price: 29.99,
          stock: 200,
          description: "Wireless mouse",
          image: "/api/placeholder/150/150",
        },
        {
          id: 3,
          name: "Keyboard",
          category: "Electronics",
          price: 79.99,
          stock: 100,
          description: "Mechanical keyboard",
          image: "/api/placeholder/150/150",
        },
      ];

      setProducts(mockProducts);
    } catch (err) {
      setError(err.message || "Failed to fetch products");
    } finally {
      setLoading(false);
    }
  };

  const addProduct = async (productData) => {
    setLoading(true);
    setError(null);
    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 500));

      const newProduct = {
        id: Date.now(),
        ...productData,
        image: "/api/placeholder/150/150",
      };

      setProducts((prev) => [...prev, newProduct]);
      return { success: true, product: newProduct };
    } catch (err) {
      setError(err.message || "Failed to add product");
      return { success: false, error: err.message };
    } finally {
      setLoading(false);
    }
  };

  const updateProduct = async (id, productData) => {
    setLoading(true);
    setError(null);
    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 500));

      setProducts((prev) =>
        prev.map((product) =>
          product.id === id ? { ...product, ...productData } : product,
        ),
      );

      return { success: true };
    } catch (err) {
      setError(err.message || "Failed to update product");
      return { success: false, error: err.message };
    } finally {
      setLoading(false);
    }
  };

  const deleteProduct = async (id) => {
    setLoading(true);
    setError(null);
    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 500));

      setProducts((prev) => prev.filter((product) => product.id !== id));
      return { success: true };
    } catch (err) {
      setError(err.message || "Failed to delete product");
      return { success: false, error: err.message };
    } finally {
      setLoading(false);
    }
  };

  const getProductById = (id) => {
    return products.find((product) => product.id === id);
  };

  const getProductsByCategory = (category) => {
    return products.filter((product) => product.category === category);
  };

  const getAvailableProducts = () => {
    return products;
  };

  const updateStock = async (productId, quantityDelta) => {
    setLoading(true);
    setError(null);
    try {
      setProducts((prev) =>
        prev.map((product) =>
          product.id === productId
            ? { ...product, stock: Math.max(0, product.stock - quantityDelta) }
            : product,
        ),
      );
      return { success: true };
    } catch (err) {
      setError(err.message || "Failed to update stock");
      return { success: false, error: err.message };
    } finally {
      setLoading(false);
    }
  };

  const clearError = () => {
    setError(null);
  };

  const getTotalInventoryValue = () => {
    return products.reduce(
      (sum, product) => sum + product.price * product.stock,
      0,
    );
  };

  const getLowStockCount = (threshold = 10) => {
    return products.filter((product) => product.stock <= threshold).length;
  };

  const refreshProducts = () => fetchProducts();

  const computeSuggestedPrice = (priceInputs) => {
    return calculateSellingPrice(priceInputs);
  };

  const value = {
    products,
    loading,
    error,
    fetchProducts,
    refreshProducts,
    addProduct,
    updateProduct,
    deleteProduct,
    getProductById,
    getProductsByCategory,
    getAvailableProducts,
    updateStock,
    computeSuggestedPrice,
    getTotalInventoryValue,
    getLowStockCount,
  };

  return (
    <ProductContext.Provider value={value}>{children}</ProductContext.Provider>
  );
};
