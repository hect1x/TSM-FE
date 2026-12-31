import { useEffect, useState } from "react";
import { fetchTransactions } from "./api";
import { Button, Table } from "./shared";
import CreateTransactionModal from "./components/CreateTransactionModal";
import "./App.css";

const COLUMNS = [
  { key: "Transaction Date", label: "Transaction Date" },
  { key: "Account Number", label: "Account Number" },
  { key: "Account Holder Name", label: "Account Holder Name" },
  { key: "Amount", label: "Amount" },
  { key: "Status", label: "Status" },
];

function App() {
  const [transactions, setTransactions] = useState([]);
  const [error, setError] = useState(null);
  const [showModal, setShowModal] = useState(false);

  const load = () =>
    fetchTransactions()
      .then(setTransactions)
      .catch((e) => setError(e.message));

  useEffect(() => { load(); }, []);

  const handleCreated = (newTransaction) => {
    setTransactions((prev) => [...prev, newTransaction]);
  };

  return (
    <main style={{ padding: "32px" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "24px" }}>
        <h1 style={{ margin: 0 }}>Transactions</h1>
        <Button variant="primary" onClick={() => setShowModal(true)}>
          Add Transaction
        </Button>
      </div>

      {error && <p style={{ color: "red" }}>{error}</p>}

      <Table columns={COLUMNS} rows={transactions} emptyMessage="No transactions yet." />

      {showModal && (
        <CreateTransactionModal
          onClose={() => setShowModal(false)}
          onCreated={handleCreated}
        />
      )}
    </main>
  );
}

export default App;
