import { useState } from "react";
import { Button, FormField } from "../../shared";
import {
  validateTransactionDate,
  validateAccountNumber,
  validateAccountHolderName,
  validateAmount,
} from "../../shared/validators/transaction";
import { createTransaction } from "../../tools/transactions";
import styles from "./CreateTransactionModal.module.css";

const EMPTY_FORM = {
  "Transaction Date": "",
  "Account Number": "",
  "Account Holder Name": "",
  "Amount": "",
};

const validateTransactionForm = (form) => {
  const errors = {};
  const dateError = validateTransactionDate(form["Transaction Date"]);
  if (dateError) errors["Transaction Date"] = dateError;
  const accountNumberError = validateAccountNumber(form["Account Number"]);
  if (accountNumberError) errors["Account Number"] = accountNumberError;
  const accountHolderNameError = validateAccountHolderName(form["Account Holder Name"]);
  if (accountHolderNameError) errors["Account Holder Name"] = accountHolderNameError;
  const amountError = validateAmount(form["Amount"]);
  if (amountError) errors["Amount"] = amountError;
  return errors;
};

export default function CreateTransactionModal({ onClose, onCreated }) {
  const [form, setForm] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  const set = (field, validator) => (e) => {
    const value = e.target.value;
    setForm((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: validator(value) }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const next = validateTransactionForm(form);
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
            onChange={set("Transaction Date", validateTransactionDate)}
            error={errors["Transaction Date"]}
            required
          />
          <FormField
            id="account-number"
            label="Account Number"
            placeholder="XXXX-XXXX-XXXX"
            value={form["Account Number"]}
            onChange={set("Account Number", validateAccountNumber)}
            error={errors["Account Number"]}
            required
          />
          <FormField
            id="account-holder-name"
            label="Account Holder Name"
            placeholder="Full name"
            value={form["Account Holder Name"]}
            onChange={set("Account Holder Name", validateAccountHolderName)}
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
            onChange={set("Amount", validateAmount)}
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
