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

## Interview talking points

**"Walk me through this project."**
It's a currency converter that calls a live exchange-rate API and shows a
7-day trend. I split the code into pure logic functions (validation,
conversion math, percent-change calculation) and a separate layer that
handles the DOM and API calls, so the logic is unit-testable in isolation.

**"What did you test, and why?"**
I tested the pure functions: currency code validation, amount validation,
the conversion math (including rounding), currency formatting, and the
percent-change/trend calculation. I didn't test the API call directly in
unit tests — that's I/O, so it belongs in integration/E2E tests instead
(mentioning this shows you understand the difference, which SDET
interviewers like).

**"How would you test the parts you didn't unit test?"**
I'd add Playwright or Selenium tests for the full flow: type an amount,
select currencies, click convert, assert the result renders and the chart
appears. I'd also mock the API response in an integration test so the test
doesn't depend on a real network call or the live API being up.

**"Why Frankfurter API and not something else?"**
It's free, requires no API key/signup (good for finishing fast), and returns
clean JSON for both current and historical/date-range rates, which is what
the trend feature needed.

**"What would you improve given more time?"**
Add a loading state during the fetch, cache repeated lookups, handle the API
being down more gracefully (currently it shows a generic error), and add
Playwright tests for the UI layer to complement the unit tests.
