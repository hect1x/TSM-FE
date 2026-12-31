import { describe, it, expect } from 'vitest';
import {
  validateTransactionDate,
  validateAccountNumber,
  validateAccountHolderName,
  validateAmount,
} from './transaction.js';

describe('validateTransactionDate', () => {
  it('returns "Required" for empty string', () => {
    expect(validateTransactionDate('')).toBe('Required');
  });

  it('returns "Date cannot be in the future" for a future date', () => {
    expect(validateTransactionDate('2099-01-01')).toBe('Date cannot be in the future');
  });

  it('returns null for today\'s date', () => {
    const today = new Date().toISOString().split('T')[0];
    expect(validateTransactionDate(today)).toBeNull();
  });

  it('returns null for a past date', () => {
    expect(validateTransactionDate('2020-01-01')).toBeNull();
  });
});

describe('validateAccountNumber', () => {
  it('returns "Required" for empty string', () => {
    expect(validateAccountNumber('')).toBe('Required');
  });

  it('returns "Required" for whitespace only', () => {
    expect(validateAccountNumber('   ')).toBe('Required');
  });

  it('returns "Only numbers and hyphens allowed" for value with letters', () => {
    expect(validateAccountNumber('ABC-123')).toBe('Only numbers and hyphens allowed');
  });

  it('returns null for a valid format', () => {
    expect(validateAccountNumber('1234-5678-9012')).toBeNull();
  });

  it('returns "Cannot exceed 128 characters" for a 129-digit string', () => {
    expect(validateAccountNumber('1'.repeat(129))).toBe('Cannot exceed 128 characters');
  });
});

describe('validateAccountHolderName', () => {
  it('returns "Required" for empty string', () => {
    expect(validateAccountHolderName('')).toBe('Required');
  });

  it('returns "Required" for whitespace only', () => {
    expect(validateAccountHolderName('   ')).toBe('Required');
  });

  it('returns null for a valid name', () => {
    expect(validateAccountHolderName('Jane Doe')).toBeNull();
  });

  it('returns "Cannot exceed 128 characters" for a 129-character string', () => {
    expect(validateAccountHolderName('a'.repeat(129))).toBe('Cannot exceed 128 characters');
  });
});

describe('validateAmount', () => {
  it('returns "Enter a valid amount" for empty string', () => {
    expect(validateAmount('')).toBe('Enter a valid amount');
  });

  it('returns "Enter a valid amount" for non-numeric input', () => {
    expect(validateAmount('abc')).toBe('Enter a valid amount');
  });

  it('returns "Enter a valid amount" for zero', () => {
    expect(validateAmount('0')).toBe('Enter a valid amount');
  });

  it('returns "Enter a valid amount" for a negative number', () => {
    expect(validateAmount('-5')).toBe('Enter a valid amount');
  });

  it('returns null for a valid decimal amount', () => {
    expect(validateAmount('99.99')).toBeNull();
  });

  it('returns null for the smallest positive amount', () => {
    expect(validateAmount('0.01')).toBeNull();
  });
});
