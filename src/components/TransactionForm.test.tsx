import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import TransactionForm from './TransactionForm';

describe('TransactionForm', () => {
    it('displays current balance', () => {
        render(
            <TransactionForm
                currentBalance={1500.5}
                onDeposit={vi.fn()}
                onWithdraw={vi.fn()}
            />
        );

        expect(screen.getByText('Current Balance: £1500.50')).toBeInTheDocument();
    });

    it('shows error when depositing without amount', () => {
        render(
            <TransactionForm
                currentBalance={1000}
                onDeposit={vi.fn()}
                onWithdraw={vi.fn()}
            />
        );

        fireEvent.click(screen.getByText('Deposit'));

        expect(screen.getByText('Please enter a valid amount')).toBeInTheDocument();
    });

    it('calls onDeposit with amount', () => {
        const onDeposit = vi.fn();
        render(
            <TransactionForm
                currentBalance={1000}
                onDeposit={onDeposit}
                onWithdraw={vi.fn()}
            />
        );

        fireEvent.change(screen.getByLabelText(/amount/i), {
            target: { value: '250' },
        });
        fireEvent.click(screen.getByText('Deposit'));

        expect(onDeposit).toHaveBeenCalledWith(250);
    });

    it('shows insufficient funds error when withdrawing too much', () => {
        render(
            <TransactionForm
                currentBalance={100}
                onDeposit={vi.fn()}
                onWithdraw={vi.fn()}
            />
        );

        fireEvent.change(screen.getByLabelText(/amount/i), {
            target: { value: '500' },
        });
        fireEvent.click(screen.getByText('Withdraw'));

        expect(screen.getByText('Insufficient funds')).toBeInTheDocument();
    });

    it('calls onWithdraw with amount when sufficient funds', () => {
        const onWithdraw = vi.fn();
        render(
            <TransactionForm
                currentBalance={1000}
                onDeposit={vi.fn()}
                onWithdraw={onWithdraw}
            />
        );

        fireEvent.change(screen.getByLabelText(/amount/i), {
            target: { value: '250' },
        });
        fireEvent.click(screen.getByText('Withdraw'));

        expect(onWithdraw).toHaveBeenCalledWith(250);
    });
});
