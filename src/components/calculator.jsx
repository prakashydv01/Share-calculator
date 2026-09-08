import { useState, useEffect, useRef } from "react";
import {
  TrendingUp,
  TrendingDown,
  Landmark,
  Receipt,
  CreditCard,
  BarChart2,
  ArrowUpRight,
  ArrowDownRight,
  X,
} from "lucide-react";

// ------------------- Logic (unchanged) -------------------
const DP_CHARGE = 25;
const SEBON_RATE = 0.015 / 100;
const CGT_RATE = 0.075;

function brokerCommission(amt) {
  if (amt <= 50_000) return amt * 0.0036;
  if (amt <= 500_000) return amt * 0.0033;
  if (amt <= 2_000_000) return amt * 0.0031;
  if (amt <= 10_000_000) return amt * 0.0027;
  return amt * 0.0024;
}

function fmtNPR(n, fallback = "—") {
  if (n === null || n === undefined || isNaN(n) || n === 0) return fallback;
  return "Rs " + n.toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

function fmtNPRAlways(n) {
  return "Rs " + n.toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

// ------------------- UI Components (minimal & clear) -------------------
function NumberInput({ label, value, onChange, placeholder, isQty }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-xs font-medium text-gray-700">{label}</label>
      <div className="relative">
        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm text-gray-500 pointer-events-none select-none">
          {isQty ? "qty" : "Rs"}
        </span>
        <input
          type="number"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className="w-full h-12 pl-8 pr-8 bg-white border border-gray-300 rounded-md text-gray-900 text-base font-medium placeholder:text-gray-400 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
        />
        {value && (
          <button
            onClick={() => onChange("")}
            className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 cursor-pointer"
            aria-label="Clear"
          >
            <X size={14} />
          </button>
        )}
      </div>
    </div>
  );
}

function ResultRow({ label, value, icon: Icon, valueClass = "text-gray-900" }) {
  return (
    <div className="flex items-center justify-between px-4 py-2.5">
      <span className="flex items-center gap-2 text-sm text-gray-600">
        {Icon && <Icon size={14} className="text-gray-400 shrink-0" />}
        {label}
      </span>
      <span className={`text-sm font-medium tabular-nums ${valueClass}`}>{value}</span>
    </div>
  );
}

function Divider() {
  return <div className="h-px bg-gray-200 mx-4 my-2" />;
}

function WaccBadge({ wacc, isBuy }) {
  if (!wacc) return null;
  return (
    <span
      className={`text-xs font-semibold rounded px-2 py-0.5 tabular-nums ${
        isBuy ? "bg-blue-50 text-blue-700" : "bg-green-50 text-green-700"
      }`}
    >
      WACC {fmtNPRAlways(wacc)}
    </span>
  );
}

export default function NepalShareCalculator() {
  const [mode, setMode] = useState("buy");
  const [buyPrice, setBuyPrice] = useState("");
  const [qty, setQty] = useState("");
  const [sellPrice, setSellPrice] = useState("");
  const [purchasePrice, setPurchasePrice] = useState("");

  const prevMode = useRef(mode);
  useEffect(() => {
    if (prevMode.current !== mode) {
      setBuyPrice("");
      setSellPrice("");
      setPurchasePrice("");
      setQty("");
      prevMode.current = mode;
    }
  }, [mode]);

  const q = parseFloat(qty) || 0;
  const isBuy = mode === "buy";

  const buyCalc = (() => {
    const price = parseFloat(buyPrice) || 0;
    const amt = q * price;
    const com = brokerCommission(amt);
    const seb = amt * SEBON_RATE;
    const total = amt + com + seb + DP_CHARGE;
    return {
      amt,
      com: amt ? com : null,
      seb: amt ? seb : null,
      total: amt ? total : null,
      wacc: amt && q ? total / q : null,
    };
  })();

  const sellCalc = (() => {
    const sell = parseFloat(sellPrice) || 0;
    const purch = parseFloat(purchasePrice) || 0;
    const buyAmt = q * purch;
    const buyCom = brokerCommission(buyAmt);
    const buySeb = buyAmt * SEBON_RATE;
    const adjBuy = buyAmt + buyCom + buySeb + DP_CHARGE;
    const wacc = buyAmt && q ? adjBuy / q : null;
    const saleAmt = q * sell;
    const sellCom = brokerCommission(saleAmt);
    const sellSeb = saleAmt * SEBON_RATE;
    const profitBefore = saleAmt - adjBuy - sellCom - sellSeb - DP_CHARGE;
    const tax = profitBefore > 0 ? profitBefore * CGT_RATE : 0;
    const netProfit = profitBefore - tax;
    const netReceived = saleAmt - sellCom - sellSeb - DP_CHARGE - tax;
    const hasData = saleAmt > 0 && buyAmt > 0;
    return {
      saleAmt: saleAmt || null,
      adjBuy: buyAmt ? adjBuy : null,
      sellCom: saleAmt ? sellCom : null,
      sellSeb: saleAmt ? sellSeb : null,
      tax: hasData && tax > 0 ? tax : null,
      netProfit: hasData ? netProfit : null,
      netReceived: hasData ? netReceived : null,
      wacc,
      isProfit: netProfit >= 0,
    };
  })();

  return (
    <div className="min-h-screen bg-white flex justify-center py-8 px-4 mt-16">
      <div className="w-full max-w-sm">
        {/* Header */}
        <div className="mb-6">
          <div className="flex items-center gap-2 mb-1">
            <div className="w-8 h-8 rounded-md bg-blue-500 flex items-center justify-center">
              <BarChart2 size={15} className="text-white" />
            </div>
            <h1 className="text-lg font-semibold text-gray-900">Nepal Share Calculator</h1>
          </div>
          <p className="text-sm text-gray-500 pl-10">NEPSE · costs & profit estimator</p>
        </div>

        {/* Mode Toggle */}
        <div className="grid grid-cols-2 gap-1 bg-gray-100 rounded-md p-1 mb-5">
          {[
            { key: "buy", label: "Buy", Icon: TrendingUp },
            { key: "sell", label: "Sell", Icon: TrendingDown },
          ].map(({ key, label, Icon }) => (
            <button
              key={key}
              onClick={() => setMode(key)}
              className={`flex items-center justify-center gap-2 py-2 rounded text-sm font-medium transition-colors cursor-pointer ${
                mode === key
                  ? key === "buy"
                    ? "bg-white text-blue-600 shadow-sm"
                    : "bg-white text-green-600 shadow-sm"
                  : "text-gray-600 hover:bg-gray-200"
              }`}
            >
              <Icon size={14} />
              {label}
            </button>
          ))}
        </div>

        {/* Inputs */}
        <div className="flex flex-col gap-3 mb-5">
          {isBuy ? (
            <>
              <NumberInput label="Buy price" value={buyPrice} onChange={setBuyPrice} placeholder="2500" />
              <NumberInput label="Quantity" value={qty} onChange={setQty} placeholder="100" isQty />
            </>
          ) : (
            <>
              <NumberInput label="Sell price" value={sellPrice} onChange={setSellPrice} placeholder="3200" />
              <NumberInput label="Purchase price" value={purchasePrice} onChange={setPurchasePrice} placeholder="2500" />
              <NumberInput label="Quantity" value={qty} onChange={setQty} placeholder="100" isQty />
            </>
          )}
        </div>

        {/* Result Card */}
        <div className="border border-gray-300 rounded-lg overflow-hidden">
          {/* Card Header */}
          <div className="flex items-center justify-between px-4 py-3 border-b border-gray-200 bg-gray-50">
            <span className="text-xs font-medium uppercase tracking-wide text-gray-700">
              {isBuy ? "Purchase summary" : "Sale summary"}
            </span>
            {isBuy ? <WaccBadge wacc={buyCalc.wacc} isBuy /> : <WaccBadge wacc={sellCalc.wacc} isBuy={false} />}
          </div>

          {/* Rows */}
          <div className="py-1">
            {isBuy ? (
              <>
                <ResultRow label="Share amount" value={fmtNPR(buyCalc.amt)} icon={Receipt} />
                <ResultRow label="Broker commission" value={fmtNPR(buyCalc.com)} icon={Landmark} />
                <ResultRow label="SEBON fee" value={fmtNPR(buyCalc.seb)} icon={Landmark} />
                <ResultRow label="DP charge" value={fmtNPR(DP_CHARGE, "Rs 25.00")} icon={CreditCard} valueClass="text-gray-500" />
              </>
            ) : (
              <>
                <ResultRow label="Gross sale amount" value={fmtNPR(sellCalc.saleAmt)} icon={Receipt} />
                <ResultRow label="Adjusted buy cost" value={fmtNPR(sellCalc.adjBuy)} icon={Receipt} />
                <Divider />
                <ResultRow label="Sell commission" value={fmtNPR(sellCalc.sellCom)} icon={Landmark} />
                <ResultRow label="SEBON fee" value={fmtNPR(sellCalc.sellSeb)} icon={Landmark} />
                <ResultRow label="DP charge" value={fmtNPR(DP_CHARGE, "Rs 25.00")} icon={CreditCard} valueClass="text-gray-500" />
                <ResultRow label="Capital gain tax (7.5%)" value={fmtNPR(sellCalc.tax)} icon={Receipt} />
                <Divider />
                <ResultRow
                  label="Profit / Loss"
                  value={sellCalc.netProfit !== null ? fmtNPRAlways(sellCalc.netProfit) : "—"}
                  icon={
                    sellCalc.netProfit !== null
                      ? sellCalc.isProfit ? ArrowUpRight : ArrowDownRight
                      : BarChart2
                  }
                  valueClass={
                    sellCalc.netProfit !== null
                      ? sellCalc.isProfit
                        ? "text-green-600 font-semibold"
                        : "text-red-600 font-semibold"
                      : "text-gray-900"
                  }
                />
              </>
            )}
          </div>

          {/* Total Footer */}
          <div
            className={`flex items-center justify-between px-4 py-4 border-t border-gray-200 ${
              isBuy ? "bg-blue-50" : "bg-green-50"
            }`}
          >
            <span className={`text-sm font-semibold ${isBuy ? "text-blue-800" : "text-green-800"}`}>
              {isBuy ? "Total payable" : "Net received"}
            </span>
            <span
              className={`text-lg font-semibold tabular-nums ${isBuy ? "text-blue-700" : "text-green-700"}`}
            >
              {isBuy
                ? buyCalc.total ? fmtNPRAlways(buyCalc.total) : "—"
                : sellCalc.netReceived !== null ? fmtNPRAlways(sellCalc.netReceived) : "—"
              }
            </span>
          </div>
        </div>

        {/* Info Chips */}
        <div className="flex flex-wrap gap-2 mt-4">
          {["DP Rs 25", "SEBON 0.015%", "Commission 0.24–0.36%", "CGT 7.5%"].map((chip) => (
            <span
              key={chip}
              className="text-xs text-gray-600 bg-gray-100 rounded-full px-3 py-1"
            >
              {chip}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}