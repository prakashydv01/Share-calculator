import { useState, useEffect, useRef } from "react";
import { TrendingUp, TrendingDown, Landmark, Receipt, CreditCard, BarChart2, ArrowUpRight, ArrowDownRight, X } from "lucide-react";

const DP_CHARGE = 25;
const SEBON_RATE = 0.015 / 100;
// Individual capital gains tax, from 22 September 2026
const CGT_SHORT = 0.05; // held 365 days or less
const CGT_LONG = 0.0375; // held more than 365 days

function brokerCommission(amt) {
  if (amt <= 2_500) return amt ? 10 : 0;
  if (amt <= 50_000) return amt * 0.0036;
  if (amt <= 500_000) return amt * 0.0033;
  if (amt <= 2_000_000) return amt * 0.0031;
  if (amt <= 10_000_000) return amt * 0.0027;
  return amt * 0.0024;
}

function fmtNPRAlways(n) {
  return "Rs " + n.toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

function fmtNPR(n) {
  if (n === null || n === undefined || isNaN(n) || n === 0) return "—";
  return fmtNPRAlways(n);
}

function NumberInput({ label, value, onChange, placeholder, isQty }) {
  return (
    <label className="flex flex-col gap-1.5">
      <span className="text-xs font-medium text-gray-700">{label}</span>
      <span className="relative block">
        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm text-gray-500 pointer-events-none select-none">
          {isQty ? "qty" : "Rs"}
        </span>
        <input
          type="number"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className="w-full h-12 pl-10 pr-8 bg-white border border-gray-300 rounded-md text-gray-900 text-base font-medium placeholder:text-gray-400 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
        />
        {value && (
          <button type="button" onClick={() => onChange("")} aria-label="Clear" className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 cursor-pointer">
            <X size={14} />
          </button>
        )}
      </span>
    </label>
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

export default function NepalShareCalculator() {
  const [mode, setMode] = useState("buy");
  const [buyPrice, setBuyPrice] = useState("");
  const [qty, setQty] = useState("");
  const [sellPrice, setSellPrice] = useState("");
  const [purchasePrice, setPurchasePrice] = useState("");
  const [longTerm, setLongTerm] = useState(false);

  const prevMode = useRef(mode);
  useEffect(() => {
    if (prevMode.current !== mode) {
      setBuyPrice("");
      setSellPrice("");
      setPurchasePrice("");
      setQty("");
      setLongTerm(false);
      prevMode.current = mode;
    }
  }, [mode]);

  const q = parseFloat(qty) || 0;
  const isBuy = mode === "buy";
  const cgtRate = longTerm ? CGT_LONG : CGT_SHORT;

  const buyCalc = (() => {
    const amt = q * (parseFloat(buyPrice) || 0);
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
    const buyAmt = q * (parseFloat(purchasePrice) || 0);
    const adjBuy = buyAmt + brokerCommission(buyAmt) + buyAmt * SEBON_RATE + DP_CHARGE;
    const saleAmt = q * (parseFloat(sellPrice) || 0);
    const sellCom = brokerCommission(saleAmt);
    const sellSeb = saleAmt * SEBON_RATE;
    const profitBefore = saleAmt - adjBuy - sellCom - sellSeb - DP_CHARGE;
    const tax = profitBefore > 0 ? profitBefore * cgtRate : 0;
    const netProfit = profitBefore - tax;
    const hasData = saleAmt > 0 && buyAmt > 0;
    return {
      saleAmt: saleAmt || null,
      adjBuy: buyAmt ? adjBuy : null,
      sellCom: saleAmt ? sellCom : null,
      sellSeb: saleAmt ? sellSeb : null,
      tax: hasData && tax > 0 ? tax : null,
      netProfit: hasData ? netProfit : null,
      netReceived: hasData ? saleAmt - sellCom - sellSeb - DP_CHARGE - tax : null,
      wacc: buyAmt && q ? adjBuy / q : null,
      isProfit: netProfit >= 0,
    };
  })();

  const wacc = isBuy ? buyCalc.wacc : sellCalc.wacc;
  const total = isBuy ? buyCalc.total : sellCalc.netReceived;
  const hasProfit = sellCalc.netProfit !== null;

  return (
    <div className="bg-white flex justify-center py-8 px-4 mt-16">
      <div className="w-full max-w-sm">
        <div className="mb-6">
          <div className="flex items-center gap-2 mb-1">
            <div className="w-8 h-8 rounded-md bg-blue-500 flex items-center justify-center">
              <BarChart2 size={15} className="text-white" />
            </div>
            <h1 className="text-lg font-semibold text-gray-900">Share Calculator Nepal</h1>
          </div>
          <p className="text-sm text-gray-500 pl-10">NEPSE costs and profit estimator</p>
        </div>

        <div className="grid grid-cols-2 gap-1 bg-gray-100 rounded-md p-1 mb-5">
          {[
            { key: "buy", label: "Buy", Icon: TrendingUp, active: "text-blue-600" },
            { key: "sell", label: "Sell", Icon: TrendingDown, active: "text-green-600" },
          ].map(({ key, label, Icon, active }) => (
            <button
              key={key}
              type="button"
              onClick={() => setMode(key)}
              className={`flex items-center justify-center gap-2 py-2 rounded text-sm font-medium cursor-pointer ${mode === key ? `bg-white shadow-sm ${active}` : "text-gray-600 hover:bg-gray-200"}`}
            >
              <Icon size={14} />
              {label}
            </button>
          ))}
        </div>

        <div className="flex flex-col gap-3 mb-5">
          {isBuy ? (
            <NumberInput label="Buy price" value={buyPrice} onChange={setBuyPrice} placeholder="2500" />
          ) : (
            <>
              <NumberInput label="Sell price" value={sellPrice} onChange={setSellPrice} placeholder="3200" />
              <NumberInput label="Purchase price" value={purchasePrice} onChange={setPurchasePrice} placeholder="2500" />
            </>
          )}
          <NumberInput label="Quantity" value={qty} onChange={setQty} placeholder="100" isQty />
          {!isBuy && (
            <label className="flex items-center gap-2 text-sm text-gray-700">
              <input type="checkbox" checked={longTerm} onChange={(e) => setLongTerm(e.target.checked)} />
              Held more than 365 days
            </label>
          )}
        </div>

        <div className="border border-gray-300 rounded-lg overflow-hidden">
          <div className="flex items-center justify-between px-4 py-3 border-b border-gray-200 bg-gray-50">
            <span className="text-sm font-medium text-gray-700">{isBuy ? "Purchase summary" : "Sale summary"}</span>
            {wacc && (
              <span className={`text-xs font-semibold rounded px-2 py-0.5 ${isBuy ? "bg-blue-50 text-blue-700" : "bg-green-50 text-green-700"}`}>
                WACC {fmtNPRAlways(wacc)}
              </span>
            )}
          </div>

          <div className="py-1">
            {isBuy ? (
              <>
                <ResultRow label="Share amount" value={fmtNPR(buyCalc.amt)} icon={Receipt} />
                <ResultRow label="Broker commission" value={fmtNPR(buyCalc.com)} icon={Landmark} />
                <ResultRow label="SEBON fee" value={fmtNPR(buyCalc.seb)} icon={Landmark} />
                <ResultRow label="DP charge" value={fmtNPR(DP_CHARGE)} icon={CreditCard} />
              </>
            ) : (
              <>
                <ResultRow label="Gross sale amount" value={fmtNPR(sellCalc.saleAmt)} icon={Receipt} />
                <ResultRow label="Adjusted buy cost" value={fmtNPR(sellCalc.adjBuy)} icon={Receipt} />
                <Divider />
                <ResultRow label="Sell commission" value={fmtNPR(sellCalc.sellCom)} icon={Landmark} />
                <ResultRow label="SEBON fee" value={fmtNPR(sellCalc.sellSeb)} icon={Landmark} />
                <ResultRow label="DP charge" value={fmtNPR(DP_CHARGE)} icon={CreditCard} />
                <ResultRow label={`Capital gain tax (${cgtRate * 100}%)`} value={fmtNPR(sellCalc.tax)} icon={Receipt} />
                <Divider />
                <ResultRow
                  label="Profit / Loss"
                  value={hasProfit ? fmtNPRAlways(sellCalc.netProfit) : "—"}
                  icon={!hasProfit ? BarChart2 : sellCalc.isProfit ? ArrowUpRight : ArrowDownRight}
                  valueClass={!hasProfit ? "text-gray-900" : sellCalc.isProfit ? "text-green-600" : "text-red-600"}
                />
              </>
            )}
          </div>

          <div className={`flex items-center justify-between px-4 py-4 border-t border-gray-200 ${isBuy ? "bg-blue-50 text-blue-800" : "bg-green-50 text-green-800"}`}>
            <span className="text-sm font-semibold">{isBuy ? "Total payable" : "Net received"}</span>
            <span className="text-lg font-semibold tabular-nums">{total !== null ? fmtNPRAlways(total) : "—"}</span>
          </div>
        </div>

        <div className="flex flex-wrap gap-2 mt-4">
          {["DP Rs 25", "SEBON 0.015%", "Commission 0.24–0.36%", "CGT 5% / 3.75%"].map((chip) => (
            <span key={chip} className="text-xs text-gray-600 bg-gray-100 rounded-full px-3 py-1">{chip}</span>
          ))}
        </div>
      </div>
    </div>
  );
}