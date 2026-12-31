import apiFetch from "./apiFetch";

export const fetchTransactions = () =>
  apiFetch("GET", "/transactions").catch(() => {
    throw new Error("Failed to fetch transactions");
  });

export const createTransaction = (data) =>
  apiFetch("POST", "/transactions", data).catch(() => {
    throw new Error("Failed to create transaction");
  });
