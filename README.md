# Currency Converter with Historical Trends

A web app that converts between currencies using live exchange rates and shows
a 7-day historical trend chart. Built with vanilla HTML/CSS/JavaScript and the
free [Frankfurter API](https://www.frankfurter.app/) (no API key required).

## Features

- Convert any amount between two currencies using live exchange rates
- Input validation (amount must be positive, currencies must be valid, from ≠ to)
- 7-day historical trend chart (Chart.js) with a computed percent-change indicator
- Unit-tested core logic (Jest) — 15 passing tests
- Continuous Integration via GitHub Actions — tests run automatically on every push

## Project structure

```
currency-converter/
├── index.html          # UI markup
├── style.css           # Styling
├── logic.js            # Pure, testable functions (validation, conversion, trend calc)
├── app.js              # DOM handling + API calls (uses logic.js)
├── logic.test.js        # Jest unit tests for logic.js
├── package.json
└── .github/workflows/test.yml   # CI pipeline
```

## Why the code is split this way

`logic.js` contains only pure functions — no DOM, no `fetch`, no side effects.
That's what makes it unit-testable: the tests give a known input and check the
output, with no need for a browser or a live network call. `app.js` is the
"glue" layer — it reads form input, calls the API, and calls into `logic.js`
to do the actual calculations. This separation (business logic vs. I/O) is a
standard pattern for writing testable frontend code.

## Running locally

Just open `index.html` in a browser — no build step required.

## Running tests

```bash
npm install
npm test
```

## CI/CD

`.github/workflows/test.yml` runs `npm test` automatically on every push and
pull request to `main`, using GitHub Actions.

## Possible extensions

- Add Playwright/Selenium tests for the UI flow (form submit → result renders)
- Cache API responses to avoid repeated calls for the same currency pair
- Add more currencies to a "favorites" list using localStorage

---

