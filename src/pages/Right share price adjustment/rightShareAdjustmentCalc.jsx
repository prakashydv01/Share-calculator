"use client";

import { useState } from "react";

const inputClass =
  "w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none bg-white text-gray-900";

export default function RightsShareAdjustmentCalculator() {
  const [marketPrice, setMarketPrice] = useState("");
  const [rightPercent, setRightPercent] = useState("");
  const [rightPrice, setRightPrice] = useState("100");
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  const handleCalculate = (e) => {
    e.preventDefault();
    const mp = parseFloat(marketPrice);
    const rp = parseFloat(rightPercent);
    const price = parseFloat(rightPrice);
    if (!(mp > 0 && rp > 0 && price > 0)) {
      setResult(null);
      setError("Enter a number above 0 in all fields.");
      return;
    }
    const ratio = rp / 100;
    const adjusted = (mp + price * ratio) / (1 + ratio);
    setError("");
    setResult([
      ["Adjusted price after right share", adjusted],
      ["Price drop per share", mp - adjusted],
      ["Value above cost per right share", adjusted - price],
    ]);
  };

  const handleClear = () => {
    setMarketPrice("");
    setRightPercent("");
    setRightPrice("100");
    setResult(null);
    setError("");
  };

  const fields = [
    ["Market price before book closure (Rs)", marketPrice, setMarketPrice, "e.g. 522"],
    ["Right share (%)", rightPercent, setRightPercent, "e.g. 50 for 1:2"],
    ["Right share price (Rs)", rightPrice, setRightPrice, "100"],
  ];

  return (
    <div className="max-w-md mx-auto p-6 bg-white rounded-xl shadow-lg border border-gray-200 mt-16">
      <h2 className="text-2xl font-bold text-center text-gray-800 mb-6">Right Share Price Calculator</h2>

      <form className="space-y-4" onSubmit={handleCalculate}>
        {fields.map(([label, value, setValue, placeholder]) => (
          <label key={label} className="block">
            <span className="block text-gray-700 font-medium mb-1">{label}</span>
            <input type="number" step="any" value={value} placeholder={placeholder} className={inputClass} onChange={(e) => setValue(e.target.value)} onWheel={(e) => e.target.blur()} />
          </label>
        ))}
        {error && <p className="text-sm text-red-600">{error}</p>}
        <div className="flex gap-3 pt-2">
          <button type="submit" className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 rounded-lg">Calculate</button>
          <button type="button" onClick={handleClear} className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-800 font-semibold py-2 rounded-lg">Clear</button>
        </div>
      </form>

      {result && (
        <div className="mt-6 p-4 bg-gray-50 rounded-lg border border-gray-200 space-y-3">
          {result.map(([label, value]) => (
            <div key={label}>
              <h3 className="font-semibold text-gray-700">{label}</h3>
              <p className="text-2xl font-bold text-blue-600">Rs {value.toFixed(2)}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}