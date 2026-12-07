// logic.js
// Pure, testable functions for the Currency Converter app.
// Kept separate from app.js (which handles DOM + API calls) so they
// can be unit tested in isolation with Jest, without needing a browser
// or a live network call.

/**
 * Validates a currency code (must be a 3-letter alphabetic string).
 * @param {string} code
 * @returns {boolean}
 */
function isValidCurrencyCode(code) {
  if (typeof code !== "string") return false;
  return /^[A-Za-z]{3}$/.test(code.trim());
}

/**
 * Validates that an amount is a positive, finite number.
 * @param {number|string} amount
 * @returns {boolean}
 */
function isValidAmount(amount) {
  const num = Number(amount);
  return Number.isFinite(num) && num > 0;
}

/**
 * Converts an amount from one currency to another using a given rate.
 * Uses Number.EPSILON for safe floating-point precision rounding.
 * @param {number} amount - amount in source currency
 * @param {number} rate - exchange rate (target per 1 source unit)
 * @returns {number} converted amount, rounded to 2 decimal places
 */
function convertAmount(amount, rate) {
  if (!isValidAmount(amount) || !Number.isFinite(rate) || rate <= 0) {
    throw new Error("Invalid amount or rate provided to convertAmount");
  }
  return Math.round((amount * rate + Number.EPSILON) * 100) / 100;
}

/**
 * Formats a number as a currency-style string, e.g. 1234.5 -> "1,234.50"
 * @param {number} value
 * @returns {string}
 */
function formatCurrency(value) {
  if (!Number.isFinite(value)) return "0.00";
  return value.toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

/**
 * Calculates percentage change between the first and last value in a series.
 * Used to describe the historical trend (e.g., 7-day trend).
 * @param {number[]} series - array of numeric rates, oldest first
 * @returns {number} percent change, rounded to 2 decimals (positive = up, negative = down)
 */
function calculatePercentChange(series) {
  if (!Array.isArray(series) || series.length < 2) return 0;
  const first = series[0];
  const last = series[series.length - 1];
  if (!Number.isFinite(first) || first === 0 || !Number.isFinite(last)) return 0;
  return Math.round(((last - first) / first) * 10000) / 100;
}

/**
 * Given a percent change, returns a simple trend label.
 * @param {number} percentChange
 * @returns {"up"|"down"|"flat"}
 */
function getTrendDirection(percentChange) {
  if (percentChange > 0.05) return "up";
  if (percentChange < -0.05) return "down";
  return "flat";
}

const CurrencyLogic = {
  isValidCurrencyCode,
  isValidAmount,
  convertAmount,
  formatCurrency,
  calculatePercentChange,
  getTrendDirection,
};

// Export for Node/Jest...
if (typeof module !== "undefined" && module.exports) {
  module.exports = CurrencyLogic;
}

// ...and expose on window so app.js can use it directly in the browser.
if (typeof window !== "undefined") {
  window.CurrencyLogic = CurrencyLogic;
}