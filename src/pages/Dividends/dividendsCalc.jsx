import React, { useState } from "react";

const TAX_RATE = 0.05; // on cash dividend and on par value of bonus shares

// digits and one dot only; ".5" becomes "0.5"
const clean = (val) => {
  const v = val.replace(/[^0-9.]/g, "").replace(/^([^.]*\.)|\./g, (m, first) => first || "");
  return v.startsWith(".") ? "0" + v : v;
};

const fmt = (n) => new Intl.NumberFormat("en-IN", { maximumFractionDigits: 2 }).format(n || 0);

const inputClass = "w-full p-2 border rounded mt-1 outline-none focus:ring-2 focus:ring-blue-500";

export default function DividendCalculatorNepal() {
  const [shareQty, setShareQty] = useState("");
  const [bonusPercent, setBonusPercent] = useState("");
  const [cashPercent, setCashPercent] = useState("");
  const [paidUpValue, setPaidUpValue] = useState(100);
  const [submitted, setSubmitted] = useState(false);

  const qty = parseFloat(shareQty) || 0;
  const bonusShares = (qty * (parseFloat(bonusPercent) || 0)) / 100;
  const cashAmount = (qty * paidUpValue * (parseFloat(cashPercent) || 0)) / 100;
  const bonusTax = bonusShares * paidUpValue * TAX_RATE;
  const cashTax = cashAmount * TAX_RATE;
  const totalTax = bonusTax + cashTax;
  const netCash = cashAmount - totalTax;

  const handleClear = () => {
    setShareQty("");
    setBonusPercent("");
    setCashPercent("");
    setPaidUpValue(100);
    setSubmitted(false);
  };

  const fields = [
    ["Share quantity", shareQty, setShareQty, "e.g. 100"],
    ["Bonus dividend (%)", bonusPercent, setBonusPercent, "e.g. 10"],
    ["Cash dividend (%)", cashPercent, setCashPercent, "e.g. 5.26"],
  ];

  const rows = [
    ["Cash dividend", `${fmt(cashAmount)} NPR`],
    ["Bonus shares", `${fmt(bonusShares)} shares`],
    ["Tax on bonus shares (5%)", `${fmt(bonusTax)} NPR`],
    ["Tax on cash dividend (5%)", `${fmt(cashTax)} NPR`],
    ["Total tax", `${fmt(totalTax)} NPR`],
    netCash >= 0
      ? ["Cash you receive", `${fmt(netCash)} NPR`]
      : ["Tax not covered by cash", `${fmt(-netCash)} NPR`],
  ];

  return (
    <div className="p-6 max-w-3xl mx-auto text-gray-900 mt-10">
      <h1 className="text-3xl font-bold mb-4 text-center">Cash and Bonus Dividend Calculator Nepal</h1>
      <p className="mb-6 text-center text-gray-700">
        Find your cash dividend, bonus shares, 5% dividend tax and the cash you actually receive.
      </p>

      <form
        className="bg-gray-50 p-6 rounded-xl shadow mb-8 border"
        onSubmit={(e) => {
          e.preventDefault();
          setSubmitted(true);
        }}
      >
        <div className="grid sm:grid-cols-2 gap-4">
          {fields.map(([label, value, setValue, placeholder]) => (
            <label key={label} className="block">
              <span className="text-sm font-medium">{label}</span>
              <input type="text" inputMode="decimal" value={value} placeholder={placeholder} className={inputClass} onChange={(e) => setValue(clean(e.target.value))} />
            </label>
          ))}
          <label className="block">
            <span className="text-sm font-medium">Paid-up value per share</span>
            <select value={paidUpValue} onChange={(e) => setPaidUpValue(Number(e.target.value))} className={inputClass}>
              <option value={100}>100 NPR</option>
              <option value={50}>50 NPR</option>
              <option value={10}>10 NPR</option>
            </select>
          </label>
        </div>

        <div className="mt-6 flex gap-4">
          <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">Calculate</button>
          <button type="button" onClick={handleClear} className="px-4 py-2 bg-gray-300 text-gray-800 rounded hover:bg-gray-400">Clear</button>
        </div>
      </form>

      {submitted && (
        <div className="bg-white p-6 rounded-xl shadow border mb-8">
          <h2 className="text-lg font-semibold mb-4">Your dividend</h2>
          <div className="space-y-3">
            {rows.map(([label, value]) => (
              <div key={label} className="flex justify-between border-b pb-2">
                <span>{label}</span>
                <span className="font-medium">{value}</span>
              </div>
            ))}
          </div>
          {netCash < 0 && (
            <p className="text-sm text-gray-600 mt-3">Check the company’s notice to see how this tax is collected.</p>
          )}
        </div>
      )}
    </div>
  );
}