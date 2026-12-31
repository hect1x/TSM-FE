import apiFetch from "./apiFetch";

export const fetchTransactions = () =>
  apiFetch("GET", "/transactions");

export const createTransaction = (data) =>
  apiFetch("POST", "/transactions", data);
