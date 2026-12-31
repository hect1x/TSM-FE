export const validateTransactionDate = (value) => {
  if (!value) return "Required";
  if (new Date(value) > new Date()) return "Date cannot be in the future";
  return null;
};

export const validateAccountNumber = (value) => {
  if (!value.trim()) return "Required";
  if (!/^[\d-]+$/.test(value)) return "Only numbers and hyphens allowed";
  if (value.length > 128) return "Cannot exceed 128 characters";
  return null;
};

export const validateAccountHolderName = (value) => {
  if (!value.trim()) return "Required";
  if (value.length > 128) return "Cannot exceed 128 characters";
  return null;
};

export const validateAmount = (value) => {
  if (!value || isNaN(Number(value)) || Number(value) <= 0)
    return "Enter a valid amount";
  return null;
};
