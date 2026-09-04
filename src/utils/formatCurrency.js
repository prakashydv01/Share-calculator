export const formatCurrency = (value) => {
  if (value === null || value === undefined || isNaN(value)) return "Rs. 0";
  return "Rs. " + new Intl.NumberFormat('en-IN', {
    maximumFractionDigits: 0,
  }).format(value);
};

// Optional: for cases where you need decimals (e.g. share calculators
// showing paisa/cents-level precision)
export const formatCurrencyPrecise = (value, decimals = 2) => {
  if (value === null || value === undefined || isNaN(value)) return "Rs. 0.00";
  return "Rs. " + new Intl.NumberFormat('en-IN', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(value);
};