// app.js
const API_BASE = "https://api.frankfurter.dev/v1";

const form = document.getElementById("converter-form");
const amountInput = document.getElementById("amount");
const fromSelect = document.getElementById("from-currency");
const toSelect = document.getElementById("to-currency");
const resultEl = document.getElementById("result");
const errorEl = document.getElementById("error-message");
const trendLabelEl = document.getElementById("trend-label");
const chartCanvas = document.getElementById("trend-chart");
const swapBtn = document.getElementById("swap-btn");

let chartInstance = null;

async function loadCurrencies() {
  try {
    const res = await fetch(`${API_BASE}/currencies`);
    if (!res.ok) throw new Error("Failed to load currency list");
    const currencies = await res.json();

    const codes = Object.keys(currencies).sort();
    codes.forEach((code) => {
      const label = `${code} - ${currencies[code]}`;
      const opt1 = new Option(label, code);
      const opt2 = new Option(label, code);
      fromSelect.add(opt1);
      toSelect.add(opt2);
    });

    fromSelect.value = "USD";
    toSelect.value = "INR";
  } catch (err) {
    showError("Could not load currency list. Please refresh the page.");
  }
}

function showError(message) {
  errorEl.textContent = message;
  errorEl.classList.remove("hidden");
}

function clearError() {
  errorEl.textContent = "";
  errorEl.classList.add("hidden");
}

// Swap From/To selections easily
swapBtn.addEventListener("click", () => {
  const temp = fromSelect.value;
  fromSelect.value = toSelect.value;
  toSelect.value = temp;
});

async function handleConvert(event) {
  event.preventDefault();
  clearError();

  const amount = amountInput.value;
  const from = fromSelect.value;
  const to = toSelect.value;

  if (!window.CurrencyLogic.isValidAmount(amount)) {
    showError("Please enter a valid positive amount.");
    return;
  }
  if (
    !window.CurrencyLogic.isValidCurrencyCode(from) ||
    !window.CurrencyLogic.isValidCurrencyCode(to)
  ) {
    showError("Please select valid currencies.");
    return;
  }
  if (from === to) {
    showError("Please choose two different currencies.");
    return;
  }

  try {
    const latestRes = await fetch(`${API_BASE}/latest?from=${from}&to=${to}`);
    if (!latestRes.ok) throw new Error("Rate lookup failed");
    const latestData = await latestRes.json();
    const rate = latestData.rates[to];

    const converted = window.CurrencyLogic.convertAmount(Number(amount), rate);
    resultEl.textContent = `${amount} ${from} = ${window.CurrencyLogic.formatCurrency(
      converted
    )} ${to}`;

    await loadHistoricalTrend(from, to);
  } catch (err) {
    showError("Something went wrong fetching exchange rates. Please try again.");
  }
}

async function loadHistoricalTrend(from, to) {
  const end = new Date();
  const start = new Date();
  start.setDate(end.getDate() - 10); // Ensures 5-7 active trading days

  const fmt = (d) => d.toISOString().split("T")[0];

  const res = await fetch(
    `${API_BASE}/${fmt(start)}..${fmt(end)}?from=${from}&to=${to}`
  );
  if (!res.ok) throw new Error("Historical data lookup failed");
  const data = await res.json();

  const dates = Object.keys(data.rates).sort();
  const rates = dates.map((d) => data.rates[d][to]);

  const percentChange = window.CurrencyLogic.calculatePercentChange(rates);
  const direction = window.CurrencyLogic.getTrendDirection(percentChange);

  const arrow = direction === "up" ? "▲" : direction === "down" ? "▼" : "→";
  trendLabelEl.textContent = `7-day trend: ${arrow} ${percentChange}%`;
  trendLabelEl.className = `trend-badge trend-${direction}`;

  renderChart(dates, rates, from, to);
}

function renderChart(labels, data, from, to) {
  if (chartInstance) {
    chartInstance.destroy();
  }

  // Clean date labels (e.g., "Jul 25")
  const formattedLabels = labels.map(d => {
    const dateObj = new Date(d);
    return dateObj.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  });

  chartInstance = new Chart(chartCanvas, {
    type: "line",
    data: {
      labels: formattedLabels,
      datasets: [
        {
          label: `${from} to ${to}`,
          data,
          borderColor: "#635bff",
          borderWidth: 2,
          pointRadius: 2.5,
          pointBackgroundColor: "#635bff",
          backgroundColor: (context) => {
            const ctx = context.chart.ctx;
            const gradient = ctx.createLinearGradient(0, 0, 0, 140);
            gradient.addColorStop(0, "rgba(99, 91, 255, 0.2)");
            gradient.addColorStop(1, "rgba(99, 91, 255, 0.0)");
            return gradient;
          },
          fill: true,
          tension: 0.3,
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      layout: {
        padding: {
          bottom: 5,
          top: 5,
          left: 0,
          right: 0
        }
      },
      plugins: {
        legend: { display: false },
        tooltip: {
          padding: 6,
          cornerRadius: 6,
        }
      },
      scales: {
        x: {
          grid: { display: false },
          ticks: { font: { size: 9 } }
        },
        y: {
          beginAtZero: false,
          ticks: { font: { size: 9 } }
        }
      },
    },
  });
}

form.addEventListener("submit", handleConvert);
loadCurrencies();