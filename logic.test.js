const {
  isValidCurrencyCode,
  isValidAmount,
  convertAmount,
  formatCurrency,
  calculatePercentChange,
  getTrendDirection,
} = require("./logic");

describe("isValidCurrencyCode", () => {
  test("accepts valid 3-letter codes", () => {
    expect(isValidCurrencyCode("USD")).toBe(true);
    expect(isValidCurrencyCode("inr")).toBe(true);
  });

  test("rejects invalid codes", () => {
    expect(isValidCurrencyCode("US")).toBe(false);
    expect(isValidCurrencyCode("USDD")).toBe(false);
    expect(isValidCurrencyCode("123")).toBe(false);
    expect(isValidCurrencyCode("")).toBe(false);
    expect(isValidCurrencyCode(null)).toBe(false);
  });
});

describe("isValidAmount", () => {
  test("accepts positive numbers", () => {
    expect(isValidAmount(10)).toBe(true);
    expect(isValidAmount("25.5")).toBe(true);
  });

  test("rejects invalid amounts", () => {
    expect(isValidAmount(0)).toBe(false);
    expect(isValidAmount(-5)).toBe(false);
    expect(isValidAmount("abc")).toBe(false);
    expect(isValidAmount(NaN)).toBe(false);
  });
});

describe("convertAmount", () => {
  test("converts correctly", () => {
    expect(convertAmount(100, 1.1)).toBe(110);
    expect(convertAmount(50, 0.85)).toBe(42.5);
  });

  test("rounds to 2 decimal places", () => {
    expect(convertAmount(10, 0.333)).toBe(3.33);
  });

  test("throws on invalid input", () => {
    expect(() => convertAmount(-10, 1.1)).toThrow();
    expect(() => convertAmount(10, 0)).toThrow();
    expect(() => convertAmount(10, -1)).toThrow();
  });
});

describe("formatCurrency", () => {
  test("formats numbers with 2 decimals and thousands separators", () => {
    expect(formatCurrency(1234.5)).toBe("1,234.50");
    expect(formatCurrency(0)).toBe("0.00");
    expect(formatCurrency(99)).toBe("99.00");
  });

  test("handles invalid input gracefully", () => {
    expect(formatCurrency(NaN)).toBe("0.00");
    expect(formatCurrency(undefined)).toBe("0.00");
  });
});

describe("calculatePercentChange", () => {
  test("calculates positive change", () => {
    expect(calculatePercentChange([1, 1.1])).toBe(10);
  });

  test("calculates negative change", () => {
    expect(calculatePercentChange([2, 1.5])).toBe(-25);
  });

  test("returns 0 for insufficient or invalid data", () => {
    expect(calculatePercentChange([])).toBe(0);
    expect(calculatePercentChange([5])).toBe(0);
    expect(calculatePercentChange([0, 5])).toBe(0);
  });
});

describe("getTrendDirection", () => {
  test("identifies upward trend", () => {
    expect(getTrendDirection(2.5)).toBe("up");
  });

  test("identifies downward trend", () => {
    expect(getTrendDirection(-3)).toBe("down");
  });

  test("identifies flat trend within threshold", () => {
    expect(getTrendDirection(0.01)).toBe("flat");
    expect(getTrendDirection(-0.02)).toBe("flat");
  });
});
