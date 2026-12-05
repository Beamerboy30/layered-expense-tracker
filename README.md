# Layered Expense Tracker
CMPS 570 — individual project. A responsive browser-only expense tracker with CRUD, monthly category totals and spending bars. Choose localStorage or IndexedDB; each has independent records, with no automatic migration.

## Run
From this folder run `python3 -m http.server 8000` and open http://localhost:8000. No dependencies or build step. Deploy the folder as a static site (GitHub Pages, Vercel or Netlify). Do not open index.html directly from disk because ES modules require HTTP.

## Architecture
The presentation module (`src/ui/dashboard.js`) calls an injected service (`src/services/expenses.js`), which depends on an asynchronous repository contract (`list`, `put`, `remove`). `src/main.js` is the composition root that selects either adapter. The UI and service do not import storage APIs. Data stays in the browser. Plain HTML/CSS/JavaScript was chosen instead of React/Vite to avoid build dependencies; the charter permits this.

## Tests
Run `npm test` (Node 22 used). Four automated tests passed against memory and mocked localStorage repositories. Open `/tests/browser.html` on a fresh local origin to exercise both real browser adapters. Browser test results are not yet verified. Use the app to check add/edit/delete, month selection, persistence after reload, and switching engines. Do not claim tests passed until observed. See docs/test-results.txt for actual Node output.

## Evidence plan
Compare the same CRUD and summary tests for both adapters. Switching via the existing composition root requires zero source edits; confirm with a clean Git diff. Record browser screenshots and actual results. Existing records are not migrated when switching.

## Tools
Plain JavaScript, HTML, CSS, browser Web Storage and IndexedDB, Node test runner. ChatGPT assisted with source code, tests and documentation. Review and understand all code before presenting.
