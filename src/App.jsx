import { useEffect, useState } from "react";
import { fetchTransactions, createTransaction, deleteTransaction } from "./api";
import "./App.css";

function App() {
  const [transactions, setTransactions] = useState([]);
  const [form, setForm] = useState({ description: "", amount: "" });
  const [error, setError] = useState(null);

  const load = () =>
    fetchTransactions()
      .then(setTransactions)
      .catch((e) => setError(e.message));

  useEffect(() => { load(); }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await createTransaction({
        description: form.description,
        amount: parseFloat(form.amount),
      });
      setForm({ description: "", amount: "" });
      load();
    } catch (e) {
      setError(e.message);
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteTransaction(id);
      load();
    } catch (e) {
      setError(e.message);
    }
  };

  return (
    <main>
      <h1>Transaction Management</h1>

      {error && <p style={{ color: "red" }}>{error}</p>}

      <form onSubmit={handleSubmit}>
        <input
          placeholder="Description"
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
          required
        />
        <input
          type="number"
          placeholder="Amount"
          value={form.amount}
          onChange={(e) => setForm({ ...form, amount: e.target.value })}
          required
        />
        <button type="submit">Add</button>
      </form>

      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Description</th>
            <th>Amount</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {transactions.map((t) => (
            <tr key={t.id}>
              <td>{t.id}</td>
              <td>{t.description}</td>
              <td>{t.amount}</td>
              <td>
                <button onClick={() => handleDelete(t.id)}>Delete</button>
              </td>
            </tr>
          ))}
          {transactions.length === 0 && (
            <tr>
              <td colSpan={4}>No transactions yet.</td>
            </tr>
          )}
        </tbody>
      </table>
    </main>
  );
}

export default App;
