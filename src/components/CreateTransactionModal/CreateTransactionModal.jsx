import { useState } from "react";
import { Button, FormField } from "../../shared";
import { createTransaction } from "../../api";
import styles from "./CreateTransactionModal.module.css";

const EMPTY_FORM = {
  "Transaction Date": "",
  "Account Number": "",
  "Account Holder Name": "",
  "Amount": "",
};

export default function CreateTransactionModal({ onClose, onCreated }) {
  const [form, setForm] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  const set = (field) => (e) =>
    setForm((prev) => ({ ...prev, [field]: e.target.value }));

  const validate = () => {
    const next = {};
    if (!form["Transaction Date"]) next["Transaction Date"] = "Required";
    if (!form["Account Number"].trim()) next["Account Number"] = "Required";
    if (!form["Account Holder Name"].trim()) next["Account Holder Name"] = "Required";
    if (!form["Amount"] || isNaN(Number(form["Amount"])) || Number(form["Amount"]) <= 0)
      next["Amount"] = "Enter a valid amount";
    return next;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const next = validate();
    if (Object.keys(next).length) {
      setErrors(next);
      return;
    }
    setSubmitting(true);
    try {
      const created = await createTransaction(form);
      onCreated(created);
      onClose();
    } catch (err) {
      setErrors({ submit: err.message });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className={styles.overlay} onClick={onClose}>
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
        <div className={styles.header}>
          <h2 className={styles.title}>Add Transaction</h2>
          <button className={styles.close} onClick={onClose} aria-label="Close">✕</button>
        </div>

        <form className={styles.form} onSubmit={handleSubmit} noValidate>
          <FormField
            id="transaction-date"
            label="Transaction Date"
            type="date"
            value={form["Transaction Date"]}
            onChange={set("Transaction Date")}
            error={errors["Transaction Date"]}
            required
          />
          <FormField
            id="account-number"
            label="Account Number"
            placeholder="XXXX-XXXX-XXXX"
            value={form["Account Number"]}
            onChange={set("Account Number")}
            error={errors["Account Number"]}
            required
          />
          <FormField
            id="account-holder-name"
            label="Account Holder Name"
            placeholder="Full name"
            value={form["Account Holder Name"]}
            onChange={set("Account Holder Name")}
            error={errors["Account Holder Name"]}
            required
          />
          <FormField
            id="amount"
            label="Amount"
            type="number"
            placeholder="0.00"
            min="0.01"
            step="0.01"
            value={form["Amount"]}
            onChange={set("Amount")}
            error={errors["Amount"]}
            required
          />

          {errors.submit && (
            <p style={{ color: "#ef4444", fontSize: "13px", margin: 0 }}>
              {errors.submit}
            </p>
          )}

          <div className={styles.footer}>
            <Button variant="secondary" onClick={onClose} disabled={submitting}>
              Cancel
            </Button>
            <Button type="submit" variant="primary" disabled={submitting}>
              {submitting ? "Saving…" : "Add Transaction"}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
