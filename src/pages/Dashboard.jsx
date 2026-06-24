import { useState, useEffect, useMemo, memo } from "react";
import { useTransactions } from "../context/TransactionContext";
import { useProducts } from "../context/ProductContext";
import { useTheme } from "../context/ThemeContext";
import StatCard from "../components/StatCard";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import {
  DollarSign,
  ShoppingCart,
  TrendingUp,
  Calendar,
  Package,
  AlertTriangle,
} from "lucide-react";
import apiService from "../services/api";

const Dashboard = () => {
  const { transactions, loading: transactionsLoading } = useTransactions();
  const {
    getTotalInventoryValue,
    getLowStockCount,
    loading: productsLoading,
  } = useProducts();
  const { isDarkMode } = useTheme();

  const [dashboardStats, setDashboardStats] = useState(null);
  const [chartData, setChartData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const loadDashboardData = async () => {
    try {
      setLoading(true);
      setError(null);

      const [statsResponse, chartResponse] = await Promise.all([
        apiService.getDashboardStats(),
        apiService.getSalesChartData("7d"),
      ]);

      setDashboardStats(statsResponse);
      setChartData(chartResponse?.data || chartResponse || []);
    } catch (err) {
      setError(err.message || "Failed to load dashboard data");
      console.error("Error fetching dashboard data:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDashboardData();
  }, []);

  const totalRevenue = useMemo(() => {
    if (dashboardStats?.totalRevenue !== undefined) {
      return dashboardStats.totalRevenue;
    }
    return transactions.reduce((sum, t) => sum + (t.total || 0), 0);
  }, [dashboardStats, transactions]);

  const totalSales = useMemo(() => {
    if (dashboardStats?.totalSales !== undefined) {
      return dashboardStats.totalSales;
    }
    return transactions.length;
  }, [dashboardStats, transactions]);

  const avgOrderValue = useMemo(() => {
    if (dashboardStats?.avgOrderValue !== undefined) {
      return dashboardStats.avgOrderValue;
    }
    return totalSales > 0 ? totalRevenue / totalSales : 0;
  }, [dashboardStats, totalRevenue, totalSales]);

  const todayProfit = useMemo(() => {
    if (dashboardStats?.todayProfit !== undefined) {
      return dashboardStats.todayProfit;
    }
    return transactions
      .filter((t) => t.date === new Date().toISOString().split("T")[0])
      .reduce((sum, t) => sum + (t.total || 0), 0);
  }, [dashboardStats, transactions]);

  const inventoryValue = useMemo(() => {
    return getTotalInventoryValue();
  }, [getTotalInventoryValue]);

  const lowStockCount = useMemo(() => {
    return getLowStockCount();
  }, [getLowStockCount]);

  // Default chart data if API not available
  const chartDataFromTransactions = useMemo(() => {
    const today = new Date();
    const days = Array.from({ length: 7 }, (_, index) => {
      const date = new Date(today);
      date.setDate(today.getDate() - (6 - index));
      return date.toISOString().split("T")[0];
    });

    const salesByDay = days.map((day) => ({ day, sales: 0 }));

    transactions.forEach((transaction) => {
      const transactionDate =
        transaction.date?.split("T")[0] || transaction.date;
      const index = days.indexOf(transactionDate);
      const total = Number(
        transaction.total ?? transaction.price * transaction.quantity ?? 0,
      );
      if (index >= 0) {
        salesByDay[index].sales += total;
      }
    });

    return salesByDay.map((item) => ({
      day: new Date(item.day).toLocaleDateString(undefined, {
        weekday: "short",
      }),
      sales: item.sales,
    }));
  }, [transactions]);

  const displayChartData =
    chartData.length > 0 ? chartData : chartDataFromTransactions;

  if (loading || transactionsLoading || productsLoading) {
    return (
      <div className="mb-80 px-4 lg:px-6">
        <div className="animate-pulse">
          <div
            className={`h-8 w-48 rounded mb-8 ${
              isDarkMode ? "bg-gray-700" : "bg-gray-300"
            }`}
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {Array.from({ length: 4 }).map((_, idx) => (
              <div
                key={idx}
                className={`h-32 rounded-lg ${
                  isDarkMode ? "bg-gray-800" : "bg-white"
                } shadow-md`}
              />
            ))}
          </div>
          <div
            className={`h-96 rounded-lg ${
              isDarkMode ? "bg-gray-800" : "bg-white"
            } shadow-md`}
          />
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="mb-80 px-4 lg:px-6">
        <div
          className={`p-4 rounded-lg ${
            isDarkMode ? "bg-red-900 text-red-200" : "bg-red-100 text-red-800"
          }`}
        >
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-2">
              <AlertTriangle className="w-5 h-5" />
              <span>Failed to load dashboard data: {error}</span>
            </div>
            <button
              onClick={loadDashboardData}
              className="inline-flex items-center px-4 py-2 rounded-lg bg-white text-blue-700 hover:bg-blue-50 font-medium"
            >
              Retry
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mb-80 px-4 lg:px-6">
      <h1
        className={`text-3xl font-bold mb-8 ${
          isDarkMode ? "text-white" : "text-gray-800"
        }`}
      >
        Dashboard
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatCard
          title="Total Revenue"
          value={`₦${totalRevenue.toLocaleString()}`}
          icon={DollarSign}
        />
        <StatCard
          title="Total Sales Count"
          value={totalSales.toLocaleString()}
          icon={ShoppingCart}
        />
        <StatCard
          title="Average Order Value"
          value={`₦${avgOrderValue.toFixed(2)}`}
          icon={TrendingUp}
        />
        <StatCard
          title="Today's Profit"
          value={`₦${todayProfit.toLocaleString()}`}
          icon={Calendar}
        />
        <StatCard
          title="Inventory Value"
          value={`₦${inventoryValue.toLocaleString()}`}
          icon={Package}
        />
        <StatCard
          title="Low Stock Items"
          value={lowStockCount.toString()}
          icon={AlertTriangle}
        />
      </div>

      <div
        className={`${
          isDarkMode ? "bg-gray-800" : "bg-white"
        } p-6 rounded-lg shadow-md`}
      >
        <h2 className="text-xl font-semibold mb-4">Sales Over Last 7 Days</h2>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={displayChartData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="day" />
            <YAxis />
            <Tooltip formatter={(value) => [`₦${value}`, "Sales"]} />
            <Bar dataKey="sales" fill="#2563eb" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default memo(Dashboard);
