import { useState } from "react";
import { useTheme } from "../context/ThemeContext";
import { useProducts } from "../context/ProductContext";

const PricingCalculator = () => {
  const { isDarkMode } = useTheme();
  const { computeSuggestedPrice } = useProducts();
  const [form, setForm] = useState({
    buyPrice: 0,
    transport: 0,
    offloading: 0,
    bringing: 0,
    liters: 25,
    fillingPerContainer: 0.5,
    marginPercent: 2,
  });
  const [result, setResult] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((p) => ({ ...p, [name]: Number(value) }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    try {
      const r = computeSuggestedPrice(form);
      setResult(r);
    } catch (err) {
      setResult({ error: err.message });
    }
  };

  const inputClasses = `w-full px-4 py-3 border rounded-xl transition duration-200 outline-none shadow-sm focus:ring-2 focus:ring-blue-500 ${
    isDarkMode
      ? "bg-gray-800 border-gray-700 text-white placeholder-gray-400"
      : "bg-white border-gray-300 text-gray-900 placeholder-gray-500"
  }`;

  return (
    <div className={`p-6 ${isDarkMode ? "text-white" : "text-gray-900"}`}>
      <h1 className="text-2xl font-bold mb-4">Pricing Calculator</h1>
      <p className="mb-6 text-sm text-gray-500 max-w-2xl">
        Enter your palm oil costs below. The calculator uses buy price,
        transport, offloading, bringing, topping oil per container, and margin
        to compute a suggested selling price.
      </p>
      <form
        onSubmit={handleSubmit}
        className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-2xl"
      >
        <div>
          <label className="block text-sm font-medium mb-1">
            Buying Price (₦)
          </label>
          <input
            name="buyPrice"
            type="number"
            placeholder="Enter purchase cost"
            value={form.buyPrice}
            onChange={handleChange}
            className={inputClasses}
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">
            Transport Cost (₦)
          </label>
          <input
            name="transport"
            type="number"
            placeholder="Enter transport cost"
            value={form.transport}
            onChange={handleChange}
            className={inputClasses}
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">
            Offloading Cost (₦)
          </label>
          <input
            name="offloading"
            type="number"
            placeholder="Enter offloading cost"
            value={form.offloading}
            onChange={handleChange}
            className={inputClasses}
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">
            Bringing Cost (₦)
          </label>
          <input
            name="bringing"
            type="number"
            placeholder="Enter bringing cost"
            value={form.bringing}
            onChange={handleChange}
            className={inputClasses}
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">
            Liters per Container
          </label>
          <input
            name="liters"
            type="number"
            placeholder="Enter liters per container"
            value={form.liters}
            onChange={handleChange}
            className={inputClasses}
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">
            Topping Oil per Container (L)
          </label>
          <input
            name="fillingPerContainer"
            type="number"
            step="0.1"
            placeholder="Enter topping oil volume"
            value={form.fillingPerContainer}
            onChange={handleChange}
            className={inputClasses}
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">
            Profit Margin (%)
          </label>
          <input
            name="marginPercent"
            type="number"
            placeholder="Enter margin percent"
            value={form.marginPercent}
            onChange={handleChange}
            className={inputClasses}
          />
        </div>
        <div className="md:col-span-2">
          <button className="bg-blue-600 text-white px-4 py-2 rounded-md">
            Calculate
          </button>
        </div>
      </form>

      {result && (
        <div className="mt-6 max-w-2xl rounded-3xl border border-gray-200 bg-white/95 p-6 shadow-2xl shadow-gray-200/50 backdrop-blur-sm transition-colors dark:border-gray-700 dark:bg-gray-900/95 dark:shadow-black/20">
          {result.error ? (
            <div className="text-red-500">{result.error}</div>
          ) : (
            <div className="space-y-3 text-sm md:text-base text-gray-800 dark:text-gray-100">
              <div className="flex items-center justify-between rounded-xl bg-gray-50 px-4 py-3 font-semibold text-gray-700 shadow-sm dark:bg-gray-800 dark:text-gray-200">
                <span>Suggested pricing result</span>
                <span className="text-xs font-normal uppercase tracking-[0.2em] text-blue-600 dark:text-blue-300">
                  palm oil cost
                </span>
              </div>
              <div className="grid gap-3">
                <div className="rounded-xl bg-gray-50 px-4 py-3 dark:bg-gray-800">
                  <div className="text-xs uppercase tracking-[0.18em] text-gray-500 dark:text-gray-400">
                    Base Cost
                  </div>
                  <div className="mt-1 text-lg font-semibold text-gray-900 dark:text-gray-100">
                    ₦{result.baseCost.toFixed(2)}
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div className="rounded-xl bg-gray-50 px-4 py-3 dark:bg-gray-800">
                    <div className="text-xs uppercase tracking-[0.18em] text-gray-500 dark:text-gray-400">
                      Filling unit cost
                    </div>
                    <div className="mt-1 text-lg font-semibold text-gray-900 dark:text-gray-100">
                      ₦{result.fillingUnitCost.toFixed(2)}
                    </div>
                  </div>
                  <div className="rounded-xl bg-gray-50 px-4 py-3 dark:bg-gray-800">
                    <div className="text-xs uppercase tracking-[0.18em] text-gray-500 dark:text-gray-400">
                      Final base
                    </div>
                    <div className="mt-1 text-lg font-semibold text-gray-900 dark:text-gray-100">
                      ₦{result.finalBase.toFixed(2)}
                    </div>
                  </div>
                </div>
                <div className="rounded-3xl bg-blue-600 px-5 py-4 text-white shadow-xl shadow-blue-500/20">
                  <div className="text-xs uppercase tracking-[0.2em] text-blue-100/90">
                    Total selling price
                  </div>
                  <div className="mt-1 text-2xl font-semibold">
                    ₦{result.sellingPrice.toFixed(2)}
                  </div>
                  <div className="mt-2 text-sm text-blue-100/80">
                    ₦{result.sellingPerLiter.toFixed(2)} per liter
                  </div>
                </div>
              </div>
              <div className="rounded-xl bg-gray-50 px-4 py-3 text-sm text-gray-600 dark:bg-gray-800 dark:text-gray-300">
                Units (filling units): {result.units}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default PricingCalculator;
