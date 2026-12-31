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
