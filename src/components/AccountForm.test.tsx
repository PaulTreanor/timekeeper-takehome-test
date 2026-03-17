import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import AccountForm from './AccountForm';

describe('AccountForm', () => {
    it('renders form fields', () => {
        render(<AccountForm onSubmit={vi.fn()} />);

        expect(screen.getByLabelText(/customer name/i)).toBeInTheDocument();
        expect(screen.getByLabelText(/branch/i)).toBeInTheDocument();
        expect(screen.getByLabelText(/initial balance/i)).toBeInTheDocument();
    });

    it('shows error when submitting without name', () => {
        render(<AccountForm onSubmit={vi.fn()} />);

        fireEvent.click(screen.getByRole('button', { name: /create account/i }));

        expect(screen.getByText('Customer name is required')).toBeInTheDocument();
    });

    it('calls onSubmit with form data', () => {
        const onSubmit = vi.fn();
        render(<AccountForm onSubmit={onSubmit} />);

        fireEvent.change(screen.getByLabelText(/customer name/i), {
            target: { value: 'John Doe' },
        });
        fireEvent.change(screen.getByLabelText(/branch/i), {
            target: { value: 'Downtown' },
        });
        fireEvent.change(screen.getByLabelText(/initial balance/i), {
            target: { value: '500' },
        });
        fireEvent.click(screen.getByRole('button', { name: /create account/i }));

        expect(onSubmit).toHaveBeenCalledWith({
            name: 'John Doe',
            branch: 'Downtown',
            balance: 500,
        });
    });

    it('calls onCancel when cancel button clicked', () => {
        const onCancel = vi.fn();
        render(<AccountForm onSubmit={vi.fn()} onCancel={onCancel} />);

        fireEvent.click(screen.getByText('Cancel'));

        expect(onCancel).toHaveBeenCalled();
    });
});
