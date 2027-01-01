# Transaction Management System — Frontend

A React web app for viewing and creating financial transactions. It connects to a backend API and displays transaction data in a table with status indicators.

---

## Prerequisites

- [Node.js](https://nodejs.org/) version 20 or higher
- The backend server running on `http://localhost:5000`

---

## Installation

Install dependencies from the `frontend/` directory:

```bash
npm install
```

---

## Running the Application

```bash
npm run dev
```

The app will be available at `http://localhost:5173`.

The backend must be running before you fetch or submit data. The app itself will start regardless, but API calls will fail until the backend is up.

### Building for production

```bash
npm run build
```

Output is written to the `dist/` directory.

---

## Features

**Transactions table**

Displays a list of transactions with the following columns:

| Column | Description |
|---|---|
| Transaction Date | Date the transaction was recorded |
| Account Number | Identifier for the account |
| Account Holder Name | Name on the account |
| Amount | Transaction amount |
| Status | Current state of the transaction |

Status values are colour-coded:

- **Pending** — yellow
- **Settled** — green
- **Failed** — red

**Get Transactions**

Clicking the "Get Transactions" button fetches the latest data from the backend. Data is not loaded automatically on page open.

**Add Transaction**

Clicking "Add Transaction" opens a modal form with the following fields:

| Field | Type | Validation rules |
|---|---|---|
| Transaction Date | Date | Cannot be a future date |
| Account Number | Text | Digits and hyphens only |
| Account Holder Name | Text | Maximum 128 characters |
| Amount | Number | Must be a positive number |

Validation runs on every keystroke and errors are shown inline beneath each field. The form cannot be submitted until all fields are valid. After a successful submission, the page reloads and the transaction list is refreshed.

---

## Project Structure

```
frontend/
├── .github/
│   └── workflows/
│       └── build.yml          # CI workflow
├── src/
│   ├── main.jsx               # App entry point
│   ├── App.jsx                # Root component
│   ├── index.css              # Global styles (dark theme)
│   ├── components/
│   │   └── CreateTransactionModal/   # Modal form for adding a transaction
│   ├── pages/
│   │   └── Transactions/             # Main page — table and action buttons
│   ├── shared/
│   │   ├── Button/            # Pill-shaped button (variants: primary, secondary, danger)
│   │   ├── FormField/         # Labeled input with inline error message
│   │   └── Table/             # Data table with status badge colouring
│   └── tools/
│       ├── apiFetch.js        # Base wrapper around the Fetch API
│       ├── transactions.js    # fetchTransactions and createTransaction functions
│       └── validators/
│           └── transaction.js # Field-level validation logic
├── package.json
└── vite.config.js
```

Each component under `shared/` is self-contained: a `.jsx` file, a `.module.css` file for scoped styles, and an `index.js` re-export. The `tools/` directory holds logic that is not tied to any specific component.

---

## Testing

### Running the tests

```bash
npm test
```

This runs the full test suite once using Vitest and exits with a pass/fail result.

### What the tests cover

The tests live in `src/tools/validators/transaction.test.js` and cover all four field validators:

| Validator | Cases tested |
|---|---|
| `validateTransactionDate` | Empty input, future date, today's date, past date |
| `validateAccountNumber` | Empty input, whitespace-only, letters in value, valid format, over 128 characters |
| `validateAccountHolderName` | Empty input, whitespace-only, valid name, over 128 characters |
| `validateAmount` | Empty input, non-numeric, zero, negative number, valid decimal, minimum positive value |

### Manual testing

1. Start the backend (see `../backend/README.md`), then run the frontend:
   ```bash
   npm run dev
   ```
   Open `http://localhost:5173` in a browser.

2. **Get Transactions:** Click the "Get Transactions" button. The table should populate with transaction data from the backend.

3. **Add Transaction modal:** Click "Add Transaction" to open the form. To verify validation errors, try the following:
   - Leave a field blank and move to the next — the field should show "Required".
   - Enter a future date (e.g. tomorrow) in the Transaction Date field — it should show "Date cannot be in the future".
   - Enter letters in the Account Number field (e.g. `ABC`) — it should show "Only numbers and hyphens allowed".
   - Enter `0` or a negative number in the Amount field — it should show "Enter a valid amount".
   - The Submit button stays disabled until all fields are valid.

---

## AI Usage

This project was built with the assistance of [Kiro](https://kiro.dev), an AI coding assistant.

Kiro was used throughout the development process to:

- Scaffold the React + Vite project structure (pages, shared components, tools)
- Build reusable components — Button, FormField, and Table — with CSS Modules
- Implement the `apiFetch` wrapper and transaction API functions
- Write the real-time field validators and wire them into the modal form
- Set up Vitest and write the validator test suite
- Write and refine this README

All code was reviewed and approved at each step. Structural decisions — such as separating shared UI components from tools, and keeping validators in the tools directory rather than alongside components — were made collaboratively, with Kiro providing reasoning for each choice.
