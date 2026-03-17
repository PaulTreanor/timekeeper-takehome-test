import { describe, it, expect } from 'vitest';
import { validateAccountForm } from './validators';

describe('validateAccountForm', () => {
    it('returns empty errors for valid data', () => {
        const errors = validateAccountForm({ name: 'John Doe', balance: '100' });
        expect(errors).toEqual({});
    });

    it('returns error when name is empty', () => {
        const errors = validateAccountForm({ name: '', balance: '100' });
        expect(errors.name).toBe('Customer name is required');
    });

    it('returns error when name is whitespace only', () => {
        const errors = validateAccountForm({ name: '   ', balance: '100' });
        expect(errors.name).toBe('Customer name is required');
    });

    it('returns error when balance is negative', () => {
        const errors = validateAccountForm({ name: 'John', balance: '-50' });
        expect(errors.balance).toBe('Balance must be a positive number');
    });

    it('returns error when balance is not a number', () => {
        const errors = validateAccountForm({ name: 'John', balance: 'abc' });
        expect(errors.balance).toBe('Balance must be a positive number');
    });

    it('allows zero balance', () => {
        const errors = validateAccountForm({ name: 'John', balance: '0' });
        expect(errors.balance).toBeUndefined();
    });

    it('returns multiple errors when both fields are invalid', () => {
        const errors = validateAccountForm({ name: '', balance: '-10' });
        expect(errors.name).toBe('Customer name is required');
        expect(errors.balance).toBe('Balance must be a positive number');
    });
});
