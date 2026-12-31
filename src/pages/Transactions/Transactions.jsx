import { useEffect, useState } from "react";
import { fetchTransactions } from "../../tools/transactions";
import { Button, Table } from "../../shared";
import CreateTransactionModal from "../../components/CreateTransactionModal";

const COLUMNS = [
  { key: "Transaction Date", label: "Transaction Date" },
  { key: "Account Number", label: "Account Number" },
  { key: "Account Holder Name", label: "Account Holder Name" },
  { key: "Amount", label: "Amount" },
  { key: "Status", label: "Status" },
];

export default function Transactions() {
  const [transactions, setTransactions] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);

  const load = () => {
    setLoading(true);
    setError(null);
    setTransactions([]);
    fetchTransactions()
      .then(setTransactions)
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  };

  useEffect(() => { load(); }, []);

  const handleFetch = () => load();

  const handleCreated = () => {
    window.location.reload();
  };

  return (
    <main style={{ padding: "32px" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "24px" }}>
        <h1 style={{ margin: 0 }}>Transactions</h1>
        <div style={{ display: "flex", gap: "10px" }}>
          <Button variant="secondary" onClick={handleFetch} disabled={loading}>
            {loading ? "Loading…" : "Get Transactions"}
          </Button>
          <Button variant="primary" onClick={() => setShowModal(true)}>
            Add Transaction
          </Button>
        </div>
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
